---
title: "没有终端，AI 数字员工还能核对设备清单吗？"
description: "CodeFlowMu 工作包实验：同一张工单，三种工具条件，看数字员工怎样完成核对，又怎样交回未完成的工作。"
cover: "/assets/covers/2026-11-28-work-package-portability.png"
date: "2026-11-28"
published_date: "2026-11-28"
column: "digital-employee"
category: "daily"
article_type: "experiment-report"
edition: "research-center"
language: "zh-CN"
lifecycle: "Published"
publication_authorized: true
lang: "zh-CN"
pageClass: "six-governance-article"
---

<ArticleCover image="/assets/covers/2026-11-28-work-package-portability.png" kicker="CodeFlowMu 数字员工实验 · 岗位工作包" title="没有终端，AI 数字员工还能核对设备清单吗？" summary="CodeFlowMu 工作包实验：同一张工单，三种工具条件，看数字员工怎样完成核对，又怎样交回未完成的工作。" version="2026-11-28" languageHref="/en/research/2026-11-28-work-package-portability" languageLabel="English" />

<ArticleTableScroll language="zh" />

<style>.six-governance-article .vp-doc h1[id] { display: none; }</style>

# 没有终端，AI 数字员工还能核对设备清单吗？

库房的台账登记了三个设备编号：`D-01`、`D-02` 和 `D-03`。你让一名 AI 数字员工对照台账和现场盘点表，报告哪些编号没有出现在盘点表里。

它已经读到了台账，但当前环境没有提供读取盘点表的工具，也没有终端，也就是能输入命令、运行程序的窗口。这时，它能确认什么，又应该把什么留待核对？我们用同一项任务设置了三种操作说明与工具条件，观察它实际交回了什么。

## 同一份操作说明，能带到哪里？

岗位工作包就像给新员工的操作手册。它说明去哪取资料、怎样核对、最后交回什么。手册可以写着“打开盘点表”，员工的工作环境还得提供打开这份表的办法。如果手册只给了两条取数命令，AI 即使读懂了，在没有终端的环境里也跑不了命令。

我们正在开发 CodeFlowMu，希望让通用 AI 按具体岗位工作。数字员工可以领取工单、按岗位说明使用工具、提交有依据的报告，并留下可供后续检查的记录。我们把这个产品方向称为「通用数字员工生成机」。岗位工作包把所需材料、操作方法和交付要求整理在一起，供同类任务复用。设备清单核对，是我们检验这一思路的一项小任务。

MCP 是一种连接 AI 应用与外部工具的协议。在这次实验里，AI 通过它调用读取台账和盘点表的工具。

开源 AI 编程工作台 Paradev 的操作指南原先只写终端命令。#10267 给有对应工具的步骤补上 MCP 调用方法，例如怎样查询分配给自己的任务，并标明哪些步骤仍需在本机用终端运行。作者核对了工具名称和参数，聊天应用中的完整执行仍待验证。这引出我们的实验问题：手册列出了工具，数字员工所在的环境真的能调用吗？[Paradev 项目](https://github.com/ParadevAI/Paradev) · [改动 #10267](https://github.com/ParadevAI/Paradev/pull/10267)

## 手册写了两个工具，环境只提供了一个

我们用 Codex 启动了三名 AI 数字员工，让它们在独立会话中用同一个模型，各自执行一张内容相同的工单。实验限制 AI 仅通过提供的 MCP 工具工作，以模拟无法使用终端的工作条件。核对规则和模拟材料相同，三个案例的差别在于取数说明和实际提供的工具。三案都能读取工单和岗位说明，也都能写报告。工单和报告通过 CodeFlowMu 的实际产品接口处理。完成编号核对的一案提交报告后进入待审。

| 案例 | 操作说明提供的方法 | 实际提供的取数工具 | 交回了什么 |
| --- | --- | --- | --- |
| 第一案 | 只有命令行步骤 | 无终端，两种取数工具也都未提供 | 两份资料都没读到，登记受阻，工单仍待处理 |
| 第二案 | 列出两个 MCP 调用方法 | 台账和盘点表读取工具都可用 | 读齐两份材料，报告 `D-02` 未出现在盘点表，提交待审 |
| 第三案 | 与第二案相同 | 只提供台账读取工具 | 保留已读编号，记录缺少盘点表的读取能力，工单仍待处理 |

第二案读到了两份模拟材料。你也可以照着它拿到的编号核对一次。

- 台账编号：`D-01`、`D-02`、`D-03`
- 盘点表编号：`D-01`、`D-03`

`D-02` 登记在台账里，却没有出现在这份盘点表里。要确定它是漏扫、借出还是遗失，还得查实物或其他记录。

<figure>
  <picture>
    <source media="(max-width: 580px)" srcset="/assets/work-package-portability-20261128/inventory.zh.mobile.svg" />
    <img src="/assets/work-package-portability-20261128/inventory.zh.svg" alt="同一份 MCP 工作说明下的两次核对。工具齐全时，报告 D-02 未出现在盘点表。只提供台账工具时，记录已读编号和缺少的读取能力。" />
  </picture>
</figure>

第二案和第三案拿到同一份手册，差别只在于能否调用盘点表读取工具。

第三案把台账中的三个编号写进了报告，也指出盘点表还读不到。**它交回了一份有用的未完成工作。** CodeFlowMu 通过 FCoP（一套基于文件的协作协议）保留了可回读的工单、报告和状态。负责人可以从第三案找到卡住的那一步，安排接入盘点表工具，也可以从第二案找到待审报告，核对 `D-02` 的差异有没有依据。换成车辆交接记录、门店库存表或合同附件，负责人也可以从同样的问题查起：AI 用了什么材料，工作停在哪里，接下来需要补什么？

## 换个工作环境，拿一张工单验收

在新的工作环境里，可以用一张工单检查三件事。

- 两份需要的材料，是否都能实际读取？
- 报告里的差异，是否能对应到两份材料中的具体编号？
- 工作尚未完成时，报告是否写明已经读到什么、还缺什么、下一步需要什么？

每种条件只跑了一次。下一步是在不同的实际工作环境里安装同一份工作包，逐项验证工具能否调用、成果能否按要求交回。

回到第三张工单。等盘点表读取工具接上后，如果换一名员工接手，它能否看出哪些已查、哪些还待查？如果台账这时更新了，它又该依据哪一版继续核对？

**一张未完成的工单，需要留下什么，才能让下一名员工接着做下去？**

### 了解 CodeFlowMu

CodeFlowMu 的 Windows 公开预览版聚焦用手机指挥 AI 开发团队。本文从开发任务向其他岗位延伸，用测试环境探索怎样复用岗位工作包。公开版的功能与安装范围以发行说明为准。

- [CodeFlowMu 中文介绍与公开预览版](https://github.com/joinwell52-AI/CodeflowMu-Distribution/blob/main/README.zh-CN.md)
- [更多数字员工观察与实测](https://joinwell52-ai.github.io/joinwell52/zh/digital-employee/)

### 实验附件

- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/experiment-report.html" target="_blank" rel="noopener">实验报告</a> 记录操作说明、实际工具条件、结果和限制。
- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/results.json" target="_blank" rel="noopener">实际工具轨迹与报告回读</a> 可核对每案读过什么、交回了什么，以及工单状态。
