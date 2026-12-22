---
title: "在微信里，怎么让几个 AI 分工做一件事？"
description: "微信桥让团队成员和各自的 AI 助手在同一个群里协作。普通群聊不消耗模型 Token，发 @所有 听取意见，发 @协作 让小桥汇总。"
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

<article class="wbmm04"><nav><b>观察笔记　/　04</b><a :href="withBase('/en/research/2026-12-22-weixin-bridge-codexmm')">English →</a></nav><h1>在微信里，怎么让几个 AI 分工做一件事？</h1><figure><div class="reel"><video playsinline controls preload="none" :poster="withBase('/assets/wxbr-codexmm-1222/multimodel.png')" aria-label="微信桥 × CodexMM · 多模型群聊 / Multi-model group chat" :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-codexmm.mp4')"></video><div><h2>微信桥 × CodexMM</h2><div class="watch-note"><span class="wide-hint">观看左边动画，更快理解！</span><span class="small-hint">观看上方动画，更快理解！</span></div><p>团队成员在群里聊天，不消耗模型 Token。需要 AI 回答时，再用 <b>@</b> 点名。</p><p>想听各个 AI 的意见，发 <b>@所有</b>。想让它们分工，再由小桥汇总，发 <b>@协作</b>。</p></div></div></figure><div class="copy"><p>微信桥是一款开源 MCP 工具，把个人微信和电脑上的 AI 对话连起来。它在微信的 ClawBot 窗口里提供群聊，<strong>同事可以一起进群，每个人也可以带上自己的 AI 助手。</strong> </p><p><strong>团队成员平时在群里聊天，不调用模型，不消耗模型 Token。需要 AI 回答时，再用 <code>@</code> 点名。</strong></p><p>配合开源的多模型启动器 CodexMM，团队可以给不同的电脑对话选用 DeepSeek、豆包或 GPT。<strong>CodexMM 负责选模型，微信桥负责把团队成员和获准参与的助手接到同一个群。</strong></p></div><figure class="cover"><img :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-promo.png')" alt="微信桥官方产品图 · 在微信里连接电脑上的 AI 对话"></figure><div class="copy"><h2>同事之间怎么聊，AI 什么时候回答？</h2><p>同事发来一份报告，另一位成员回复「第二页的数字我再核一下」。这条普通消息带着发言人的称呼转给群里其他成员，AI 不会自动插话。</p><p>有人接着发 <code>@审校助手 第二页的数字和附表一致吗？</code>，这时由审校助手回答。其他同事能看到回复，也能补充数据、纠正错误，最后一起决定怎么改。</p><p>点名后，微信桥会把问题和近期群聊记录交给被点名的助手。随请求送入模型的内容会计入该次输入，助手生成的回答也会消耗 Token。</p><p>发 <code>成员</code>，可以看到加入群聊的微信用户，也能看到小桥和已登记的 AI 助手。发 <code>@所有</code> 是请小桥和已获准参与的助手各自回答。要请同事表态，直接在群里问大家就行。</p><h2>团队成员和多条个人线路，怎么汇到一个群里？</h2><p><strong>先建一条群聊线路，再把个人线路逐条登记为这个群的助手。</strong> 一条个人线路对应电脑上的一段对话。登记之后，你既能留在群里点名，也能切回原来的个人线路单独聊。每段对话仍保留自己的聊天记录。</p><h3>第一步，在电脑上建群</h3><p>在 CodexMM 中配置好模型服务，接入微信桥。新开一段独立的 Codex 对话，发「连接微信」，这次选 <strong>群聊线路</strong>，填写群名，例如「工作组」，再选择群主微信号。这段对话留给小桥主持群聊。</p><p>群主在微信里发 <code>线路</code>，按序号切进「工作组」。要邀请同事，进入群后发 <code>拉人 小李</code>。小李的微信号要先绑定到这台电脑。小李收到邀请后发 <code>加群 工作组</code> 接受，再发 <code>线路</code> 选这个群。</p><p><strong>到这里，同事就能一起聊天、发图片和文件了。</strong> 没有个人 AI 也能参加讨论。想把自己的助手带进群，再做下面两步。只有一个人使用时，可以跳过邀请。</p><h3>第二步，准备要加入的个人线路</h3><p>如果你已有几条个人线路，可以直接跳到第三步。还没有的话，给每位助手各开一段对话，在 CodexMM 里分别选模型。每段对话都发「连接微信」，这次选择 <strong>个人线路</strong>，复用同一个微信账号。</p></div><figure class="copy official"><a href="https://github.com/joinwell52-AI/CodexMM" target="_blank" rel="noopener"><img alt="CodexMM 模型菜单，列出 DeepSeek 与 Doubao 等选项" :src="withBase('/assets/wxbr-codexmm-1222/report-native-model-menu.png')"></a><figcaption>CodexMM 官方截图。每段对话可以在输入框下方单独选择模型。</figcaption></figure><div class="copy"><h3>第三步，在手机上进入同一个群，逐条登记</h3><p>在微信的 ClawBot 窗口里发 <code>线路</code>，找到带「群聊」的工作组。假如它排第 2，就回复 <code>选 2</code>。看到已切换到工作组的提示后，留在这个群里完成下面的操作。</p><ol><li>发 <code>登记我的AI</code>。微信桥会列出你可以加入本群的个人线路。</li><li>假如「研究对话」在这张列表里排第 3，就发 <code>登记我的AI 3 研究助手</code>。核对提示里的群名、对话名和助手名，再单独发 <code>确认登记AI</code>。</li><li>留在同一个群里，再发一次 <code>登记我的AI</code>。从新列表里选下一条，取名、确认。要加几位助手，就登记几次。</li></ol><p><strong>两张列表的序号要分开看。</strong> <code>线路</code> 的序号用来切换聊天，<code>登记我的AI</code> 的序号用来选助手。已登记的线路会从可选名单中移除，下一次要按新名单选。</p><div class="registration"><strong>一次本地登记测试 · 一个账号，三条个人线路</strong><table><thead><tr><th>个人对话</th><th>在「线路」中</th><th>本轮登记指令</th></tr></thead><tbody><tr><td>研究对话</td><td>4</td><td>登记我的AI 3 研究助手</td></tr><tr><td>编辑对话</td><td>1</td><td>登记我的AI 1 编辑助手</td></tr><tr><td>审校对话</td><td>3</td><td>登记我的AI 1 审校助手</td></tr></tbody></table><small>测试用模拟账号验证了登记和成员列表。每一行都重新查询了可选线路，并单独发送了确认指令。最后两行都选 1，因为编辑对话加入后，审校对话排到了第一位。</small></div><h3>第四步，核对成员和审批状态</h3><p><strong>人进群看邀请，助手进群看审批。</strong> 同事接受群主的有效邀请就能加入，无需再批一次。群主登记自己的助手，确认后直接生效。</p><p>如果小李登记了「审校助手」，他发 <code>确认登记AI</code> 后，群主会收到申请。群主发 <code>待审批AI</code> 核对申请人和助手名，再发 <code>批准AI 审校助手</code>。这里填助手名。最后发 <code>成员</code>，核对小李和他的审校助手是否都在名单里。</p><p>忘了命令，在微信里发 <code>群聊帮助</code> 就能调出菜单。下方也按这五类整理了命令，方便随时查阅。</p><h2>@所有 和 @协作，区别在哪？</h2><p><strong>发 <code>@所有</code>，你来比较。</strong> 小桥和群里已获准参与的个人助手分别回答同一个问题。微信桥会保留每位的署名。几份短回复有时会合在一条消息里，仍能看出谁说了什么。</p><p><strong>发 <code>@协作</code>，小桥来汇总。</strong> 你先看到本轮分工，微信桥同时向各位助手征询意见。小桥收到回复后，整理成一份群内答复，附上参与助手和各自的状态。只需要一份结果时，可以直接发 <code>@协作</code>。</p></div><aside class="lab"><b>换个问法，看看谁会回复</b><div class="pills"><button type="button" data-tab="0" @click="active = 0" :aria-pressed="active === 0">@所有</button><button type="button" data-tab="1" @click="active = 1" :aria-pressed="active === 1">@协作</button><button type="button" data-tab="2" @click="active = 2" :aria-pressed="active === 2">@研究助手</button><button type="button" data-tab="3" @click="active = 3" :aria-pressed="active === 3">@协作 指定两位</button></div><div aria-live="polite"><div class="route" v-show="active === 0"><div class="cmd">@所有 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>直接回答</b><div>小桥、研究助手、编辑助手、审校助手</div></div><div class="pair"><b>群里看到</b><div>小桥和三位助手各自署名的意见，团队成员可接着讨论</div></div></div><div class="route" v-show="active === 1"><div class="cmd">@协作 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>分工参与</b><div>研究助手、编辑助手、审校助手</div></div><div class="pair"><b>群里看到</b><div>小桥汇总的一份答复，附分工和状态</div></div></div><div class="route" v-show="active === 2"><div class="cmd">@研究助手 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>直接回答</b><div>研究助手</div></div><div class="pair"><b>群里看到</b><div>研究助手的回答，群成员都能看见</div></div></div><div class="route" v-show="active === 3"><div class="cmd">@协作 @研究助手 @编辑助手 这份报告发布前，还要核对哪些内容？</div><div class="pair"><b>分工参与</b><div>研究助手、编辑助手</div></div><div class="pair"><b>群里看到</b><div>小桥汇总的一份答复，附分工和状态</div></div></div></div><small>离线演示。假设团队成员已将三位助手带进群。点名只决定谁来回答，群里的同事都能看到回复。</small></aside><div class="copy"><p>有个容易混淆的地方。单发 <code>@研究助手</code>，由它在群里回答。发 <code>@协作 @研究助手 @编辑助手</code>，则由这两位提供意见，小桥负责汇总。省略 <code>@协作</code> 后面的名字，就会征询群里全部已获准参与的个人助手。</p><h2>分工由谁决定？</h2><p>微信桥会看问题的类型，也会看点名的顺序。一般的方案讨论，第一位助手提出做法，第二位检查风险和前提，第三位核对事实和数字。换成读附件，分工就变成提取信息、复核细节、交叉核对疑点。</p><p>所以，<strong>助手叫什么、用哪个模型、这次分到什么工作，是三件事。</strong> 名字由你登记，模型在 CodexMM 里选，这一轮的分工看微信桥发来的提示。</p><p>中途发 <code>协作状态</code>，可以私下查看最近一轮的进度。某位助手超时，小桥仍可汇总已经收到的意见。看汇总时，可以顺手确认关键的那位助手有没有参与。</p><p>使用时让电脑保持唤醒、联网，相关对话保持运行。<code>@协作</code> 还需要接通电脑端的群聊任务队列。点名只决定谁来回答，群里的人都能看到回复。要单独聊，发 <code>线路</code> 切回个人对话。</p><h2>群聊帮助，随用随查</h2><p>在微信里发 <code>群聊帮助</code> 查看菜单。下方点开任一组即可查看具体用法。箭头表示分条发送，称呼、群名、序号和助手名按自己的列表填写。</p><div class="groupguide"><details open><summary>问 AI</summary><dl><div><dt><code>@小桥 问题</code></dt><dd>只请小桥回答。</dd></div><div><dt><code>@所有 问题</code></dt><dd>小桥和已获准参与的个人助手各自署名回答。这条指令只点名 AI。</dd></div><div><dt><code>@协作 问题</code></dt><dd>小桥征询已获准参与的个人助手，汇总成一份答复。</dd></div><div><dt><code>@协作 @助手甲 @助手乙 怎么降本？</code></dt><dd>只让这两位参与，小桥汇总。把助手甲、助手乙换成「群成员」里显示的名字。</dd></div><div><dt><code>协作状态</code></dt><dd>私下查看最近一轮分工和进度。</dd></div></dl></details><details><summary>看图和读文件</summary><p>先把图片或文件发到群里，5 分钟内在同一个群里发看图或读文件的指令。换成 @所有，可以让大家分别看。群消息、附件和回答全群可见。</p><dl><div><dt><code>@小桥 看图片</code></dt><dd>请小桥查看刚发到本群的图片，可以接着写想核对的细节。</dd></div><div><dt><code>@小桥 读文件</code></dt><dd>请小桥读取刚发的文件。要分别听意见，可以把 @小桥 换成 @所有。</dd></div><div><dt><code>@小桥 生成一份 PDF 报告</code></dt><dd>把讨论整理成报告，需要电脑端具备对应的文档生成能力。</dd></div><div><dt><code>@小桥 生成 HTML 图文，支持交互式计算</code></dt><dd>把讨论整理成图文页面，可补充要试算的参数。</dd></div><div><dt><code>@小桥 再发一次 PDF</code></dt><dd>请原来交付报告的助手重发本群的 PDF。</dd></div></dl></details><details><summary>查看和补收</summary><p>想回顾讨论用「群聊记录」，接收暂停用「继续」，漏收了消息用「补看」。</p><dl><div><dt><code>AI能力</code></dt><dd>查看助手和功能菜单。</dd></div><div><dt><code>群成员</code> / <code>成员</code></dt><dd>任选一个，查看当前群里有哪些人、哪些 AI 可以点名。</dd></div><div><dt><code>工作台</code></dt><dd>打开对话和文件。</dd></div><div><dt><code>群聊记录</code></dt><dd>查看最近一轮有回答的群聊问答。</dd></div><div><dt><code>群聊记录 2</code></dt><dd>回看上一轮问答。</dd></div><div><dt><code>继续</code></dt><dd>消息投递暂停时，恢复接收后续消息。</dd></div><div><dt><code>补看</code></dt><dd>私下补收此前明确投递失败、仍可补发的群消息。只有你看到补发内容。</dd></div></dl></details><details><summary>线路和助手</summary><dl><div><dt><code>线路</code> → <code>选 1</code></dt><dd>先发「线路」，再按返回的序号选择聊天。1 仅为示例。</dd></div><div><dt><code>登记我的AI</code> → <code>登记我的AI 1 研究助手</code> → <code>确认登记AI</code></dt><dd>分三条发送。第二条使用本轮登记名单中的序号。其他成员提交后须等群主批准。</dd></div><div><dt><code>撤销AI 名称</code></dt><dd>撤销自己登记的助手。群主也可以撤销其他成员登记的助手。</dd></div><div><dt><code>加群 群名</code> / <code>加群 邀请编号</code></dt><dd>二选一，接受群主发来的有效邀请。同名群聊按提示使用邀请编号。</dd></div><div><dt><code>退群</code></dt><dd>退出当前群。群主想暂时离开，可切回个人线路。</dd></div></dl></details><details><summary>群主专用</summary><p>群主发邀请让人进群，审批的是其他成员登记的 AI。</p><dl><div><dt><code>拉人 称呼</code></dt><dd>邀请已绑定的微信账号。对方接受邀请后才能进群。</dd></div><div><dt><code>待审批AI</code></dt><dd>查看群成员提交的助手登记申请。</dd></div><div><dt><code>批准AI 名称</code></dt><dd>让指定助手加入本群。这里填助手名。</dd></div><div><dt><code>改群名 新名称</code></dt><dd>修改当前群名。</dd></div><div><dt><code>解散群聊</code> → <code>确认解散</code></dt><dd>分两次发送，确认后整个群聊解散。只想切换聊天时请使用「线路」。</dd></div></dl></details></div></div><div class="copy links"><strong>开源项目与使用说明</strong><p><a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge">微信桥源码与安装</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/CodexMM/releases/latest">下载 CodexMM</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge#codexmm">多模型群聊设置</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/user-manual.md">微信桥手册</a></p></div></article>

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
.wbmm04 .registration{margin:26px 0;padding:18px 20px;border-radius:12px;border:1px solid var(--rule)}
.wbmm04 .registration table{border-collapse:collapse;width:100%;table-layout:fixed;text-align:left;font-size:.94em;line-height:1.6;margin:14px 0}
.wbmm04 .registration th,.wbmm04 .registration td{padding:10px 7px;border-bottom:1px solid var(--rule);vertical-align:middle}
.wbmm04 .registration th:first-child{width:23%}.wbmm04 .registration th:nth-child(2){width:24%}
.wbmm04 .registration th:nth-child(2),.wbmm04 .registration td:nth-child(2){text-align:center}
.wbmm04 .registration td:last-child{color:var(--green);font-weight:600}
.wbmm04 .registration small{display:block}
@media(max-width:670px){.wbmm04 .registration{padding:14px 9px}.wbmm04 .registration table{font-size:13px}.wbmm04 .registration th,.wbmm04 .registration td{padding:8px 3px}.wbmm04 .registration th:first-child{width:25%}.wbmm04 .registration th:nth-child(2){width:20%}}
.wbmm04 .groupguide{margin:24px 0 32px}.wbmm04 .groupguide details{border:1px solid var(--rule);margin:12px 0;border-radius:12px;overflow:hidden}
.wbmm04 .groupguide summary{display:list-item;list-style:disclosure-closed inside;background:var(--pale);cursor:pointer;font-weight:700;color:var(--green);padding:13px 18px;line-height:1.5}
.wbmm04 .groupguide details[open] summary{list-style:disclosure-open inside}
.wbmm04 .groupguide details p{font-size:.95em;line-height:1.65;padding:0 18px;margin:16px 0 4px}
.wbmm04 .groupguide dl{padding:0 18px;margin:0}.wbmm04 .groupguide dl>div{display:grid;grid-template-columns:minmax(0,40%) 1fr;gap:18px;padding:14px 0;align-items:start;font-size:.94em;line-height:1.65}
.wbmm04 .groupguide dl>div+div{border-top:1px solid var(--rule)}
.wbmm04 .groupguide dt,.wbmm04 .groupguide dd{margin:0}.wbmm04 .groupguide dt code{background:none;padding:0;color:var(--green);font-size:1em;white-space:normal}
@media(max-width:670px){.wbmm04 .groupguide dl>div{display:block}.wbmm04 .groupguide dd{margin-top:4px}.wbmm04 .groupguide dl{padding:0 13px}.wbmm04 .groupguide summary{padding:13px}}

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
