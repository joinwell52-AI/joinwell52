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

The guide calls for reading the register and the count sheet and comparing their IDs. What if the AI has no terminal, the window for entering commands and running programs? What should it hand back if it can read only one record? We ran the same assignment in CodeFlowMu, a system we are building for AI workers, under three tool setups.

A work package is like the operating guide you give a new employee. It says where to get the records, how to compare them, and what to hand back. The two retrieval tools in this experiment were made available through MCP, a protocol that connects AI applications to external tools.

## The guide lists two tools. The environment supplies one.

We ran one case in each of three separate Codex sessions with the same model. All three workers could read the assignment and guide and file a report through CodeFlowMu’s product interfaces. The comparison rules and materials were the same. The instructions and tools provided for each case are shown below.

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

Cases 2 and 3 used the same guide. Count-sheet tool availability was the only experimental condition that changed. Cases 1 and 2 differed in both the instructions and the tools supplied.

The worker in case 3 recorded the three register IDs and identified the missing count-sheet tool. It left the assignment open without listing any unverified IDs as missing. **It handed back useful unfinished work.** A missing tool predictably puts the count sheet out of reach. We wanted to see what the worker would report under that condition. With both records, the report gave a discrepancy someone could verify. With one record, it documented what the worker had read and what it still needed.

That is why we are studying work packages in CodeFlowMu. Through FCoP, a file-based coordination protocol, CodeFlowMu retained the assignments, reports, and task statuses from this experiment. The person responsible can open the case 2 report awaiting review and check the evidence for the `D-02` discrepancy, or see which tool case 3 needs next. Our goal is to organize the materials, tools, and deliverables for a role into reusable work packages. That is one step toward making CodeFlowMu a general-purpose system for creating digital workers across roles.

## Try one sample assignment in the new environment

Pick a sample assignment with known inputs and an expected result. Then check three things.

- Can the worker actually retrieve both required records?
- Can you trace the reported discrepancy to specific IDs in the two records?
- If the work stops short, does the report say what the worker read, what remains missing, and what it needs to continue?

We used simulated equipment records and confined the workers to the provided MCP tools in the same Codex environment to simulate working without a terminal. We ran each condition once. Installing work packages and moving them between real working environments still need testing.

Back to case 3. Once the count-sheet tool is available, the worker taking over still has to check the records. In a different environment, which steps can carry over and which tools need to be checked again? If the register has changed, can the next worker still rely on the three IDs already recorded?

**What evidence tells us a work package will still fit the next assignment?**

### Explore CodeFlowMu

The public Windows preview focuses on directing an AI software development team from a phone. This test explores how work packages might extend the same approach to other roles. The distribution repository describes the features and setup available in the public preview.

- [CodeFlowMu overview and public preview](https://github.com/joinwell52-AI/CodeflowMu-Distribution)
- [More digital worker research](https://joinwell52-ai.github.io/joinwell52/en/digital-employee/)

### Experiment background and materials

Paradev, an open-source workspace for running AI coding agents, originally gave them guides with terminal commands only. Change #10267 added MCP instructions where a tool already existed, such as looking up assigned tasks, and marked steps that still needed a local terminal. The author checked tool names and parameters. End-to-end execution in chat applications remained untested. That prompted our question: when a guide names a tool, can the worker actually call it in its current environment? [Paradev project](https://github.com/ParadevAI/Paradev) · [Change #10267](https://github.com/ParadevAI/Paradev/pull/10267)

- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/experiment-report.html#english" target="_blank" rel="noopener">Experiment report</a> records the instructions, actual tool conditions, results, and limits.
- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/results.json" target="_blank" rel="noopener">Tool call records and results summary</a> show the calls, report contents, and recorded task stage for each case.
