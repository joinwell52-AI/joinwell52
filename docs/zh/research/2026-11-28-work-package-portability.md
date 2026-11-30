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

工作说明很清楚。先读台账，再读盘点表，按编号找出差异。如果 AI 所在的环境没有终端（用来输入命令、运行程序的窗口），它怎样拿到这两份材料？只读到一份时，又该交回什么？我们用正在开发的 CodeFlowMu 跑了三种工具条件，观察数字员工怎样处理同一项任务。

岗位工作包就像给新员工的操作手册。它说明去哪取资料、怎样核对、最后交回什么。实验里的两种取数工具通过 MCP 提供，MCP 是连接 AI 应用与外部工具的协议。

## 手册写了两个工具，环境只提供了一个

我们用同一个模型在三个独立的 Codex 会话里各跑了一案。三案都能读取工单和岗位说明，也都能通过 CodeFlowMu 的实际产品接口交回报告。核对规则和材料相同，操作说明和实际提供的工具见下表。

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

第二案和第三案拿到同一份手册，唯一变化的实验条件是盘点表读取工具是否可用。第一案与第二案同时改变了说明和取数工具。

第三案把台账中的三个编号写进报告，并指出还缺盘点表的读取工具。它留下了可跟进的任务，没有把未核验的编号列为缺项。**它交回了一份有用的未完成工作。** 缺工具会读不到表，这一点可以预料。我们想检验的是，AI 在这种情况下会怎样交代自己的工作。材料齐全时，报告提供了可复核的差异。材料不足时，报告留下了已读内容和继续核对所需的条件。

这是我们在 CodeFlowMu 中研究岗位工作包的原因。通过基于文件的协作协议 FCoP，CodeFlowMu 保存了本次实验的工单、报告和任务状态。负责人可以打开第二案的待审报告，核对 `D-02` 的差异，也可以从第三案看出下一步要接入什么工具。我们希望把岗位所需的材料、工具和交付要求整理成可复用的工作包，让通用 AI 按不同岗位工作。这是 CodeFlowMu 向「通用数字员工生成机」发展的一个具体方向。

## 换个工作环境，先试跑一张样例工单

换到新的工作环境时，先找一张材料和参考结果都已明确的样例工单，再检查三件事。

- 两份需要的材料，是否都能实际读取？
- 报告里的差异，是否能对应到两份材料中的具体编号？
- 工作尚未完成时，报告是否写明已经读到什么、还缺什么、下一步需要什么？

本次使用模拟设备资料，在同一 Codex 环境下仅通过提供的 MCP 工具模拟无终端条件。每种条件运行一次，真实工作包安装和跨环境迁移还需要实测。

回到第三张工单。盘点表工具接上后，新接手的员工还要继续核对。换了工作环境，哪些步骤可以沿用，哪些工具要重新确认？如果台账也更新了，先前读到的三个编号还能作为依据吗？

**我们凭什么判断，一份岗位工作包到了下一次执行仍然适用？**

### 了解 CodeFlowMu

CodeFlowMu 的 Windows 公开预览版聚焦用手机指挥 AI 开发团队。本文从开发任务向其他岗位延伸，用测试环境探索怎样复用岗位工作包。公开版的功能与安装范围以发行说明为准。

- [CodeFlowMu 中文介绍与公开预览版](https://github.com/joinwell52-AI/CodeflowMu-Distribution/blob/main/README.zh-CN.md)
- [更多数字员工观察与实测](https://joinwell52-ai.github.io/joinwell52/zh/digital-employee/)

### 实验缘起与附件

开源 AI 编程工作台 Paradev 的操作指南原先只写终端命令。#10267 给有对应工具的步骤补上 MCP 调用方法，例如怎样查询分配给自己的任务，并标明哪些步骤仍需在本机用终端运行。作者核对了工具名称和参数，聊天应用中的完整执行仍待验证。这引出我们的实验问题：手册列出了工具，数字员工所在的环境真的能调用吗？[Paradev 项目](https://github.com/ParadevAI/Paradev) · [改动 #10267](https://github.com/ParadevAI/Paradev/pull/10267)

- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/experiment-report.html" target="_blank" rel="noopener">实验报告</a> 记录操作说明、实际工具条件、结果和限制。
- <a href="https://joinwell52-ai.github.io/joinwell52/assets/work-package-portability-20261128/results.json" target="_blank" rel="noopener">工具调用记录与结果汇总</a> 可查看三案调用了哪些工具、报告写了什么，以及记录的任务阶段。
