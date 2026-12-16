const $=s=>document.querySelector(s)
const strings={
 zh:{name:'科学短片馆',play:'播放短片',try:'动手实验',chapters:'镜头导览',labs:'关联实验',meta:'中文样片   ·   建议开启声音',close:'关闭',replay:'再看一次',fail:'视频加载失败，请重试'},
 de:{name:'Wissenschaftskino',play:'Film starten',try:'Ausprobieren',chapters:'Kapitel',labs:'Experimente',meta:'Vorschau auf Chinesisch · Mit Ton ansehen',close:'Schließen',replay:'Nochmal ansehen',fail:'Video nicht geladen. Bitte erneut versuchen.'},
 en:{name:'Science shorts',play:'Play film',try:'Try it',chapters:'Chapters',labs:'Related experiments',meta:'Chinese preview · Sound recommended',close:'Close',replay:'Watch again',fail:'Video unavailable. Please retry.'}
}
const modal=$('dialog'), video=$('video'), end=$('.end')
let film, lang='zh'
function render(){
 const s=strings[lang], f=film[lang], assets='media/'+film.id+'/'
 document.documentElement.lang=lang==='zh'?'zh-CN':lang
 document.title=f.title.join(lang==='zh'?'':' ')+' · vSpace Cinema'
 for(const el of document.querySelectorAll('[data-copy]'))el.textContent=s[el.dataset.copy]
 $('.close').setAttribute('aria-label',s.close)
 $('#category').textContent=f.category
 $('#keyart').src=assets+'cinema.jpg'
 $('h1').replaceChildren(...f.title.map(t=>{let b=document.createElement('span');b.textContent=t;return b}))
 $('#teaser').textContent=f.teaser
 $('time').textContent=film.duration
 $('#meta').textContent=s.meta
 $('#question').textContent=f.question
 $('#dialog-title').textContent=f.topic
 modal.setAttribute('aria-label',f.topic)
 video.setAttribute('aria-label',f.topic)
 $('.strip').replaceChildren(...f.shots.map((title,i)=>{
   const b=document.createElement('button')
   const secs=Math.floor(film.at[i])
   const time=[Math.floor(secs/60),secs%60].map(x=>String(x).padStart(2,'0')).join(':')
   b.innerHTML='<span class="still"><img alt=""><time></time><svg><use href="#play"/></svg></span><strong></strong>'
   b.querySelector('img').src=assets+film.stills[i]+'.jpg'
   b.querySelector('strong').textContent=title
   b.querySelector('time').textContent=time
   b.onclick=()=>watch(film.at[i])
   return b
 }))
 $('#lablinks').replaceChildren(...film.labs.map(([name,code,url])=>{
   const a=document.createElement('a')
   a.href=url;a.target='_blank';a.rel='noopener noreferrer'
   a.innerHTML='<span></span><b></b><small></small><svg><use href="#arrow"/></svg>'
   a.querySelector('span').textContent=name
   a.querySelector('b').textContent=f.topic
   a.querySelector('small').textContent=code
   return a
 }))
}
function route(){
 const id=location.hash.slice(2)
 if(location.hash.startsWith('#/')||!film){
   film=films.find(item=>item.id===id)||films[0]
   render()
   if(location.hash.startsWith('#/'))window.scrollTo(0,0)
 }
}
function watch(at){
 if(!modal.open)modal.showModal()
 end.hidden=true
 const src='media/'+film.id+'/'+film.file
 if(video.getAttribute('src')!==src||video.error)video.src=src
 video.currentTime=at
 video.play().catch(()=>{if(video.error&&modal.open)failed()})
}
function failed(){
 $('#dialog-title').textContent=strings[lang].fail
 end.hidden=false
}
video.onerror=failed
video.onended=()=>{
 $('#dialog-title').textContent=film[lang].topic
 end.hidden=false
 $('#replay').focus()
}
$('#replay').onclick=()=>watch(0)
$('.watch').onclick=()=>watch(0)
$('.close').onclick=()=>modal.close()
$('.end a').onclick=()=>{modal.close();$('#experiments').scrollIntoView()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{video.pause();end.hidden=true}
$('#lang').value=lang
$('#lang').onchange=e=>{lang=e.target.value;render()}
window.addEventListener('hashchange',route)
route()
