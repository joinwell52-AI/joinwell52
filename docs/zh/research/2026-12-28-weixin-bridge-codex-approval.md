---
title: "人在外面，Codex 等待批准？现在打开微信就能处理了！"
description: "微信桥 0.3.9 重磅更新，支持 Codex 原生「请求批准」微信审批。"
cover: "/assets/wxbr-1228/zh.jpg"
date: "2026-12-28"
published_date: "2026-12-28"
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

<article class="wxnote"><nav><b>观察笔记　/　08</b><a :href="withBase('/en/research/2026-12-28-weixin-bridge-codex-approval')">English →</a></nav><h1>人在外面，Codex 等待批准？现在打开微信就能处理了！</h1><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1228/zh.jpg')" alt="题图为 AI 场景示意，销售报告为使用举例。下文四张手机截图来自不同轮次的真机测试。" loading="eager"><figcaption>题图为 AI 场景示意，销售报告为使用举例。下文四张手机截图来自不同轮次的真机测试。</figcaption></figure><p class="lead">微信桥 0.3.9 重磅更新，支持 Codex 原生「请求批准」微信审批。</p><p>出门前，你让电脑上的 AI 助手 Codex 帮你做一份报告。</p><blockquote>把上个月的销售数据整理一下，做成图表，下午开会要用。</blockquote><p>半小时后，你已经坐上高铁。你以为报告快做好了，电脑屏幕上却还停着一个问题。</p><p><strong>“是否允许读取另一个文件夹里的销售表？”</strong></p><p>电脑没关，网络也没断。可你人已经走了，怎么点那一下「允许」？</p><p>相信不少使用 Codex 的朋友，都遇到过这样的情况。</p><p><strong>现在，打开微信就能处理了！</strong></p><h2><small>01</small>电脑上的 AI，需要批准时会主动找你</h2><p>微信桥是一款开源工具，可以将微信与电脑上的 AI 助手连接起来。</p><p>过去，你可以通过微信给电脑上的 AI 安排工作、继续对话、接收文件。</p><p>现在，微信桥 0.3.9 又增加了一项重要能力——远程操作审批。</p><p>当电脑上的 Codex 执行任务，需要你批准某项操作时，支持的审批请求会自动发送到你的个人微信。</p><p>打开消息中的链接，核对操作内容，点击「允许一次」或「拒绝」，你的决定就会传回电脑。</p><p>无需远程控制电脑，无需另外安装 ChatGPT App，也无需记住审批编号。</p><figure style="max-width:360px"><img :src="withBase('/assets/wxbr-1228/2.jpg')" alt="微信收到的审批消息。图中的测试链接已经过期。" loading="lazy"><figcaption>微信收到的审批消息。图中的测试链接已经过期。</figcaption></figure><h2><small>02</small>读这张表，可以。覆盖原件，先别。</h2><p>继续拿刚才的销售报告举例。</p><p>你在微信里收到申请，看到 AI 准备读取上个月的销售表。</p><p>核对文件名和用途后，点击「允许一次」，电脑继续处理数据。</p><p>过了一会儿，AI 又申请将整理好的数据写回原表。</p><p>这次，你希望保留原始数据。</p><p>于是，你点击「拒绝」，然后通过微信告诉它：</p><blockquote>原表别动，另存一份，叫《月度销售分析》。</blockquote><p>整个过程，你都不需要回到电脑前。</p><p>每一次授权，都由你自己决定。</p><figure style="max-width:360px"><img :src="withBase('/assets/wxbr-1228/3.jpg')" alt="实测时展开了操作原文。核对后，在页面底部选择「拒绝」或「允许一次」。" loading="lazy"><figcaption>实测时展开了操作原文。核对后，在页面底部选择「拒绝」或「允许一次」。</figcaption></figure><h2><small>03</small>手机批准了，电脑真的会继续吗？</h2><p>我们专门进行了一次真机测试。</p><p>让 Codex 读取电脑时间和正在运行的程序，观察手机批准后，电脑上的原任务能否自动继续。</p><p>实际测试记录如下。</p><aside><p>17:00:22，电脑发起审批申请。</p><p>17:00:31，微信桥收到手机上的「允许一次」。</p><p>17:00:32，电脑返回原命令的执行结果。</p></aside><p>从手机批准到电脑返回结果，这次只用了约一秒。</p><p>整个过程没有重新提交任务，也没有回到电脑前补点一次。</p><p><strong>这就是微信桥 0.3.9 打通的 Codex 原生操作审批能力。</strong></p><h2><small>04</small>多个 AI 同时申请审批怎么办？</h2><p>很多用户的电脑上，可能同时运行着多个 AI 工作任务。</p><p>一个正在开发软件，一个正在整理数据，一个正在生成报告，还有一个正在处理文件。</p><p>如果它们同时需要你的批准呢？</p><p>微信桥在个人工作台中新增了「我的审批」。</p><p>在微信里发送「工作台」，打开链接，进入「我的审批」，就能集中查看：</p><figure style="max-width:360px"><img :src="withBase('/assets/wxbr-1228/1.jpg')" alt="个人工作台中的「我的审批」入口。" loading="lazy"><figcaption>个人工作台中的「我的审批」入口。</figcaption></figure><ul><li>当前正在等待批准的操作</li><li>申请来自哪个 AI 对话</li><li>具体申请内容</li><li>审批截止时间</li><li>已允许、已拒绝和已过期的记录</li><li>最近 50 条审批历史</li></ul><figure style="max-width:360px"><img :src="withBase('/assets/wxbr-1228/4.jpg')" alt="待办和历史分开展示。没有待办时，也可以查看之前的决定。" loading="lazy"><figcaption>待办和历史分开展示。没有待办时，也可以查看之前的决定。</figcaption></figure><p>即使你在微信里切换到了其他聊天线路，电脑上发起的任务仍然可以向原来绑定的微信账号发送审批申请。</p><h2><small>05</small>为什么这个功能很重要？</h2><p>过去，使用 AI 编程助手时，我们经常面临一个选择。</p><p>开启「完全访问」，AI 可以连续工作，但一些重要操作可能缺少人工确认。</p><p>开启「请求批准」，能够保留人工决策权，却需要经常守在电脑旁边。</p><p>微信远程审批提供了第三种使用体验。</p><p>你可以继续保留 Codex 的「请求批准」模式，同时通过微信处理支持的审批请求。</p><p>比如：</p><ul><li>AI 准备修改项目文件。</li><li>AI 需要运行一段脚本。</li><li>AI 申请访问其他目录。</li><li>AI 需要执行某项工具操作。</li></ul><p>对于已经接入微信审批的操作，你可以随时查看、判断、授权或者拒绝。</p><p>人可以离开电脑，重要的决策权依然掌握在自己手里。</p><h2><small>06</small>怎么开启微信审批？</h2><p>首先，将微信桥升级至 0.3.9。</p><p>然后完成以下配置：</p><ol><li>将 Codex 个人对话连接到自己的微信。</li><li>打开「微信桥设置」，进入「主动通知」。</li><li>开启对应线路的电脑审批和微信审批。</li><li>在 Codex 中选择「请求批准」，按<a href="https://github.com/joinwell52-AI/weixin-bridge/blob/v0.3.9/docs/command-approvals.md">配置说明</a>安装并信任微信桥审批钩子。</li><li>配置 HTTPS 转发服务，在微信中打开工作台并完成登录。</li></ol><p>完成配置后，建议先进行一次简单的审批测试。</p><p>电脑保持开机、联网，即可在外出时使用。</p><h2><small>07</small>目前还有哪些限制？</h2><p>目前，微信审批最多等待 90 秒，从电脑发起申请时开始计算。超过时间后，仍可在电脑上处理。</p><p>部分浏览器上传、下载以及工具调用，受当前宿主提供的审批接口限制，只能发送审批提醒，仍需在电脑上完成授权。</p><p>微信桥也增加了审批通知自动重试机制。遇到部分投递异常时，会自动尝试重新发送通知，用户也可以通过「我的审批」查看尚未过期的申请。</p><p>后续版本将继续扩大支持范围。</p><h2>写在最后</h2><p>以前，我们需要坐在电脑前，等待 AI 完成工作。</p><p>后来，微信桥让我们可以通过微信给 AI 安排工作，接收工作成果。</p><p>现在，当 AI 遇到需要人做决定的事情时，也可以主动通过微信找到我们。</p><p>无论是在高铁上、咖啡厅里、出差途中，还是回家的路上，你都可以参与电脑上的工作。</p><p><strong>电脑继续运行，AI 继续工作，重要的事情由你决定。</strong></p><p>这就是微信桥希望带来的工作方式。</p><p>让每个人都能通过自己熟悉的微信，拥有一个随时可以联系、可以安排工作、可以汇报成果、也可以请示授权的 AI 工作助手。</p><footer>微信桥 Weixin Bridge，开源项目，欢迎体验、交流和参与开发。<br><a href="https://github.com/joinwell52-AI/weixin-bridge">GitHub</a> · <a href="https://www.npmjs.com/package/weixin-bridge-mcp">npm</a> · <a href="https://github.com/joinwell52-AI/weixin-bridge/releases/tag/v0.3.9">微信桥 0.3.9 发布说明</a></footer></article>

