---
title: "打开微信，我有了一个随身 AI 工作台"
description: "离开电脑后，在微信桥工作台查看电脑上的 AI 对话，切换线路，接着处理手头的工作。"
cover: "/assets/wxbr-models-1219/cover-workbench.jpg"
date: "2026-12-19"
published_date: "2026-12-20"
edition: "research-center"
lifecycle: "Published"
publication_authorized: true
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
language: "zh-CN"
layout: page
sidebar: false
aside: false
lang: "zh-CN"
---

<script setup>
import { withBase } from 'vitepress'
</script>

<div class="wx19">
<a class="locale" :href="withBase('/en/research/2026-12-19-weixin-bridge-workbench')">Read in English →</a>
<div><h1>打开微信，我有了一个随身 AI 工作台</h1><img :src="withBase('/assets/wxbr-models-1219/cover-workbench.jpg')" alt="微信桥，你的 AI 工作台" width="1600" height="900" style="height:auto" fetchpriority="high"><p>出门前，我在电脑上安排了两件事。一段对话里，让 AI 写一份国产大模型发展现状调查报告。另一段对话里，让它把各家的 API 价格整理成一张 Excel 表。</p>
<p>两边都开始做了，我就出了门。</p></div>
<p>我做的微信桥是个开源 MCP 工具，把个人微信和电脑上运行的 AI 助手连起来。电脑上接入的每段对话，在微信里就是一条「线路」。</p>
<div class="intro"><div><h2>到了地方，先打开工作台</h2>
<p>我拿出手机，打开微信，给微信桥发了三个字：「工作台」。点开回复里的链接，电脑上那几段对话都列了出来。</p>
<p>我想先看看报告，就在工作台里点了<strong>「业务登记」</strong>。看到它下面多了绿色的「当前」，我关掉工作台，回到微信聊天框。</p></div>
<figure style="max-width:340px"><img :src="withBase('/assets/wxbr-models-1219/workbench-real.jpg')" alt="微信内的工作台，业务登记标为当前线路"><figcaption>点选后，「当前」标在「业务登记」下方。</figcaption></figure></div>
<div class="intro"><div><h2>我问报告，DeepSeek 回了份文件清单</h2>
<p>我直接问：<strong>「AI的调查报告好了吗？」</strong></p>
<p>DeepSeek 回我：「好了，老朱同志。AI 调查报告已经完成」，接着列出了四个文件。</p>
<p>清单里有报告的手机阅读版、Word 版和 Markdown 原稿，还有那张价格表。人在外面，我可以先看手机阅读版。</p></div>
<figure style="max-width:340px"><img :src="withBase('/assets/wxbr-models-1219/files-real.jpg')" alt="微信里业务登记线路的 DeepSeek 回复和四个成品文件名"><figcaption>回复抬头写着「业务登记」，模型是 DeepSeek。</figcaption></figure>
</div>
<h2>再发「线路」，切到「电子表格」问豆包</h2>
<p>清单里已经看到了表名，我想再问问做表的豆包。这次我没重新打开工作台，直接在微信聊天框里发了<strong>「线路」</strong>。</p>
<p>微信桥列出的清单里，「业务登记」后面还标着「当前」。我找到「电子表格」，看它前面是 2，就回了<strong>「选2」</strong>。</p>
<p>微信桥确认已切换到「Codex · 电子表格」。我接着问：<strong>「国产ai价格的任务好了吗？」</strong></p>
<p>屏幕上先出现「小桥正在处理，请稍候。」接着，豆包发回了 Excel 原件，告诉我「国产 AI 模型价格对比表已经做好了」。</p>
<div class="pair">
<figure><img :src="withBase('/assets/wxbr-models-1219/followup.jpg')" alt="发送线路、选2，切回电子表格后询问进度"><figcaption>切换前，「当前」还在「业务登记」。回复「选2」后，下一句话就发给了「电子表格」。</figcaption></figure>
<figure><img :src="withBase('/assets/wxbr-models-1219/excel-wechat.jpg')" alt="Excel 附件和标注电子表格的回复"><figcaption>Excel 文件下方的回复标着「电子表格」，模型是豆包。</figcaption></figure>
</div>
<p>两种切换方式都能用。<strong>在工作台里点对话名，在聊天框里按刚收到的列表选序号。</strong>这两张图里，「电子表格」在工作台排第 6，在聊天列表排第 2。</p>
<details><summary>看动图 · 工作台里怎样点选切换</summary>
<figure style="max-width:500px"><img :src="withBase('/assets/wxbr-models-1219/direct-tap.gif')" alt="工作台切换到电子表格再切回原对话"><figcaption>工作台点选演示。留意「当前」标记的位置变化。</figcaption></figure>
</details>
<h2>电脑留在桌上，工作可以接着做</h2>
<p>从问报告到拿到表格，我一直用的是同一个微信聊天窗口。看完还想改哪一处，切回对应的对话，接着说就行。电脑上留着之前的要求，不用从头再讲一遍。</p>
<p>出门前要让电脑保持开机、联网，别让它自动休眠。Codex 和微信桥都得正常运行。要在手机上打开工作台，还需要配置好转发服务。</p>
<p><strong>那台电脑就是我的 AI 工作站，微信就是随身的工作台。</strong></p>
<aside><b>实测附件</b><p>下面是两项工作的实际成果，可以直接查看或下载。</p>
<nav><a :href="withBase('/assets/wxbr-models-1219/prices.xlsx')" download="国产AI模型API价格对比表.xlsx">下载价格对比表 · Excel</a><a target="_self" :href="withBase('/assets/wxbr-models-1219/report.html')">在线阅读《国产 AI 大模型发展现状调查报告》</a><a :href="withBase('/assets/wxbr-models-1219/report.md')" download="国产AI大模型发展现状调查报告.md">下载调查报告 · Markdown</a></nav>
<small>资料截至 2026 年 12 月 19 日，AI 整理的价格和模型信息未逐项复核。</small></aside>
<p><a href="https://github.com/joinwell52-AI/weixin-bridge">微信桥开源仓库与安装说明</a></p>
<figure style="max-width:156px"><img :src="withBase('/assets/wxbr-models-1219/qr.png')" alt="微信桥仓库二维码"></figure>
</div>

