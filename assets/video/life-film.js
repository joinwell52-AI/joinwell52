// Temporary Pages player for the split upload. The next site build ships the native MP4.
const base = new URL('.', import.meta.url)
const zh = document.documentElement.lang.startsWith('zh')
const label = zh ? '播放影片 · 60 秒' : 'Play film · 60s'
let cache
async function loadFilm(status) {
  if (cache) return cache
  let loaded = 0
  const parts = await Promise.all(['00','01','02','03','04'].map(async n => {
    const res = await fetch(new URL('v42.part' + n, base))
    if (!res.ok) throw Error('HTTP ' + res.status)
    const part = await res.arrayBuffer()
    loaded += part.byteLength
    status.textContent = (zh ? '正在加载 ' : 'Loading ') + Math.round(loaded/49517908*100) + '%'
    return part
  }))
  const movie = new Blob(parts, {type:'video/mp4'})
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', await movie.arrayBuffer()))
  if (Array.from(hash, b=>b.toString(16).padStart(2,'0')).join('') !== 'bdc7ca63c733baedda4e035a8a2afaaeb95a22f5affab360352a4ff91ce8d163') throw Error('Integrity')
  cache = URL.createObjectURL(movie)
  return cache
}
const style=document.createElement('style')
style.textContent=`
#life-film{position:relative;display:block;flex:none;aspect-ratio:12/5;width:100%;padding:0;margin:24px 0 0;border:1px solid #76d7ee50;background:#050b16;cursor:pointer;overflow:hidden;border-radius:20px;scroll-margin-top:85px}
#life-film img{display:block;width:100%;height:auto}
#life-film span,#life-dialog button{padding:.7em 1.25em;border:1px solid #ffe9bb88;background:#100d0ce6;color:#fff4de;border-radius:2em;font-size:clamp(10px,1.1vw,15px);font-weight:650;cursor:pointer}
#life-film span{position:absolute;right:4%;bottom:8%}
#life-film:hover span{border-color:#ffd599}
#life-dialog{margin:auto;padding:12px;color:white;background:#050b16;border:1px solid #76d7ee66;border-radius:18px;width:min(96vw,1180px);max-height:98dvh}
#life-dialog::backdrop{background:#01050ee8}
#life-dialog header{display:flex;align-items:center;justify-content:space-between;font-size:14px;gap:.75em;margin-bottom:10px}
#life-dialog video{width:100%;max-height:75dvh;aspect-ratio:12/5;display:block;background:black}
#life-dialog button{font-size:14px;padding:.4em 1em}
#life-dialog button[hidden]{display:none}
`
document.head.append(style)
function mount(){
  const old=document.querySelector('.rc-hero-video')
  if(!old || document.getElementById('life-film')) return
  const card=document.createElement('button')
  card.type='button'
  card.id='life-film'
  const img=new Image(1920,800)
  img.src=new URL('codeflowmu-life-zh.jpg',base)
  img.alt=zh?'AI 时代，把时间留给生活':'Make Time for Life in the Age of AI'
  const badge=document.createElement('span')
  badge.textContent='▶  '+label
  card.append(img,badge)
  card.onclick=()=>{
    const dialog=document.createElement('dialog')
    dialog.id='life-dialog'
    dialog.setAttribute('aria-label',img.alt)
    const header=document.createElement('header')
    const status=document.createElement('span')
    status.setAttribute('role','status')
    const close=document.createElement('button')
    close.textContent=zh?'关闭':'Close'
    close.onclick=()=>dialog.close()
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
    const retry=document.createElement('button')
    retry.textContent=zh?'重试':'Retry'
    const video=document.createElement('video')
    video.playsInline=true
    video.controls=true
    video.poster=img.src
    const teaser=old.querySelector('video')
    teaser?.pause()
    dialog.onclose=()=>{
      video.pause()
      dialog.remove()
      if(teaser?.getAttribute('src'))teaser.play().catch(()=>{})
    }
    header.append(status,retry,close)
    dialog.append(header,video)
    document.body.append(dialog)
    dialog.showModal()
    const play=async()=>{
      retry.hidden=true
      status.textContent=zh?'正在加载影片…':'Loading film…'
      try {
        const url=await loadFilm(status)
        if(!dialog.open)return
        video.src=url
        status.textContent=img.alt
        video.play().catch(()=>{status.textContent=zh?'请点击视频播放':'Tap the video to play'})
      } catch {
        status.textContent=zh?'加载失败，请重试':'Unable to load the film'
        retry.hidden=false
      }
    }
    retry.onclick=play
    play()
  }
  old.after(card)
  old.parentElement.style.display='flex'
  old.parentElement.style.flexDirection='column'
  old.style.order='1'
  if(location.hash==='#life-film')card.scrollIntoView({block:'center'})
}
window.addEventListener('load',()=>{
  mount()
  new MutationObserver(mount).observe(document.getElementById('app')||document.body,{childList:true,subtree:true})
},{once:true})
