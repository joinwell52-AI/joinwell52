---
title: "微信桥值得用吗？把电脑上的 AI 接进微信，最实用的三个理由"
description: "从一次扫码授权和跨设备续聊开始，实录微信桥的个人文件、AI 协作房间、手机表单，以及码流 CodeFlowMu 的任务接入。"
cover: "/assets/covers/2026-12-18-weixin-bridge-field-guide.png"
date: "2026-12-18"
published_date: "2026-12-18"
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
edition: "research-center"
language: "zh-CN"
lifecycle: "Published"
publication_authorized: true
pageClass: "wxbr-field-guide"
lang: "zh-CN"
---

# 微信桥值得用吗？把电脑上的 AI 接进微信，最实用的三个理由

[English](/en/research/2026-12-18-weixin-bridge-field-guide)

![微信桥产品评测 · AI 题图](/assets/covers/2026-12-18-weixin-bridge-field-guide.png)

1. **在微信里，接着和电脑上的 AI 聊**

   电脑上写到一半的报告，出门后打开手机微信，选回原来的对话，接着改，不用从头交代背景。
2. **手机和电脑，共用一个个人文件夹**

   微信收到的资料可以存进电脑上的个人文件夹。出门要用时，打开微信里的「我的文件」，就能查看或下载。
3. **一人配置，多人共享**

   由专人统一安装、配置和维护微信桥，团队成员获得授权后，用自己的微信就能使用共享的 AI 助手，省去各自安装和维护的麻烦。

## 怎样把电脑里的这段对话接到微信？

下面分别演示新账号扫码和已有在线账号的连接过程。

