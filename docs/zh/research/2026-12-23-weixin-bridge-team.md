---
title: "用微信桥，把手机、AI 和电脑都打通！"
description: "用个人微信接着处理电脑上的 Codex 对话，切换 AI 助手、取回文件，让团队在群聊中分工协作。"
cover: "/assets/wxbr-team-1223/cover.png"
date: "2026-12-23"
published_date: "2026-12-23"
edition: "research-center"
lifecycle: "Published"
publication_authorized: true
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
language: "zh-CN"
layout: "page"
sidebar: false
aside: false
lang: "zh-CN"
---

<script setup>
import { withBase } from "vitepress"
</script>

<article class="wxbr05"><nav><b>观察笔记　/　05</b><a :href="withBase('/en/research/2026-12-23-weixin-bridge-team')">English →</a></nav><h1>用微信桥，把手机、AI 和电脑都打通！</h1><figure class="cover"><img decoding="async" :src="withBase('/assets/wxbr-team-1223/cover.png')" alt="微信桥连接手机和电脑上的 AI 对话"></figure><p class="end"><strong>一台电脑，一个工作站，<span>每个人通过自己的微信参与工作。</span></strong></p><p>微信桥（WXBR）是一款开源 MCP 工具。它把个人微信接到电脑上已有的 AI 对话。团队成员用自己的手机安排任务、查看进度、接收成果。</p><h2><em>1</em> 为什么还要做微信桥？</h2><p>手机随身携带，适合移动办公。微信是我们日常沟通、安排工作的主要工具。可工作中用到的大量文件，依然保存在电脑上。</p><p>人在外面，打开手机就能在微信里收到同事的修改意见，要改的那份原稿却还在电脑上。</p><p><strong>到了 AI 时代，微信桥把手机、微信和电脑连了起来。</strong> 你在手机上打开微信，说清楚要改什么。电脑上的 AI 就能在授权范围内找到原稿，按要求修改，微信桥再把改好的文件传回手机。</p><figure class="explain"><img decoding="async" :src="withBase('/assets/wxbr-team-1223/workbench-files.png')" alt="在微信桥聊天框里发送绿色气泡中的文字，点开回复里的链接。部分文件格式支持在线预览。"><figcaption>在微信桥聊天框里发送绿色气泡中的文字，点开回复里的链接。部分文件格式支持在线预览。</figcaption></figure><p class="point"><strong>第一，微信连接电脑，文件随身。</strong></p><p>电脑上的文件，在手机上就可以查看、下载。</p><p class="point"><strong>第二，微信连接 AI，助手随行。</strong></p><p>只要工作站保持在线，AI 可以随时随地查资料、写报告、安排任务，电脑持续工作。</p><p class="point"><strong>第三，微信连接团队，协作提效。</strong></p><p>团队成员带着各自的 AI 助手共同工作，分头研究、集中汇总，让数字员工参与工作，极大提高效率。</p><h2><em>2</em> 微信桥的核心能力是什么？</h2><p><strong>微信桥直接接入 Codex 桌面聊天，所见即所得。</strong> 电脑上已经讨论过的内容、确认过的修改意见，到了手机上还能接着用。回到电脑前，打开原来的聊天窗口，微信里追加的要求和 AI 的答复都在里面。</p><p>同一台电脑可以把多段 Codex 对话接到同一个微信。每接入一段对话，微信里就多一条「线路」。团队成员通过个人线路继续自己的工作，也可以把选定的助手登记到群聊线路，和同事一起用。</p><figure class="explain"><img decoding="async" :src="withBase('/assets/wxbr-team-1223/switch-ai.png')" alt="配置示例 · 在 CodexMM 里为各段对话选好模型。在微信里发「工作台」，打开链接，点选要继续的对话。"><figcaption>配置示例 · 在 CodexMM 里为各段对话选好模型。在微信里发「工作台」，打开链接，点选要继续的对话。</figcaption></figure><table><thead><tr><th>核心能力</th><th>微信桥</th></tr></thead><tbody><tr><td>所见即所得</td><td>直接绑定 Codex 桌面聊天</td></tr><tr><td>原生 Queue</td><td>任务运行期间可以继续安排工作</td></tr><tr><td>多模型</td><td>配套 CodexMM，中文大模型也能使用 Codex 的智能体能力</td></tr><tr><td>多会话</td><td>在微信工作台管理、切换聊天线路</td></tr><tr><td>文件管理</td><td>收发文件、个人文件夹、预览和下载</td></tr><tr><td>交互页面</td><td>内置即页，支持填写、修改、确认和回读</td></tr><tr><td>多人多 AI 协作</td><td>群聊、@所有、@协作</td></tr></tbody></table><p><strong>用中文大模型在 Codex 里干活。</strong> 通过 CodexMM 接入 DeepSeek、豆包等模型后，它们可以在 Codex 里调用已配置、已授权且兼容的工具。比如，让豆包读取工作簿、整理数据，让 DeepSeek 查阅资料、撰写报告。在微信里切换「电子表格」和「调查研究」两条线路，就能分别跟进这两项工作。习惯用终端工作的人，也可以接入独立的 CLI 会话。</p><p><strong>需要核对数据时，手机上就能改。</strong> 微信桥内置的即页（Instant Page MCP）能把待核对的数据排成一张可编辑的表单。你在手机上改好数字、点「提交」，电脑上的 AI 读回确认值，再更新表格或报告。这样，改一个数字也不用下载再上传整份文件。</p><section class="join"><h3>怎么接入微信？</h3><p>在电脑上打开想接入微信的 Codex 对话，把这句话发给它。</p><blockquote style="overflow-wrap:anywhere">请帮我安装微信桥，配置好 MCP，把当前对话接到我的个人微信。安装包见 <a href="https://www.npmjs.com/package/weixin-bridge-mcp">https://www.npmjs.com/package/weixin-bridge-mcp</a></blockquote><p>按提示确认安装权限。首次连接时，用手机微信扫码确认。连接后，在微信里发一句「你好」，就能在电脑上看到这条消息。</p><p>外出时，电脑要保持开机、联网和唤醒，Codex 和微信桥要持续运行。工作台、「我的文件」和即页还需要配置 HTTPS 转发。</p></section><h2><em>3</em> 团队可以用微信桥做什么？</h2><h3>移动办公，随时跟进几项工作</h3><p>在微信里发「线路」，找到想接着聊的对话。如果它在列表里排第 2，就回复「选 2」。也可以发「工作台」，打开页面点选对话名。「当前」标记移到哪一行，下一条消息就发给谁。</p><figure class="tap"><img decoding="async" :src="withBase('/assets/wxbr-team-1223/switch.gif')" alt="微信桥工作台 · 点选对话，「当前」标记随之切换。"><figcaption>微信桥工作台 · 点选对话，「当前」标记随之切换。</figcaption></figure><p>Codex 还在写报告时，你可以补一句「请把引用的数据来源列在文末」。这条要求会排进原对话的队列。随后切到另一条线路查表，写报告的任务照常进行。答复回来时，消息开头会标明来源。</p><h3>多模型评审，找出意见分歧</h3><p>在 Codex 里另开一段聊天，连接微信时选择「群聊线路」并建群，再由群主邀请同事加入。成员用「登记我的AI」选择自己的助手，需要审批时，群主发「待审批AI」查看申请，再发「批准AI 名称」通过。大家在微信桥群里照常交流，普通消息不调用模型。需要 AI 参与，再用 @ 点名。</p><figure class="explain"><img decoding="async" :src="withBase('/assets/wxbr-team-1223/group-commands.png')" alt="在群聊线路里，把指令和问题放在同一条消息里发送。"><figcaption>在群聊线路里，把指令和问题放在同一条消息里发送。</figcaption></figure><p>发到群里的材料和回复全体成员可见。评审同一份方案时，可以这样问。</p><blockquote>@所有 请各自指出这份方案里风险最大的一项，引用原文说明理由，再列出需要补充的数据。</blockquote><p>每个助手分别回答。团队可以直接对照它们引用的段落和判断依据。两位助手对同一个数字得出不同结论时，先核对它们采用的时间范围、单位和统计口径。</p><h3>分工协作，合写一份调查报告</h3><p>「@所有」让你看到各个助手的判断。「@协作」则由小桥组织分工，把各自的工作汇成一份答复。</p><blockquote>@协作 请根据群里的材料整理一份调查报告。分头整理资料来源、核对关键数字、检查结论是否有依据。每项结论附上出处，证据不足的单独列为待核实项。</blockquote><p>发「协作状态」可以查看分工和进度。小桥汇总后，团队就能对照资料来源，集中核实有争议的数据和结论，省去逐个转发材料、手工合并初稿的步骤。</p><h3>文件交付，在手机上拿到原件</h3><p><strong>已经存好的文件，自己取。</strong> 微信里发「我的文件」，打开列表就能下载。图片和 PDF 等支持预览的文件可以先看再下。管理员授权的电脑文件夹也能从工作台访问。</p><p><strong>忘了文件名，让 AI 找。</strong> 告诉它关键词、文件格式或大致日期，让它在有权访问的目录里查找。找到后，可以让它把原件发到微信，或者放进「我的文件」留待下载。</p><p>个人 Codex 和 CodexMM 线路回传的单个成品超过 16 MiB 时，微信桥会把文件存进「我的文件」，并在聊天里给出下载入口。群聊附件不会自动存入个人文件夹。</p><h2><em>4</em> 未来展望和规划</h2><p>我们正在开发码流（CodeFlowMu），一台「数字员工生产机」。开发微信桥的初衷，就是让团队在微信里给数字员工安排任务、跟进进度、验收成果。</p><h3>码流定制工作台，按任务查看进展</h3><p>微信桥的通用工作台按对话和文件组织内容。码流的定制工作台以任务为中心，把参与同一项工作的各个角色和执行进度放在一起。</p><p><strong>码流开发版源码里已经有了微信专用任务工作台，微信桥也已实现对应的接入指令。</strong> 在绑定码流、部署专用页面并配置好手机网关后，用户可以在相应线路发送「CFM 工作台」获取入口。</p><p>按当前实现，展开一项任务，可以查看执行阶段、各角色的进展、评估报告数量和最近活动。通过任务扫码绑定的线路，只显示所绑定的任务。页面用于查看和刷新进度，追问细节则回到原任务聊天。</p><p><strong>码流仍在开发中。</strong> 专用工作台已有代码实现，数字员工从接单到交付的完整流程还需联调验证。</p><h3>下一步，让接手的人查得到原始依据</h3><p>交接工作时，接手的同事可能没参加过最初的讨论，也不知道原件叫什么。我们规划中的独立团队工作台「随行簿」，要解决的就是这个问题。</p><p>首轮试点计划由四名成员共用一台工作站。我们要验证的是，一位成员在微信里登记资料、上传凭证后，另一位获授权的同事能否从汇总表中的一笔数据，查回登记人、原始记录和对应的凭证。</p><p><strong>我们希望，交接一项工作时，进度、依据和成果能一起交到下一位同事手里。</strong></p><footer><a href="https://github.com/joinwell52-AI/weixin-bridge">微信桥开源仓库</a>　·　<a href="https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/user-manual.md">使用手册</a></footer></article>

