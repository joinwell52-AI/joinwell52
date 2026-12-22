<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
const emit = defineEmits<{ (event: 'play-film', film: 'codexmm' | 'ipm' | 'aqr' | 'wxbr'): void }>()

const props = defineProps<{ lang: 'en' | 'zh' }>()
const zh = computed(() => props.lang === 'zh')
const bxp = 'https://github.com/joinwell52-AI/BoundaryXP'
const paperRelease = `${bxp}/releases/tag/paper-v1.2-r23`
const paperPdf = `${bxp}/releases/download/paper-v1.2-r23/BoundaryXP-manuscript`
const codexmm = 'https://github.com/joinwell52-AI/CodexMM'
</script>

<template>
  <section id="mcp-tools" class="mcp-tools" aria-labelledby="mcp-tools-title">
    <header>
      <h3 id="mcp-tools-title">{{ zh ? '数字员工的四个 MCP 工具' : 'Four MCP tools for digital employees' }}</h3>
      <p>{{ zh ? '按需接入任务边界核验、扫码登录、人工核对和微信协作。' : 'Connect tools for task boundary checks, QR sign-in, human review, and collaboration in WeChat.' }}</p>
    </header>

    <div class="mcp-grid">
      <article class="mcp-card mcp-feature">
        <div>
          <h4>BoundaryXP <span>· BXP</span></h4>
          <p>{{ zh ? '核验 AI 任务边界。用 7+1 关联表示把任务要求和子任务连回原文证据，由确定性核心核验，给出越界、未越界或信息不足的结果。' : 'Check an AI task’s boundaries. BoundaryXP links requirements and subtasks to source evidence through a 7+1 representation, then runs deterministic checks and reports violations, within-bounds results, or missing information.' }}</p>
          <div class="mcp-links">
            <a :href="zh ? `${bxp}/blob/main/README.zh-CN.md` : bxp">{{ zh ? '项目与安装' : 'Project & setup' }}</a>
            <a href="https://www.npmjs.com/package/boundaryxp-mcp">boundaryxp-mcp</a>
            <a href="https://boundaryxp-workbench-demo.joinwell52.chatgpt.site/">{{ zh ? '交互演示' : 'Interactive demo' }}</a>
          </div>
        </div>
        <div id="boundaryxp-paper" class="mcp-paper">
          <h4>{{ zh ? 'BoundaryXP 论文与研究材料' : 'BoundaryXP paper and research materials' }}</h4>
          <p><strong>{{ zh ? '《BXP：基于 7+1 关联表示的人工智能任务边界判定方法》' : 'BXP: A Method for AI Task Boundary Verification Using a 7+1 Relational Representation' }}</strong></p>
          <p>{{ zh ? '朱卫 · 2026 年预印本 · 中文 r23／英文 v1.2' : 'Wei Zhu · 2026 preprint · English v1.2 / Chinese r23' }}</p>
          <div class="mcp-links">
            <a :href="`${paperPdf}.${zh ? 'zh-CN' : 'en'}.pdf`">{{ zh ? '中文 PDF' : 'English PDF' }}</a>
            <a :href="`${paperPdf}.${zh ? 'en' : 'zh-CN'}.pdf`">{{ zh ? 'English PDF' : '中文 PDF' }}</a>
            <a href="https://doi.org/10.5281/zenodo.24072738">DOI 10.5281/zenodo.24072738</a>
            <a :href="paperRelease">{{ zh ? '研究材料与校验值' : 'Research materials & checksums' }}</a>
          </div>
        </div>
      </article>

      <article id="instant-page-mcp" class="mcp-card">
        <h4>即页 <span>· Instant Page MCP（IPM）</span></h4>
        <p>{{ zh ? '按任务生成登记、查询或核对页，可展示企业 Logo、名称和品牌色。提交后，宿主读回经校验的结果。' : 'Generate forms and review pages with your company logo, name and colors. The host reads back validated submissions.' }}</p>
        <div class="mcp-links">
          <a :href="zh ? 'https://github.com/joinwell52-AI/instant-page-mcp#readme' : 'https://github.com/joinwell52-AI/instant-page-mcp/blob/main/README.en.md'">{{ zh ? '项目与安装' : 'Project & setup' }}</a>
          <a href="https://www.npmjs.com/package/instant-page-mcp">instant-page-mcp</a>
          <a :href="withBase('/' + props.lang + '/research/2026-12-22-instant-page-mcp-architecture')">{{ zh ? '图文详解 · 从对话到表单' : 'Read how a chat becomes a form' }}</a>
        </div>
        <button type="button" class="mm-film" aria-haspopup="dialog" @click="emit('play-film', 'ipm')">
          <img :src="withBase('/assets/video/ipm.jpg')" alt="" loading="lazy" width="1672" height="941">
          <span>▶ {{ zh ? '播放《这么快？》 · 20 秒' : 'Play Already? · 20s' }}</span>
        </button>
      </article>

      <article class="mcp-card">
        <h4>{{ zh ? '自动扫码助手' : 'Auto QR Assistant' }} <span>· AQR</span></h4>
        <p>{{ zh ? '在 Windows 上通过 USB 操作安卓、原生鸿蒙和 iPhone。兼容的安卓手机支持扫码登录电脑应用。' : 'Control Android, native HarmonyOS, and iPhone apps over USB on Windows. Compatible Android phones can scan PC sign-in codes.' }}</p>
        <div class="mcp-links">
          <a :href="zh ? 'https://github.com/joinwell52-AI/AQR-D#readme' : 'https://github.com/joinwell52-AI/AQR-D#english'">{{ zh ? '项目与安装' : 'Project & setup' }}</a>
          <a href="https://www.npmjs.com/package/aqr-mcp">aqr-mcp</a>
          <a href="https://github.com/joinwell52-AI/AQR-D/releases">{{ zh ? 'Windows 下载' : 'Windows download' }}</a>
          <a href="https://joinwell52-ai.github.io/AQR-D/" target="_blank" rel="noopener">{{ zh ? '演示视频' : 'Demo video' }}</a>
        </div>
        <button type="button" class="mm-film" aria-haspopup="dialog" @click="emit('play-film', 'aqr')">
          <img :src="withBase('/assets/video/aqr.jpg')" alt="" loading="lazy" width="1280" height="720">
          <span>▶ {{ zh ? '播放《又要扫码？》 · 20 秒' : 'Play Scan Again? · 20s' }}</span>
        </button>
      </article>

      <article id="weixin-bridge" class="mcp-card">
        <h4>{{ zh ? '微信桥' : 'Weixin Bridge' }} <span>· WXBR</span></h4>
        <p>{{ zh ? '通用 MCP，把普通微信接到 Codex、Cursor CLI 和其他兼容的 AI 宿主。也可续聊已授权的 CodeFlowMu 任务，收发文字、附件和页面链接。' : 'A general-purpose MCP for connecting personal WeChat to Codex, Cursor CLI, and other compatible AI hosts. It also supports authorized CodeFlowMu task chats, with texts, files, and page links.' }}</p>
        <div class="mcp-links">
          <a :href="zh ? 'https://github.com/joinwell52-AI/weixin-bridge' : 'https://github.com/joinwell52-AI/weixin-bridge/blob/main/README.en.md'">{{ zh ? '项目与安装' : 'Project & setup' }}</a>
          <a href="https://www.npmjs.com/package/weixin-bridge-mcp">weixin-bridge-mcp</a>
          <a :href="withBase('/' + props.lang + '/research/2026-12-19-weixin-bridge-workbench')">{{ zh ? '图文实测 · 随身 AI 工作台' : 'Field test · An AI workbench in WeChat' }}</a>
        </div>
        <button type="button" class="mm-film wxbr-film" aria-haspopup="dialog" @click="emit('play-film', 'wxbr')">
          <img src="https://joinwell52-ai.github.io/weixin-bridge/weixin-bridge-workbench.jpg" alt="" loading="lazy" width="720" height="1280">
          <span>▶ {{ zh ? '播放《微信桥，你的 AI 工作台！》 · 60 秒' : 'Play Your AI Workbench in WeChat · 60s' }}</span>
        </button>
      </article>
    </div>

    <p class="mcp-example"><strong>{{ zh ? '示例 · 车辆资料登记' : 'Example · Vehicle records' }}</strong> {{ zh ? '用户通过微信桥发来登记请求。宿主用 BoundaryXP 核验范围，需要时用 AQR 扫码登录。要核对资料时，用即页生成可编辑表单，由微信桥发回原会话，宿主再读取确认后的字段。' : 'A registration request arrives through Weixin Bridge. The host checks the task scope with BoundaryXP and uses AQR when the site requires a supported QR sign-in. For human review, the host generates an editable form with Instant Page, sends it back through Weixin Bridge, and reads the confirmed values.' }}</p>

    <article id="codexmm-launcher" class="mcp-card codexmm-companion" aria-labelledby="codexmm-title">
      <h4 id="codexmm-title">{{ zh ? 'Codex多模型启动器' : 'CodexMM Launcher' }} <span>· {{ zh ? 'Windows 独立应用' : 'Windows desktop app' }}</span></h4>
      <p>{{ zh ? '在原生 Codex 聊天面板中切换 DeepSeek、豆包、Cursor Composer 和 Antigravity 订阅模型，沿用同一条聊天的记录和消息队列（Queue）。' : 'Switch between DeepSeek, Doubao, Cursor Composer, and Antigravity subscription models in the native Codex panel while keeping the same chat history and message queue.' }}</p>
      <p>{{ zh ? 'Codex 按聊天权限执行已配置的 MCP 工具调用。微信桥也可向同一条已登记的聊天投递消息。' : 'Codex runs configured MCP tool calls under the chat’s permissions. Weixin Bridge can deliver messages to the same registered chat.' }}</p>
      <div class="mcp-links">
        <a :href="`${codexmm}/releases/latest/download/CodexMM-Launcher-Setup.exe`">{{ zh ? '下载 Windows 安装包' : 'Download for Windows' }}</a>
        <a :href="zh ? `${codexmm}/blob/main/docs/guide.zh-CN.md` : codexmm">{{ zh ? '安装说明' : 'Installation guide' }}</a>
        <a :href="codexmm">{{ zh ? '开源仓库' : 'Source code' }}</a>
        <!-- Same origin, separate Pages site. Let the browser bypass VitePress routing. -->
        <a target="_self" :href="zh ? 'https://joinwell52-ai.github.io/CodexMM/' : 'https://joinwell52-ai.github.io/CodexMM/en.html'">{{ zh ? '图文实测' : 'Illustrated field report' }}</a>
      </div>
      <button type="button" class="mm-film" aria-haspopup="dialog" @click="emit('play-film', 'codexmm')">
        <img :src="withBase('/assets/video/codexmm.jpg')" alt="" loading="lazy" width="1672" height="941">
        <span>▶ {{ zh ? '播放《新同事》 · 20 秒' : 'Play The New Colleague · 20s' }}</span>
      </button>
    </article>
  </section>
