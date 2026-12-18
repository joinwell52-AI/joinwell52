---
title: "数字员工，需要哪些 MCP 工具？"
description: "从租车门店的 Windows 工位出发，介绍 MCP 的工作原理、十二种常见工具，以及 AI 怎样查询订单、确认信息和交接工作。"
cover: "/assets/covers/2026-12-18-digital-employee-mcp-tools.png"
date: "2026-12-18"
published_date: "2026-12-18"
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
edition: "research-center"
language: "zh-CN"
lifecycle: "Published"
publication_authorized: true
lang: "zh-CN"
---

# 数字员工，需要哪些 MCP 工具？

[English](/en/research/2026-12-18-digital-employee-mcp-tools) · 2026-12-18

![数字员工，需要哪些 MCP 工具？](/assets/covers/2026-12-18-digital-employee-mcp-tools.png)

*从一台 Windows 电脑说起，看 AI 怎样用上公司现有的软件*

给新同事配一台 Windows 电脑，开好账号，他就可以进业务软件查单、到共享目录找合同。换成数字员工，它也许能把查单的步骤讲得一清二楚，可如果查到哪一步都得你替它打开软件、抄出单号，这份活其实还在你手里。

MCP 的全称是 **Model Context Protocol，模型上下文协议**。它给 AI 工作台接入外部工具提供了一套共同约定。数据库、知识库、搜索服务都可以这样接，工具作者写好一套服务，多个兼容的工作台就能复用。从这么多 MCP 工具里挑哪几样？**我们的出发点是一台 Windows 电脑。先看数字员工靠什么操作现有软件，再看办完一件工作还缺什么。**[MCP 官方介绍](https://modelcontextprotocol.io/docs/getting-started/intro)

说起操作电脑，最容易想到桌面上那个软件窗口。同一项工作常常要换几个地方。原单在 Windows 客户端，今天的安排在网页后台，最后还得把结果写进同事明早要用的 Excel。老软件只有窗口可用，AI 就得会操作窗口。系统已经开放查询接口，按单号直接取记录也能办成事。对接班的人来说，要紧的是打开那份交班表时，里面已经有了从原单核实的结果。

## 给 AI 接上一个工具，究竟接上了什么？

人们常把“接入一项 MCP 服务”简称为“装个 MCP”。一项服务可以给 AI 好几种本事。拿文件服务来说，列出目录、读取文件、保存修改，就是三种可以分别调用的**工具**。服务还可以提供供工作台直接读取的**资源**，比如一份有固定地址的文档，也可以提供**提示模板**，比如一套可重复使用的核对要求。每个项目按用途提供其中几种。[MCP 架构说明](https://modelcontextprotocol.io/docs/learn/architecture)

一次调用里，模型、工作台和工具服务各有分工。工作台内置的 MCP 客户端先向服务取一份清单，里面写着工具叫什么、能做什么、需要哪些参数。模型根据任务选工具，工作台按当前权限发出请求，服务执行后把结果或错误送回来。在协议里，取清单叫 `tools/list`，调用叫 `tools/call`。这也解释了为什么电脑上明明装过一个工具，眼前这段对话却用不了它。要看工作台这次有没有连上、清单里有没有这项操作，以及当前账号有没有权限执行。[MCP 工具规范](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)

![一次 MCP 调用怎样经过 AI 工作台、工具服务和业务系统](/assets/digital-employee-mcp-tools-20261218/mcp-flow.zh.png)

如果公司已经有查询接口，原来的接口可以继续用。业务系统知道怎样按单号查记录，MCP 服务负责把这项操作介绍给不同的 AI 工作台，接收参数，再去调用原接口。相同的接法也容得下另一种做法，比如让工具打开网页、操作软件窗口。**MCP 统一的是工作台向工具提要求、取结果的方式。** 真正能查到什么、办成什么，取决于后面接着什么系统。[MCP 架构说明](https://modelcontextprotocol.io/docs/learn/architecture)

工具还能彼此配合。一个程序可以一边向工作台提供 MCP 服务，一边充当客户端去调用另一项服务。我们做的**微信桥**和**即页**就是一例。工作台向微信桥提出“发一张确认表”，微信桥便调用即页生成页面，把链接送回原来的微信会话。工作台只提了一次要求，做表和送达由两件工具各自完成。[微信桥与即页的接入说明](https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/mobile-pages.md)

## Claude、ChatGPT 和 Google Antigravity 是怎样用上电脑的？

**Anthropic** 有两个相隔一个月的发布日期。2024 年 10 月 22 日，Claude 的电脑操作能力开放公测。模型可以根据屏幕画面决定下一步，由开发者接入的工具去操作界面。11 月 25 日，Anthropic 才公布 MCP。前一次解决了 AI 怎样使用眼前的软件，后一次让工具有了跨工作台复用的接法。今天的 Claude Cowork 已经能结合使用连接器、浏览器和桌面应用。[电脑操作公测](https://www.anthropic.com/news/3-5-models-and-computer-use) · [MCP 发布公告](https://www.anthropic.com/news/model-context-protocol) · [Cowork 说明](https://support.claude.com/en/articles/14128542-let-claude-use-your-computer-in-cowork)

**OpenAI** 在 2025 年 1 月推出 Operator 预览版，让 AI 在自己的浏览器里访问网站、填写表单。5 月，开发者可以通过 Responses API 接入远程 MCP 服务。7 月推出的 ChatGPT agent 又有了一台能运行浏览器和终端的虚拟电脑。如今在支持电脑操作的 ChatGPT 桌面环境中，用户也可以授权它使用本机应用。同样一句“帮我打开这份文件”，要看文件是在 AI 的虚拟电脑里，还是在用户自己的电脑上。[Operator](https://openai.com/index/introducing-operator/) · [远程 MCP 支持](https://openai.com/index/new-tools-and-features-in-the-responses-api/) · [ChatGPT agent](https://openai.com/index/introducing-chatgpt-agent/) · [桌面端说明](https://learn.chatgpt.com/docs/computer-use)

**Google** 在 2025 年 5 月公布了 Gemini 开发工具包对 MCP 的支持，同年 11 月亮相的 Antigravity 已经能使用浏览器。至于它究竟用什么来操作网页，Google 的文档写得很具体。在 Antigravity 命令行版中，`/browser` 通过 **Chrome DevTools MCP** 操作本机 Chrome。个人账号的桌面应用则在逐步提供内置浏览器。[Gemini 开发工具包公告](https://developers.googleblog.com/google-ai-studio-native-code-generation-agentic-tools-upgrade/) · [Antigravity 首发公告](https://antigravity.google/blog/introducing-google-antigravity/) · [浏览器文档](https://antigravity.google/docs/browser/)

最近多出来的是操作**原生桌面应用**的能力。2026 年 12 月 3 日，TestingCatalog 在 Antigravity 的 Insiders 预览版里，实际用它操作了 Mac 自带的“提醒事项”。这次实测能确认的是该预览版在 Mac 上做到了什么。Google 的浏览器文档说明了 Chrome 用的是哪种 MCP，桌面预览所用的底层驱动仍待公开说明。Cua 官方另有把 Cua Driver 作为 MCP 服务接入 Antigravity 的配置说明，用户可以用它给工作台增加桌面操作能力。[预览版实测](https://www.testingcatalog.com/google-prepares-computer-use-for-antigravity-on-macos/) · [Cua Driver 接入说明](https://cua.ai/docs/cua-driver/guides/gemini)

### 想用其他模型，也可以继续使用 Codex

给数字员工选工作台时，还可以一并考虑模型的来源。我们开发的开源 **CodexMM（Codex 多模型启动器）** 能把 DeepSeek、豆包等第三方模型以及本地模型接进电脑上已经安装的 Codex，在原生面板中选择模型。模型根据任务决定下一步做什么，Codex 提供电脑操作、文件访问和工具接入能力，MCP 服务则提供具体的外部操作。

12 月 17 日，我们用 CodexMM 接入 DeepSeek V4.1 Flash，在 Windows 上实际导出并核对了 994 条车辆档案。该任务使用 Codex 自带的 Computer Use 操作网页。岗位如果还需要查询专用业务接口、编辑文件或通过微信收发任务，就可以根据工作需要继续接入相应 MCP 工具。[CodexMM 开源项目](https://github.com/joinwell52-AI/CodexMM) · [安装与办公实测](https://joinwell52-ai.github.io/joinwell52/zh/research/2026-12-17-codexmm-field-report)

## 去哪里找，拿什么来装？

找工具，可以先查 **MCP 官方目录**。它很像一份项目索引，条目里记着服务的登记名、发布者、版本和安装来源。常见的两类是 JavaScript 生态的 **npm** 包和 Python 生态的 **PyPI** 包。此外还有 .NET 的 **NuGet**、Rust 的 **Cargo**、可用 Docker 等容器工具运行的 **OCI 镜像**，以及兼容客户端能安装的 **MCPB 扩展包**。[MCP 官方目录](https://registry.modelcontextprotocol.io/) · [支持的包类型](https://modelcontextprotocol.io/registry/package-types)

也有工具根本不用下载。看到配置里写 `stdio`，通常是工作台在本机启动一个程序，通过它的标准输入和输出通信。看到项目给出远程 MCP 地址，通常是在工作台里填入地址，再按服务方要求授权，常见的传输方式叫 **Streamable HTTP**。所以看安装说明时，先找“本机运行”还是“远程连接”，再看需要什么系统和账号，会省事很多。[本机与远程服务](https://modelcontextprotocol.io/docs/learn/architecture) · [远程服务说明](https://modelcontextprotocol.io/registry/remote-servers)

## 给租车门店的 Windows 工位配工具

假设你在一家租车门店值晚班。车队编号 A17 的车按合同今晚六点还，明早九点又排给了下一位客人。快交班时，司机发来一条微信：“车我还要用，能续到周五下午五点吗？到时候我直接还到城西店。”

回一句“收到，我查一下”很容易。要答应这位司机，得先看原合同、明早的预订，还有能不能调来一辆同车型的车。给数字员工配工具，从它要查的这几样东西入手，顺序就清楚了。

先看值班电脑上那套 Windows 调度软件。假如门店查车只能进这个客户端，**CursorTouch Windows-MCP** 就是最直接的一件工具。数字员工可以用它打开调度窗口，在界面能识别的“车队编号”栏输入 A17，执行查询，再读返回的排车记录。人只需交代“查一下 A17 明早有没有安排”，不用先替它查好、截一张图，再请它解释。这是本文所说的 **Windows 电脑操作能力** 最直观的一种用法。[CursorTouch Windows-MCP](https://github.com/CursorTouch/Windows-MCP)

同样是操作桌面软件，还可以考虑 **Cua Driver**。它把窗口画面和按钮、输入框等控件信息交给 AI，再执行点击、输入和滚动。在 Windows 上，这些操作会用到 UI Automation 等系统能力。假如还车门店要从弹出的选择窗口里填写，AI 可以先读取其中的选项，选好城西店，再回到原表核对结果。[Cua Driver 工作原理](https://cua.ai/docs/cua-driver/concepts/how-cua-driver-works) · [工具清单](https://cua.ai/docs/cua-driver/reference/mcp-tools)

截至 2026 年 12 月 18 日，Cua Driver 官方列出的支持范围包括 Windows 10、11 和 Server、macOS 14 及以上，以及有部分限制的 Linux 桌面环境。它自带 MCP 服务，可以接到 Claude Code、Codex、Cursor 和 Antigravity 等工作台。在系统和应用支持的情况下，部分操作可以在后台窗口完成，值班员继续使用前台应用。具体到门店的调度软件，要实际查一张单、填一次表，才知道哪些步骤能在后台完成，哪些需要把窗口切到前面。[平台支持](https://cua.ai/docs/cua-driver/concepts/platform-support) · [安装与接入](https://cua.ai/docs/cua-driver/quickstart) · [工作台配置](https://cua.ai/docs/cua-driver/guides/connect-your-agent)

同一家门店，合同可能在网页后台，交班表则在共享目录。网页上有合同号筛选框，就用 **Playwright MCP** 按号查询、翻页。指定目录里存着交班表，就用 **Filesystem MCP** 找到它，读写获准访问的文件。如果是 Excel 表格中的单元格和公式，可以交给后面介绍的 OfficeCLI 处理。工作台本来就有相应的文件权限和读写能力，也可以直接用。租赁系统若开放了获准使用的接口，按合同号就能取得记录，还省去翻页。这些工具可以配合使用，用哪一件，取决于那一步要操作什么。[Playwright MCP](https://github.com/microsoft/playwright-mcp) · [Filesystem MCP](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md)

**最难交班的是一张空白的备车清单。** 真的没有空车，值班员要给合作车行打电话。城西店的查询转了半天没返回，就该先补查。CodeFlowMu 是我们正在开发的数字员工工作台，用于组织岗位任务、工具接入和工作记录。我们给它保留 Chrome DevTools MCP，是因为它能查看刚才的请求发出去没有、服务器回了什么错误。若同一个故障反复出现，开发同事还能用 GitHub MCP 找到问题单和对应的修复记录。修复合并以后，回到门店正在用的版本再查一遍，才知道今晚能否交班。[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · [GitHub MCP](https://github.com/github/github-mcp-server)

Windows-MCP、Playwright、Filesystem、Chrome DevTools 和 GitHub MCP 这五项，我们都装在了 CodeFlowMu 上。如果只给一名门店调度员开工，我会先让它独立查出一张真实的交车单，再把单号和时间写进交班表。走完这一趟，就能看出这个岗位究竟缺桌面操作、网页操作，还是文件读写。维护后台的技术同事，才会经常用到后面两件排障工具。

### 两份调车报价，便宜的究竟是哪一家？

假设要从合作车行调一台同车型的车，用三天。甲报每天 180 元，含取送。乙报每天 160 元，另收一次取送费 100 元。其余条件相同，两家都是含税价。按天看乙便宜 20 元，算三天却是甲 **540 元**、乙 **580 元**。多租两天，两家恰好都是 900 元。

这时最值得交给同事的是一张能改天数的 Excel。OfficeCLI 是编辑 Word、Excel 和 PowerPoint 的命令行工具，也自带 MCP 服务。让它把日租金、天数和一次性取送费分开填，再写好总价公式，下次多用一天，同事改一个格子就知道该选谁。[OfficeCLI 项目与 MCP 命令](https://github.com/iOfficeAI/OfficeCLI)

如果乙发来的是手机拍的报价单，支持看图的模型一般就能读，没必要为这一张照片另装识字软件。车队每月要处理一整批扫描的维修结算单，把零件名称、工时费和金额抽成表格，这才是 **PaddleOCR MCP** 值得单独接入的地方。至于明早究竟有没有车，算出总价以后，还得等合作方确认车源。[PaddleOCR MCP 中文说明](https://www.paddleocr.ai/latest/version3.x/integrations/mcp_server.html)

## 电脑上的软件能用了，我们为什么又做了四个工具？

把 Windows 客户端、浏览器和文件接进来，数字员工已经能查合同、做比价表。可同事是在微信里派的活，填错的还车时间要交给人改，登录二维码要拿手机扫。还有一种麻烦，电脑从头到尾都能操作，四张采购单也都填得对，合起来却超了同一笔预算。我们在不同工作里碰到这四个问题，各做了一件通用 MCP 工具。用了哪家业务软件、做的是租车还是别的生意，都不妨碍这些问题再次出现。

### 微信桥，把微信和 AI 连起来

微信桥把微信与电脑上的 AI 工作台连接起来。值班员可以直接在手机微信里给数字员工派活、补充资料、接收结果，也可以继续之前的对话。比如让数字员工查 A17，过一会儿才想起合同编号，还能在原来的微信会话里补发一句。

我们专门在真机上验过一条迟到的回复。同一个微信会话已经从 CodeFlowMu 切回 Codex，前一个任务的消息这时才送到。手机上，它仍然标着“任务 16”。对同时调度几台车的人来说，这个小小的 16 很要紧。等上一辆车的消息回来时，他很可能已经在问下一辆了。[微信桥真机验收记录](https://github.com/joinwell52-AI/weixin-bridge/blob/6a8b8e6b97d307e6b9d108ebdf646003ba883de6/docs/acceptance.md#L33-L35)

### 即页，让自然语言变成看得见的表格

即页让 AI 根据自然语言中的工作要求，按需生成看得见、可填写、可提交的表单或结果表。司机说的是“周五下午五点，城西店还车”，数字员工就能把这句话变成一张续租确认表，由微信桥送到手机，时间和门店各占一格。假如预填的时间成了 07:00，值班员改成 17:00，保留城西店，提交。数字员工读回来的就是改过的值。同一件工具还可以把多份报价排成一张结果表，方便人逐行核对。

在微信真机验收里，我们实际改过两个字段，并从原绑定读回了两项修改。在租车这件事上，核对表记下的是司机想怎样续租。门店同意、租赁系统更新了原合同，新的还车时间才生效。[即页](https://github.com/joinwell52-AI/instant-page-mcp) · [手机改表记录](https://github.com/joinwell52-AI/weixin-bridge/blob/6a8b8e6b97d307e6b9d108ebdf646003ba883de6/docs/acceptance.md#L79-L81)

### 自动扫码助手 AQR，把电脑和那部手机接起来

值班机上的电脑微信退出了登录，屏幕上留下一个二维码。桌面工具能打开登录页，接下来的动作却要在手机 App 里完成。AQR 针对的就是这种跨设备步骤，在支持的 Windows 环境里，通过 USB 连接一部已经授权的兼容安卓手机，按配置完成扫码。遇到需要账号本人确认的提示，仍由本人确认。

怎样知道这一步做成了？在项目的电脑微信示例里，要看到电脑端重新出现会话列表。交给下一班的是一台已经能工作的值班机，验收自然要验到电脑这一头。[AQR 项目与设备说明](https://github.com/joinwell52-AI/AQR-D)

### 界痕 BoundaryXP，让任务文本更容易计算和比较

界痕 BoundaryXP 的用途，是提高自然语言任务文本的可计算性与边界检查效率。它通过 7+1 方法，把任务里的要求和相互关系整理成带有原文依据、可以计算和比较的表示，以数学方法核对任务方案与约束之间的关系。遇到共享预算、设备占用、禁止动作或先后顺序等要求，就有了可以重复核对的计算依据。

换一件与续租无关的事。车队整备批了 5,000 元，轮胎报 1,800 元，保养报 1,600 元，内饰修复报 1,200 元，运输报 800 元。把任务文本中的资源上限和四个子任务的费用提取出来，如果它们共用同一笔预算，便可直接计算 **1,800 + 1,600 + 1,200 + 800 = 5,400 元，超出 400 元**。如果材料没交代运输费算在哪笔预算下，界痕就把这条缺失的信息指出来。通过同一套方法，数字员工可以检查各项任务要求及组合后的边界，并追溯计算依据。添预算还是改方案，负责人有了数再定。[界痕中文介绍](https://github.com/joinwell52-AI/BoundaryXP/blob/main/README.zh-CN.md)

回到 A17。晚班结束时，如果续租还在等审批，合作车行也只报了价，交班表上写两行就够了。

> A17 申请周五 17:00 还到城西店。原合同约定今晚 18:00 还车，续租待确认。
>
> 明早 9:00 的交车单，备车已有报价，车源待确认。

下一班拿到这两行，知道该翻哪张合同，也知道还要给合作车行打个电话。

![A17 从微信提出续租到交班，哪些信息已核对，哪些事项还待确认](/assets/digital-employee-mcp-tools-20261218/rental-handoff.zh.png)

## Windows 工位的 12 项通用工具速查表

给 Windows 工位选工具，可以照着每天要用的软件来查这张表。Windows-MCP、Playwright、Filesystem、Chrome DevTools 和 GitHub MCP 已装在我们的 CodeFlowMu 工作台。Cua Driver 提供了桌面操作的另一种选择，OfficeCLI 和 PaddleOCR 按文档工作量选用，最后四项是我们自研的通用 MCP。这十二项是岗位选配的候选工具。2026 年 12 月 18 日，我们在 MCP 官方目录核对了最后四项的登记和 npm 安装来源，分别为 `weixin-bridge-mcp`、`instant-page-mcp`、`aqr-mcp` 和 `boundaryxp-mcp`。[按发布者查官方目录](https://registry.modelcontextprotocol.io/?q=joinwell52-AI)

| 工具与项目入口 | 用在什么地方 | 租车门店举例 |
| --- | --- | --- |
| 1. [CursorTouch Windows-MCP](https://github.com/CursorTouch/Windows-MCP) | 操作 Windows 应用 | 打开调度窗口，按门店和车队编号查排车。 |
| 2. [Cua Driver](https://cua.ai/docs/cua-driver) · [安装说明](https://cua.ai/docs/cua-driver/quickstart) | 操作 Windows、macOS、Linux 桌面应用，支持 MCP | 读取调度窗口、选择还车门店并核对结果，支持的动作可在后台执行。 |
| 3. [Playwright MCP](https://github.com/microsoft/playwright-mcp) | 操作网页后台 | 按合同号查应还时间，翻到次日交车单。 |
| 4. [Filesystem MCP](https://github.com/modelcontextprotocol/servers/blob/main/src/filesystem/README.md) | 读写指定目录 | 找出交班表，把核过的清单存回原处。 |
| 5. [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) | 排查浏览器请求和报错 | 看备车查询是否返回，查明列表为何空白。 |
| 6. [GitHub MCP](https://github.com/github/github-mcp-server) | 查项目问题单和修复记录 | 跟进续租页故障，核对修复是否合并。 |
| 7. [OfficeCLI](https://github.com/iOfficeAI/OfficeCLI) | 编辑 Office 文件，支持 MCP | 把两家报价做成可改租期、可重算总价的 Excel。 |
| 8. [PaddleOCR MCP](https://www.paddleocr.ai/latest/version3.x/integrations/mcp_server.html) | 批量识别扫描件和表格 | 从维修结算单提取零件、工时和费用。 |
| 9. [微信桥 WXBR](https://github.com/joinwell52-AI/weixin-bridge) · [登记名 `weixin-bridge`](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Fweixin-bridge) | 在微信里派活、补材料、收回复 | 补发合同编号，保留回复对应的任务。 |
| 10. [即页 IPM](https://github.com/joinwell52-AI/instant-page-mcp) · [登记名 `instant-page-mcp`](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Finstant-page-mcp) | 生成可提交的表单或可核对的结果页 | 改还车时间、确认门店，提交后读回最终值。 |
| 11. [自动扫码助手 AQR](https://github.com/joinwell52-AI/AQR-D) · [登记名 `aqr`](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Faqr) | 用已授权的安卓设备衔接扫码 | 值班机扫码登录后，核对电脑端是否恢复会话列表。 |
| 12. [界痕 BoundaryXP（BXP）](https://github.com/joinwell52-AI/BoundaryXP/blob/main/README.zh-CN.md) · [登记名 `boundaryxp`](https://registry.modelcontextprotocol.io/?q=io.github.joinwell52-AI%2Fboundaryxp) | 将自然语言任务要求转成可计算、可比较的约束 | 把四项整备报价合计，与同一笔 5,000 元预算核对。 |

给数字员工配工位，可以先挑一项每天都要做的工作，让它从接到需求走到记录交付。看看它能否从正确的系统取得资料，能否把需要确认的事项交给相应的人，最后能否留下下一班用得上的工作记录。把这趟工作跑通，才能知道这个岗位真正需要哪些工具，再把方法沉淀为可复用的岗位工作包。

研究仓库：[joinwell52-AI/joinwell52](https://github.com/joinwell52-AI/joinwell52)