还没装微信桥？先按[项目安装说明 ↗](https://github.com/joinwell52-AI/weixin-bridge#快速安装与连接)，把 `weixin-bridge-mcp` 添加到 Codex 的 MCP 配置并重新加载。下面从工具已经可用的状态开始。

### 第一步　在想继续的对话里发起连接

第一次接入微信，或想添加新账号，请看下面的扫码示例。如果要用的账号已经在线，可以直接跳到[已有账号](#existing-account)。

### 新账号｜发起连接，扫码确认

在「我的笔记」对话里输入「连接到微信，新的个人」。AI 给出「打开微信扫码授权页面」的入口，等待手机授权。

[![在同一段 AI 对话中，从「我的笔记」到创建个人微信连接，等待扫码授权](/assets/weixin-bridge-field-guide/display/connect-from-thread.png)](/assets/weixin-bridge-field-guide/connect-from-thread.png)

*电脑端实录 · 从「我的笔记」到发起个人微信连接，点击图片可放大*

在电脑上打开授权页面，用要接入的微信扫一扫，再在手机上确认。请扫描自己电脑上的二维码。

[![新账号的扫码页实录 · 示例码请勿扫描](/assets/weixin-bridge-field-guide/display/authorize-qr.png)](/assets/weixin-bridge-field-guide/authorize-qr.png)

*新账号的扫码页实录 · 示例码请勿扫描*

### 已有账号｜选择在线微信和聊天线路 {#existing-account}

在目标对话里输入「连接到微信」。这次，AI 列出了 3 个已在线的微信账号。要用的账号已经在线，授权仍有效，就不用重新扫码。

核对账号称呼和状态，再告诉 AI 要用哪条线路、哪个账号。图中选择的是「个人线路，用老朱同志」。实际操作时，换成列表里自己的账号称呼即可。

[![电脑端列出三个在线微信账号，用户选择个人线路及对应账号](/assets/weixin-bridge-field-guide/display/select-online-account.png)](/assets/weixin-bridge-field-guide/select-online-account.png)

*电脑端实录 · 选择已有在线账号，指定个人线路*

### 第二步　确认当前聊天已登记

完成授权或选好已有账号后，按提示完成个人线路登记。核对显示的账号、聊天和状态。下图显示「当前 Codex 聊天」和「已注册 / 在线」。

[![电脑端 · 确认个人聊天线路在线](/assets/weixin-bridge-field-guide/display/registered-line.png)](/assets/weixin-bridge-field-guide/registered-line.png)

*电脑端 · 确认个人聊天线路在线*

如果扫码页写着「当前窗口按需收发」，扫码只完成了账号授权。需要自动回复时，还要在电脑端接通支持续聊的对话线路，并保持相应服务运行。

### 第三步　在微信里发「线路」，选回原对话

打开刚授权的微信桥会话（ClawBot）。首次连接可以先发「你好」完成欢迎提示。已有多条线路时，先发「线路」，看哪一行标了「当前」。

另一组已授权账号的演示中，原来选中的是第 2 项「电子表格」。要回到第 4 项「日常动态」，就在微信回复 `选4`。等到「已切换到」的提示，再发「你好」。你的列表顺序可能不同，按实际编号选择。

[![微信端 · 从「电子表格」切到「日常动态」](/assets/weixin-bridge-field-guide/display/switch-line.png)](/assets/weixin-bridge-field-guide/switch-line.png)

*微信端 · 从「电子表格」切到「日常动态」*

### 第四步　两端对照，确认消息往返成功

电脑上的「日常动态」对话出现了回复，微信里也收到了相同的内容。看到「小桥正在处理」时还要再等一下，等到完整答复出现，才算验证了这次往返。

[![电脑端 · 原对话生成了回复](/assets/weixin-bridge-field-guide/display/desktop-reply.png)](/assets/weixin-bridge-field-guide/desktop-reply.png)

*电脑端 · 原对话生成了回复*

[![微信端 · 同一条线路返回完整答复](/assets/weixin-bridge-field-guide/display/wechat-reply.png)](/assets/weixin-bridge-field-guide/wechat-reply.png)

*微信端 · 同一条线路返回完整答复*

想验证上下文也跟过来了，可以先在电脑上写一段开头，再用微信发「把刚才的开头改成两句话」。如果回复去了别的对话，先查「线路」并重新选中。若完全没有回复，再检查电脑是否休眠、服务是否在线、目标聊天是否完成登记。

以上为两种连接情形的实际界面节选。请只扫描自己电脑上生成的授权二维码。图中「选4」演示的是复用账号后的线路切换。

### 微信桥使用说明｜常用口令速查

接通后，在微信桥会话里直接发送引号里的文字即可。例如，想知道谁在这个房间里，发「成员」就能查看成员名单，在群聊中还能看到 AI 助手。

[![微信桥使用说明，包含常用入口、切换线路、群聊提问、群里看图和读文件、新建群聊](/assets/weixin-bridge-field-guide/display/command-guide.png)](/assets/weixin-bridge-field-guide/command-guide.png)

*微信端实录 · 微信桥使用说明，点击图片可放大*

**第一次用，可以先试这几句**

找资料　发「工作台」查看对话和文件，发「我的文件」打开个人文件夹。

换对话　发「线路」查看列表，再按编号选择。例如「选 1」会切到第一条线路。

问助手　发「AI能力」查看当前线路支持的功能。在群聊里，用「@小桥」点名提问，用「@所有」听各自的意见，用「@协作」收一份汇总。

读附件　按图中提示，在群里发出附件后 5 分钟内，发送「@小桥 看图片」或「@小桥 读文件」。更多群聊用法可发「群聊帮助」查看。

## 一台电脑，既当 AI 工作站，也当服务器

微信桥（Weixin Bridge，简称 WXBR）把微信接到电脑上已经配置好的 AI 工具，例如 Codex 和 Cursor。电脑上有几项工作同时进行，手机就能按名称选择要接着聊的那一项。

这解决了一个常见的麻烦。电脑上的助手已经读过资料、改过三轮初稿。人离开电脑后，打开微信选回原对话，发一句“保留第三版的结论，把开头压到100字”，就能接着做。省掉的是找文件、传文件、重讲背景这几步。

配置好多账号和手机页面服务后，一台电脑还可以为多位获授权的使用者提供连接、文件和页面服务。代价也很明确。电脑休眠、网络断开或对应的 AI 会话停止，依赖这些服务的工作就可能中断。接入云端模型时，数据仍按相应服务的规则处理。

## 个人文件夹｜共用一台电脑，各自管理资料

一个容易被低估的功能，是每个绑定账号都有自己的「我的文件」入口。对经常在微信里接收文档的人，这可能比多接一个模型更实用。

收到一份以后还要用的资料，把附件发到个人线路，再说「保存到我的文件」。下次发「我的文件」，就可以预览、重命名或下载。一次上传多份文件，也能在上传前分别改名。

个人草稿放在自己的文件夹。对于团队共用的制度、模板和产品说明，管理员可以另外授权只读文件夹，成员按权限查看和下载。团队上线前，建议用两个测试账号互相核对文件可见范围。

[![个人文件夹 · 上半幅为示意图，下半幅为测试账号截图](/assets/weixin-bridge-field-guide/display/personal-files.jpg)](/assets/weixin-bridge-field-guide/personal-files.jpg)

*个人文件夹 · 上半幅为示意图，下半幅为测试账号截图*

## 个人体验｜切换线路，接着聊

首次使用，要在电脑端按项目安装说明接入微信桥，启动服务，在 AI 对话里选择连接微信和「个人线路」，用手机扫码确认，再回到微信发「你好」。扫码之前的电脑配置，是整套产品上手最费心的部分。

同一个微信可以接入多个已授权的对话。发「线路」，按列表回复「选 2」，就能进入第二条线路。序号跟着实际列表走。发「工作台」能查看已登记的对话和个人文件入口。

我的建议是按工作内容命名，比如「写作」「资料核对」「软件开发」。几周之后，你更容易想起上次在哪里改稿，未必记得当时选了哪个模型。

[![工作台 · 三条示例线路，当前选中「产品评测」](/assets/weixin-bridge-field-guide/display/workspace-lines.jpg)](/assets/weixin-bridge-field-guide/workspace-lines.jpg)

*工作台 · 三条示例线路，当前选中「产品评测」*

## 群聊体验｜用「@协作」让多个 AI 分工合作

微信桥允许把不同的个人助手登记进同一个协作房间。想听各自的看法，用「@所有」。只需要一位回答，直接点名。想拿到一份综合意见，用「@协作」。

试试把同一个问题发两次。第一次发「@所有 这份新品发布稿有什么问题？每位只挑一处」。第二次发「@协作 @编辑助手 @核查助手 请分别检查表达和事实，合并成一份修改清单，保留有分歧的地方」。助手名称以实际登记为准。

第一种适合找不同意见，第二种更适合交付。多人一起工作时，我更愿意读一份标明分歧的修改清单。简单问题只点名一位，也能减少重复调用。

要注意两点。群聊通过 ClawBot 中的独立房间实现，不能直接把现有原生微信群当成协作房间。群里点名只决定谁回答，房间里的其他成员也能看到内容。

[![协作房间 · 测试成员与助手使用示例名称](/assets/weixin-bridge-field-guide/display/collaboration-room.jpg)](/assets/weixin-bridge-field-guide/collaboration-room.jpg)

*协作房间 · 测试成员与助手使用示例名称*

### 在微信里看看，哪些 AI 能帮上忙

在协作房间里发「AI能力」，就能看到群里有哪些助手、各自接入了什么工具和模型。下图中，四位助手的名字和模型列在最上方，往下还能看到图片识别、表格分析、文件回传等功能，以及群聊提问方式。

[![微信端发送 AI能力 后，显示四位助手、对应的宿主与模型、AI 功能、微信桥功能和群聊用法](/assets/weixin-bridge-field-guide/display/assistant-capabilities.png)](/assets/weixin-bridge-field-guide/assistant-capabilities.png)

*微信端实录 · 发送「AI能力」查看当前房间的助手和功能*

想知道具体怎么问，再发「AI能力详情」，就能查看示例和指令格式。实际可用的功能取决于当前接入的模型和工具。

### 发起协作后，谁在做什么？

用「@协作」提出任务，微信里会先显示分工。这次由小桥主持并汇总，朱朱助手提出方案，侠客ai检查风险和前提，严小M独立核对事实与数字，并给出备选方案。

[![微信协作开始时列出四位助手的分工，发送协作状态后显示处理中、已提交和队列等待](/assets/weixin-bridge-field-guide/display/collaboration-status.png)](/assets/weixin-bridge-field-guide/collaboration-status.png)

*微信端实录 · 上方是任务分工，下方是发送「协作状态」后看到的进度*

想知道进展，发一句「协作状态」就行。截图里，风险检查已提交，方案还在处理中，事实核对仍在排队。此时小桥还在征询意见，最终汇总要稍后再看。

**协作实录　/　一篇稿子怎样定下来**

### 全国订单回升，南京就该加车吗？

做网约车报告时，有一份意见认为运力严重过剩，另一份提醒我们，三个全国月度数字还不足以判断南京一家门店是否缺车。

核对时还发现一个会改变结论的细节。南京公布的流水包含平台抽成。若司机提供的却是到账金额，再扣一遍抽成就会低估收入。

最后，文章给门店留下四个判断条件——续租稳定、回款正常、单车盈利，还有因缺车而丢单的记录。计算器也写明，用到账金额时把系数设为 1。

[![协作成品 · 网约车报告在 390 像素宽的浏览器中的实际页面](/assets/weixin-bridge-field-guide/display/collaboration-result.jpg)](/assets/weixin-bridge-field-guide/collaboration-result.jpg)

*协作成品 · 网约车报告在 390 像素宽的浏览器中的实际页面*

过程据公开讨论整理。右图或下图展示最终文章，未复刻聊天界面。

## 怎么建一支小型 AI 团队？

先在电脑上分别接入两个个人对话，再新开一个对话，选择「群聊线路」，填写群名并选择群主微信。手机发「线路」，按序号进入房间。

在房间里发「登记我的AI」。如果编辑助手是列表第一项，就发「登记我的AI 1 编辑助手」，然后发「确认登记AI」。按同样步骤登记核查助手。需要审批时，群主发「待审批AI」，按提示批准。最后用「成员」核对。

「@协作」需要接通群聊桌面队列。发「协作状态」可以看分工和进展。已经使用 CodeFlowMu 的团队，还可以切到相应线路，发送「任务列表」或「工作台」，在授权范围内继续办理项目任务。

## 把 AI 接入微信，人人都能在手机上用 AI

门店同事想把当天的回访记录整理成待办，运营人员想核对报表，负责人想在开会前看一页摘要。大家打开自己的微信，就能向团队已开放的 AI 助手提出需求。

电脑端的安装、配置和日常维护可以交给专人负责。其他成员获得授权后，在手机上选好对应的线路就能开始工作。需要一起商量时，还可以进入协作房间，请几位助手分头处理，再看汇总。

### 团队可以共享哪些 AI 服务？

微信桥让成员使用团队获准开放的助手，无需相互传递登录密码或 API 密钥。谁能使用同一份订阅、费用记在哪个账号、可用额度有多少，取决于服务商的套餐和授权。接入微信桥不会自动增加订阅席位或模型额度。

## 即页｜工作表单，更多可能

在聊天里收集信息，最花时间的往往是追问缺项。即页让发起人先定好要收什么，填写人点开微信里的页面，核对后再提交。

例如，在开通即页的对话里发：“请生成一份活动报名登记册，包含昵称、参加场次、是否需要设备和备注。提交后可以查看记录，再新增一条。”

只核对一次信息，可以用预填确认页。需要持续录入，就用带列表和详情的登记册。若前一步已经识别了图片或文档，还可以要求先预填，保留人工确认。

我看好这个功能，因为它让后续工作有一致的输入。使用前要确认手机能访问页面服务。登记成功只说明即页保存了提交，涉及正式审批或入库时，还要看对应业务系统的结果。

### 把「初稿」改为「修订稿」之后

[![提交前 · 项目名为「微信桥体验初稿」](/assets/weixin-bridge-field-guide/display/jipage-before.png)](/assets/weixin-bridge-field-guide/jipage-before.png)

*提交前 · 项目名为「微信桥体验初稿」*

[![提交后 · 确认页面显示「微信桥体验修订稿」](/assets/weixin-bridge-field-guide/display/jipage-after.png)](/assets/weixin-bridge-field-guide/jipage-after.png)

*提交后 · 确认页面显示「微信桥体验修订稿」*

**查看原版即页长图**

[![即页 · 功能示意与提交前后截图合辑](/assets/weixin-bridge-field-guide/display/jipage-overview.jpg)](/assets/weixin-bridge-field-guide/jipage-overview.jpg)

*即页 · 功能示意与提交前后截图合辑*

## 业务登记表｜一笔业务，在微信里怎么填？

同一位客户办了两项业务，数量、单价各不相同，还要附上现场照片。用手机登记时，客户信息只填一次，每个项目各占一行，照片也能跟着对应的明细走。

### 在微信里收到登记表

点开微信桥发来的「业务登记表」链接，就能进入填写页面。消息里同时列出了要准备的资料，方便填表前核对。

这份表单的说明里还留了一句提示：提交后，回到原会话发「看结果」，请助手把登记内容汇总成 Excel 台账。

下方展示的是手机实录，图片可点开放大。示例链接的访问码已隐藏。

[![微信会话 · 业务登记表入口和填写说明](/assets/weixin-bridge-field-guide/display/business-form-message.png)](/assets/weixin-bridge-field-guide/business-form-message.png)

*微信会话 · 业务登记表入口和填写说明*

### 先填基本信息，再逐项录入明细

打开表单，先填写登记日期、客户姓名和联系电话，再选择业务类型和办理状态。要查之前的业务，可以从页面顶部进入「查看记录列表」。

[![表单上半页 · 登记客户信息和办理状态](/assets/weixin-bridge-field-guide/display/business-form-header.png)](/assets/weixin-bridge-field-guide/business-form-header.png)

*表单上半页 · 登记客户信息和办理状态*

[![表单下半页 · 增加明细、填写说明并保存](/assets/weixin-bridge-field-guide/display/business-form-lines.png)](/assets/weixin-bridge-field-guide/business-form-lines.png)

*表单下半页 · 增加明细、填写说明并保存*

### 有几项业务，就填几行

点「新增一行」，分别填写项目、规格、数量和单价。表单会按行计算金额，再汇总整笔业务的合计。每行最多可以附 3 个照片或文件。最后补上业务描述和备注，核对后点「保存记录」。

**同一张表，还能用在哪些工作里？**

维修接车时，按行列出配件和工时，把故障照片附在对应项目下。物料采购时，按规格分行填数量和单价，把报价单附在同一行。回头核账，看到一笔金额，就知道该查哪份凭据。

## 转发配置｜让手机在外面也能打开工作表单

电脑在办公室，填表的人却在会场。手机用移动网络点开微信里的链接，怎样找到电脑提供的页面？这就是微信桥里「转发配置」的用途。

转发服务为手机提供一个可以访问的 HTTPS 入口，把页面请求送到运行微信桥页面服务的电脑。日常填表的人点开获授权的链接即可，配置工作由电脑端的管理人员负责。

**免费临时转发**

适合初次体验或短期演示。无需自备域名，先用一张测试表单跑通填写、提交和查看记录。临时地址可能变化。

**自建转发**

适合长期使用登记册的团队。用自己的服务器和 HTTPS 域名提供固定入口，由管理员维护域名、证书和转发服务。

### 管理员怎样设置？

在电脑端的 AI 对话里输入「打开微信桥设置」，在本机浏览器里选择转发方式。使用自建转发前，先按部署说明配好服务器和域名。管理页面留在电脑端。

切换后，用新表单做一次实测。手机关闭 Wi-Fi，打开链接，提交一条测试记录，再回到登记册核对内容。旧链接不会自动改用新地址，切换前请先处理尚未完成的表单。

固定域名提供稳定的访问入口。电脑和相关服务仍需保持在线，页面的授权范围和有效期仍然适用。

## 微信桥 × 码流 CodeFlowMu｜深度定制整合

### 码流 CodeFlowMu 是什么？

**我们把码流 CodeFlowMu 称为一台「数字员工生产机」。**

企业可以根据业务需要，为AI配置岗位、职责、工具和权限，制定工作流程、交付要求和验收标准，组建自己的数字员工团队。

[![码流 CodeFlowMu V3.1.26 任务窗口，右上为微信账号选择、添加绑定和查看最近一轮的操作入口](/assets/weixin-bridge-field-guide/display/codeflowmu-full.png)](/assets/weixin-bridge-field-guide/codeflowmu-full.png)

*码流 CodeFlowMu V3.1.26 · 任务窗口全景，点击查看原图*

右上角「微信」面板 · 局部放大

[![微信面板，选择账号、添加绑定、查看最近一轮、刷新名单](/assets/weixin-bridge-field-guide/display/codeflowmu-panel-detail.png)](/assets/weixin-bridge-field-guide/codeflowmu-panel-detail.png)

### 在码流里组建团队，在微信里交办工作

**CodeFlowMu 负责打造数字员工，微信桥让数字员工走进微信。**

## 项目与使用指南

[微信桥项目主页 ↗](https://github.com/joinwell52-AI/weixin-bridge)

[快速安装与连接 ↗](https://github.com/joinwell52-AI/weixin-bridge#快速安装与连接)

[手机表单与转发配置 ↗](https://github.com/joinwell52-AI/weixin-bridge/blob/HEAD/docs/mobile-pages.md)

[CodeFlowMu 任务接入指南 ↗](https://github.com/joinwell52-AI/weixin-bridge/blob/HEAD/docs/codeflowmu-host.md)

2026 年 12 月 18 日更新。操作界面来自实录，部分使用测试数据。封面及合辑中的插画由 AI 生成。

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
