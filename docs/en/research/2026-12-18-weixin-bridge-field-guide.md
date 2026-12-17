---
title: "Is Weixin Bridge Worth Using? Three Reasons to Bring Your Desktop AI into WeChat"
description: "A hands-on tour of continuing a desktop chat from WeChat, managing personal files, coordinating AI assistants, opening mobile forms and integrating with CodeFlowMu."
cover: "/assets/covers/2026-12-18-weixin-bridge-field-guide.png"
date: "2026-12-18"
published_date: "2026-12-18"
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
edition: "research-center"
language: "en"
lifecycle: "Published"
publication_authorized: true
pageClass: "wxbr-field-guide"
lang: "en"
---

# Is Weixin Bridge Worth Using? Three Reasons to Bring Your Desktop AI into WeChat

[中文](/zh/research/2026-12-18-weixin-bridge-field-guide)

![Weixin Bridge field guide cover](/assets/covers/2026-12-18-weixin-bridge-field-guide.png)

1. **Continue talking to your desktop AI in WeChat.**

   If a report is half finished on your computer, open WeChat on your phone after you leave, switch back to the same conversation, and keep editing without repeating the background.
2. **Use the same personal folder on your phone and computer.**

   Save files you receive in WeChat to your personal folder on the computer. When you need them away from your desk, open “我的文件” (My Files) in WeChat to view or download them.
3. **Have one person set it up so the team can use it.**

   A designated person can install, configure and maintain Weixin Bridge. Once authorized, teammates can use the shared AI assistants through their own WeChat accounts.

## How do you connect a desktop conversation to WeChat?

Here are two ways to connect: scan a code for a new account, or choose an account that is already online.

