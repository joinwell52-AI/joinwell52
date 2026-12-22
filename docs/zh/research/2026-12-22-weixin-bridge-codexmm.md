---
title: "在微信里，怎么让几个 AI 分工做一件事？"
description: "用 CodexMM 给不同的对话选择模型，再用微信桥接入同一个群聊。发 @所有 分别听取意见，发 @协作 让助手分工、小桥汇总。"
cover: "/assets/wxbr-codexmm-1222/weixin-bridge-promo.png"
date: "2026-12-22"
published_date: "2026-12-22"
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
import { withBase } from "vitepress"
import { ref } from "vue"
const active = ref(0)
</script>

<article class="wbmm04"><nav><b>观察笔记　/　04</b><a :href="withBase('/en/research/2026-12-22-weixin-bridge-codexmm')">English →</a></nav><h1>在微信里，怎么让几个 AI 分工做一件事？</h1><figure><div class="reel"><video playsinline controls preload="none" :poster="withBase('/assets/wxbr-codexmm-1222/multimodel.png')" aria-label="微信桥 × CodexMM · 多模型群聊 / Multi-model group chat" :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-codexmm.mp4')"></video><div><h2>微信桥 × CodexMM</h2><div class="watch-note"><span class="wide-hint">观看左边动画，更快理解！</span><span class="small-hint">观看上方动画，更快理解！</span></div><p>用 CodexMM 给电脑上的每段对话选好模型，再用微信桥把它们接入同一个群聊。</p><p>想听每位助手的意见，发 <b>@所有</b>。想让它们分工，再由小桥汇总，发 <b>@协作</b>。</p></div></div></figure><div class="copy"><p>微信桥是一款开源 MCP 工具，能把个人微信和电脑上正在运行的 AI 对话连起来。配合开源的多模型启动器 CodexMM，你可以给不同的 Codex 对话分别选用 DeepSeek、豆包或 GPT，再把这几段对话作为助手接入同一个微信桥群聊。</p><p>在手机上打开微信，<strong>发 <code>@所有</code>，可以看到各个助手对同一个问题的回答。发 <code>@协作</code>，可以让助手们分头处理，再由群聊主持人小桥汇总成一份答复。</strong></p></div><figure class="cover"><img :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-promo.png')" alt="微信桥官方产品图 · 在微信里连接电脑上的 AI 对话"></figure><div class="copy"><h2>微信里点助手，电脑上选模型</h2><p>每位助手背后，都有一段独立的电脑对话。微信桥把你在群里点到的名字和这段对话对应起来。</p><p>比如，把使用 DeepSeek 的对话登记为「研究助手」，把使用豆包的对话登记为「编辑助手」。在群里发 <code>@研究助手</code>，微信桥就把问题送到第一段对话。<strong>你点的是登记时取的名字。</strong> 想改用另一个模型，可以回到电脑，在对应的对话里切换。</p></div><figure class="copy official"><a href="https://github.com/joinwell52-AI/CodexMM" target="_blank" rel="noopener"><img alt="CodexMM 模型菜单，列出 DeepSeek 与 Doubao 等选项" :src="withBase('/assets/wxbr-codexmm-1222/report-native-model-menu.png')"></a><figcaption>CodexMM 官方截图。每段对话可以在输入框下方单独选择模型。</figcaption></figure><div class="copy"><p>如果只是想出门后接着和电脑上的一个 AI 聊，单用微信桥就可以。想在同一个微信窗口里比较几个模型的判断、让它们一起完成任务，再用 CodexMM 配好各自的模型。</p><h2>@所有 和 @协作，区别在哪？</h2><p><strong>发 <code>@所有</code>，你来比较。</strong> 小桥和群里已获准参与的个人助手分别回答同一个问题。微信桥会保留每位的署名。几份短回复有时会合在一条消息里，仍能看出谁说了什么。</p><p><strong>发 <code>@协作</code>，小桥来汇总。</strong> 你先看到本轮分工，微信桥同时向各位助手征询意见。小桥收到回复后，整理成一份群内答复，附上参与助手和各自的状态。只需要一份结果时，可以直接发 <code>@协作</code>。</p></div><aside class="lab"><b>换个问法，看看谁会回复</b><div class="pills"><button type="button" data-tab="0" @click="active = 0" :aria-pressed="active === 0">@所有</button><button type="button" data-tab="1" @click="active = 1" :aria-pressed="active === 1">@协作</button><button type="button" data-tab="2" @click="active = 2" :aria-pressed="active === 2">@研究助手</button><button type="button" data-tab="3" @click="active = 3" :aria-pressed="active === 3">@协作 指定两位</button></div><div aria-live="polite"><div class="route" v-show="active === 0"><div class="cmd">@所有 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>直接回答</b><div>小桥、研究助手、编辑助手、审校助手</div></div><div class="pair"><b>群里看到</b><div>小桥和三位助手各自署名的意见</div></div></div><div class="route" v-show="active === 1"><div class="cmd">@协作 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>分工参与</b><div>研究助手、编辑助手、审校助手</div></div><div class="pair"><b>群里看到</b><div>小桥汇总的一份答复，附分工和状态</div></div></div><div class="route" v-show="active === 2"><div class="cmd">@研究助手 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>直接回答</b><div>研究助手</div></div><div class="pair"><b>群里看到</b><div>研究助手的回答，群成员都能看见</div></div></div><div class="route" v-show="active === 3"><div class="cmd">@协作 @研究助手 @编辑助手 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>分工参与</b><div>研究助手、编辑助手</div></div><div class="pair"><b>群里看到</b><div>小桥汇总的一份答复，附分工和状态</div></div></div></div><small>离线演示，假设群内已登记并批准三位助手。切换指令不会发送消息。</small></aside><div class="copy"><p>有个容易混淆的地方。单发 <code>@研究助手</code>，由它在群里回答。发 <code>@协作 @研究助手 @编辑助手</code>，则由这两位提供意见，小桥负责汇总。省略 <code>@协作</code> 后面的名字，就会征询群里全部已获准参与的个人助手。</p><h2>分工由谁决定？</h2><p>微信桥会看问题的类型，也会看点名的顺序。一般的方案讨论，第一位助手提出做法，第二位检查风险和前提，第三位核对事实和数字。换成读附件，分工就变成提取信息、复核细节、交叉核对疑点。</p><p>所以，<strong>助手叫什么、用哪个模型、这次分到什么工作，是三件事。</strong> 名字由你登记，模型在 CodexMM 里选，这一轮的分工看微信桥发来的提示。</p><p>中途发 <code>协作状态</code>，可以私下查看最近一轮的进度。某位助手超时，小桥仍可汇总已经收到的意见。看汇总时，可以顺手确认关键的那位助手有没有参与。</p><h2>怎样把几个 AI 接到自己的微信？</h2><p>这里的群聊由微信桥在微信的 ClawBot 窗口里提供。一个微信账号可以接入多段电脑对话，自己一个人也能用。</p><ol><li><strong>给每个助手建一段对话。</strong> 在 CodexMM 中配置模型服务，在它的独立配置里接入微信桥。新建几段 Codex 对话，分别选好模型，说「连接微信」，选择个人线路。可以复用同一个微信账号。</li><li><strong>给小桥另开一段群聊。</strong> 在新对话中连接微信，选择「群聊线路」，设置群名和群主。在微信里发 <code>线路</code>，按列表序号回复，例如 <code>选 2</code>。</li><li><strong>把个人助手登记进群。</strong> 发 <code>登记我的AI</code> 查看可选线路，按实际序号发 <code>登记我的AI 1 研究助手</code>，再发 <code>确认登记AI</code>。逐位登记，需要审批时请群主批准。发 <code>成员</code> 就能核对名字。</li></ol><p>使用时让电脑保持唤醒、联网，相关对话保持运行。<code>@协作</code> 还需要接通电脑端的群聊任务队列。点名只决定谁来回答，群里的人都能看到回复。要单独聊，发 <code>线路</code> 切回个人对话。</p></div><div class="copy links"><strong>开源项目与使用说明</strong><p><a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge">微信桥源码与安装</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/CodexMM/releases/latest">下载 CodexMM</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge#codexmm">多模型群聊设置</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/user-manual.md">微信桥手册</a></p></div></article>

