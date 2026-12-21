---
title: "I Opened WeChat and Took My AI Workbench with Me"
description: "How I checked a DeepSeek report and collected an Excel workbook from Doubao in one WeChat conversation while my PC stayed at home."
cover: "/assets/wxbr-models-1219/cover-workbench.jpg"
date: "2026-12-19"
published_date: "2026-12-21"
edition: "research-center"
lifecycle: "Published"
publication_authorized: true
column: "digital-employee"
category: "daily"
article_type: "technical-analysis"
language: "en"
layout: page
sidebar: false
aside: false
lang: "en"
---

<script setup>
import { withBase } from 'vitepress'
</script>

<div class="wx19">
<a class="locale" :href="withBase('/zh/research/2026-12-19-weixin-bridge-workbench')">中文原文 →</a>
<h1>I Opened WeChat and Took My AI Workbench with Me</h1><img :src="withBase('/assets/wxbr-models-1219/cover-workbench.jpg')" alt="Weixin Bridge, your AI workbench in WeChat" width="1600" height="900" style="height:auto" fetchpriority="high">
<p>Before I left home, I asked one AI assistant on my PC to write a report on the state of large language models in China. In another conversation, I asked for an Excel workbook comparing API prices. Once both jobs were running, I headed out.</p>
<p>I built Weixin Bridge, an open-source MCP tool that connects a personal WeChat account to AI assistants running on a computer. I used CodexMM to run two Codex conversations with different models. Each conversation has its own “route” in WeChat.</p>
<div class="intro"><div><h2>Finding the right conversation</h2>
<p>When I arrived, I opened WeChat on my phone and sent <strong>工作台</strong> (workbench) to Weixin Bridge. I tapped the link it sent back. There were my desktop conversations, listed by name.</p>
<p>I wanted to check the report first. I tapped <strong>业务登记</strong> (Business Registration), the name of the conversation where I’d requested it. When the green 当前 (current) label appeared under the name, I closed the page and went back to the chat.</p></div>
<figure style="max-width:340px"><img :src="withBase('/assets/wxbr-models-1219/workbench-real.jpg')" alt="Weixin Bridge workbench inside WeChat"><figcaption>The green label under 业务登记 shows which session will receive my next message.</figcaption></figure></div>
<div class="intro"><div><h2>DeepSeek sent back a list of files</h2>
<p>I asked, <strong>“Is the AI research report ready?”</strong></p>
<p>DeepSeek said it was done and listed four files. I could read the report on my phone, download the Word document, or get the Markdown source. The fourth file was the price comparison spreadsheet.</p></div>
<figure style="max-width:340px"><img :src="withBase('/assets/wxbr-models-1219/files-real.jpg')" alt="DeepSeek lists the four files in WeChat"><figcaption>The reply header identifies both the conversation, 业务登记, and the model, DeepSeek.</figcaption></figure></div>
<h2>Switching to Doubao without leaving the chat</h2>
<p>I had the name of the spreadsheet. I wanted the workbook itself, so I went back to Doubao, the assistant that made it. This time I stayed in the chat and sent <strong>线路</strong> (routes).</p>
<p>Business Registration was still marked as current. I found 电子表格 (Spreadsheets) at number 2 in the new list and replied <strong>选2</strong> (select 2).</p>
<p>Once Weixin Bridge confirmed the switch to Codex · 电子表格, I asked, <strong>“Is the pricing comparison for Chinese AI models ready?”</strong></p>
<p>A short “please wait” message appeared. Then Doubao sent the Excel file directly into WeChat and confirmed the comparison was ready.</p>
<div class="pair">
<figure><img :src="withBase('/assets/wxbr-models-1219/followup.jpg')" alt="Sending 线路 and 选2 in WeChat"><figcaption>I waited for the session name to change before asking about prices.</figcaption></figure>
<figure><img :src="withBase('/assets/wxbr-models-1219/excel-wechat.jpg')" alt="The Excel attachment and Doubao’s reply"><figcaption>Below the workbook, the reply identifies the Spreadsheets session and Doubao.</figcaption></figure></div>
<p>Look at the two lists. Spreadsheets was sixth on the workbench and second in the chat. Either method works on its own. <strong>Tap the name on the workbench, or use the number in the most recent chat list.</strong></p>
<details><summary>Watch the workbench switch between sessions</summary>
<figure style="max-width:500px"><img :src="withBase('/assets/wxbr-models-1219/direct-tap.gif')" alt="Selecting Spreadsheets and switching back"><figcaption>In this separate demo, watch the green 当前 label move.</figcaption></figure></details>
<h2>My computer stayed at home</h2>
<p>I checked the report and picked up the spreadsheet in the same WeChat window. If I wanted a column changed, I could switch back to Spreadsheets and ask. The original instructions were still there in that desktop conversation.</p>
<p>For this to work, I leave my PC awake and online with Codex and Weixin Bridge running. Opening the workbench on a phone also requires a configured relay.</p>
<p><strong>My PC runs the jobs. WeChat is where I check in and decide what happens next.</strong></p>
<aside><b>Files from this session</b><p>The screenshots and original files are in Chinese. The dialogue above is translated.</p>
<nav><a :href="withBase('/assets/wxbr-models-1219/prices.xlsx')" download="model-prices.xlsx">Download the Excel price comparison</a><a target="_self" :href="withBase('/assets/wxbr-models-1219/report.html')">Read the report online</a><a :href="withBase('/assets/wxbr-models-1219/report.md')" download="model-report.md">Download the Markdown report</a></nav>
<small>The files reflect information gathered on December 19, 2026. I have not independently verified every model detail or price compiled by the assistants.</small></aside>
<p><a href="https://github.com/joinwell52-AI/weixin-bridge">Weixin Bridge on GitHub and installation instructions</a></p>
<figure style="max-width:156px"><img :src="withBase('/assets/wxbr-models-1219/qr.png')" alt="QR code for the Weixin Bridge repository"></figure>
</div>
<style>
.wx19{margin:auto;max-width:790px;padding:22px;color:#193936;background:#fafcfb;font:17px/1.85 system-ui,sans-serif;overflow-wrap:anywhere}.wx19 h1,.wx19 h2,.wx19 h3{line-height:1.4}.wx19 h1{font-size:30px}.wx19 h2{margin-top:45px;font-size:23px}.wx19 h3{font-size:19px}.wx19 a{color:#006957}.wx19 small,.wx19 figcaption{color:#54706a;font-size:14px}.wx19 aside,.wx19 section,.wx19 blockquote{margin:16px 0;background:#eaf5ef;padding:16px 20px;border-radius:14px}.wx19 img{width:100%;display:block;border-radius:12px}.wx19 figure{margin:24px auto}.wx19 figcaption{text-align:center;padding-top:8px}.wx19 section{background:white;border:1px solid #ceded9}.wx19 section small{display:block;margin-top:8px}.wx19 nav a{display:block;padding:6px 0}.wx19 .pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.wx19 .pair figure{margin:10px auto}.wx19 summary{color:#065c47;cursor:pointer;padding:12px;background:#e8f4ef;border-radius:12px}.wx19 figcaption{line-height:1.55}.wx19 figure img{border:1px solid #dbe5df}@media(max-width:650px){.wx19 .pair{grid-template-columns:1fr}.wx19{padding:15px}.wx19 h1{font-size:27px}}.wx19 header{padding:26px 24px 12px;background:#0c473c;color:white;border-radius:18px}.wx19 header small{color:#adf1c6;letter-spacing:2px}.wx19 header h1{margin:10px 0;text-wrap:balance}.wx19 header p{color:#e2f6ef}.wx19 .intro{display:grid;grid-template-columns:1fr 295px;gap:34px;align-items:center;margin:22px 0}.wx19 .intro figure{margin:0 auto}.wx19 .pair figure{max-width:375px}.wx19 strong{color:#055d49}.wx19 figcaption{text-align:left}.wx19 details{margin:20px 0}.wx19 summary{font-weight:600}.wx19 aside nav a{border-bottom:1px solid #ccdfd8;padding:10px 0}.wx19 aside small{display:block;margin-top:12px}@media(max-width:660px){.wx19 .intro{display:block}.wx19 header{padding:20px 18px 8px}.wx19 header h1{font-size:25px}.wx19 h2{font-size:21px;margin-top:32px}}.wx19{padding-top:52px}.wx19 p{margin:1em 0}.wx19 a{text-decoration:underline}.wx19 h2{font-weight:650}.wx19 header h1{font-weight:700}.wx19 summary{font-weight:600}

.wx19 .locale{display:block;text-align:right;margin-bottom:12px;font-weight:600}
.wx19 aside nav{display:grid}
.wx19 h1{font-size:clamp(25px,4.6vw,36px);font-weight:700;line-height:1.25;margin:0 0 20px;letter-spacing:-.025em;text-wrap:balance}
.wx19 h1+img{display:block;margin-bottom:22px}
</style>