</template>

<style scoped>
.mcp-tools { margin-top: clamp(40px, 6vw, 76px); color: var(--rc-ink); scroll-margin-top: 84px; }
.mcp-tools header h3 { margin: 0; font-size: clamp(26px, 3.2vw, 38px); line-height: 1.15; }
.mcp-tools p { margin: 8px 0 0; color: var(--rc-muted); font-size: 15px; line-height: 1.65; }
.mcp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; margin-top: 20px; }
.mcp-card { min-width: 0; padding: clamp(16px, 2.5vw, 28px); background: var(--rc-paper); border: 1px solid var(--rc-line); border-radius: 18px; }
.mcp-card h4 { margin: 0; font-size: 20px; line-height: 1.25; }
.mcp-card h4 span { color: var(--rc-muted); font-size: 14px; }
.mcp-feature { display: grid; grid-column: 1 / -1; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; border-color: var(--rc-signal); }
.mcp-feature > div:first-child h4 { font-size: clamp(25px, 3vw, 33px); }
.mcp-paper { min-width: 0; padding-inline-start: 24px; border-inline-start: 1px solid var(--rc-line); scroll-margin-top: 84px; }
.mcp-paper strong, .mcp-example strong { color: var(--rc-ink); }
.mcp-links { display: flex; flex-wrap: wrap; gap: 6px 16px; margin-top: 14px; }
.mcp-links a { color: var(--rc-signal); font-size: 14px; font-weight: 650; text-decoration: underline; text-underline-offset: 3px; overflow-wrap: anywhere; }
.mcp-tools .mcp-example { margin-top: 16px; }
.mcp-example strong { display: block; }
#instant-page-mcp { scroll-margin-top: 84px; }
.codexmm-companion { margin-top: 16px; scroll-margin-top: 84px; }
.mm-film { display: block; width: min(100%, 580px); margin-top: 18px; text-align: left; cursor: pointer; }
.mm-film img { display: block; width: 100%; height: auto; border-radius: 12px; }
.wxbr-film img { aspect-ratio: 16 / 9; object-fit: contain; background: #071b24; }
.mm-film span { display: block; margin-top: 8px; color: var(--vp-c-brand-1); font-weight: 600; }

@media (max-width: 699px) {
  .mcp-grid, .mcp-feature { grid-template-columns: minmax(0, 1fr); }
  .mcp-paper { padding: 16px 0 0; border-inline-start: 0; border-top: 1px solid var(--rc-line); }
}
</style>