<style>
.wbmm04 *{box-sizing:border-box}
.wbmm04{--ink:#142d39;--muted:#536b72;--green:#006958;--rule:#dbe7e4;--pale:#eaf8f3}
.wbmm04{font:17px/1.91 "Segoe UI","Microsoft YaHei UI","PingFang SC",sans-serif;color:var(--ink);background:#fff;overflow-wrap:anywhere}.wbmm04{max-width:960px;padding:0 34px 55px;margin:auto}.wbmm04 nav{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid var(--rule);padding:21px 0 17px;margin-bottom:34px}
.wbmm04 nav b{font-size:14px;letter-spacing:.06em;display:flex;gap:12px;align-items:center}
.wbmm04 nav b:before{content:'';width:14px;height:14px;display:block;background:#19bd92;border-radius:50% 50% 50% 0;transform:rotate(-14deg)}
.wbmm04 button{border:1px solid #c1d6d2;padding:7px 15px;border-radius:30px;background:transparent;color:var(--green);font:600 14px/1.4 inherit;cursor:pointer;font-family:inherit}
.wbmm04 button:focus-visible,.wbmm04 a:focus-visible{outline:3px solid #df9521;outline-offset:4px}
.wbmm04 button:hover{background:var(--pale)}.wbmm04 .eyebrow{letter-spacing:.09em;color:var(--green);font-size:14px;font-weight:650}
.wbmm04 h1{font-size:clamp(31px,4.25vw,46px);line-height:1.32;letter-spacing:-.04em;text-wrap:balance;margin:12px 0 26px}
.wbmm04 h2,.wbmm04 h3{line-height:1.45;letter-spacing:-.026em;text-wrap:pretty}
.wbmm04 h2{font-size:1.63rem;margin:52px 0 18px}
.wbmm04 h3{font-size:1.25rem;margin:36px 0 15px}
.wbmm04 img{display:block;width:100%;height:auto}
.wbmm04 .cover{border-radius:17px;margin-bottom:32px}
.wbmm04 .copy,.wbmm04 .lab,.wbmm04 footer{max-width:735px;margin:0 auto}.wbmm04 p{margin:15px 0}.wbmm04 strong{color:#133a42}
.wbmm04 blockquote{background:#edf8f2;border-left:4px solid #18ad7d;padding:16px 24px;border-radius:0 12px 12px 0;margin:22px 0;font-size:1.05em;color:#064b3e}
.wbmm04 blockquote p{margin:0}.wbmm04 code{font:600 .92em/1.7 "Segoe UI","Microsoft YaHei",sans-serif;padding:.11em .31em;border-radius:5px;color:#005d4b;background:var(--pale)}
.wbmm04 a{color:var(--green);text-underline-offset:4px}.wbmm04 ol{padding-left:1.5em}.wbmm04 li{padding-left:5px;margin-bottom:14px}.wbmm04 li::marker{font-weight:bold;color:var(--green)}
.wbmm04 figure{margin:26px auto}.wbmm04 figcaption,.wbmm04 small{color:var(--muted);font-size:14px;line-height:1.65}.wbmm04 figcaption{text-align:center;margin-top:12px}
.wbmm04 .reel{display:grid;grid-template-columns:minmax(0,293px) 1fr;gap:6%;align-items:center;background:radial-gradient(ellipse at 12% 15%,#184964,#091c34 74%);border-radius:20px;padding:28px 6% 28px 4%;color:white}
.wbmm04 video{width:100%;aspect-ratio:9/16;display:block;background:#091834;border-radius:12px;box-shadow:0 14px 48px #03122670}
.wbmm04 .reel h2{font-size:1.9rem;margin:12px 0 4px}.wbmm04 .reel .kicker{font-size:13px;letter-spacing:.14em;font-weight:700;color:#8efbd5}
.wbmm04 .reel p{font-size:.94em;line-height:1.65;color:#d2e3f1;margin:8px 0 22px}
.wbmm04 .stills{display:flex;gap:16px;margin:auto;justify-content:center;max-width:680px}.wbmm04 .stills img{width:calc(50% - 8px);aspect-ratio:9/16;border-radius:14px}
.wbmm04 .lab{padding:22px 26px;border:1px solid #cbe2d8;border-radius:16px;background:#f8fcfa;margin-top:24px;margin-bottom:20px}
.wbmm04 .pills{display:flex;gap:8px;flex-wrap:wrap}.wbmm04 .pills button{font-size:14px;line-height:1.4}.wbmm04 .pills [aria-pressed=true]{background:var(--green);color:white;border-color:var(--green)}
.wbmm04 .lab .cmd{margin:20px 0 12px;font:600 16px/1.65 Consolas,"Microsoft YaHei",sans-serif;color:#13493c}
.wbmm04 .pair{display:grid;grid-template-columns:105px 1fr;gap:10px;line-height:1.55;padding:11px 0;border-top:1px solid var(--rule);font-size:16px}.wbmm04 .pair b{color:var(--green)}.wbmm04 .lab small{display:block;margin-top:8px}
.wbmm04 footer{margin-top:40px;padding-top:20px;border-top:1px solid var(--rule);color:var(--muted);font-size:14px;line-height:1.75}.wbmm04 footer p{margin:8px 0}
@media(max-width:670px){
.wbmm04{padding:0 19px 36px}.wbmm04 nav{margin-bottom:24px;padding:14px 0}.wbmm04 nav b{font-size:13px;gap:7px}.wbmm04 h1{font-size:29px;line-height:1.38;margin-bottom:18px}.wbmm04 h2{font-size:1.37rem;margin-top:39px}.wbmm04 .cover{border-radius:12px;margin-bottom:22px}
.wbmm04{font-size:16px;line-height:1.85}.wbmm04 .reel{display:flex;flex-direction:column;gap:20px;padding:18px 16px 22px}.wbmm04 .reel>div{width:100%}.wbmm04 .reel h2{font-size:1.4rem;margin:5px 0}.wbmm04 .reel p{margin:6px 0 14px}.wbmm04 video{width:min(100%,295px,41vh)}
.wbmm04 .stills{gap:8px}.wbmm04 .stills img{width:calc(50% - 4px);border-radius:8px}.wbmm04 blockquote{padding:13px 16px}.wbmm04 .lab{padding:17px 13px}.wbmm04 .pills{gap:5px}.wbmm04 .pills button{padding:7px 9px;font-size:13px}.wbmm04 .pair{font-size:15px;grid-template-columns:80px 1fr}.wbmm04 .lab .cmd{font-size:14px}
}

.wbmm04 .eyebrow{font-size:19px;letter-spacing:.015em}
.wbmm04 .cover{margin:30px auto 0;max-width:820px;overflow:hidden}
.wbmm04 .official{margin:22px auto 24px;max-width:620px}
.wbmm04 .official img{border-radius:16px;border:1px solid #d7e4e4}
.wbmm04 .links{padding:20px 0;border-block:1px solid var(--rule);margin:32px auto}
.wbmm04 .links p{margin:.35em 0 0;font-size:.93rem}
.wbmm04 .pills{margin:14px 0 6px}.wbmm04 .pair{grid-template-columns:110px 1fr}
@media(max-width:670px){.wbmm04 .eyebrow{font-size:16px}.wbmm04 .pills{display:grid;grid-template-columns:1fr 1.2fr}.wbmm04 .pair{grid-template-columns:90px 1fr}}
@media(prefers-reduced-motion:no-preference){.wbmm04 .route:not([hidden]){animation:wbmmin .26s ease-out}@keyframes wbmmin{from{opacity:.3;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}}
.wbmm04 .reel b{color:#8efbd5;white-space:nowrap}.wbmm04 .reel p:last-child{margin-bottom:0}.wbmm04 .reel h2{margin:0 0 16px}.wbmm04 .reel p{line-height:1.8}

.wbmm04 .watch-note{font-weight:600;color:#8efbd5;line-height:1.55;margin:0 0 14px}.wbmm04 .small-hint{display:none}@media(max-width:670px){.wbmm04 .wide-hint{display:none}.wbmm04 .small-hint{display:inline}}

.wbmm04{background:var(--vp-c-bg);color:var(--vp-c-text-1);padding-top:20px}
.wbmm04 nav{margin-bottom:24px;padding-top:0}
.wbmm04 h1,.wbmm04 h2,.wbmm04 h3{font-weight:700}
.wbmm04 .reel h2{color:white}
.wbmm04 ol{list-style:decimal}
.wbmm04 a{text-decoration:underline}
.wbmm04 nav a{font-size:15px;font-weight:600}
.wbmm04 .lab button{font-family:inherit;cursor:pointer}
.wbmm04 .copy code{white-space:normal}
.dark .wbmm04{--green:#83ecc3;--pale:#173e39;--muted:#bdcacf;--rule:#435462}
.dark .wbmm04 strong{color:#d9f3ee}
.dark .wbmm04 .lab{background:#162d30;border-color:#536b72}
.dark .wbmm04 .cmd,.dark .wbmm04 code{color:#9ff4d4}
.dark .wbmm04 .pills [aria-pressed=true]{color:#183a33}
@media(max-width:670px){.wbmm04{padding:15px 18px 45px}.wbmm04 nav{margin-bottom:16px}.wbmm04 h1{font-size:28px}}

</style>
