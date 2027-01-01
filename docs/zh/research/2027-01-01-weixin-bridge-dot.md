---
title: "新年第一天，我把 Dot 拉进了微信桥！"
description: "微信桥 0.3.16 让本机 Codex 和云端 Dot 接入同一个微信。实拍个人聊天和加入协作群的过程。"
cover: "/assets/wxbr-0316/zh-new-year.png"
date: "2027-01-01"
published_date: "2027-01-01"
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

<article class="wxnote"><nav><b>观察笔记　/　11</b><a :href="withBase('/en/research/2027-01-01-weixin-bridge-dot')">English →</a></nav><header><div class="kicker">微信桥 0.3.16 · 重磅升级 · 2027.01.01</div><h1>新年第一天，我把 Dot 拉进了微信桥！</h1><p><strong>一台电脑，一个 AI 工作站。现在，它还能连上云端的电脑。</strong></p></header><a :href="withBase('/assets/wxbr-0316/zh-new-year.png')" target="_blank" rel="noopener"><img class="art" :src="withBase('/assets/wxbr-0316/zh-new-year.png')" alt="手机上的微信与云端 Dot" /></a><p>Dot 是我在 ChatGPT 里的个人 AI 助手。它在云端运行，平时帮我查资料、整理文件、跟进工作。经过我的授权，它还能连接我的电脑，使用电脑上的工具。</p><p>微信桥是运行在我电脑上的开源工具。以前，我通过微信桥和本机的 Codex 聊天。今天，我把云端的 Dot 也接了进来。打开手机微信，既能单独找它聊工作，也能让它和 Codex 在同一个群里参加讨论。</p><h2>01 从一句话开始</h2><p>今天，我打开 ChatGPT 里的 Dot，发了一句<strong>「加入微信」</strong>。电脑上的微信桥已经配对过微信。Dot 没让我重新扫码，我只要选「个人聊天」，再选原来的微信账号。</p><p>回到手机微信，我给微信桥发「线路」，选中「ChatGPT · Dot」，问它「在吗？今天忙吗？」</p><div class="pairs"><figure class="phone"><a :href="withBase('/assets/wxbr-0316/join4.jpg')" target="_blank" rel="noopener"><img :src="withBase('/assets/wxbr-0316/join4.jpg')" alt="在 Dot 里说「加入微信」。" /></a><figcaption>在 Dot 里说「加入微信」。</figcaption></figure><figure class="phone"><a :href="withBase('/assets/wxbr-0316/private.jpg')" target="_blank" rel="noopener"><img :src="withBase('/assets/wxbr-0316/private.jpg')" alt="在微信里收到了 Dot 的回答。" /></a><figcaption>在微信里收到了 Dot 的回答。</figcaption></figure></div><p>这次 Dot 排在第 2 位，所以我发了「选 2」。换到你的手机上，按当时的列表选就行。</p><h2>02 不只是个人聊天，我还把它拉进了群</h2><p>我又回到 Dot 对话里，发了一句<strong>「加入群聊」</strong>。我选了「项目讨论群」，再选 @Dot 作为群内昵称。</p><p>群登记通过后，我回到微信，切换到「项目讨论群」，发了一句「@Dot 在吗，忙什么？」</p><div class="pairs"><figure class="phone"><a :href="withBase('/assets/wxbr-0316/group3.jpg')" target="_blank" rel="noopener"><img :src="withBase('/assets/wxbr-0316/group3.jpg')" alt="在 Dot 里说「加入群聊」。" /></a><figcaption>在 Dot 里说「加入群聊」。</figcaption></figure><figure class="phone"><a :href="withBase('/assets/wxbr-0316/room-full.jpg')" target="_blank" rel="noopener"><img :src="withBase('/assets/wxbr-0316/room-full.jpg')" alt="微信里的回复标明了群名和昵称。" /></a><figcaption>微信里的回复标明了群名和昵称。</figcaption></figure></div><p>这里说的是微信桥自己的协作群。个人聊天和群聊可以自由切换。在群里点名时，问题和近期群聊记录会进入这段 Dot 对话，回答也会发到群里。</p><h2>03 Dot 在云端，微信桥在我的电脑上</h2><p>微信桥装在我的 Windows 电脑上，负责收发消息、识别线路和记录投递回执。云端 Dot 通过已授权的电脑连接领取消息，在原来的对话里理解问题、生成回答，再交给微信桥送回手机。</p><div class="diagram"><span>手机微信<br/><small>发送与接收</small></span><b>⇄</b><span>本机微信桥<br/><small>线路与投递</small></span><b>⇄</b><span>云端 Dot<br/><small>原对话作答</small></span></div><p style="font-size:13px;color:#557078;text-align:center">手机微信与云端 Dot 直连的过程</p><p>我们曾测试过 Slack 中转，最终走通了直连。现在不需要 Slack，也没有让本地 Codex 替 Dot 回答。</p><p>要保持收发，电脑和微信桥得开着，Dot 也要保持连接和监听。短暂断线可以尝试重连。如果云端任务已经结束，就需要回到 Dot 重新启动监听。</p><p>这次个人聊天和群聊的回复，我都在手机上看到了。能否 24 小时稳定在线，还要在日常使用中继续验证。</p><a :href="withBase('/assets/wxbr-0316/middle.png')" target="_blank" rel="noopener"><img class="art" :src="withBase('/assets/wxbr-0316/middle.png')" alt="Dot 连接个人聊天和协作群" /></a><h2>04 为什么这件事值得做？</h2><p>微信里本来就有同事、客户和工作群。现在，平时在电脑上和我一起工作的 AI 助手，也能从微信里找到。</p><p>我觉得，微信桥 0.3.16 最重要的升级，就是让一台本地电脑把本机的 Codex 和云端的 Dot 接到了同一个微信入口。我可以单独找它们，也可以请它们在同一个协作群里讨论问题。</p><blockquote>一台电脑，一个 AI 工作站。<br/>每个人通过自己的微信参与工作。</blockquote><p>人还是在熟悉的微信里工作，各个助手的对话、工具和权限留在原来的地方。</p><h2>想试一试？</h2><p>如果 Windows 电脑已经安装微信桥并配对微信，打开能连接这台电脑的 Dot 对话，说<strong>「加入微信」</strong>。想让它参加已有协作群，再说<strong>「加入群聊」</strong>。<a href="https://github.com/joinwell52-AI/weixin-bridge/blob/v0.3.16/docs/dot-wechat.md">查看完整接入教程</a>。</p><p>还没有安装时，可以对有本机执行权限的电脑端 AI 助手说：</p><blockquote>请帮我安装并配置微信桥：<br/><a href="https://github.com/joinwell52-AI/weixin-bridge">https://github.com/joinwell52-AI/weixin-bridge</a></blockquote><p>欢迎来串门，看看我们的实现，也欢迎分享实际使用 AI 时遇到的问题。</p><footer>微信桥 0.3.16 · 聊天截图取自手机实测，题图和插画为示意。</footer></article>