<style scoped>
.wxnote ul{padding-left:1.4em}.wxnote ul li{list-style:disc}.wxnote aside p{margin:.35em 0}
.wxnote p{margin:1em 0}.wxnote code{font-size:.9em}
.wxnote{max-width:832px;margin:auto;overflow-wrap:anywhere;font-size:17px;line-height:1.85;padding:0 5% 36px}img{width:100%;display:block}figure{margin:25px auto}figure img{border:1px solid #dee7e6;border-radius:12px}figcaption,footer{font-size:14px;color:#536970;line-height:1.7;margin-top:10px}h1,h2{line-height:1.46;letter-spacing:-.025em;color:#112c35;text-wrap:balance}h1{font-size:clamp(26px,4vw,37px);margin:28px 0 16px}h2{margin:35px 0 10px;font-size:clamp(21px,3vw,25px);border-top:1px solid #d8e3e3;padding-top:24px}small{font:700 18px Arial;margin-right:12px}small,strong,b,a{color:#144983}.lead{font-size:19px;font-weight:600}aside,blockquote{margin:22px 0;padding:18px;background:#eff5fd;border-left:4px solid #144983}aside p{margin:6px 0 0}ol{padding-left:25px}li{margin-bottom:12px}footer{border-top:1px solid #ccdada;padding-top:16px;margin-top:36px}
nav{display:flex;justify-content:space-between;padding-top:22px}a{text-decoration:underline}h1{font-weight:750}h2{font-weight:700}li{list-style:decimal}figure img{max-width:100%}footer{padding-bottom:30px}
</style>