<style>
.wx19{margin:auto;max-width:790px;padding:22px;color:#193936;background:#fafcfb;font:17px/1.85 system-ui,sans-serif;overflow-wrap:anywhere}.wx19 h1,.wx19 h2,.wx19 h3{line-height:1.4}.wx19 h1{font-size:30px}.wx19 h2{margin-top:45px;font-size:23px}.wx19 h3{font-size:19px}.wx19 a{color:#006957}.wx19 small,.wx19 figcaption{color:#54706a;font-size:14px}.wx19 aside,.wx19 section,.wx19 blockquote{margin:16px 0;background:#eaf5ef;padding:16px 20px;border-radius:14px}.wx19 img{width:100%;display:block;border-radius:12px}.wx19 figure{margin:24px auto}.wx19 figcaption{text-align:center;padding-top:8px}.wx19 section{background:white;border:1px solid #ceded9}.wx19 section small{display:block;margin-top:8px}.wx19 nav a{display:block;padding:6px 0}.wx19 .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.wx19 .pair figure{margin:10px auto}.wx19 summary{color:#065c47;cursor:pointer;padding:12px;background:#e8f4ef;border-radius:12px}.wx19 figcaption{line-height:1.55}.wx19 figure img{border:1px solid #dbe5df}@media(max-width:650px){.wx19 .pair{grid-template-columns:1fr}.wx19{padding:15px}.wx19 h1{font-size:27px}}.wx19 header{padding:26px 24px 12px;background:#0c473c;color:white;border-radius:18px}.wx19 header small{color:#adf1c6;letter-spacing:2px}.wx19 header h1{margin:10px 0;text-wrap:balance}.wx19 header p{color:#e2f6ef}.wx19 .intro{display:grid;grid-template-columns:1fr 295px;gap:34px;align-items:center;margin:22px 0}.wx19 .intro figure{margin:0 auto}.wx19 .pair figure{max-width:375px}.wx19 strong{color:#055d49}.wx19 figcaption{text-align:left}.wx19 details{margin:20px 0}.wx19 summary{font-weight:600}.wx19 aside nav a{border-bottom:1px solid #ccdfd8;padding:10px 0}.wx19 aside small{display:block;margin-top:12px}@media(max-width:660px){.wx19 .intro{display:block}.wx19 header{padding:20px 18px 8px}.wx19 header h1{font-size:25px}.wx19 h2{font-size:21px;margin-top:32px}}.wx19{padding-top:52px}.wx19 p{margin:1em 0}.wx19 a{text-decoration:underline}.wx19 h2{font-weight:650}.wx19 header h1{font-weight:700}.wx19 summary{font-weight:600}
.wx19 .locale{display:block;text-align:right;margin-bottom:12px;font-weight:600}
.wx19 h1{font-size:clamp(25px,4.6vw,36px);font-weight:700;line-height:1.25;margin:0 0 20px;letter-spacing:-.025em;text-wrap:balance}
.wx19 h1+img{display:block;margin-bottom:22px}
</style>
