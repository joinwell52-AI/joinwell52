---
title: "What MCP Tools Does a Digital Employee Need?"
description: "Twelve MCP tool candidates for a Windows workstation, explained through a car rental branch workflow, from looking up orders to handing over open work."
cover: "/assets/covers/2026-12-18-digital-employee-mcp-tools.png"
date: "2026-12-18"
published_date: "2026-12-18"
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
edition: "research-center"
language: "en"
lifecycle: "Published"
publication_authorized: true
lang: "en"
---

# What MCP Tools Does a Digital Employee Need?

[中文](/zh/research/2026-12-18-digital-employee-mcp-tools) · 2026-12-18

![What MCP Tools Does a Digital Employee Need?](/assets/covers/2026-12-18-digital-employee-mcp-tools.png)

*Starting with a Windows workstation: how AI can use the software a company already has*

Give a new colleague a Windows computer and the right accounts, and they can look up an order in business software or find a contract in a shared folder. A digital employee may explain every step perfectly. But if you still have to open each application and copy the order number for it, the work remains in your hands.

**Model Context Protocol (MCP)** gives AI workspaces a shared way to connect to external tools. A database, knowledge base or search service can expose a service that several compatible workspaces can reuse. Which tools should we choose? Let's start with a Windows computer, see how an AI employee can use existing software, and find out what else it needs to finish a job. [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro)

One job can take you through several applications. The original order lives in a Windows client, today's schedule is on a website, and the result needs to go into the Excel workbook tomorrow's shift will use. An older system may offer only a graphical interface. Another may expose an API that retrieves the record directly. What matters to the next shift is that the workbook contains results verified against the original order.

## What exactly are we connecting to AI?

