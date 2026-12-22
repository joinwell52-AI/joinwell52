---
title: "How do you get several AI assistants to work together in WeChat?"
description: "Connect multiple CodexMM conversations to one Weixin Bridge group. Compare individual replies with @all or get one coordinated answer with @collab."
cover: "/assets/wxbr-codexmm-1222/weixin-bridge-promo.png"
date: "2026-12-22"
published_date: "2026-12-22"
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
import { withBase } from "vitepress"
import { ref } from "vue"
const active = ref(0)
</script>

<article class="wbmm04"><nav><b>FIELD NOTES　/　04</b><a :href="withBase('/zh/research/2026-12-22-weixin-bridge-codexmm')">阅读中文版 →</a></nav><h1>How do you get several AI assistants to work together in WeChat?</h1><figure><div class="reel"><video playsinline controls preload="none" :poster="withBase('/assets/wxbr-codexmm-1222/multimodel.png')" aria-label="微信桥 × CodexMM · 多模型群聊 / Multi-model group chat" :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-codexmm.mp4')"></video><div><h2>Weixin Bridge × CodexMM</h2><div class="watch-note"><span class="wide-hint">Watch the animation on the left for a quick overview.</span><span class="small-hint">Watch the animation above for a quick overview.</span></div><p>Choose a model for each conversation on your computer with CodexMM. Weixin Bridge brings those conversations into one group in WeChat.</p><p>Send <b>@all</b> to hear from each assistant. Send <b>@collab</b> to divide the work and get one summary from Xiaoqiao.</p></div></div></figure><div class="copy"><p>In WeChat, you can ask DeepSeek, Doubao and GPT the same question and read each answer. You can also ask them to share the work and have Xiaoqiao, the group host, bring their contributions back as one reply.</p><p>That’s how <strong>multi-model groups in Weixin Bridge</strong> work. Weixin Bridge is an open-source MCP tool that connects personal WeChat to AI conversations running on your computer. CodexMM is an open-source launcher that lets you pick a different model for each Codex conversation. You can register those conversations as assistants in one group.</p></div><figure class="cover"><img :src="withBase('/assets/wxbr-codexmm-1222/weixin-bridge-promo.png')" alt="Weixin Bridge connects WeChat to AI conversations on your desktop"></figure><div class="copy"><h2>How do several personal routes join one group?</h2><p><strong>Create one group route, then register each personal route as an assistant in that group.</strong> A personal route leads to one conversation on your computer. Registration gives that conversation a name in the group. You can still switch back to it privately, and each conversation keeps its own history.</p><h3>1. Create the group on your computer</h3><p>Configure model providers in CodexMM and connect Weixin Bridge. Open a separate Codex conversation, ask to connect to WeChat, choose <strong>Group route</strong>, name the group (for example, Team) and select the owner’s WeChat account. This conversation is where Xiaoqiao hosts the group.</p><p>Weixin Bridge provides the group inside the WeChat ClawBot window. One WeChat account is enough. You can keep any personal routes you have already connected.</p><h3>2. Prepare the personal routes</h3><p>Skip to step 3 if your personal routes are ready. Otherwise, open one conversation per assistant and choose a model for each in CodexMM. Ask each conversation to connect to WeChat, choose <strong>Personal route</strong> and reuse the same WeChat account.</p></div><figure class="copy official"><a href="https://github.com/joinwell52-AI/CodexMM" target="_blank" rel="noopener"><img alt="CodexMM model picker with DeepSeek and Doubao" :src="withBase('/assets/wxbr-codexmm-1222/report-native-model-menu.png')"></a><figcaption>CodexMM screenshot. Choose the model for each conversation below the message box.</figcaption></figure><div class="copy"><h3>3. Enter the group on your phone and register one route at a time</h3><p>In WeChat’s ClawBot window, send <code>线路</code> and find the group called Team. If the group is number 2, reply <code>选 2</code>. Once the switch is confirmed, stay in that group for all the registrations.</p><ol><li>Send <code>登记我的AI</code> to list personal routes available to this group.</li><li>If your research conversation is number 3 on this list, send <code>登记我的AI 3 Research</code>. Check the group, conversation and assistant name in the prompt. Send <code>确认登记AI</code> as a separate message.</li><li>In the same group, send <code>登记我的AI</code> again. Pick the next route from the refreshed list, name it and confirm. Repeat for each assistant.</li></ol><p><strong>The two lists have separate numbering.</strong> The number from <code>线路</code> switches chats. The number from <code>登记我的AI</code> identifies a route to register. Each registration removes that route from the available choices, so check the new list every time.</p><div class="registration"><strong>Local registration test · One account, three personal routes</strong><table><thead><tr><th>Chat</th><th>Route list</th><th>Registration command</th></tr></thead><tbody><tr><td>Research</td><td>4</td><td>登记我的AI 3 Research</td></tr><tr><td>Editing</td><td>1</td><td>登记我的AI 1 Editor</td></tr><tr><td>Review</td><td>3</td><td>登记我的AI 1 Reviewer</td></tr></tbody></table><small>A simulated account was used to check registration and group membership. Names are translated. Each row used a fresh list and a separate confirmation. The last two rows both use 1 because Review moved to the top after Editing joined.</small></div><h3>4. Check the group roster</h3><p>The owner’s own assistants join on confirmation. For another person to bring an assistant, the owner sends <code>拉人 Name</code> to invite an already linked WeChat account. The invitee accepts with <code>加群 Team</code>, switches to Team and registers a personal route there. The owner sends <code>待审批AI</code> to see pending requests and <code>批准AI AssistantName</code> to approve one.</p><p>Send <code>成员</code> to check that Xiaoqiao, Research, Editor and Reviewer appear in the same group. Sending <code>@Research Hello</code> reaches the conversation registered as Research. Its model is the one selected in CodexMM.</p><h2>When should you use @all or @collab?</h2><p><strong>With <code>@all</code>, you compare the answers.</strong> Xiaoqiao and every approved personal assistant respond to the same question. Weixin Bridge keeps the names on the replies, even if several short answers arrive in a single message.</p><p><strong>With <code>@collab</code>, Xiaoqiao prepares a summary.</strong> You see the assignments first. Weixin Bridge consults the assistants in parallel. Xiaoqiao sends the group one combined answer with each participant’s status. You can start directly with <code>@collab</code> whenever you want one answer.</p></div><aside class="lab"><b>Try a different command</b><div class="pills"><button type="button" data-tab="0" @click="active = 0" :aria-pressed="active === 0">@all</button><button type="button" data-tab="1" @click="active = 1" :aria-pressed="active === 1">@collab</button><button type="button" data-tab="2" @click="active = 2" :aria-pressed="active === 2">@Research</button><button type="button" data-tab="3" @click="active = 3" :aria-pressed="active === 3">@collab · Two</button></div><div aria-live="polite"><div class="route" v-show="active === 0"><div class="cmd">@all What should we check before publishing this report?</div><div class="pair"><b>Reply from</b><div>Xiaoqiao, Research, Editor, Reviewer</div></div><div class="pair"><b>Group sees</b><div>Individually attributed replies from the host and all three assistants</div></div></div><div class="route" v-show="active === 1"><div class="cmd">@collab What should we check before publishing this report?</div><div class="pair"><b>Contributors</b><div>Research, Editor, Reviewer</div></div><div class="pair"><b>Group sees</b><div>One summary from Xiaoqiao with the assignments and status</div></div></div><div class="route" v-show="active === 2"><div class="cmd">@Research What should we check before publishing this report?</div><div class="pair"><b>Reply from</b><div>Research</div></div><div class="pair"><b>Group sees</b><div>A reply from Research, visible to the whole group</div></div></div><div class="route" v-show="active === 3"><div class="cmd">@collab @Research @Editor What should we check before publishing this report?</div><div class="pair"><b>Contributors</b><div>Research, Editor</div></div><div class="pair"><b>Group sees</b><div>One summary from Xiaoqiao with the assignments and status</div></div></div></div><small>Local illustration with three approved assistants. Switching commands sends no messages.</small></aside><div class="copy"><p>Send <code>@Research</code> to get that assistant’s own reply in the group. Send <code>@collab @Research @Editor</code> to have those two contribute to a response prepared by Xiaoqiao. Leave the names out after <code>@collab</code> to include all approved personal assistants.</p><h2>How does the group divide the work?</h2><p>Weixin Bridge considers the type of question and the order of the names. For a general proposal, the first assistant suggests a plan, the second reviews risks and assumptions, and the third checks facts and figures. For an attachment, the jobs shift to extracting information, reviewing details and cross-checking uncertain points.</p><p><strong>An assistant’s name, model and assignment are separate choices.</strong> You register the name and select the model in CodexMM. Check the assignment message to see each assistant’s job for this round.</p><p>Send <code>/collab status</code> to check the latest progress privately. If someone times out, Xiaoqiao can still summarize the responses that arrived. Check the participation list to see whether a particular assistant contributed.</p><p>Keep your computer awake and online with the relevant conversations running. Collaboration requires the group’s desktop task queue to be connected. A mention determines who answers. Everyone in the group can see that answer. For a private exchange, send <code>线路</code> and switch back to a personal route.</p></div><div class="copy links"><strong>Open source and setup</strong><p><a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge">Weixin Bridge</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/CodexMM/releases/latest">Download CodexMM</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge#codexmm">Group setup</a>　·　<a target="_blank" rel="noopener" href="https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/user-manual.md">User manual</a></p></div></article>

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