If you have yet to install Weixin Bridge, follow the [project’s setup guide](https://github.com/joinwell52-AI/weixin-bridge#快速安装与连接), add `weixin-bridge-mcp` to Codex’s MCP configuration, and reload it. The steps below start once the tool is available.

### Step 1. Start from the conversation you want to resume

For a first connection or an additional account, follow the QR code example. If your account is online, skip to [the existing-account example](#existing-account).

### New account: start the connection and scan the code

In the “我的笔记” (My Notes) conversation, enter “连接到微信，新的个人” (Connect to WeChat, new personal connection). The assistant offers a link to open the QR authorization page and waits for phone authorization.

[![Desktop recording: opening a personal WeChat connection from My Notes.](/assets/weixin-bridge-field-guide/display/connect-from-thread.png)](/assets/weixin-bridge-field-guide/connect-from-thread.png)

*Desktop recording: opening a personal WeChat connection from My Notes.*

Open the authorization page on the computer, scan it with the WeChat account you want to connect, and confirm on your phone. Scan the code shown on your own computer.

[![New-account authorization page. The example code is for illustration.](/assets/weixin-bridge-field-guide/display/authorize-qr.png)](/assets/weixin-bridge-field-guide/authorize-qr.png)

*New-account authorization page. The example code is for illustration.*

### Existing account: choose the online WeChat account and line {#existing-account}

In the target conversation, enter “连接到微信” (Connect to WeChat). In this example, the assistant listed three online WeChat accounts. If the account you want is online and its authorization is still valid, you can reuse it.

Check the account’s display name and status, then tell the assistant which line and account to use. The example selects “个人线路，用老朱同志” (personal line, use the account named Lao Zhu). Choose your own account from the list.

[![Desktop recording: choosing an online account and a personal line.](/assets/weixin-bridge-field-guide/display/select-online-account.png)](/assets/weixin-bridge-field-guide/select-online-account.png)

*Desktop recording: choosing an online account and a personal line.*

### Step 2. Confirm that the current chat is registered

After authorizing or selecting the account, follow the prompts to register the personal line. Check the account, chat and status. The screenshot shows the current Codex chat as registered and online.

[![Desktop: confirming that the personal line is online.](/assets/weixin-bridge-field-guide/display/registered-line.png)](/assets/weixin-bridge-field-guide/registered-line.png)

*Desktop: confirming that the personal line is online.*

If the authorization page says the current window sends and receives on demand, scanning only authorizes the account. For automatic replies, connect a desktop line that supports chat continuation and keep the relevant service running.

### Step 3. Send “线路” in WeChat and select the original chat

Open the authorized Weixin Bridge conversation in ClawBot. For your first connection, you can send “你好” (Hello) to complete the welcome step. If you have several lines, send “线路” (Lines) and look for the one marked current.

In a second demonstration with an authorized account, line 2, “电子表格” (Spreadsheets), was selected. To return to line 4, “日常动态” (Daily Updates), send `选4`. Wait for the switch confirmation before sending “你好”. Use the numbers shown in your own list.

[![WeChat: switching from Spreadsheets to Daily Updates.](/assets/weixin-bridge-field-guide/display/switch-line.png)](/assets/weixin-bridge-field-guide/switch-line.png)

*WeChat: switching from Spreadsheets to Daily Updates.*

### Step 4. Compare both sides to verify the round trip

The Daily Updates conversation on the computer produced a reply, and WeChat received the same content. “小桥正在处理” means the bridge is still working. Wait for the complete answer to verify the round trip.

[![Desktop: the original conversation produced a reply.](/assets/weixin-bridge-field-guide/display/desktop-reply.png)](/assets/weixin-bridge-field-guide/desktop-reply.png)

*Desktop: the original conversation produced a reply.*

[![WeChat: the same line returned the complete answer.](/assets/weixin-bridge-field-guide/display/wechat-reply.png)](/assets/weixin-bridge-field-guide/wechat-reply.png)

*WeChat: the same line returned the complete answer.*

To check that the context carried over, write an opening paragraph on the computer and then ask in WeChat, “Turn the opening you just wrote into two sentences.” If it went to another chat, send “线路” and select the right one. If there is no reply, check whether the computer is asleep, the service is online, and the target chat has been registered.

The screenshots show excerpts from two actual connection flows. Scan only a code generated on your own computer. The `选4` example shows a line switch after reusing an account.

### A quick reference for Weixin Bridge commands

Once connected, send the quoted commands directly in the bridge conversation. Send “成员” (Members) to list who is in the room, including AI assistants in a collaboration room.

[![WeChat recording: the Weixin Bridge command guide.](/assets/weixin-bridge-field-guide/display/command-guide.png)](/assets/weixin-bridge-field-guide/command-guide.png)

*WeChat recording: the Weixin Bridge command guide.*

**Try these commands first**

- Send “工作台” (Workbench) to view chats and files, or “我的文件” (My Files) to open your personal folder.
- Send “线路” (Lines) to list chats, then select by number. For example, “选 1” selects line 1.
- Send “AI能力” (AI capabilities) to see what the current line supports. In a room, use “@小桥” to address the bridge assistant, “@所有” for individual responses, and “@协作” for a combined result.
- Within five minutes of sending an attachment to a room, use “@小桥 看图片” to inspect an image or “@小桥 读文件” to read a file. Send “群聊帮助” for more room commands.

## One computer serves as the AI workstation and the server

Weixin Bridge (WXBR) connects WeChat to AI tools already configured on your computer, such as Codex and Cursor. If several jobs are in progress, you can pick the one you want to resume by name on your phone.

Say the desktop assistant has read the source material and revised a draft three times. Once away from your desk, select the original conversation in WeChat and ask, “Keep the conclusion from version three and cut the opening to 100 Chinese characters.” You can skip finding and forwarding files or explaining the background again.

With multiple accounts and mobile pages configured, one computer can provide connections, files and pages to several authorized users. If the computer sleeps, the network drops, or the AI session stops, work that relies on those services may be interrupted. Cloud models still handle data under their providers’ rules.

## Personal folders: share a computer and manage files separately

Each bound account has its own My Files entry. If you often receive documents in WeChat, this may be more useful than adding another model.

Send an attachment to your personal line and say “保存到我的文件” (Save to My Files). Next time, send “我的文件” to preview, rename or download it. When uploading several files, you can name each one before saving.

Put personal drafts in your own folder. An administrator can separately authorize a read-only folder for team policies, templates and product documents. Before rolling it out, use two test accounts to check what each account can see.

[![Personal folders: illustration above, test-account screenshot below.](/assets/weixin-bridge-field-guide/display/personal-files.jpg)](/assets/weixin-bridge-field-guide/personal-files.jpg)

*Personal folders: illustration above, test-account screenshot below.*

## Using it alone: switch lines and carry on

On first use, follow the desktop setup guide and start the service. In the AI chat, choose a personal WeChat line, scan to authorize it on your phone, and return to WeChat to say “你好”. The desktop configuration before scanning takes the most effort.

One WeChat account can connect to multiple authorized chats. Send “线路” and choose by number, such as “选 2” for line 2. Use “工作台” to see registered conversations and your personal files.

I suggest naming the lines after the work itself, such as Writing, Document Review or Software Development. In a few weeks you are more likely to remember where you revised the draft than which model you selected.

[![Workbench: three example lines, with Product Review selected.](/assets/weixin-bridge-field-guide/display/workspace-lines.jpg)](/assets/weixin-bridge-field-guide/workspace-lines.jpg)

*Workbench: three example lines, with Product Review selected.*

## Collaboration rooms: use “@协作” to divide work among AI assistants

Weixin Bridge can register several personal assistants in one collaboration room. Use “@所有” for separate views, mention one assistant for a single answer, or send “@协作” for a combined response.

Try sending the same question twice. First ask “@所有 这份新品发布稿有什么问题？每位只挑一处” (Everyone: what’s wrong with this product announcement? Pick one issue each). Then ask “@协作 @编辑助手 @核查助手 请分别检查表达和事实，合并成一份修改清单，保留有分歧的地方” (Collaborate: editor and fact-checker, check wording and facts separately, then combine your changes into one list and preserve disagreements). Use the assistant names actually registered in your room.

The first approach surfaces different views. The second is better suited to producing a deliverable. I prefer a consolidated revision list that makes disagreements visible. For a simple question, asking one assistant also avoids repeated calls.

Collaboration rooms are separate rooms in ClawBot. An existing native WeChat group cannot be used directly as one. A mention determines who answers, while the other room members can still see the conversation.

[![Collaboration room with example names for the test members and assistants.](/assets/weixin-bridge-field-guide/display/collaboration-room.jpg)](/assets/weixin-bridge-field-guide/collaboration-room.jpg)

*Collaboration room with example names for the test members and assistants.*

### See which assistants can help

Send “AI能力” in the room to see which assistants are available and which tools and models they use. The screenshot lists four assistants and their models first, then shows capabilities such as image recognition, spreadsheet analysis, returning files and group prompts.

[![WeChat recording: the assistants and capabilities in the current room.](/assets/weixin-bridge-field-guide/display/assistant-capabilities.png)](/assets/weixin-bridge-field-guide/assistant-capabilities.png)

*WeChat recording: the assistants and capabilities in the current room.*

Send “AI能力详情” for examples and command formats. Available capabilities depend on the connected models and tools.

### Who is doing what after collaboration starts?

When you request “@协作”, WeChat first displays the division of work. In this example, Xiaoqiao coordinated and synthesized, Zhuzhu proposed a plan, Xiake AI checked risks and assumptions, and Yan Xiaom independently checked facts and figures and offered an alternative.

[![WeChat recording: work assignments above and the results of the status command below.](/assets/weixin-bridge-field-guide/display/collaboration-status.png)](/assets/weixin-bridge-field-guide/collaboration-status.png)

*WeChat recording: work assignments above and the results of the status command below.*

Send “协作状态” (Collaboration Status) to check progress. In the example, the risk check had been submitted, the proposal was in progress, and the fact check was still queued. Xiaoqiao was still collecting input before the final synthesis.

**Collaboration recording: how a draft reached its final form**

### Ride-hailing orders rose nationwide. Should a Nanjing branch add vehicles?

In preparing a ride-hailing report, one reviewer saw serious excess capacity. Another pointed out that three national monthly figures were insufficient to determine whether a particular Nanjing branch was short of vehicles.

The check found a detail that could change the conclusion. Nanjing’s published gross figures included the platform’s commission. If a driver supplies their actual payout, deducting that commission again understates income.

The final article gave branches four things to look for: stable rental renewals, payments coming in normally, profit per vehicle, and records of orders lost because no vehicle was available. The calculator also specified using a factor of 1 for actual payouts.

[![Final ride-hailing report displayed in a 390-pixel-wide browser.](/assets/weixin-bridge-field-guide/display/collaboration-result.jpg)](/assets/weixin-bridge-field-guide/collaboration-result.jpg)

*Final ride-hailing report displayed in a 390-pixel-wide browser.*

This account was assembled from the public discussion. The image shows the final article rather than a reconstruction of the chat interface.

## How to build a small AI team

Connect two personal chats on the computer. Then open a new chat, choose “群聊线路” (Group Line), enter the room name and choose the owner’s WeChat account. Send “线路” on your phone and enter the room by number.

In the room, send “登记我的AI” (Register My AI). If the editor is the first entry, send “登记我的AI 1 编辑助手”, then “确认登记AI”. Repeat for the fact-checker. Where approval is required, the owner sends “待审批AI” and follows the prompts. Finally, send “成员” to verify the roster.

“@协作” requires the desktop queue for the room to be connected. Send “协作状态” to see assignments and progress. Teams already using CodeFlowMu can switch to the relevant line and send “任务列表” or “工作台” to continue project work within their permissions.

## Bring AI into WeChat so teammates can work from their phones

A branch colleague may want a to-do list from the day’s follow-up notes. Operations may need to check a report. A manager may need a one-page briefing before a meeting. They can open their own WeChat accounts and ask the AI assistants made available by the team.

One person can handle the desktop setup and maintenance. Authorized teammates can choose the right line on a phone and get started. For joint work, they can use a collaboration room, ask several assistants to handle different parts and read the summary afterward.

### Which AI services can a team share?

Weixin Bridge lets members use assistants the team is authorized to share without exchanging passwords or API keys. Subscription access, billing and allowances depend on the provider’s plan and terms. The bridge does not add subscription seats or model quota.

## Jipage (即页): work forms inside WeChat

When collecting information in chat, following up on missing fields often takes the most time. Jipage lets the requester define what to collect. The person filling it in opens a page in WeChat, checks the entries and submits them.

For example, in a conversation with Jipage enabled, ask for an event registration form with nickname, session, equipment needs and notes. After submitting, participants should be able to see the saved record and add another.

For a one-time check, use a prefilled confirmation page. For ongoing entry, use a register with list and detail views. If an image or document has already been read, prefill the form and keep the human confirmation step.

I like this because it gives later work consistent inputs. First check that the phone can reach the page service. A successful submission confirms that Jipage saved the form. Formal approval or entry into another system still depends on what the business system reports.

### After changing “First Draft” to “Revised Draft”

[![Before submission: the project name is Weixin Bridge Trial, First Draft.](/assets/weixin-bridge-field-guide/display/jipage-before.png)](/assets/weixin-bridge-field-guide/jipage-before.png)

*Before submission: the project name is Weixin Bridge Trial, First Draft.*

[![After submission: the confirmation page shows Weixin Bridge Trial, Revised Draft.](/assets/weixin-bridge-field-guide/display/jipage-after.png)](/assets/weixin-bridge-field-guide/jipage-after.png)

*After submission: the confirmation page shows Weixin Bridge Trial, Revised Draft.*

**View the original Jipage overview**

[![Jipage feature illustration and screenshots before and after submission.](/assets/weixin-bridge-field-guide/display/jipage-overview.jpg)](/assets/weixin-bridge-field-guide/jipage-overview.jpg)

*Jipage feature illustration and screenshots before and after submission.*

## Business register: how to enter one transaction in WeChat

A customer orders two services with different quantities, unit prices and supporting photos. On the phone, enter customer information once, put each item on its own row, and attach photos to the relevant line.

### Receive the registration form in WeChat

Open the Business Register link sent by Weixin Bridge to reach the form. The message lists the material to prepare.

The form instructions also suggest a follow-up: after saving, return to the same chat and send “看结果” (Show Results) to have the assistant summarize the entries in an Excel register.

The screenshots below come from the phone and link to the enlarged originals. The example link’s access code is hidden.

[![WeChat: the Business Register link and notes on what to enter.](/assets/weixin-bridge-field-guide/display/business-form-message.png)](/assets/weixin-bridge-field-guide/business-form-message.png)

*WeChat: the Business Register link and notes on what to enter.*

### Enter the basic information and add line items

Enter the registration date, customer name and phone number, then choose the type and status. The link at the top opens the list of earlier records.

[![Top of the form: customer information and status.](/assets/weixin-bridge-field-guide/display/business-form-header.png)](/assets/weixin-bridge-field-guide/business-form-header.png)

*Top of the form: customer information and status.*

[![Bottom of the form: add items, enter notes and save.](/assets/weixin-bridge-field-guide/display/business-form-lines.png)](/assets/weixin-bridge-field-guide/business-form-lines.png)

*Bottom of the form: add items, enter notes and save.*

### Use one row for each item

Select “新增一行” (Add a Row) and enter the item, specification, quantity and unit price. The form calculates the amount for each row and the total. Each row can carry up to three photos or files. Add a description and notes, review the record, then choose “保存记录” (Save Record).

**Where else might the same form fit?**

For vehicle repair intake, list parts and labor on separate lines and attach fault photos to the relevant item. For purchasing, separate specifications by row and attach the corresponding quote. When you audit a charge later, the supporting document is where you need it.

## Forwarding: open work forms from outside the office

If the computer is at the office and the person completing the form is at an event, how does their phone reach the page over mobile data? That is what Weixin Bridge’s forwarding settings are for.

Forwarding gives the phone an HTTPS entry point and sends the request to the computer running Weixin Bridge’s mobile page service. A worker opens an authorized link, while the administrator configures access on the desktop.

**Free temporary forwarding**

For a first trial or a short demonstration, use a test form to check filling, submission and record viewing. You do not need your own domain, and the temporary address can change.

**Self-hosted forwarding**

For teams that use registers over time, an administrator can maintain a server, a fixed HTTPS domain and its certificate.

### How does an administrator set it up?

In the desktop AI conversation, ask “打开微信桥设置” (Open Weixin Bridge Settings), then choose a forwarding option in the local browser. Set up the server and domain according to the deployment guide before using self-hosted forwarding. The settings page stays on the desktop.

After switching, test with a new form. Turn off Wi-Fi on the phone, open the link, submit a test record and verify it in the register. Old links do not automatically move to the new address. Finish any outstanding forms first.

A fixed domain provides a stable address. The computer and services still have to stay online, and the page’s authorization and expiry still apply.

## Weixin Bridge × CodeFlowMu: a tailored integration

### What is CodeFlowMu?

**We describe CodeFlowMu as a system for building digital employees.**

Organizations can define roles, responsibilities, tools, permissions, procedures, deliverables and acceptance criteria, then assemble a digital workforce for their own processes.

[![CodeFlowMu v3.1.26 task window. Open the full-size screenshot to see the WeChat controls.](/assets/weixin-bridge-field-guide/display/codeflowmu-full.png)](/assets/weixin-bridge-field-guide/codeflowmu-full.png)

*CodeFlowMu v3.1.26 task window. Open the full-size screenshot to see the WeChat controls.*

**Enlarged detail: the WeChat panel at the top right**

[![Select an account, add a binding, view the latest turn, or refresh the list.](/assets/weixin-bridge-field-guide/display/codeflowmu-panel-detail.png)](/assets/weixin-bridge-field-guide/codeflowmu-panel-detail.png)

*Select an account, add a binding, view the latest turn, or refresh the list.*

### Build the team in CodeFlowMu and assign work in WeChat

**CodeFlowMu builds the digital workforce. Weixin Bridge brings it into WeChat.**

## Project and setup guides

[Weixin Bridge project](https://github.com/joinwell52-AI/weixin-bridge)

[Quick installation and connection](https://github.com/joinwell52-AI/weixin-bridge#快速安装与连接)

[Mobile forms and forwarding](https://github.com/joinwell52-AI/weixin-bridge/blob/HEAD/docs/mobile-pages.md)

[CodeFlowMu task integration guide](https://github.com/joinwell52-AI/weixin-bridge/blob/HEAD/docs/codeflowmu-host.md)

Updated December 18, 2026. Interface screenshots are from actual use, with test data in some examples. The cover and illustrations in the composite images were AI-generated.

<style>
.wxbr-field-guide .vp-doc p:has(> a > img), .wxbr-field-guide .vp-doc p:has(> img) {
  margin: 1.5rem auto .55rem;
  text-align: center;
}
.wxbr-field-guide .vp-doc p:has(> a > img) + p:has(> em:only-child) {
  margin: 0 auto 1.6rem;
  text-align: center;
  font-size: .87rem;
  color: var(--vp-c-text-2);
}
.wxbr-field-guide .vp-doc img {
  display: inline-block;
  max-width: 100%;
  height: auto;
  border-radius: 10px;
  outline: 1px solid var(--vp-c-divider);
}
.wxbr-field-guide .vp-doc p > img[src*="/assets/covers/"] {
  width: min(100%, 760px);
}
</style>
