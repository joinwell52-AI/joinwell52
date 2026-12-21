---
title: "即页，AI 时代，不定义页面，只定义工作"
description: "一段聊天怎样变成可提交的页面？从一张验收单看即页的架构、本地存储、ERP 对接、定制与参数，再用微信桥在手机上继续工作。"
cover: "/assets/ipm-architecture-1222/cover-zh.png"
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
import { withBase } from 'vitepress'
import { ref } from 'vue'
const step = ref(0)
const viewer = ref(null)
function showImage(event) {
  const image = viewer.value.querySelector('img')
  image.src = event.currentTarget.src
  image.alt = event.currentTarget.alt
  viewer.value.showModal()
}
</script>

<article class="ipm1222">
<a class="langlink" :href="withBase('/en/research/2026-12-22-instant-page-mcp-architecture')">Read in English →</a>
<h1>即页，AI 时代，不定义页面，只定义工作</h1><p><img :src="withBase('/assets/ipm-architecture-1222/cover-zh.png')" alt="即页 Instant Page MCP｜AI 时代，不定义页面，只定义工作" width="1760" height="850" fetchpriority="high"></p><p>以前，我想给系统添一个页面，通常得找程序员。哪怕只用一次，也得把需求讲清楚，等人把界面做出来、把数据接上。</p><p>现在，我更愿意直接告诉 AI 这件事要怎么办。</p><p>“最好今天能用。”短片里，租车门店临时要做五一预订登记。把车型、取车时间和联系方式说清楚，平板上就有了带门店标志的预订表。</p><figure class="ipmfilm"><video controls playsinline preload="none" width="1280" height="720" :poster="withBase('/assets/video/ipm.jpg')" :src="withBase('/assets/video/ipm.mp4')" aria-label="即页短片《这么快？》"><a :href="withBase('/assets/video/ipm.mp4')">即页短片《这么快？》</a></video><figcaption>《这么快？》 · 20 秒 · 普通话对白 / 中英字幕 · 模拟预订数据</figcaption></figure><p>片里要收集的是预订信息。我自己改即页首页时，也碰到过类似的事。修改意见散在聊天记录里，我想逐条验收，就对 AI 说了这么一段话。</p><blockquote><p>把刚才聊到的修改意见整理一下。每一条都让我选「通过」还是「需修改」，旁边留个地方写备注。提交以后，告诉我还有哪几条没处理完。</p></blockquote><p>这段话连一个按钮放在哪儿都没提，却说清了三件事。<strong>用哪些资料、由人确认什么、最后交回什么结果。</strong></p><p><strong>即页（Instant Page MCP，简称 IPM）</strong> 是我为这类工作做的开源 MCP 工具。AI 把聊天里零散的信息整理成页面规格，即页据此生成可以操作的网页。人确认以后，AI 能读回结果，接着做原来的工作。</p><figure class="checks"><div class="choices"><button type="button" :aria-pressed="step === 0" @click="step = 0">生成页面</button><button type="button" :aria-pressed="step === 1" @click="step = 1">填写意见</button><button type="button" :aria-pressed="step === 2" @click="step = 2">提交回执</button></div><div v-show="step === 0"><img :src="withBase('/assets/ipm-architecture-1222/zh-form.png')" alt="待核对的首页验收单" class="enlarge" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"><figcaption>按这次任务生成，四条要求都处于待核对状态。</figcaption></div><div v-show="step === 1"><img :src="withBase('/assets/ipm-architecture-1222/zh-done.png')" alt="已填写核对结果的验收单" class="enlarge" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"><figcaption>逐项选择结果，备注单独填写。</figcaption></div><div v-show="step === 2"><img :src="withBase('/assets/ipm-architecture-1222/zh-receipt.png')" alt="网页提交回执" class="enlarge" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"><figcaption>提交后生成回执，宿主可以按页号读取数据。</figcaption></div></figure><p><em>我把这次修改即页首页时提过的四条要求，整理成了这张验收单。下拉框里的状态可以改，原始要求保留。</em></p><h2>一、产品架构｜一句话怎样变成一个页面？</h2><p>AI 擅长理解「刚才聊到的」指什么。即页负责把 AI 整理出来的内容变成能看、能填、能提交的界面。两者之间传递的是一份 JSON 页面规格。</p><p><img :src="withBase('/assets/ipm-architecture-1222/flow-zh.png')" alt="从对话到页面，再把提交结果带回原任务" class="enlarge" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"></p><p>拿上面的验收单来说，「每条意见」对应表格里的一行，「通过还是需修改」对应一个下拉框，「写备注」对应文本框。即页已经具备这些控件和校验逻辑。AI 只需要说明这次怎么组合它们。</p><p>在本机运行时，AI 客户端通过标准输入输出（stdio）调用 MCP 工具。即页的页面服务监听本机地址 <code>127.0.0.1</code>，返回页面链接和页号。浏览器用链接打开页面，AI 用页号取回结果。</p><p><strong>人看的是网页，程序拿到的是可以继续处理的数据。</strong> 例如，提交后只要找出所有标为「需修改」的行，就能生成下一轮待办。</p><h2>二、数据存储｜关掉页面，结果还在吗？</h2><p>我用 0.9.0 正式包做了一次本地测试。生成验收单时，页面目录里有两个文件。提交之后，又多了两个。</p><table><thead><tr><th>什么时候</th><th>文件</th><th>保存的内容</th></tr></thead><tbody><tr><td>生成时</td><td><code>page.json</code></td><td>页面规格、页号和状态判断所需的信息</td></tr><tr><td>生成时</td><td><code>open.html</code></td><td>提交前看到的网页</td></tr><tr><td>提交后</td><td><code>answer/answer.json</code></td><td>用户选择的动作、填写的字段值</td></tr><tr><td>提交后</td><td><code>answer/submitted.html</code></td><td>再次打开时看到的提交回执</td></tr></tbody></table><p>上表是一次性页面的文件。管理模式下，Windows 默认数据目录是 <code>%LOCALAPPDATA%\instant-page-mcp\data</code>。页面按业务上下文和请求编号分目录存放，具体路径形如 <code>contexts/&lt;上下文摘要&gt;/&lt;request_id&gt;/</code>。AI 回读时使用返回的 <code>page_id</code>。</p><p>日常持续登记用另一种方式。即页把录入页、列表页和详情页组织成一个<strong>工作包</strong>。每条记录都有自己的记录号，修订时保留历史值。本次预定义登记册的样例记录写在数据目录的 <code>work-package-records</code> 子目录里。这样，昨天登记的内容今天还可以查、可以改。</p><p>关闭浏览器不会删除管理模式下已保存的记录。链接到期只限制访问，也不会自动清除文件。命令行演示用的是临时目录，正常退出演示时会清理。</p><h2>三、对接机制｜原来的 ERP 能接吗？</h2><p>可以。只要能按约定提供数据、接收结果，原来的 ERP 就可以参与这套流程。支持 MCP 的 AI 客户端也可以通过适配程序和 ERP 配合。</p><p>例如，查询租金时，ERP 按授权范围查出候选车辆。即页把车牌列出来让人选。选择提交后，宿主系统读回车牌，再查询对应的交款明细，交给即页展示。</p><p>这里的<strong>宿主</strong>，就是发起任务、提供数据、接收结果的程序。哪些记录允许查询，审批人有没有权限，最后要不要写回正式业务库，都由宿主判断。接入即页本身不会自动获得 ERP 的读写权限。</p><p>即页把这些交互归纳成六个 MCP 工具。</p><table><thead><tr><th>工作步骤</th><th>调用的工具</th></tr></thead><tbody><tr><td>了解宿主开放了哪些字段、数据和动作</td><td><code>describe_page_context</code></td></tr><tr><td>根据本次任务生成页面</td><td><code>generate_interaction_page</code></td></tr><tr><td>用页号重新取得页面链接和状态</td><td><code>get_interaction_page</code></td></tr><tr><td>用页号读取提交结果</td><td><code>get_interaction_result</code></td></tr><tr><td>创建或打开一套可反复使用的登记页面</td><td><code>open_work_package</code></td></tr><tr><td>按登记册和记录号读取一条记录</td><td><code>get_work_package_record</code></td></tr></tbody></table><p>这次验收单提交后，我读回了四条结果。最后一行里，要求、选择和备注分开保存。需要处理哪一列，程序可以直接取值。</p><pre><code class="language-json">{&#10;  &quot;item&quot;: &quot;点击封面能播放视频&quot;,&#10;  &quot;status&quot;: &quot;通过&quot;,&#10;  &quot;notes&quot;: &quot;中英文播放页均已验证&quot;&#10;}&#10;</code></pre><p><a :href="withBase('/assets/ipm-architecture-1222/zh-answer.json')" download="zh-answer.json" target="_blank">查看这次试验的完整回读结果</a></p><h2>四、产品定制｜有现成的表单，能直接用吗？</h2><p>可以把已有表单的<strong>字段、选项和规则</strong>整理成即页能识别的定义，放在宿主的配置里。已有系统的 HTML、脚本或数据库表需要先做映射。</p><p><strong>临时工作，按需生成。</strong> 这次验收只需要三列。下次如果要分工，就增加「负责人」和「完成日期」。只要现有控件支持，改页面规格就可以重新生成。</p><p><strong>固定工作，复用预定义表单。</strong> 企业可以事先定义字段、必填规则、候选项和列表要显示的列，再给这套表单起一个固定的名字。比如项目自带的登记册已经定义好字段，调用时只需要提供登记册的名称。</p><pre><code class="language-json">{ &quot;package_ref&quot;: &quot;vehicle-intake&quot; }&#10;</code></pre><p>我加载了<a href="https://github.com/joinwell52-AI/instant-page-mcp/blob/v0.9.0/examples/work-package-context.json">这份预定义配置</a>，用这个名字打开登记册，填写并提交一条样例记录，再按记录号读回，里程字段的值是 18。<a :href="withBase('/assets/ipm-architecture-1222/evidence.json')" download="evidence.json" target="_blank">查看本地验证记录</a></p><p><strong>企业自己的样式也能保留。</strong> 宿主可以统一设置 Logo、品牌名、主色和间距。单个页面可以按需选用单列、双列或宽表布局。只读列、选项联动、按审批动作决定哪些内容必填，也都能写进规则。</p><h2>五、产品参数｜哪些由 AI 决定，哪些由系统决定？</h2><p>0.9.0 的核心运行在 Node.js 22 或更新版本上，没有第三方运行时依赖。参数分成两组，一组随每次任务变化，一组由部署方预先配置。</p><p><strong>每次任务给即页的参数</strong></p><table><thead><tr><th>参数</th><th>决定什么</th></tr></thead><tbody><tr><td><code>request_id</code></td><td>一次生成请求的 UUID。同一请求重试时，保持编号和规格不变</td></tr><tr><td><code>title</code>、<code>purpose</code></td><td>页面叫什么，打开后需要做什么</td></tr><tr><td><code>blocks</code></td><td>说明、摘要、明细、输入区等内容按什么顺序出现</td></tr><tr><td><code>fields</code>、<code>initial_values</code></td><td>哪些字段能填、怎样校验、打开时已经填好什么</td></tr><tr><td><code>actions</code></td><td>用户可以提交哪些动作。只读页设为空数组</td></tr><tr><td><code>appearance</code></td><td>主题、布局、语言和样式</td></tr></tbody></table><p>除 <code>request_id</code> 外，上表各项都放在 <code>specification</code> 里。0.9.0 的一次性页面最多有 32 个区块、32 个内联字段和 4 个动作。一个表格字段最多定义 20 列。<a :href="withBase('/assets/ipm-architecture-1222/zh-page.json')" download="zh-page.json" target="_blank">查看验收单的完整参数</a></p><p><strong>由部署方设置的参数</strong></p><table><thead><tr><th>环境变量</th><th>用途</th></tr></thead><tbody><tr><td><code>PAGE_MCP_CONTEXT_FILE</code></td><td>指定宿主授权的字段、数据引用、动作和预定义登记册</td></tr><tr><td><code>PAGE_MCP_DATA_DIR</code></td><td>指定本地数据目录</td></tr><tr><td><code>PAGE_MCP_PORT</code></td><td>设置页面服务端口，管理模式下可自动分配</td></tr><tr><td><code>PAGE_MCP_LINK_TTL_SECONDS</code></td><td>设置新建一次性页面的链接有效期。默认 0，表示不设期限</td></tr><tr><td><code>PAGE_MCP_CAPABILITY</code></td><td>MCP 与页面服务之间的鉴权凭据，管理模式自动生成</td></tr><tr><td><code>PAGE_MCP_PRODUCT_CATALOG</code></td><td>指定获授权的商品目录，按需启用</td></tr></tbody></table><details class="demo"><summary>查看 v0.9.0 的原生单品页动图</summary><p>这次新增的单品展示与购买意向登记，沿用了原来的页面生成和结果回读工具。</p><img :src="withBase('/assets/ipm-architecture-1222/demo.gif')" alt="即页单品页实测动图" class="enlarge" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"></details><h2>「只定义工作」究竟省了哪一步？</h2><p>程序员把数据接好、权限管好、可复用的规则定义好。以后遇到一项临时工作，使用者可以直接说清楚，哪些内容拿来给人看，哪些地方要人做决定，决定以后还要接着做什么。</p><p>就像这张验收单。<strong>我原本只是在聊天里提了几条意见。现在，这些意见可以逐条核对、提交，还能变成下一步工作的输入。</strong> 为了这一次核对，不必专门给系统再开发一个页面。</p><details><summary>想单独试用即页？展开查看安装命令和源码</summary><p>即页 v0.9.0 需要 Node.js 22 或更新版本。安装后，可先用自带样例体验一次性页面。</p><pre><code class="language-sh">npm install -g instant-page-mcp@latest&#10;instant-page-mcp-demo --interaction&#10;</code></pre><p><a href="https://github.com/joinwell52-AI/instant-page-mcp">开源仓库</a> · <a href="https://github.com/joinwell52-AI/instant-page-mcp#%E4%B8%8B%E8%BD%BD%E5%92%8C%E5%AE%89%E8%A3%85">安装与配置</a> · <a href="https://github.com/joinwell52-AI/instant-page-mcp/blob/v0.9.0/src/store.mjs">存储实现</a> · <a href="https://github.com/joinwell52-AI/instant-page-mcp/blob/v0.9.0/src/schema.mjs">参数定义</a></p><p><em>实测说明　我将这次首页修改要求写成页面参数，通过 MCP 调用正式包，在浏览器中完成填写和提交。租金演示及登记册验证使用样例数据。</em></p></details><h2>人已经出门了，验收单怎么填？</h2><p>回到开头那张验收单。刚才在电脑上改了封面，现在正好想用手机看一眼。字够不够大？点封面能不能播放？这两项，在手机上试最合适。</p><p><strong>微信桥（Weixin Bridge MCP）把个人微信和电脑上的 AI 助手连接起来，里面已经集成了即页。</strong> 电脑上的对话接入微信桥后，就可以在微信里接着说。</p><blockquote><p>把刚才那四条要求做成验收单，发到微信里，我用手机逐项检查。</p></blockquote><p>配置好手机表单服务和转发入口后，微信桥可以把即页生成的表单链接发回这段聊天。点开链接，逐项确认，给需要修改的地方留一句备注。提交后，回到微信，再说一句。</p><blockquote><p>只把标了「需修改」的项目列出来，把我的备注一起带上。</p></blockquote><p>这时，电脑上的 AI 可以读回你刚提交的结果。你不用把四条意见再贴一遍，也不用回到电脑前，告诉它你到底改了哪几项。</p><p>下面是我之前在微信里做的另一次实测。填完一张模拟交接单，我在原对话里追问「交了几把钥匙？还有什么没交？」AI 读回记录，答出了两把钥匙，还指出随车手册待补。</p><p><img :src="withBase('/assets/ipm-architecture-1222/wechat.png')" alt="微信桥实测，微信里收到表单，提交后回到原聊天追问" class="enlarge wechat" role="button" tabindex="0" @click="showImage" @keydown.enter.prevent="showImage" @keydown.space.prevent="showImage"></p><p><em>真实微信对话，使用模拟数据。临时填写链接已隐藏。</em></p><p>即页解决了「聊到这里，怎么让人动手确认」的问题。微信桥让这一步跟着人走。<strong>出门前在电脑上开始的工作，路上打开微信，就能接着做。</strong></p><h3>在自己的微信里试一次</h3><p>先<a href="https://github.com/joinwell52-AI/weixin-bridge#%E5%BF%AB%E9%80%9F%E5%AE%89%E8%A3%85%E4%B8%8E%E8%BF%9E%E6%8E%A5">安装微信桥并连接个人微信</a>，再按<a href="https://github.com/joinwell52-AI/weixin-bridge/blob/main/docs/mobile-pages.md">手机表单说明</a>确认发布服务和转发入口可用。电脑要保持开机、联网和唤醒，AI 助手和微信桥也要持续运行。</p><p>第一次可以拿一段现成的聊天记录试试。先让 AI 把其中的待办发成一张表，在手机上改第二项，提交后问它「第二项现在是什么状态？」</p><p><em>微信桥 0.2.22 随包安装即页 0.8.3，使用内置表单无需另装即页。本文单独测试的即页版本为 0.9.0。</em></p><p><a href="https://joinwell52-ai.github.io/weixin-bridge/#demo">看一分钟微信桥演示</a>　·　<a href="https://github.com/joinwell52-AI/weixin-bridge">打开微信桥 GitHub 主页</a></p>
<h3>即页 · Instant Page MCP（IPM）开源项目</h3>
<p>GitHub 仓库地址　<a href="https://github.com/joinwell52-AI/instant-page-mcp">github.com/joinwell52-AI/instant-page-mcp</a><br>npm 包名　<a href="https://www.npmjs.com/package/instant-page-mcp"><code>instant-page-mcp</code></a></p>
<dialog ref="viewer" @click="viewer.close()" aria-label="图片预览"><button type="button" aria-label="关闭">×</button><img alt=""></dialog>
</article>

<style>
.ipm1222{max-width:850px;margin:0 auto;padding:34px 28px 84px;color:var(--vp-c-text-1);font-size:18px;line-height:1.8;overflow-wrap:anywhere}
.ipm1222 .langlink{display:block;text-align:right;font-size:15px}
.ipm1222 h1{font-size:clamp(26px,4vw,37px);line-height:1.35;font-weight:700;margin:.75em 0}
.ipm1222 h2{font-size:1.48em;line-height:1.4;margin:2em 0 .7em;font-weight:700}
.ipm1222 h2:before{content:'';display:block;width:34px;height:3px;background:#159376;margin-bottom:12px}
.ipm1222 h3{font-size:1.16em;font-weight:650;margin-top:1.7em}
.ipm1222 p{margin:1.1em 0}
.ipm1222 a{color:var(--vp-c-brand-1);text-decoration:underline;text-underline-offset:4px}
.ipm1222 img{display:block;width:100%;height:auto;border-radius:10px;margin:auto}
.ipm1222 img.enlarge{cursor:zoom-in}
.ipm1222 img.wechat{max-width:420px;border:1px solid var(--vp-c-divider)}
.ipm1222 blockquote{border-left:4px solid #259478;background:var(--vp-c-bg-soft);padding:14px 20px}
.ipm1222 blockquote p{margin:0;font-weight:550}
.ipm1222 em,.ipm1222 figcaption{font-style:normal;color:var(--vp-c-text-2);font-size:.86em;line-height:1.6}
.ipm1222 figure,.ipm1222 details{border:1px solid var(--vp-c-divider);margin:18px 0;border-radius:12px;overflow:hidden}
.ipm1222 figcaption{padding:10px 14px}
.ipm1222 .choices{display:flex;justify-content:center;padding:10px;gap:4px}
.ipm1222 .choices button{border-radius:7px;padding:6px 14px;font-size:16px}
.ipm1222 .choices button[aria-pressed=true]{background:#115346;color:white}
.ipm1222 details{padding:14px 18px;background:var(--vp-c-bg-soft)}
.ipm1222 summary{cursor:pointer;color:var(--vp-c-brand-1);font-weight:600}
.ipm1222 table{width:100%;table-layout:fixed;font-size:.9em;border-collapse:collapse}
.ipm1222 td,.ipm1222 th{padding:10px;border-bottom:1px solid var(--vp-c-divider);text-align:left;vertical-align:top}
.ipm1222 th{background:#16483f;color:white}
.ipm1222 code{font: .89em/1.55 var(--vp-font-family-mono);overflow-wrap:anywhere}
.ipm1222 pre{white-space:pre-wrap;background:#113d35;color:white;padding:16px;border-radius:9px}
.ipm1222>p:last-of-type{background:#103f38;padding:16px 12px;text-align:center;border-radius:10px;color:white}
.ipm1222>p:last-of-type a{color:white;font-size:16px}
.ipm1222 dialog{margin:auto;padding:0;max-height:96vh;max-width:95vw;border:0;border-radius:10px}
.ipm1222 dialog img{width:auto;max-width:94vw;max-height:94vh;cursor:zoom-out;object-fit:contain}
.ipm1222 dialog button{position:absolute;right:6px;top:6px;background:#123d38;color:white;font-size:24px;width:36px;height:36px;border-radius:50%}
.ipm1222 dialog::backdrop{background:#061816de}
@media(max-width:680px){.ipm1222{font-size:16px;padding:18px 16px 52px}.ipm1222 table,.ipm1222 tbody{display:block}.ipm1222 thead{display:none}.ipm1222 tr{display:block;border-bottom:1px solid var(--vp-c-divider);padding:9px 0}.ipm1222 td{display:block;border:none;padding:2px 0}.ipm1222 td:first-child{font-weight:bold}.ipm1222 .choices button{padding:5px 9px;font-size:14px}.ipm1222 h2{font-size:1.27em}}
.ipm1222 .ipmfilm video{display:block;width:100%;height:auto;aspect-ratio:16/9;background:#0a2221;object-fit:contain}
.ipm1222 .ipmfilm figcaption{font-size:14px;line-height:1.6;padding:10px 14px;color:var(--vp-c-text-2);text-align:center}
</style>
