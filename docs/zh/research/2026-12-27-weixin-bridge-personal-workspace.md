---
title: "微信桥 0.3.3｜把常用应用放进微信工作台"
description: "把团队知识库、PWA 和本地 HTML 报告放进个人工作台，分账号设置入口和访问权限。"
cover: "/assets/wxbr-1227/zh/06-cover.jpg"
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

<article class="wxnote"><nav><b>观察笔记　/　06</b><a :href="withBase('/en/research/2026-12-27-weixin-bridge-personal-workspace')">English →</a></nav><h1>微信桥 0.3.3｜把常用应用放进微信工作台</h1><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/zh/06-cover.jpg')" alt="微信桥 0.3.3｜把常用应用放进微信工作台"></figure><p class="lead">团队知识库有网址，经营看板在电脑上，每天的晨报又是一个新文件。怎样在微信里打开它们，还不用每天重新发链接？</p><p>微信桥是一款开源 MCP 工具，把个人微信接到电脑上已有的 AI 对话。它的个人工作台可以给常用应用和本地报告各留一个固定入口。在微信桥个人聊天里发<strong>「工作台」</strong>，点开返回的链接，就能从同一页切换 AI 对话、取文件、打开应用。</p><h2><small>01</small>不同账号，各有自己的首页</h2><p>看这张手机截图。Alex 把「团队知识库」排在第一位，旁边是「AI 对话」和「我的文件」。上面一栏显示当前对话「我的笔记」。要换一件事做，点右边的「切换」就能选另一条线路。</p><figure style="max-width:380px"><img :src="withBase('/assets/wxbr-1227/phone.png')" alt="手机端 · Alex 的示例首页。知识库和微信桥自带的功能排在一起。"><figcaption>手机端 · Alex 的示例首页。知识库和微信桥自带的功能排在一起。</figcaption></figure><p>同一台电脑接入多个微信账号，每个人都可以有自己的首页。做运营的人可以把看板放在第一位，做开发的人可以把项目文档放在第一位。电脑端配置时，先看清正在编辑谁的工作台。</p><h2><small>02</small>有网址的应用，直接加入口</h2><p>以团队知识库为例。在电脑端告诉 AI「微信桥设置」，打开管理页面，进入<strong>「个人工作台」</strong>。</p><ol><li>在「编辑对象」里选定接收账号。右侧手机预览会随账号变化。</li><li>选「HTTPS 网页 / PWA」，点「添加应用」。把名称改成「团队知识库」，打开「配置」，填入知识库的固定首页地址。</li><li>选好图标和分组，用「上移」调整顺序，点「保存修改」。在手机上重新打开工作台，点知识库图标。</li></ol><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/desktop.png')" alt="电脑端 · 左侧设置入口，右侧对照手机首页。图中的 example.org 是示例地址。"><figcaption>电脑端 · 左侧设置入口，右侧对照手机首页。图中的 example.org 是示例地址。</figcaption></figure><p>已有的网页应用或 PWA 可以沿用原来的网址。填一个手机能访问的 HTTPS 地址，去掉临时登录票据、查询参数和地址末尾的锚点。应用原有的登录要求仍然有效。</p><figure style="max-width:760px"><img :src="withBase('/assets/wxbr-1227/zh/06-guide.gif')" alt="操作示意 · 从电脑添加知识库，到微信里打开。"><figcaption>操作示意 · 从电脑添加知识库，到微信里打开。</figcaption></figure><h2><small>03</small>电脑上的 HTML 看板怎么放进去？</h2><p>本地报告通常只有一个文件路径。手机打不开电脑的盘符，微信桥可以把经过授权的 HTML 文件作为只读报告展示。</p><p>在 Windows 管理端展开「报告来源与授权」，登记报告文件。核对文件路径、更新时间和接收账号后授权。再添加「本机只读报告」，选中这份报告，取名「经营看板」，保存修改。</p><aside><b>让「微信晨报」每天都指向最新一期</b><p>让定时任务每天更新同一个 HTML 文件，工作台只登记这一个路径。历史稿另存到归档目录。这样手机上只留一个「微信晨报」图标，点进去看报告日期，就知道今天的数据有没有更新。</p></aside><p>单份本机报告上限为 4 MiB。把关键数字、表格和结论直接写进 HTML，手机打开就能读。需要登录或在线操作的系统，保留原来的网页入口。</p><h2><small>04</small>哪些人能看，谁来控制？</h2><p><strong>首页管入口，授权管内容。</strong>隐藏或移除图标，只会改变首页。要停止某个账号查看本机报告，还要撤销该账号的报告授权。已下载的副本会保留在对方设备上。</p><p>首次打开请在 10 分钟内使用一次性链接。浏览器默认保持登录 10 天，在有效期内继续使用会续期。换浏览器或登录过期，回微信再发「工作台」即可。</p><h2><small>05</small>0.3.3 增加了什么？</h2><p>个人应用工作台从 0.3.2 开始提供。<strong>0.3.3 增加了个人投递记录和按编号补发。</strong>比如今天的晨报没在聊天里出现，可以先从工作台打开已更新的报告，再发「投递记录」查通知的发送状态。</p><p>附件投递失败或结果未确认时，微信桥会尝试把原件保存到已启用的个人工作台。记录里有文件名，就可以去「我的文件」找。电脑离线、空间不足或授权失效时，保存也可能失败。</p><footer><b>使用条件</b>　电脑保持开机、联网和唤醒，微信桥与所用的 AI 客户端保持运行。手机打开工作台和「我的文件」需要可用的 HTTPS 转发入口。<p>把 <a href="https://www.npmjs.com/package/weixin-bridge-mcp">微信桥 npm 地址</a> 发给有安装权限的电脑端 AI，请它安装或升级微信桥并检查 MCP 配置。首次连接时，在目标对话里说「连接微信」，选择个人线路，按提示扫码。</p><a href="https://github.com/joinwell52-AI/weixin-bridge">微信桥开源仓库</a>　·　<a href="https://github.com/joinwell52-AI/weixin-bridge/releases/tag/v0.3.3">0.3.3 版本说明</a></footer></article>

<style scoped>
.wxnote{max-width:832px;margin:auto;overflow-wrap:anywhere;font-size:17px;line-height:1.85;padding:0 5% 36px}img{width:100%;display:block}figure{margin:25px auto}figure img{border:1px solid #dee7e6;border-radius:12px}figcaption,footer{font-size:14px;color:#536970;line-height:1.7;margin-top:10px}h1,h2{line-height:1.46;letter-spacing:-.025em;color:#112c35;text-wrap:balance}h1{font-size:clamp(26px,4vw,37px);margin:28px 0 16px}h2{margin:35px 0 10px;font-size:clamp(21px,3vw,25px);border-top:1px solid #d8e3e3;padding-top:24px}small{font:700 18px Arial;margin-right:12px}small,strong,b,a{color:#005b49}.lead{font-size:19px;font-weight:600}aside,blockquote{margin:22px 0;padding:18px;background:#edf8f2;border-left:4px solid #005b49}aside p{margin:6px 0 0}ol{padding-left:25px}li{margin-bottom:12px}footer{border-top:1px solid #ccdada;padding-top:16px;margin-top:36px}
nav{display:flex;justify-content:space-between;padding-top:22px}a{text-decoration:underline}h1{font-weight:750}h2{font-weight:700}li{list-style:decimal}figure img{max-width:100%}footer{padding-bottom:30px}
</style>
