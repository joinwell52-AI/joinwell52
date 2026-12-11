# Which AI setup uses less? We switched the run order and the ranking flipped

Suppose you’re choosing a setup for an AI worker at a car rental company. The low reasoning setting averaged **89,081 tokens** per accepted job. The medium setting averaged **77,401**. Each delivered three jobs and passed every check. Medium looks like the easy choice at about **13% fewer tokens**.

We kept the records and the model the same and reversed the run order within each pair of jobs. In the second round, low used fewer tokens.

## What counts as a job done well?

Picture yesterday’s rental ledger. Two payment entries have the same ID. One says ¥950 and the other says ¥1,050. There’s also a ¥70 refund. This work order says to use the last posted entry for a given ID, so the net payment is **¥1,050 − ¥70 = ¥980**. If the adjusted amount due is ¥1,150, the balance is ¥170. Other jobs included provisional credits, transactions reassigned to another rental, and bank entries with no matching invoice.

We ran the job in CodeFlowMu, the digital worker system we’re building to assign work and keep reports and checks together. Each AI session read the work order, invoices, and ledger, then submitted a report. A separate checker read the saved report and compared it with a verified reference. A job counted as accepted only if the report got the amount due, net paid, and balance right for both rental accounts and identified unmatched entries.

We requested low and medium reasoning settings for the same model. Each of three synthetic jobs ran as a pair with identical records. Every run returned a usage receipt. Tokens are units the model uses to account for text and context. We added the input and output counts, with cached input already included in the input count.

## Where did the 13% come from?

The six readings in round one show what the averages hide. **All three runs that went first used about 100,700 tokens. All three runs that went second used about 65,700.** Low went first twice, and medium went first once. That distributed the roughly 35,000-token gap unevenly between the settings. Averaging three jobs per setting produced the apparent 13% saving.

Take the simplest payment reconciliation. With low first, the receipts showed **100,671** for low and **65,661** for medium. With medium first, they showed **100,672** for medium and **65,648** for low. The records, acceptance rules, and delivered answer were the same. The larger number had switched sides.

![Token usage for all 12 accepted jobs across both rounds. The first round's high readings were all first in their pairs. Once order was reversed, one first run still had high usage.](usage.en.svg)

*Figure 1. Each dot is an accepted job. Filled dots ran first in their pair and hollow dots ran second. We reversed the order within every pair in round two.*

Two jobs in the second round used about 65,700 tokens even when they ran first. All four readings around 100,700 came from the first run of a pair, but going first did not reliably produce a high reading. We still need to examine caching and the context that reached the model. The receipts show usage under two requested settings. They give us no separate confirmation that the provider applied those settings as requested.

## Does either setting look better per accepted job?

Across both rounds, each setting went first three times and second three times. Low averaged **77,404.5 tokens** per accepted job and medium averaged **77,439**, a gap of **34.5 tokens, about 0.045%**. Both sets of six passed on the first attempt, with zero rework. The average time from starting to closing a job was 20.72 seconds for low and 20.98 for medium.

That’s too little evidence to pick a setting for this job based on usage. It also helps to keep three measurements straight. A model receipt records usage. A work-order clock records elapsed time. A labor timer records how long a person actually spent. Nobody intervened during these automated test runs. We still lack measured exception-handling time in production and a provider bill linked to individual jobs.

If you’re choosing a setup for a digital worker, run both settings on the same jobs, swap the order, and hold acceptance criteria steady. **Count the usage from every attempt, then divide by the number of jobs that actually pass.** If one setup keeps missing refunds and has to redo them, the rework stays visible in its average.

The next question is the one a rental operator cares about: **when a report gets sent back, which setup uses fewer model resources and less hands-on time to get an acceptable result?** This round gave us a rule for measuring that. Give each setup a turn going first and a turn going second.

### Experiment materials

- [Technical report in Chinese](report.md)
- [Round-one receipts](results-204950-6374a3.json) · [Reversed-order receipts](results-205057-4e8baa.json)

Research repository: [joinwell52-AI/joinwell52](https://github.com/joinwell52-AI/joinwell52)
