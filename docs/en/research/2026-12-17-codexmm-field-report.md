---
title: "How to connect third-party models to Codex with CodexMM and test two real workflows"
description: "On Windows, CodexMM connected DeepSeek to Codex for two real jobs: delivering a byte-verified fleet register and taking an industry article from scheduled research to editor-approved publication."
cover: "/assets/covers/2026-12-17-codexmm-field-report.jpg"
date: "2026-12-17"
published_date: "2026-12-18"
column: "open-source-engineering"
category: "daily"
article_type: "experiment-report"
edition: "research-center"
language: "en"
lifecycle: "Published"
publication_authorized: true
lang: "en"
---

# How to connect third-party models to Codex with CodexMM and test two real workflows

[中文实测](/zh/research/2026-12-17-codexmm-field-report) · [CodexMM guide](https://github.com/joinwell52-AI/CodexMM/blob/main/README.md) · Windows, December 17, 2026

![A cobalt-blue spreadsheet unfolds from a desktop display](/assets/covers/2026-12-17-codexmm-field-report.jpg)

CodexMM is an open-source launcher we built for the Codex desktop app. It opens your existing installation with a separate profile and puts third-party and local models in the picker beside the chat box. You can keep your regular Codex settings.

We started with a practical question for teams in China. If we choose a model we can reach directly, can Codex still schedule research, operate a browser, download a spreadsheet and check the result?

> **Choose the model. Let Codex handle scheduling and computer control.** We used DeepSeek V4.1 Flash, an affordable Chinese model, to export 994 vehicle records and take a news briefing through editorial approval and publication. Both jobs used Computer Use built into Codex desktop. Neither required a separate third-party MCP server for browser work.

## Two things to prepare

**A computer that runs Codex.** We tested CodexMM v0.3.10 on Windows x64. Follow [OpenAI’s Windows setup instructions](https://developers.openai.com/codex/app/windows/) and check that you can open the Codex workspace. The launcher does not include the official desktop app. The [macOS and Linux previews](https://github.com/joinwell52-AI/CodexMM/blob/main/README.md#one-release-for-three-platforms) use a different setup flow.

**One model provider.** Choose any one of the five options. For this walkthrough, create an API key on the [DeepSeek platform](https://platform.deepseek.com/api_keys) and check your available balance. If you already run LM Studio, skip to the local model instructions below.

If your network can reach the provider, tools and target websites directly, model calls need no additional proxy. CodexMM does not provide a proxy. Desktop configuration services and third-party sign-ins have their own connectivity requirements.

## From installation to a first tool call

### 1. Install and open CodexMM

Get the [Windows x64 installer](https://github.com/joinwell52-AI/CodexMM/releases/latest/download/CodexMM-Launcher-Setup.exe) from [GitHub Releases](https://github.com/joinwell52-AI/CodexMM/releases/latest). Run it and double-click the **CodexMM** desktop shortcut. The welcome screen lists five providers. You only need to configure one.

![Welcome screen · If you skipped this page, open CodexMM → Welcome from the Windows Start menu.](/assets/codexmm-field-report/report-en-US.png)

*Welcome screen · If you skipped this page, open CodexMM → Welcome from the Windows Start menu.*

### 2. Connect DeepSeek

Select Set up beside DeepSeek. Paste the key into API Key and choose Save. The launcher queries the model catalog before updating your configuration. Keys are stored locally in plaintext. Keep the configuration file and screenshots containing keys private.

![Model settings · DeepSeek needs one field. Saving and launching are separate steps.](/assets/codexmm-field-report/setup-deepseek-en-US.png)

*Model settings · DeepSeek needs one field. Saving and launching are separate steps.*

### 3. Pick a model in Codex

Return to the welcome screen and click Open Codex. Start a chat, click the model name beside the input box and choose a DeepSeek model. We selected V4.1 Flash. If an older window is still running after you add a provider, save your work, exit CodexMM completely and reopen it to refresh the list.

![Native model picker · The model menu is open in Codex. Available models depend on your configuration and account access.](/assets/codexmm-field-report/report-native-model-menu.png)

*Native model picker · The model menu is open in Codex. Available models depend on your configuration and account access.*

### 4. Try a read-only task

A successful save confirms catalog access. To test a real tool call, open a new empty project folder and send this message.

> Run a local command to inspect the working directory. Return only the folder name and number of top-level files. Do not create, change or delete anything.

Expand the tool activity and compare the command result with File Explorer. You can now tell whether the model responded and whether Codex actually ran a command. If you only get instructions, check whether the selected mode supports tools and whether an approval prompt is waiting.

## Connecting the other four providers

Select Set up beside the service you want to add. Each one uses different credentials.

**Doubao via Volcengine Ark.** Obtain an [Ark API key](https://docs.volcengine.com/docs/ark/api-key?lang=zh) for model calls. Enter an Access Key ID and matching Secret Access Key so the launcher can list activated models. Save and pick a model in Codex.

**Cursor Composer.** Enter a Cursor API key from the [Cursor dashboard](https://cursor.com/dashboard?tab=cloud-agents). On first use, the Windows package downloads the Cursor SDK from npm. The picker lists Composer models returned for your account.

**Antigravity with a Gemini subscription.** Install an ACP-compatible [Antigravity CLI](https://antigravity.google/docs/getting-started/) and sign in locally with your subscription account. Once detected, the launcher shows the CLI path. This route needs no Gemini API key. If detection fails, set `ANTIGRAVITY_CLI` to the full executable path in advanced settings.

**Local models via LM Studio.** Load a chat model, start Local Server and paste the Reachable at address into CodexMM. Enter an API token only if authentication is enabled. Chat only works well for simple conversations. To try the command above, select Tools and use a model that supports tool calls with enough context space.

## How the model and Codex share the work

**CodexMM connects the model. The model decides what to do. Codex runs the tools.** The [local gateway](https://github.com/joinwell52-AI/CodexMM/blob/main/desktop-live.mjs) routes a request to your model. Codex runs permitted tools and returns page state, file contents or command output. Cloud providers may receive task text and relevant tool results. Start with non-sensitive material.

Consider a spreadsheet export. The website may still be generating the file after the click. Can the model find the download, check the row count and deliver the correct copy? That question led to our first field test.

## What can you delegate?

### Assign work, queue a follow-up and switch models

If you remember to ask for a separate copy while the current turn is running, add that instruction to the native **Queue** for the next turn.

You can also switch models in the same chat. CodexMM supports handoff across DeepSeek, Doubao, Cursor and Antigravity. It keeps selected goals, constraints, progress and recent messages separately for each thread. Notes can omit details. For important figures and final drafts, ask the next model to read the file directly.

### How built-in Computer Use operates a browser on Windows

**[Computer Use](https://developers.openai.com/codex/app/computer-use/) is built into the Codex desktop app.** On Windows we used it to inspect browser tabs, identify forms, enter text, click buttons and check the resulting pages. No separate third-party MCP server was needed for these actions.

Local commands and file tools can inspect downloaded spreadsheets, organize source material, generate charts and check image paths in HTML. Both jobs below involved browser interactions on Windows and local commands.

### Schedule recurring work in Codex

Use **Codex scheduled tasks** to specify what to do, when to start and where to deliver the result. The output can return to the originating chat. Keep the computer awake and CodexMM running for local jobs, with network access for online research.

### Optional extensions with MCP and Skills

For external services, configure **MCP tools** in the separate CodexMM profile. Teams can also write recurring checks as a **Skill** for future tasks.

Both cases used tools supplied with Codex. We kept the same model throughout and did not install dedicated MCP servers for the fleet system or WeChat publishing.

## Field test 1 · Delivering a fleet register

**Model tested**　DeepSeek V4.1 Flash

> **Built-in Computer Use exported the file. Local commands counted 994 records.**
>
> The model found the fleet register in the browser and selected Export. It then used Codex shell tools to count rows, copy the workbook and compare the files.

**Sign in → export vehicle records → inspect the workbook → deliver a copy.**

At 10:49, the AI found the sign-in page and inspected the form using Codex’s browser tools. The operator authorized sign-in and specified the organization. The AI then used the browser tools to select the organization, complete the verification field, and submit the form. At 10:53 it confirmed that the business system had opened and proceeded to export the vehicle register. At 10:54:46 the Excel file appeared in Downloads.

The first Python command to read the workbook failed. The model switched to local commands that inspected the worksheet data inside the Excel file. The chat reported 995 rows including one header, leaving **994 vehicle records**.

At 10:55 the model copied the file into the delivery directory, checked the two hashes and returned a link in the chat. We later compared the two files byte for byte. They matched. This confirmed the integrity of the delivered copy. Assessing the underlying fleet data still falls to the operations team.

![Follow-up check · Screenshot of a verification report generated from both Excel files. Vehicle details are omitted.](/assets/codexmm-field-report/report-check.png)

*Follow-up check · Screenshot of a verification report generated from both Excel files. Vehicle details are omitted.*

## Field test 2 · Producing an industry article

**Model tested**　DeepSeek V4.1 Flash

> **Codex scheduled research and writing. Computer Use handled web editing.**
>
> The model used local tools to create the article. Once the editor requested a draft, it used built-in Computer Use to save and revise it, then checked publication after human approval and verification.

**Gather news → write and illustrate → lay out the draft → review → authorize publication → verify the result.**

We scheduled the recurring research and writing. Once the draft was ready, an editor decided whether it should proceed to publication.

![Assignment · One instruction created two daily tasks at 09:30 and 09:50.](/assets/codexmm-field-report/report-schedule.png)

*Assignment · One instruction created two daily tasks at 09:30 and 09:50.*

| Beijing time | Work | Evidence |
| --- | --- | --- |
| 09:34–09:46 | The 09:30 job started automatically and collected car rental news | Eight highlights, sources and chart suggestions in the research file |
| 09:55–10:01 | The 09:50 job read the research and wrote the article | Both photos and all six charts in the first draft resolved to local files |
| 11:31–11:45 | The editor requested layout in a separate chat and the model operated the signed-in WeChat dashboard | A draft preview opened on mobile |
| 11:46–12:14 | The editor requested two rounds of image changes | The updated preview used the rental location photo the editor selected |
| 12:20–12:32 | The editor approved publication and scanned a QR code. The model checked again | Under review changed to Published and the permanent link opened |

![Research · The first job returned the briefing to the original chat in 12 minutes 22 seconds.](/assets/codexmm-field-report/report-research.png)

*Research · The first job returned the briefing to the original chat in 12 minutes 22 seconds.*

![Writing · The second job returned the HTML article, editable draft and research in 5 minutes 14 seconds.](/assets/codexmm-field-report/report-writing.png)

*Writing · The second job returned the HTML article, editable draft and research in 5 minutes 14 seconds.*

The tricky part was identifying the right draft. The first image upload stalled, but the platform had already saved a copy with the same headline. We asked the model to continue, distinguish the copies by update time and open the preview with the body and cover. The editor could give feedback in chat and see which version had changed on the phone.

![Review · The revised draft was saved at 12:14. The editor then authorized publication.](/assets/codexmm-field-report/report-review.png)

*Review · The revised draft was saved at 12:14. The editor then authorized publication.*

![Chat confirming publication after the editor scanned the QR code](/assets/codexmm-field-report/report-published-redacted.png)

*Published · Submitted at 12:29 and confirmed in the chat at 12:32. Account name and article URL redacted.*

## What did the two runs establish?

> **Choose your model. Keep Codex scheduling and computer control.**
>
> The same model, connected through CodexMM, delivered a byte-verified Excel file and an article published after editorial review and human verification.

For a first trial, choose a recurring job with an outcome you can inspect. Agree on **where to get the material, what to deliver and when to wait for a person**. Open the result after the first run. Once the steps are reliable, schedule the repeatable parts.

[Install CodexMM](https://github.com/joinwell52-AI/CodexMM/blob/main/README.md#install-and-launch) · [Set up a provider](https://github.com/joinwell52-AI/CodexMM/blob/main/README.md#set-up-a-provider)

## Away from your desk? Send a job from WeChat.

Yes. With the optional Weixin Bridge MCP installed, you can assign work to Codex from your phone. Here’s a message you could send on the way to a meeting.

> I’m meeting a client this afternoon. Prepare a one-page brief on the past week in car rentals. Pick the three biggest changes, include sources and send it back here.

**Send the task in WeChat. Codex runs it on your computer. Get the result back in WeChat.** The bridge delivers your message to the Codex chat you picked, where the selected model can use existing files and authorized tools. Follow up with “How does the second change affect our fleet?”

Configure the bridge in CodexMM, scan to authorize WeChat and register the chat you want to use. Leave your computer awake and online with CodexMM and the bridge running.

**[Set up Weixin Bridge and send your first task →](https://github.com/joinwell52-AI/weixin-bridge)**
