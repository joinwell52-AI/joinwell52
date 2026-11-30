---
title: "Can an AI worker check an equipment list without a terminal?"
description: "A CodeFlowMu work-package experiment. One assignment, three tool setups, and a look at how AI workers complete a check or hand back unfinished work."
cover: "/assets/covers/2026-11-28-work-package-portability.png"
date: "2026-11-28"
published_date: "2026-11-28"
column: "digital-employee"
category: "daily"
article_type: "experiment-report"
edition: "research-center"
language: "en-US"
lifecycle: "Published"
publication_authorized: true
lang: "en-US"
pageClass: "six-governance-article"
---

<ArticleCover image="/assets/covers/2026-11-28-work-package-portability.png" kicker="CodeFlowMu Digital Worker Experiment · Work Packages" title="Can an AI worker check an equipment list without a terminal?" summary="A CodeFlowMu work-package experiment. One assignment, three tool setups, and a look at how AI workers complete a check or hand back unfinished work." version="2026-11-28" languageHref="/zh/research/2026-11-28-work-package-portability" languageLabel="简体中文" />

<ArticleTableScroll language="en" />

<style>.six-governance-article .vp-doc h1[id] { display: none; }</style>

# Can an AI worker check an equipment list without a terminal?

The storeroom register lists three equipment IDs: `D-01`, `D-02`, and `D-03`. You give an AI worker a simple assignment. Compare the register with the physical count and report which IDs are absent from the count sheet.

The worker can read the register. Its environment supplies neither a tool for reading the count sheet nor a terminal, the window where you enter commands and run programs. What can it confirm? What should it leave for follow-up? We ran the same assignment under three instruction and tool conditions to see what the worker actually handed back.

## How far can the same instructions travel?

A work package is like the operating guide you give a new employee. It says where to get the records, how to compare them, and what to hand back. A guide can tell the worker to open the count sheet. The working environment still has to provide a way to open it. If the guide supplies only commands, the worker needs a terminal to run them.

We are building CodeFlowMu to put general-purpose AI to work in defined roles. An AI worker can pick up an assignment, use the tools its role calls for, submit an evidence-backed report, and leave a record someone can check later. Our goal is to make it possible to create digital workers for a range of jobs. A work package collects the materials, steps, and deliverables a role needs so the same approach can be reused. Checking an equipment list gives us a small task on which to test that idea.

MCP is a protocol that connects AI applications with external tools. In this experiment, the worker uses it to call tools that read the register and the count sheet.

Paradev, an open-source workspace for running AI coding agents, originally gave them guides with terminal commands only. Change #10267 added MCP instructions where a tool already existed, such as looking up assigned tasks, and marked steps that still needed a local terminal. The author checked tool names and parameters. End-to-end execution in chat applications remained untested. That prompted our question: when a guide names a tool, can the worker actually call it in its current environment? [Paradev project](https://github.com/ParadevAI/Paradev) · [Change #10267](https://github.com/ParadevAI/Paradev/pull/10267)

## The guide lists two tools. The environment supplies one.

We used Codex to run three AI workers in separate sessions with the same model. Each received an identical assignment. To simulate working without a terminal, we restricted the workers to the provided MCP tools. The comparison rules and synthetic inputs stayed the same. We varied the retrieval instructions and the tools actually supplied. All three workers could read the assignment and guide and write a report. We used CodeFlowMu’s product interfaces to process assignments and reports. The case that completed the ID comparison submitted its report for review.

| Case | Method described in the guide | Retrieval tools supplied | What the worker handed back |
| --- | --- | --- | --- |
| 1 | Command-line steps only | No terminal and neither retrieval tool | Read neither record, filed a blocker, and left the assignment open. |
| 2 | Instructions for both MCP calls | Register and count-sheet tools | Read both records, reported `D-02` absent from the count sheet, and submitted the report for review. |
| 3 | Same guide as case 2 | Register tool only | Recorded the IDs it read, identified the missing count-sheet tool, and left the assignment open. |

In case 2, the worker read both simulated records. You can do the same comparison with the IDs it received.

- Register IDs: `D-01`, `D-02`, `D-03`
- Count-sheet IDs: `D-01`, `D-03`

`D-02` was registered and did not appear on this count sheet. To determine whether it was missed during a scan, lent out, or lost, the team would need a physical check or another record.

<figure>
  <picture>
    <source media="(max-width: 580px)" srcset="/assets/work-package-portability-20261128/inventory.en.mobile.svg" />
    <img src="/assets/work-package-portability-20261128/inventory.en.svg" alt="Two cases used the same MCP guide. With both tools, the worker reported D-02 absent from the count sheet. With only the register tool, it recorded the IDs it read and the retrieval capability it needed." />
  </picture>
</figure>

Cases 2 and 3 used the same guide. The only difference was whether the count-sheet tool was available.

The worker in case 3 recorded the three IDs from the register and flagged that it could not read the count sheet. **It handed back useful unfinished work.** Through FCoP, a file-based coordination protocol, CodeFlowMu kept the assignments, reports, and statuses available for inspection. The person responsible can see where case 3 stopped and arrange access to the count sheet, or open the report awaiting review in case 2 and check the evidence for the discrepancy involving `D-02`. The same questions apply to a vehicle handover, a store inventory, or a contract attachment. What did the AI use, where did the work stop, and what does it need next?

## Take one assignment into the new environment

Use one assignment to check three things in the new environment.

- Can the worker actually retrieve both required records?
- Can you trace the reported discrepancy to specific IDs in the two records?
- If the work stops short, does the report say what the worker read, what remains missing, and what it needs to continue?

We ran each condition once. The next step is to install the same work package in different real working environments and check whether each required tool can be called and each deliverable can be submitted as specified.

Back to case 3. Once the count-sheet tool is available, could a different worker tell what has already been checked and what remains? If the register changes meanwhile, which version should that worker use?

**What does an unfinished assignment need to carry so the next worker can pick up where it left off?**

### Explore CodeFlowMu

The public Windows preview focuses on directing an AI software development team from a phone. This test explores how work packages might extend the same approach to other roles. The distribution repository describes the features and setup available in the public preview.

- [CodeFlowMu overview and public preview](https://github.com/joinwell52-AI/CodeflowMu-Distribution)
- [More digital worker research](https://joinwell52-ai.github.io/joinwell52/en/digital-employee/)

### Experiment materials

- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/experiment-report.html#english" target="_blank" rel="noopener">Experiment report</a> records the instructions, actual tool conditions, results, and limits.
- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/results.json" target="_blank" rel="noopener">Tool traces and formal report readback</a> show what each worker read, what it handed back, and how the assignment was left.