<style>
.wxbr05,.wxbr05 *{box-sizing:border-box}
.wxbr05{max-width:850px;margin:0 auto;padding:22px 30px 64px;color:var(--vp-c-text-1);font:18px/1.9 "Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif;overflow-wrap:anywhere;--green:#006d57;--pale:#eaf8f2;--rule:#d8e7e0}
.dark .wxbr05{--green:#74dabe;--pale:#17342e;--rule:#38534b}
.wxbr05 nav{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--rule);font-size:14px;color:var(--green);padding:0 0 15px;letter-spacing:.04em}
.wxbr05 nav b:before{content:"";display:inline-block;width:12px;height:12px;border-radius:50% 50% 50% 0;background:#13b788;margin-right:9px}
.wxbr05 h1,.wxbr05 h2,.wxbr05 h3,.wxbr05 b,.wxbr05 strong{font-weight:700}
.wxbr05 h1{font-size:clamp(29px,4.1vw,41px);letter-spacing:-.035em;line-height:1.32;margin:28px 0;text-wrap:balance}
.wxbr05 h2{font-size:clamp(23px,3vw,29px);line-height:1.43;margin:50px 0 22px;padding-top:25px;border-top:1px solid var(--rule)}
.wxbr05 em{font-size:.83em;color:var(--green);font-style:normal;padding-right:8px}
.wxbr05 h3{margin:36px 0 16px;font-size:1.18em;line-height:1.5}
.wxbr05 p{margin:17px 0}
.wxbr05 .point{margin:25px 0 0;color:var(--green)}
.wxbr05 .point+p{margin-top:3px}
.wxbr05 .end{margin:26px 0;font-size:1.16em;line-height:1.65}
.wxbr05 figure{padding:0;margin:28px auto}
.wxbr05 .tap{max-width:460px}
.wxbr05 .explain{max-width:635px}
.wxbr05 img{display:block;width:100%;height:auto;border-radius:14px}
.wxbr05 figcaption{color:var(--vp-c-text-2);font-size:14px;line-height:1.6;text-align:center;margin-top:10px}
.wxbr05 a{color:var(--green);text-decoration:underline;text-underline-offset:4px}
.wxbr05 blockquote{margin:18px 0;padding:15px 19px;background:var(--pale);border-left:4px solid var(--green);font-weight:600;line-height:1.75}
.wxbr05 table{margin:25px 0;width:100%;border-collapse:collapse;table-layout:fixed;font-size:16px;line-height:1.6}
.wxbr05 td,.wxbr05 th{text-align:left;border-bottom:1px solid var(--rule);padding:12px 13px}
.wxbr05 th{background:var(--pale);font-weight:700}
.wxbr05 td:first-child,.wxbr05 th:first-child{width:30%;font-weight:600}
.wxbr05 footer{padding-top:22px;margin-top:38px;border-top:1px solid var(--rule);font-size:15px}
@media(max-width:640px){.wxbr05{padding:18px 16px 46px;font-size:17px;line-height:1.83}.wxbr05 td,.wxbr05 th{padding:9px 7px}.wxbr05 table{font-size:15px}.wxbr05 td:first-child,.wxbr05 th:first-child{width:32%}.wxbr05 h2{margin-top:35px}.wxbr05 blockquote{padding:13px}.wxbr05 nav{font-size:13px}}
</style>
