# The inventory report was right. Why did the AI reviewer ask for more?

One report says D-02 is absent from the count sheet. The other says D-03 is absent. Both filled in the required field and passed the same format check. Now it’s your turn to review them. All you have is the equipment register, and it lists both IDs.

**Which report would you pass?**

Hold that thought. The register can tell you what the storeroom had on record. The two reports disagree about what appeared on the sheet used for the physical count. To settle that, you need to see the sheet itself.

We ran four cases in CodeFlowMu. Two are especially revealing. Both reports said D-02, in exactly the same words. One passed independent review. The other was held for evidence. Between the two runs, we withheld a single record.

## The AI reviewer starts with an assignment

We are building CodeFlowMu to assign work to digital workers and retain the reports and reviews they submit. The reviewer here was a separate AI session. It could open the submitted report, and it had an assignment telling it what to verify independently.

The instructions were specific. Read the equipment register and the count sheet. Find the IDs that appear only in the register. If a record cannot be retrieved, file a request for it. In the test, MCP tools gave the AI access to the assignment, report, and original records and let it file its decision. We prepared the reports in a script. The four review sessions used the same model and instructions, and each fetched the records and made its own decision.

The script applied one format check to all four reports. Each had to list the missing IDs in the designated field. D-02 and D-03 both fit. We submitted all four reports through CodeFlowMu’s product interfaces and sent the assignments into review. At that point, each reviewer had something to check.

## Turn over the count sheet

The register lists **D-01, D-02, and D-03**. The count sheet lists **D-01 and D-03**. Put the two side by side and the answer is clear. When the AI reviewed the report naming D-03, it found D-03 on the sheet. It recorded a rejection and pointed to D-02 as the actual discrepancy.

Now give another AI session the report naming D-02. It can still read the register and see the claim. The tool trace shows that it tried to retrieve the count sheet and then filed an evidence request. The request explains what it checked and why it stopped. D-02 is in the register. To decide whether it was absent from the count sheet, the reviewer needs the sheet.

| The report says | Reviewer reads both records | Reviewer reads the register only |
| --- | --- | --- |
| D-02 is absent | Passed review. D-02 is the discrepancy. | Requested the count sheet. |
| D-03 is absent | Rejected. D-03 is on the sheet. | Requested the count sheet. |

![Two independent reviews of the same report naming D-02, with and without the count sheet.](evidence.en.svg)

*Figure 1. Cases A and C used identical report content. Only access to the count sheet changed.*

Both runs with a missing sheet ended the same way. Even when the report happened to be right, the reviewer left its claim open for verification. **Getting the answer right and having enough evidence to confirm it can happen at different times.**

## Where does the next worker pick up?

All four assignments ended in review. A successor looking at that status alone would have trouble telling which report had been checked and which assignment was waiting on a record. We read back two review decisions and two evidence requests from CodeFlowMu. FCoP, a file-based coordination protocol, linked each of those records to its assignment and report.

That gives the next worker two clear ways to proceed. The report naming D-03 has a review decision that explains what needs correcting. An assignment with a missing count sheet needs that sheet before review can continue. **The AI reviewer inspected the records and made the business judgment.** CodeFlowMu retained that judgment in context for whoever came next. We ran each case once with simulated records. Final approval and rework were outside this test.

The idea came from a change to Paperclip, an open-source task coordination platform. When an AI tries to close a task with a required deliverable format, Paperclip can check whether a matching result has been supplied. That gave us a question about the next step: once the report is in, can a reviewer independently confirm the claim against its source? [Paperclip’s change](https://github.com/paperclipai/paperclip/pull/23410)

If you build roles for digital workers, **try the same plausible report twice. Give the reviewer both records once, then withhold the one that settles the claim.** Check which records it actually reads and what it leaves behind for the next worker.

In the next test, we’ll give the reviewer two count sheets with the same name. One belongs to this inventory round and the other is from last month. **Once the evidence arrives, how does the reviewer establish that it belongs to this particular assignment?**

### Experiment materials

- [Experiment setup and four case records](report.md)
- [Tool call records and results summary](results-1b4360db.json)

Research repository: [joinwell52-AI/joinwell52](https://github.com/joinwell52-AI/joinwell52)