One MCP service can offer several distinct capabilities. A file service might expose **tools** to list directories, read a file and save changes. It can also provide **resources**, such as a document at a known address, and **prompts**, such as a reusable checklist. Each service offers the capabilities relevant to its purpose. [MCP architecture](https://modelcontextprotocol.io/docs/learn/architecture)

The model, the AI workspace and the tool service each have a part to play. The workspace's MCP client obtains a list of available tools, their descriptions and required parameters. The model chooses a tool to suit the task, the workspace sends a request under the applicable permissions, and the service returns a result or error. The protocol calls those operations `tools/list` and `tools/call`. This explains why a tool installed on your computer may be unavailable in the current conversation. Check whether the workspace is connected, whether the operation appears in its tool list, and whether the account has permission. [MCP tools specification](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)

![How an MCP request travels between the AI workspace, tool service and business system](/assets/digital-employee-mcp-tools-20261218/mcp-flow.en.png)

If a company already has a query API, the same API can stay in use. The MCP service describes the operation to compatible AI workspaces, receives its parameters and calls the original interface. A service can also open a website or operate an application window. **MCP standardizes how the workspace requests a tool operation and receives its result.** The connected system determines what the tool can actually accomplish.

Tools can work together. A program may expose its own MCP server while acting as a client to another service. Our Weixin Bridge and Instant Page tools illustrate this arrangement. A workspace requests a confirmation form from Weixin Bridge, which calls Instant Page to create it and sends the link back to the original WeChat conversation. The two tools handle page creation and delivery separately. [Integration documentation](https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/mobile-pages.md)

## How Claude, ChatGPT and Google Antigravity began using computers

**Anthropic** published two announcements a month apart. On October 22, 2024, Claude's computer use capability entered public beta. The model could decide what to do from the screen image, with developer-connected tools operating the interface. On November 25, Anthropic introduced MCP. The first announcement addressed how AI could operate an application, and the second gave tools a common way to connect across workspaces. Claude Cowork can now combine connectors, a browser and desktop applications. [Computer use beta](https://www.anthropic.com/news/3-5-models-and-computer-use) · [MCP announcement](https://www.anthropic.com/news/model-context-protocol) · [Cowork documentation](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)

**OpenAI** introduced Operator in January 2025, giving AI a browser in which to visit websites and fill out forms. In May, developers gained remote MCP support in the Responses API. ChatGPT agent followed in July with a virtual computer that could run a browser and terminal. In supported ChatGPT desktop environments, users can also authorize access to local applications. When you say “open this file,” whether it lives on the agent's virtual computer or your own desktop makes a difference. [Operator](https://openai.com/index/introducing-operator/) · [Remote MCP support](https://openai.com/index/new-tools-and-features-in-the-responses-api/) · [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/) · [Desktop documentation](https://learn.chatgpt.com/docs/computer-use)

**Google** announced Gemini SDK support for MCP in May 2025 and introduced Antigravity with browser capabilities in November. Its browser documentation explains that the Antigravity CLI's `/browser` command operates local Chrome through **Chrome DevTools MCP**. A built-in browser is also being rolled out to desktop users with personal accounts. [Gemini announcement](https://developers.googleblog.com/google-ai-studio-native-code-generation-agentic-tools-upgrade/) · [Antigravity introduction](https://antigravity.google/blog/introducing-google-antigravity/) · [Browser documentation](https://antigravity.google/docs/browser/)

Native desktop application control has expanded as well. On December 3, 2026, TestingCatalog demonstrated Antigravity's Insiders preview operating the Mac Reminders application. That demonstration establishes what the preview did on a Mac. The underlying desktop driver remains to be publicly documented. Cua separately provides instructions for connecting Cua Driver to Antigravity as an MCP service, which offers another way to add native desktop control. [Preview demonstration](https://www.testingcatalog.com/google-prepares-computer-use-for-antigravity-on-macos/) · [Cua Driver integration](https://cua.ai/docs/cua-driver/guides/gemini)

### You can also choose a different model inside Codex

When choosing a digital employee's workspace, consider where its model comes from. **CodexMM (Codex Multi-Model Launcher)** is our open-source desktop launcher that connects third-party models such as DeepSeek and Doubao, as well as local models, to an installed Codex application. You can choose the model in its native panel. The model decides the next action, Codex provides computer operation, file access and tool integration, and MCP servers expose specific external operations.

On December 17, we connected DeepSeek V4.1 Flash through CodexMM and exported and checked 994 vehicle records on Windows. The task used Codex's built-in computer use to operate the web portal. A role that also needs business-specific APIs, document editing or WeChat task exchange can connect the relevant MCP tools as needed. [CodexMM open-source project](https://github.com/joinwell52-AI/CodexMM) · [Setup and office workflow demonstration](https://joinwell52-ai.github.io/joinwell52/en/research/2026-12-17-codexmm-field-report)

## Where do you find and install a tool?

Start with the **official MCP Registry**. It catalogs servers, their registered names, publishers, versions and installation sources. Common package types include JavaScript's npm, Python's PyPI, .NET's NuGet, Rust's Cargo, OCI container images, and MCPB bundles for compatible clients. [MCP Registry](https://registry.modelcontextprotocol.io/) · [Supported package types](https://modelcontextprotocol.io/registry/package-types)

Some services require no local installation. A configuration using `stdio` typically tells the workspace to launch a local program and communicate over standard input and output. A remote MCP server generally provides a URL and an authorization process, commonly using **Streamable HTTP**. Find out whether the tool runs locally or remotely, what operating system it requires, and which account it needs. [Local and remote architecture](https://modelcontextprotocol.io/docs/learn/architecture) · [Remote servers](https://modelcontextprotocol.io/registry/remote-servers)

## Setting up a Windows workstation for a rental branch

Imagine working the evening shift at a car rental branch. Vehicle A17 is due back at 6 p.m. tonight, and another customer has booked it for 9 a.m. tomorrow. Just before handover, the driver messages you on WeChat: “Can I keep the car until Friday at 5 p.m.? I'll return it directly to the west branch.”

“Let me check” is easy to say. Before agreeing, someone has to examine the contract, tomorrow's reservation and whether another vehicle of the same class can be arranged. That tells us what tools the digital employee needs.

Start with the Windows dispatch application. If it is the branch's only way to check a vehicle, **CursorTouch Windows-MCP** is one candidate. The AI employee can open the dispatch window, enter A17 in the vehicle ID field if the interface exposes it, run the query and read the schedule. The operator can ask it to check tomorrow's reservation directly. [CursorTouch Windows-MCP](https://github.com/CursorTouch/Windows-MCP)

**Cua Driver** is another option for controlling native applications. It exposes window images and information about controls, then performs actions such as clicking, typing and scrolling. On Windows it uses system capabilities including UI Automation. If the return branch is selected from a dialog, the AI can read its options, select the west branch and check the resulting form. [How Cua Driver works](https://cua.ai/docs/cua-driver/concepts/how-cua-driver-works) · [Tool reference](https://cua.ai/docs/cua-driver/reference/mcp-tools)

As of December 18, 2026, Cua lists Windows 10, 11 and Server, macOS 14 and later, and Linux desktop environments with limitations. Its MCP server can connect to Claude Code, Codex, Cursor and Antigravity. Some supported operations work in background windows, so a person can continue using the foreground application. Test the actual dispatch application to discover which steps work in the background. [Platform support](https://cua.ai/docs/cua-driver/concepts/platform-support) · [Quick start](https://cua.ai/docs/cua-driver/quickstart) · [AI workspace setup](https://cua.ai/docs/cua-driver/guides/connect-your-agent)

The contract may live in a web portal while the handover sheet sits in a shared directory. **Playwright MCP** can search the portal by contract number and navigate pages. **Filesystem MCP** can locate the handover sheet and read or write authorized files. For Excel cells and formulas, we can use OfficeCLI, described below. A workspace with appropriate native file access can use it directly. And if the rental system exposes an authorized API, a contract number may retrieve the record without navigating a page. [Playwright MCP](https://github.com/microsoft/playwright-mcp) · [Filesystem MCP](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md)

**An empty list of replacement vehicles is particularly difficult to hand over.** If there really are no cars, the operator needs to phone a partner. If the west branch's query timed out, someone needs to investigate. CodeFlowMu is the digital employee workspace we are developing to organize role-based tasks, tools and work records. We keep Chrome DevTools MCP in it so that we can inspect whether the request went out and what error the server returned. If the same fault keeps occurring, technical colleagues can use GitHub MCP to find the issue and its fix. The branch still needs to repeat the query on its deployed version to establish that the problem is resolved. [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · [GitHub MCP](https://github.com/github/github-mcp-server)

We have installed Windows-MCP, Playwright, Filesystem, Chrome DevTools and GitHub MCP in CodeFlowMu. For a branch dispatcher, I would start with a single genuine delivery order and ask the AI to put the verified order number and time into the handover sheet. Running that job reveals whether the role needs desktop control, browser control or file access. The two debugging tools will be used more frequently by the technical colleagues maintaining the systems.

### Which replacement vehicle quote is cheaper?

Suppose we need a vehicle of the same class for three days. Supplier A charges ¥180 per day including pickup and delivery. Supplier B charges ¥160 per day plus a one-time ¥100 pickup and delivery fee. All other conditions are equal, including tax. B is ¥20 cheaper per day, but for three days A costs **¥540** and B **¥580**. At five days, both cost ¥900.

An Excel workbook with editable rental days is particularly useful here. OfficeCLI is a command-line tool for editing Word, Excel and PowerPoint files and includes an MCP server. Ask it to separate the daily rate, rental days and one-time charge, then add a total-price formula. Next time, a colleague can change one cell to compare the quotes. [OfficeCLI](https://github.com/iOfficeAI/OfficeCLI)

If supplier B sends a photo of the quote, an image-capable model may read it without additional software. A fleet that processes batches of scanned repair invoices each month may benefit from **PaddleOCR MCP** to extract parts, labor and charges into a table. And even after comparing quotes, tomorrow's availability still needs confirmation from the supplier. [PaddleOCR MCP](https://www.paddleocr.ai/latest/version3.x/integrations/mcp_server.html)

## Why did we build four more tools?

With the Windows client, browser and files connected, the AI can check contracts and compare prices. Yet a colleague assigned the work in WeChat, may need to correct the return time, and must scan a login QR code with a phone. There is another possible problem: four purchase forms may each be correct while collectively exceeding their shared budget. We encountered these four needs in different workflows and developed a general-purpose MCP tool for each. The same needs can arise in many industries.

### Weixin Bridge: connecting WeChat to AI

Weixin Bridge connects WeChat to an AI workspace on the computer. From their phone, an operator can assign work to a digital employee, provide additional material, receive results and continue an existing conversation. For example, after asking the AI to check A17, they might remember the contract number and send it in the original WeChat conversation.

We tested a delayed reply on a real phone. The WeChat conversation had switched from CodeFlowMu back to Codex when a message from the previous task arrived. On the phone it was still labeled “Task 16.” That little number matters to someone coordinating several vehicles. By the time one reply arrives, the operator may already be asking about another car. [Phone acceptance record](https://github.com/joinwell52-AI/weixin-bridge/blob/6a8b8e6b97d307e6b9d108ebdf646003ba883de6/docs/acceptance.md#L33-L35)

### Instant Page: turning natural language into visible tables and forms

Instant Page lets AI turn natural-language work requirements into visible, editable and submittable forms or result tables on demand. From the driver's message “Friday at 5 p.m., return to the west branch,” the AI can generate an extension confirmation form that Weixin Bridge delivers to the phone, with separate fields for time and branch. If the prefilled time is 07:00, the operator changes it to 17:00, keeps the west branch and submits. The AI can read the modified values. The same tool can present several quotes in a table for human review.

In a real-phone acceptance check, we modified two fields and read both changed values back from the original binding. In the rental example, the confirmation form records the driver's requested extension. The new return time takes effect once the branch agrees and the rental system updates the contract. [Instant Page](https://github.com/joinwell52-AI/instant-page-mcp) · [Form acceptance record](https://github.com/joinwell52-AI/weixin-bridge/blob/6a8b8e6b97d307e6b9d108ebdf646003ba883de6/docs/acceptance.md#L79-L81)

### AQR: connecting the computer to the authorized phone

The branch PC has signed out of WeChat and displays a QR code. A desktop tool can open the login screen, but the next step happens in the phone app. AQR addresses this cross-device step. In supported Windows environments, a compatible authorized Android phone connects over USB and scans the code according to its configuration. If the account owner needs to confirm a prompt, they do so personally.

How do we know it worked? The desktop WeChat example in the project checks for the conversation list to reappear on the PC. The next shift needs a functioning workstation, so the check extends to the computer itself. [AQR project and device requirements](https://github.com/joinwell52-AI/AQR-D)

### BoundaryXP: making task descriptions easier to compute and compare

BoundaryXP aims to make natural-language tasks more computationally tractable and improve the efficiency of boundary checks. Its 7+1 method organizes task requirements and their relationships into a computable, comparable representation with references to the original wording. Mathematical checks can then examine how proposed work relates to shared budgets, equipment occupancy, prohibited actions or event ordering.

Consider a separate fleet maintenance job with a ¥5,000 budget. Tires cost ¥1,800, servicing ¥1,600, interior repairs ¥1,200 and transportation ¥800. Extract the resource limit and the four expenses from the task text. Assuming they share the same budget, the calculation is straightforward: **¥1,800 + ¥1,600 + ¥1,200 + ¥800 = ¥5,400, exceeding the limit by ¥400.** If the documents leave transportation's budget allocation unspecified, BoundaryXP identifies that missing information. Digital employees can use the same method to check individual requirements and combined task boundaries, and trace the basis for the calculation. An authorized person can then decide whether to change the budget or plan. [BoundaryXP](https://github.com/joinwell52-AI/BoundaryXP)

Back to A17. If the extension is still awaiting approval and the partner has only quoted a price when the evening shift ends, two lines in the handover sheet will do.

> A17 requests return to the west branch on Friday at 17:00. Original contract due tonight at 18:00. Extension pending confirmation.
>
> For tomorrow's 09:00 delivery, replacement quote obtained. Vehicle availability pending confirmation.

The next shift knows which contract to consult and which supplier to contact.

![A17's request moves from WeChat to a handover with confirmed facts and open questions](/assets/digital-employee-mcp-tools-20261218/rental-handoff.en.png)

## Twelve MCP tool candidates for a Windows workstation

The following table is organized around the software used in daily work. Windows-MCP, Playwright, Filesystem, Chrome DevTools and GitHub MCP are installed in our CodeFlowMu workspace. Cua Driver offers a second desktop-control option. OfficeCLI and PaddleOCR address document work, and the last four are our own general-purpose MCP tools. Choose among these twelve according to the role. On December 18, 2026, we checked the registry entries and npm installation sources of the four projects: `weixin-bridge-mcp`, `instant-page-mcp`, `aqr-mcp` and `boundaryxp-mcp`. [Registry search by publisher](https://registry.modelcontextprotocol.io/?q=joinwell52-AI)

| Tool | Use | Example at a rental branch |
| --- | --- | --- |
| 1. [CursorTouch Windows-MCP](https://github.com/CursorTouch/Windows-MCP) | Windows applications | Open dispatch and query by branch and vehicle ID. |
| 2. [Cua Driver](https://cua.ai/docs/cua-driver) | Native Windows, macOS and Linux desktop applications | Read dispatch windows, choose a return branch and verify the displayed result. |
| 3. [Playwright MCP](https://github.com/microsoft/playwright-mcp) | Web portals | Find the due time by contract number and open tomorrow's booking. |
| 4. [Filesystem MCP](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md) | Authorized directories and files | Locate the handover sheet and save verified records. |
| 5. [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | Browser requests and errors | Discover why the replacement vehicle list is empty. |
| 6. [GitHub MCP](https://github.com/github/github-mcp-server) | Issues and fixes | Check whether an extension-page fix has been merged. |
| 7. [OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | Office documents with MCP | Build an Excel comparison that recalculates as rental days change. |
| 8. [PaddleOCR MCP](https://www.paddleocr.ai/latest/version3.x/integrations/mcp_server.html) | Batch recognition of scans and tables | Extract parts, labor and charges from repair invoices. |
| 9. [Weixin Bridge (WXBR)](https://github.com/joinwell52-AI/weixin-bridge) · [Registry](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Fweixin-bridge) | Assign work and exchange material and replies in WeChat | Provide a missing contract number and keep the reply associated with its task. |
| 10. [Instant Page (IPM)](https://github.com/joinwell52-AI/instant-page-mcp) · [Registry](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Finstant-page-mcp) | Submittable forms and reviewable pages | Correct the return time, confirm the branch and read back the submitted values. |
| 11. [AQR](https://github.com/joinwell52-AI/AQR-D) · [Registry](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Faqr) | QR scanning with an authorized Android device | Check that the PC's conversation list returns after login. |
| 12. [BoundaryXP (BXP)](https://github.com/joinwell52-AI/BoundaryXP) · [Registry](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Fboundaryxp) | Turn natural-language task requirements into computable, comparable constraints | Check all four maintenance quotes against the same ¥5,000 budget. |

When setting up a digital employee's workstation, start with one everyday job and follow it from the incoming request to the handover record. Can the AI obtain information from the right systems, bring questions requiring confirmation to the right person, and leave records the next shift can actually use? A completed run tells you which tools this role needs and gives you a starting point for a reusable role-specific work package.

Research repository: [joinwell52-AI/joinwell52](https://github.com/joinwell52-AI/joinwell52)
