---
title: "用 CodexMM 把第三方模型接入 Codex：从安装配置到两项办公实测"
description: "在 Windows 上用 CodexMM 接入 DeepSeek，实测交回一份核对过的车辆档案，并把一篇行业报道从定时采集推进到编辑审稿、扫码发表。"
cover: "/assets/covers/2026-12-17-codexmm-field-report.jpg"
date: "2026-12-17"
published_date: "2026-12-18"
column: "open-source-engineering"
category: "daily"
article_type: "experiment-report"
edition: "research-center"
language: "zh-CN"
lifecycle: "Published"
publication_authorized: true
lang: "zh-CN"
---

# 用 CodexMM 把第三方模型接入 Codex：从安装配置到两项办公实测

[English](/en/research/2026-12-17-codexmm-field-report) · [CodexMM 中文指南](<https://github.com/joinwell52-AI/CodexMM/blob/main/docs/guide.zh-CN.md>) · 2026 年 12 月 17 日，Windows 实测

![钴蓝色的数据表从电脑屏幕中展开](/assets/covers/2026-12-17-codexmm-field-report.jpg)

CodexMM（Codex 多模型启动器）是我们做的开源桌面启动器。它用独立配置打开电脑上已经安装的 Codex，把你接入的第三方模型和本地模型放进聊天框旁的模型菜单。你原来使用的 Codex 配置可以保留。

我们做它，起因是一个很实际的问题。国内能直接调用的模型已经不少了，如果选用国产模型，还能不能让 Codex 每天到点收集资料、操作浏览器、下载报表，再检查交回来的文件？

> **模型自己选，定时调度和电脑操作交给 Codex。** 我们用一款很实惠的国产模型 DeepSeek V4.1 Flash 跑了两项工作。一次从业务系统导出 994 条车辆记录，另一次从早间新闻采集做到编辑扫码、文章发表。两次操作网页都用到了 Codex 桌面端自带的 Computer Use，无需另装第三方 MCP 服务。

## 安装前，先准备这两样东西

**一台能打开 Codex 的电脑。** 本文用 Windows x64 和 CodexMM v0.3.10 演示。先按 [OpenAI 的 Windows 安装说明](https://developers.openai.com/codex/app/windows/)安装官方桌面应用，确认能打开 Codex 工作界面。CodexMM 安装包不含官方客户端。macOS 和 Linux 用户可看[预览版安装说明](https://github.com/joinwell52-AI/CodexMM/blob/main/docs/guide.zh-CN.md#三个平台一个版本号)，配置方式与下面的 Windows 截图不同。

**一个能用的模型来源。** 五种接入方式任选一种。跟着本文操作，只需在 [DeepSeek 开放平台](https://platform.deepseek.com/api_keys) 创建一个 API Key，并确认账户有可用额度。已经在本机运行 LM Studio 的读者，也可以直接看下方的本地模型接法。

如果模型服务、所需工具和目标网站都能直连，就无需为调用模型专门开启代理。CodexMM 不提供网络代理，桌面端的在线配置和第三方登录仍各自需要网络连接。

## 从下载安装到第一次调用工具

### 第一步　安装并打开 CodexMM

从 [GitHub Releases](https://github.com/joinwell52-AI/CodexMM/releases/latest) 下载 [Windows x64 安装包](https://github.com/joinwell52-AI/CodexMM/releases/latest/download/CodexMM-Launcher-Setup.exe)，运行安装程序。装好后双击桌面的 **CodexMM** 快捷方式。启动页列出了五种模型来源，先看你要使用的那一行即可。

![启动说明页 · 选一家配置就能开始。若跳过了此页，可从开始菜单打开「CodexMM → 启动说明」。](/assets/codexmm-field-report/report-zh-CN.png)

*启动说明页 · 选一家配置就能开始。若跳过了此页，可从开始菜单打开「CodexMM → 启动说明」。*

### 第二步　先接入 DeepSeek

点 DeepSeek 右侧的「配置」，把密钥填进「API Key」，点击「保存」。启动器会查询该账号的模型列表，检查通过后才更新配置。密钥保存在本机的明文配置文件中，请勿分享配置文件或带密钥的截图。

![模型设置 · 只使用 DeepSeek，填写这一个字段即可。保存配置和启动 Codex 是两个步骤。](/assets/codexmm-field-report/setup-deepseek-zh-CN.png)

*模型设置 · 只使用 DeepSeek，填写这一个字段即可。保存配置和启动 Codex 是两个步骤。*

### 第三步　在原生面板选模型

回到启动页点「进入 Codex」。打开新聊天，点输入框旁的模型名，在列表里选择 DeepSeek。我们这次选择的是 V4.1 Flash。如果刚添加了服务，旧窗口还在运行，请先保存工作，完全退出 CodexMM 再打开，让模型列表刷新。

![模型选择 · 在 Codex 原生面板展开模型菜单。可选模型取决于当前配置和账号权限。](/assets/codexmm-field-report/report-native-model-menu.png)

*模型选择 · 在 Codex 原生面板展开模型菜单。可选模型取决于当前配置和账号权限。*

### 第四步　用一个只读任务验收

保存成功，说明能查到模型列表。要知道模型能不能真正干活，可以新建一个空白项目文件夹，打开它，在聊天里发下面这句话。

> 请调用本地命令，查看当前工作目录。只告诉我文件夹名和顶层文件数量，不要新建、修改或删除文件。

展开聊天里的工具记录，看看有没有实际执行命令，再对照资源管理器里的文件夹名和文件数。这样一次就能检查两件事，模型能否正常回复，Codex 能否按它的请求调用工具。如果只收到一段操作教程，先检查当前模式是否启用了工具，以及是否有待确认的权限请求。

## 想换成豆包、Cursor、Gemini 或本地模型？

仍然从启动页点对应服务旁边的「配置」。下面是另外四种接法，各自需要的凭据不同。

**豆包（火山方舟）**　在[火山方舟](https://docs.volcengine.com/docs/ark/api-key?lang=zh)准备 API Key，再填一对 Access Key ID 和 Secret Access Key。前者用于调用模型，后两项用于查询账号已开通的型号。保存后在 Codex 的模型菜单里选择具体型号。

**Cursor Composer**　在 [Cursor 控制台](https://cursor.com/dashboard?tab=cloud-agents) 取得 Cursor API Key，填入对应配置。Windows 安装版首次使用时需要联网从 npm 下载配套 SDK。加载完成后，菜单会列出账号返回的 Composer 型号。

**Antigravity（Gemini 订阅）**　安装支持 ACP 的 [Antigravity CLI](https://antigravity.google/docs/getting-started/)，在本机用订阅账号登录。启动器检测到 CLI 后会显示路径，这条接入方式无需再填 Gemini API Key。若未检测到，可以在高级配置中用 `ANTIGRAVITY_CLI` 指定可执行文件的完整路径。

**LM Studio 本地模型**　加载聊天模型，开启 Local Server，把「Reachable at」显示的地址填入 CodexMM。只有启用认证时才填写 API Token。小模型只想对话就选「纯聊天」，要复现上面的命令测试，请选「工具」模式，并确认模型支持工具调用、上下文空间充足。

## 接入后，模型和 Codex 怎样分工？

**CodexMM 负责接入，模型负责判断，Codex 负责执行。** [本地网关](https://github.com/joinwell52-AI/CodexMM/blob/main/desktop-live.mjs)把请求送给选中的模型。模型提出工具调用，Codex 按当前权限执行，再把网页状态、文件内容或命令结果交给模型。使用云端模型时，任务文本和相关工具结果可能发给对应服务商，第一次试用建议先用非敏感材料。

比如，模型点了「导出」，网页可能还在生成文件。它能不能接着找到下载的表格、检查行数、把正确的副本交回来？这也是我们选择第一个实测任务的原因。

## 一项工作从交办到验收，会用到哪些能力？

### 在同一个面板交办、追加要求、切换模型

任务正在执行时，想起还要「保留原表，另存一份副本」，可以把这句话放进原生消息队列 **Queue**，等当前轮结束后继续处理。

也可以留在这条聊天里换模型。CodexMM 支持在深度求索、豆包、Cursor 和 Antigravity 之间交接任务目标、约束、进度和近期消息。交接摘录按聊天分别保存，可能遗漏细节。重要数字和最终稿最好让下一位接手的模型直接读文件。

### Codex 原生 Computer Use 如何操作 Windows 上的浏览器

**[Computer Use](https://developers.openai.com/codex/app/computer-use/)（电脑操作）是 Codex 桌面端自带的能力。** 这次在 Windows 上，我们直接用它查看浏览器标签页、识别表单、填写内容、点击按钮并检查操作结果，无需另装第三方 MCP 服务。

本地命令和文件工具负责另一半工作，例如核对下载的 Excel、整理原始资料、生成图表、检查 HTML 里的图片路径。下面两次实测都跨过了浏览器和本地文件这道界线。这次验证的范围是 Windows 上的浏览器操作和本地命令。

### 用 Codex 原生定时任务安排例行工作

每天都要做的事，可以交给 **Codex 原生定时任务**。把任务要求、执行时间和交付位置写清楚，结果就能回到创建它的聊天。本地任务运行时，电脑要保持唤醒，CodexMM 需要运行，联网采集还需要网络可用。

### 可选扩展：MCP 和 Skills

需要连接其他服务时，可以在 CodexMM 的独立配置里启用 **MCP 工具**。团队有固定的验收方法，还可以把步骤写成 **Skill（技能）**，供后续任务复用。

下面两个案例都使用 Codex 自带的工具。我们没有为这两项工作另外安装业务系统或公众号专用的 MCP 服务，也没有在执行中切换模型。

## 实测一 · 运营人员交办一份车辆档案

**实测模型**　DeepSeek V4.1 Flash

> **Codex 原生 Computer Use 导出表格，本地命令核对 994 条记录**
>
> 模型在浏览器里找到车辆档案，点击导出。文件下载后，它改用 Codex 的本地命令检查行数、复制工作簿并比对两个文件。

**工作要求：登录业务系统 → 导出车辆档案 → 检查表格 → 交回文件。**

10:49，AI 通过 Codex 的浏览器工具找到登录入口并检查表单。操作者授权登录，并指定要选择的单位。AI 随后通过浏览器工具选择单位、填写登录验证信息并提交。10:53，AI 回查确认已进入业务系统，随后在车辆档案页执行导出。10:54:46，下载目录里出现了 Excel 文件。

检查文件时，第一次用 Python 读取工作簿的命令失败了。模型随后改用本地命令读取 Excel 文件内部的工作表数据。聊天记录显示，工作表共有 995 行，扣掉一行表头，得到 **994 条车辆记录**。

10:55，模型把文件复制到交付目录，核对原件和副本的校验值，在聊天里给出下载链接。事后我们再次逐字节比较了两个文件，内容一致。这个检查能确认交回的就是下载的那份表，业务数据本身是否准确还要由运营人员判断。

![事后核验 · 重新读取两份 Excel 生成的脱敏核验报告截图，未展示车辆明细。](/assets/codexmm-field-report/report-check.png)

*事后核验 · 重新读取两份 Excel 生成的脱敏核验报告截图，未展示车辆明细。*

## 实测二 · 内容编辑交办一期行业报道

**实测模型**　DeepSeek V4.1 Flash

> **Codex 原生定时任务启动采集和写稿，Computer Use 接手网页排版**
>
> 模型用本地工具把资料整理成图文稿。编辑交办排版后，模型通过 Codex 自带的 Computer Use 操作网页、保存草稿、修改配图，等人扫码后再回查发表状态。

**工作要求：定时采集信息 → 撰写图文 → 后台排版 → 人工审稿 → 授权发表 → 核对结果。**

同一天，我们把这份工作分成两个阶段。每天都要重复的采集和写稿由定时任务启动。稿件准备好后，由编辑决定哪一期进入发表流程。

![交办 · 一条指令创建了 09:30 和 09:50 两项每日任务。](/assets/codexmm-field-report/report-schedule.png)

*交办 · 一条指令创建了 09:30 和 09:50 两项每日任务。*

| 北京时间 | 工作进展 | 验收依据 |
| --- | --- | --- |
| 09:34–09:46 | 09:30 的任务自动启动，采集汽车租赁行业新闻 | 研究稿记录了 8 条要点、来源和制图建议 |
| 09:55–10:01 | 09:50 的任务读取当天研究稿，生成图文 | 初稿的 2 张照片和 6 张图表都能在本地找到 |
| 11:31–11:45 | 编辑另行交办排版，模型操作已登录的微信服务号后台 | 取得可在手机查看的草稿预览 |
| 11:46–12:14 | 编辑提出两轮意见，模型替换题图和正文配图 | 更新后的预览使用了编辑选定的租车门店照片 |
| 12:20–12:32 | 编辑同意发表并扫码，模型回查后台 | 状态从「审核中」变成「已发表」，正式链接可以打开 |

![采集 · 第一项用时 12 分 22 秒，研究稿回到了原聊天。](/assets/codexmm-field-report/report-research.png)

*采集 · 第一项用时 12 分 22 秒，研究稿回到了原聊天。*

![成稿 · 第二项用时 5 分 14 秒，交回图文网页、可编辑稿和研究材料。](/assets/codexmm-field-report/report-writing.png)

*成稿 · 第二项用时 5 分 14 秒，交回图文网页、可编辑稿和研究材料。*

这里最容易出错的是草稿。第一次上传图片时操作中断，后台已经自动保存了一个同名副本。我们让模型继续处理，按更新时间找出带正文和封面的版本，再打开预览核对。编辑能在聊天里提出修改意见，也能在手机上看到改动落到了哪一版。

![审稿 · 12:14 保存修改后的草稿，编辑看过预览后才授权发表。](/assets/codexmm-field-report/report-review.png)

*审稿 · 12:14 保存修改后的草稿，编辑看过预览后才授权发表。*

![扫码后原聊天确认文章已通过审核并正式发布](/assets/codexmm-field-report/report-published-redacted.png)

*发表成功 · 12:29 提交，12:32 在聊天中收到发表确认。公众号名称和文章网址已打码。*

## 这两次实测证明了什么？

> **模型自己选，定时调度和电脑操作交给 Codex。**
>
> 同一个国产模型，通过 CodexMM 接入 Codex，交付了两样可以当场验收的成果：一份逐字节核对过的 Excel，以及一篇经编辑审稿、扫码后正式发表的文章。

要在自己的团队试，可以从一件每周都要重复、做完很容易检查的事开始。先约定三件事，**去哪里取材料，交回什么结果，哪一步必须等人确认**。第一次做完，先打开交付物检查。流程跑稳了，再把适合重复执行的部分设成定时任务。

[安装 CodexMM](<https://github.com/joinwell52-AI/CodexMM/blob/main/docs/guide.zh-CN.md#安装和启动>) · [配置模型](<https://github.com/joinwell52-AI/CodexMM/blob/main/docs/guide.zh-CN.md#五路模型配置>)

## 人不在电脑前，能不能直接在微信里派活？

可以。装好可选的微信桥 MCP，你就能像给同事发微信一样，把工作交给电脑上的 Codex。比如，去见客户的路上，发这样一条消息。

> 我下午要见客户。帮我把近一周汽车租赁行业的新闻整理成一页简报，挑出三条最值得关注的变化，附上来源，做好发回微信。

**微信里交办，电脑上执行，结果回到微信。** 微信桥把消息送进你指定的 Codex 聊天。那条聊天里选好的模型可以继续用已有资料和已授权的工具。收到简报后，你还可以追一句「第二条对我们车队有什么影响？」

第一次使用，在 CodexMM 中配置微信桥，扫码授权并登记要接续的聊天。离开前，保持电脑唤醒、联网，确认 CodexMM 和微信桥都在运行。

**[安装微信桥，试着从微信发出第一项任务 →](https://github.com/joinwell52-AI/weixin-bridge)**
