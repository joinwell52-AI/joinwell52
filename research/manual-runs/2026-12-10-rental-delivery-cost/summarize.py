"""Verify the reconciliation reference and compute per-delivery measurements."""

import json
from pathlib import Path
import sys


rounds = [json.loads(Path(path).read_text(encoding="utf8")) for path in sys.argv[1:]]
data = rounds[0]
for invoices, ledger, expected in data["fixtures"].values():
    latest = {entry: (invoice, kind, amount)
              for entry, invoice, kind, amount, status in ledger if status == "posted"}
    verified = {}
    for invoice, (charge, credit, status) in invoices.items():
        due = charge - (credit if status == "approved" else 0)
        paid = sum(amount if kind == "payment" else -amount
                   for owner, kind, amount in latest.values() if owner == invoice)
        verified[invoice] = [due, paid, due - paid]
    verified["unmatched"] = sorted(entry for entry, (owner, _, _) in latest.items() if owner not in invoices)
    assert verified == expected, (verified, expected)

all_rows = []
for number, batch in enumerate(rounds, start=1):
    assert batch["fixtures"] == data["fixtures"] and batch["policy"] == data["policy"]
    for index, row in enumerate(batch["results"]):
        position = index % 2 + 1
        assert row.get("pair_position", position) == position
        all_rows.append(dict(row, run=number, pair_position=position))

for effort in ("low", "medium"):
    rows = [row for row in all_rows if row["effort"] == effort]
    assert {row["case"] for row in rows} == set(data["fixtures"])
    attempts = [attempt for row in rows for attempt in row["attempts"]]
    receipts = [receipt for attempt in attempts for receipt in attempt["usage_receipts"] if receipt]
    complete = bool(attempts) and len(receipts) == len(attempts) and all(
        "input_tokens" in receipt and "output_tokens" in receipt for receipt in receipts
    )
    accepted = sum(row["final_stage"] == "done" and not row["error"] for row in rows)
    first_pass = sum(bool(row["attempts"] and row["attempts"][0].get("qa", {}).get("passed")) for row in rows)
    rejects = sum(attempt.get("qa", {}).get("passed") is False for attempt in attempts)
    usage = ({key: sum(receipt.get(key, 0) for receipt in receipts)
              for key in ("input_tokens", "cached_input_tokens", "output_tokens")} if complete else None)
    tokens = usage["input_tokens"] + usage["output_tokens"] if usage else None
    print(json.dumps({
        "effort": effort, "assigned": len(rows), "accepted": accepted, "first_pass": first_pass,
        "rejected_reports": rejects, "rework_runs": sum(max(0, len(row["attempts"]) - 1) for row in rows),
        "human_actions": sum(row["human_actions_during_run"] for row in rows),
        "model_runs": len(attempts), "receipts": len(receipts), "usage": usage, "total_tokens": tokens,
        "tokens_per_accepted": round(tokens / accepted, 2) if tokens is not None and accepted else None,
        "elapsed_per_accepted_s": round(sum(row["elapsed_s"] for row in rows) / accepted, 2) if accepted else None,
        "cases": [
            {"name": row["case"], "stage": row["final_stage"], "error": row["error"], "elapsed_s": row["elapsed_s"],
             "round": row["run"], "pair_position": row["pair_position"],
             "attempts": [{"usage": attempt["usage_receipts"], "trace": attempt["tool_trace"],
                           "passed": attempt.get("qa", {}).get("passed"),
                           "wrong": attempt.get("qa", {}).get("different_fields"),
                           "model_elapsed_s": attempt["model_elapsed_s"]} for attempt in row["attempts"]]}
            for row in rows
        ],
    }, ensure_ascii=False))

for position in (1, 2):
    rows = [row for row in all_rows if row["pair_position"] == position]
    amounts = []
    for row in rows:
        receipts = [receipt for attempt in row["attempts"] for receipt in attempt["usage_receipts"] if receipt]
        amount = (sum(receipt["input_tokens"] + receipt["output_tokens"] for receipt in receipts)
                  if receipts and len(receipts) == len(row["attempts"]) else None)
        amounts.append((row["run"], row["case"], row["effort"], amount))
    print(json.dumps({"pair_position": position, "tokens": amounts}, ensure_ascii=False))
