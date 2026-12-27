---
title: "电脑里的文件，怎么在微信里拿到原件？"
description: "在微信里取回电脑上的原文件，核对版本，上传手机附件，查询投递记录并按需补发。"
cover: "/assets/wxbr-1227/zh/07-cover.jpg"
date: "2026-12-27"
published_date: "2026-12-27"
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

<article class="wxnote"><nav><b>观察笔记　/　07</b><a :href="withBase('/en/research/2026-12-27-weixin-bridge-my-files')">English →</a></nav><h1>电脑里的文件，怎么在微信里拿到原件？</h1><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/zh/07-cover.jpg')" alt="电脑里的文件，怎么在微信里拿到原件？"></figure><p class="lead">电脑上存着一段视频，手机上要用。如果已经存进微信桥的「我的文件」，点开就能下载。只记得片名，就在微信里让电脑上的 AI 帮你找。</p><p>微信桥把个人微信和电脑上的 AI 对话连起来。电脑负责查找、处理文件，手机上可以选版本、查看和下载。两端共用的是你授权给这个微信账号的文件空间。</p><h2><small>01</small>列表里已有的文件，直接下载</h2><p>在微信桥个人聊天里发<strong>「我的文件」</strong>，点开返回的链接。也可以发「工作台」，再点首页上的「我的文件」。列表里的文件可以反复取用，不用再让 AI 发一遍。</p><figure style="max-width:360px"><img :src="withBase('/assets/wxbr-1227/files.jpg')" alt="微信实拍 · 同一份列表里，PDF 和 PNG 有「预览」，Excel 和 MP4 可直接下载。"><figcaption>微信实拍 · 同一份列表里，PDF 和 PNG 有「预览」，Excel 和 MP4 可直接下载。</figcaption></figure><p>列表里能看到文件名、大小和可用操作。要看报告内容，点「预览」。要保留 Excel 表格继续编辑，点「下载」。同名文件多了，可以展开「重命名」，把日期或版本写进文件名。</p><p>手机能查看的是个人文件夹和获准访问的共享内容。电脑上其他目录里的文件，需要先放进这个范围。</p><h2><small>02</small>只记得片名，就让 AI 找原件</h2><p>取《新同事》时，微信聊天里已经有了片名、时长和文件大小，附件却没出现。我在原对话里补了一句。</p><blockquote>视频文件发不到微信，你放到我的文件里面去！</blockquote><p>再打开「我的文件」，列表里多了<strong>新同事-中英字幕版.mp4</strong>，大小为 10064 KiB，约 9.83 MiB。上图最后一项就是这份原片。点它下方的「下载」，就能取这个版本。</p><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/zh/07-guide.gif')" alt="操作示意 · 按片名找原件，再从个人文件列表下载。"><figcaption>操作示意 · 按片名找原件，再从个人文件列表下载。</figcaption></figure><p>要让 AI 一次找准，可以直接说清文件特征、目标位置和处理要求。</p><blockquote>帮我找《新同事》20 秒中英字幕版，把 MP4 原件放进我的文件，保留文件名，不转码。如果找到多个版本，先把文件名和大小列给我。</blockquote><h2><small>03</small>同一部视频，怎么确认拿对了？</h2><p>微信桥的英文宣传片 V17 有两个版本。手机上临时看样片，可以选 720p。要交付高清版，选 1080p。文件名里写上分辨率，比只写「最终版」更容易分辨。</p><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/zh/07-checks.jpg')" alt="原件核对 · 图中显示各自 SHA-256 的前 12 位。比对时使用了完整校验值。"><figcaption>原件核对 · 图中显示各自 SHA-256 的前 12 位。比对时使用了完整校验值。</figcaption></figure><p>我把电脑上的两份原片分别和「我的文件」里的对应副本做了校验。两组都完全一致。这一步能确认存入文件夹的副本完整。手机是否下载成功，还要在手机上打开文件确认。</p><h2><small>04</small>手机收到的文件，也能交给电脑</h2><p>打开「我的文件」，选择上传，可以一次选多个文件，上传前改好名称。也可以把附件发给微信桥，再发「保存到我的文件」。</p><p>如果要让电脑上的 AI 接着处理，把目标说具体。比如收到一份 Excel，可以把附件发进原对话，再提要求。</p><blockquote>按截止日期排列未完成项目，保留原表，另存为「待办清单.xlsx」，放进我的文件。</blockquote><h2><small>05</small>聊天里没有附件，先查投递记录</h2><p>微信桥 0.3.3 在个人线路增加了<strong>「投递记录」</strong>。发出这四个字，就能查当前线路最近 8 条个人投递，每条都有编号、状态和摘要。</p><ol><li><b>看到「已受理」</b>，说明平台接收了请求。打开手机聊天，核对有没有附件。</li><li><b>看到结果未知或投递失败</b>，先查聊天和「我的文件」。如果已启用工作台，微信桥会尝试保存原件。记录里出现文件名，就按名称查找。</li><li><b>确认仍缺一份</b>，发送「补发 1a2b3c4d」，把示例换成记录里的 8 位编号。补发沿用上次结果，原任务不会重新执行。</li></ol><p>结果未知时直接补发，可能收到两份。原件已变更、无法读取或权限不符时，补发会停止。这个入口只处理符合条件的个人投递，群聊和审批请求另行处理。</p><footer><b>使用条件</b>　电脑保持开机、联网和唤醒，微信桥与所用的 AI 客户端保持运行。手机打开工作台和「我的文件」需要可用的 HTTPS 转发入口。<p>把 <a href="https://www.npmjs.com/package/weixin-bridge-mcp">微信桥 npm 地址</a> 发给有安装权限的电脑端 AI，请它安装或升级微信桥并检查 MCP 配置。首次连接时，在目标对话里说「连接微信」，选择个人线路，按提示扫码。</p><a href="https://github.com/joinwell52-AI/weixin-bridge">微信桥开源仓库</a>　·　<a href="https://github.com/joinwell52-AI/weixin-bridge/releases/tag/v0.3.3">0.3.3 版本说明</a></footer></article>

<style scoped>
.wxnote{max-width:832px;margin:auto;overflow-wrap:anywhere;font-size:17px;line-height:1.85;padding:0 5% 36px}img{width:100%;display:block}figure{margin:25px auto}figure img{border:1px solid #dee7e6;border-radius:12px}figcaption,footer{font-size:14px;color:#536970;line-height:1.7;margin-top:10px}h1,h2{line-height:1.46;letter-spacing:-.025em;color:#112c35;text-wrap:balance}h1{font-size:clamp(26px,4vw,37px);margin:28px 0 16px}h2{margin:35px 0 10px;font-size:clamp(21px,3vw,25px);border-top:1px solid #d8e3e3;padding-top:24px}small{font:700 18px Arial;margin-right:12px}small,strong,b,a{color:#144983}.lead{font-size:19px;font-weight:600}aside,blockquote{margin:22px 0;padding:18px;background:#eff5fd;border-left:4px solid #144983}aside p{margin:6px 0 0}ol{padding-left:25px}li{margin-bottom:12px}footer{border-top:1px solid #ccdada;padding-top:16px;margin-top:36px}
nav{display:flex;justify-content:space-between;padding-top:22px}a{text-decoration:underline}h1{font-weight:750}h2{font-weight:700}li{list-style:decimal}figure img{max-width:100%}footer{padding-bottom:30px}
</style>