<style scoped>
article{max-width:798px;margin:auto;padding:32px 24px 70px;font-size:18px;line-height:1.85;overflow-wrap:anywhere}nav,.diagram,.pairs{display:flex;align-items:center;justify-content:space-between;gap:18px}nav,.kicker,figcaption,footer{font-size:14px;line-height:1.6;color:var(--vp-c-text-2)}.kicker{margin-top:26px}h1{font-size:clamp(28px,5vw,44px);line-height:1.3;margin:15px 0}h2{font-size:26px;line-height:1.4;margin:34px 0 14px}p{margin:16px 0}img{width:100%;display:block;border-radius:14px;cursor:zoom-in}figure{flex:1;margin:10px 0;max-width:344px}figcaption{margin-top:9px;text-align:center}.pairs{justify-content:center;align-items:start;margin:22px 0}.diagram,blockquote{background:var(--vp-c-bg-soft);padding:16px;border-left:4px solid #07856b;margin:24px 0}.diagram span{flex:1;text-align:center;font-size:16px}.diagram small{color:var(--vp-c-text-2)}a,h2{color:var(--vp-c-brand-1)}a{text-decoration:underline}footer{margin-top:32px;border-top:1px solid var(--vp-c-divider);padding-top:18px}@media(max-width:600px){article{padding:22px 16px;font-size:17px}.pairs{display:block}figure{margin:24px auto}.diagram{gap:5px;padding:12px 4px}.diagram span{font-size:13px}h2{font-size:22px}}
</style>
