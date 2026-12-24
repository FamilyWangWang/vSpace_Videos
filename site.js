const $=s=>document.querySelector(s)
const strings={
 zh:{name:'科学短片馆',play:'播放短片',try:'动手实验',chapters:'镜头导览',labs:'关联实验',meta:'中文短片   ·   建议开启声音',close:'关闭',replay:'再看一次',fail:'视频加载失败，请重试'},
 de:{name:'Wissenschaftskino',play:'Film starten',try:'Ausprobieren',chapters:'Kapitel',labs:'Experimente',meta:'Film auf Chinesisch · Mit Ton ansehen',close:'Schließen',replay:'Nochmal ansehen',fail:'Video nicht geladen. Bitte erneut versuchen.'},
 en:{name:'Science shorts',play:'Play film',try:'Try it',chapters:'Chapters',labs:'Related experiments',meta:'Chinese short · Sound recommended',close:'Close',replay:'Watch again',fail:'Video unavailable. Please retry.'}
}
Object.assign(strings.zh,{back:'返回片库',browse:'探索短片',subject:'全部学科',field:'全部分类',another:'接着看',credits:'影像数据',film:'短片',featured:'精选推荐',open:'查看短片',more:'你可能还喜欢',prev:'上一部推荐',forward:'下一部推荐',count:n=>n+' 部短片'})
Object.assign(strings.en,{back:'All films',browse:'Explore',subject:'All subjects',field:'All topics',another:'Watch next',credits:'Image data',film:'Film',featured:'Featured',open:'View film',more:'You may also like',prev:'Previous feature',forward:'Next feature',count:n=>n===1?'1 film':n+' films'})
Object.assign(strings.de,{back:'Alle Filme',browse:'Entdecken',subject:'Alle Fächer',field:'Alle Themen',another:'Weiter mit',credits:'Bilddaten',film:'Film',featured:'Filmtipp',open:'Zum Film',more:'Weitere Filme',prev:'Vorheriger Tipp',forward:'Nächster Tipp',count:n=>n===1?'1 Film':n+' Filme'})
const modal=$('dialog'), video=$('video'), end=$('.end')
let film, lang='zh', returnTo='#/', selectedSubject='', selectedField='', picks=[], slide=0
const title=item=>item[lang].title.join(lang==='zh'?'':' ')
const number=item=>item.id.split('-')[0]
const category=item=>subjects[item.subject].fields[item.field][lang]
const bySubject=(item,id)=>!id||item.subject===id
const matches=(item,sub,key)=>bySubject(item,sub)&&(!key||item.field===key)
const recommendations=item=>{
 const rank=f=>f.subject!==item.subject?2:f.field===item.field?0:1
 return films.filter(f=>f!==item).sort((a,b)=>rank(a)-rank(b)).slice(0,3)
}
// The two Pages projects are siblings, as are their local working copies.
function mediaDirectory(item){
 const base=Number(item.id.slice(0,3))>=44?'../vSpace_Videos_02/':''
 return base+'media/'+item.id+'/'
}
const another=()=>recommendations(film)[0]||film
function posters(container,items){
 container.replaceChildren(...items.map(item=>{
   const a=document.createElement('a')
   a.href='#/'+item.id
   a.innerHTML='<span class="still"><img alt="" loading="lazy"><time></time><svg><use href="#play"/></svg></span><strong></strong><small></small>'
   a.querySelector('img').src=mediaDirectory(item)+(item.poster||item.stills[0])+'.jpg'+(item.artVersion?'?v='+item.artVersion:'')
   a.querySelector('time').textContent=item.duration
   a.querySelector('strong').textContent=title(item)
   a.querySelector('small').textContent=number(item)+'  /  '+subjects[item.subject].name[lang]+' · '+category(item)
   return a
 }))
}
function spotlight(index){
 slide=(index+picks.length)%picks.length
 const item=picks[slide], s=strings[lang]
 $('#panorama').src=mediaDirectory(item)+'cinema.jpg?v='+(item.artVersion||5)
 $('#highlight-title').textContent=title(item)
 $('#hook').textContent=item[lang].teaser
 $('#open-film').href='#/'+item.id
 $('#open-film').setAttribute('aria-label',s.open+' · '+title(item))
 $('.pager').hidden=picks.length<2
 $('#slide').textContent=String(slide+1).padStart(2,'0')+' / '+String(picks.length).padStart(2,'0')
 $('#prev').setAttribute('aria-label',s.prev)
 $('#forward').setAttribute('aria-label',s.forward)
}
function moveSlide(delta){
 spotlight(slide+delta)
 history.replaceState({...history.state,slide},'')
}
$('#prev').onclick=()=>moveSlide(-1)
$('#forward').onclick=()=>moveSlide(1)
function filters(group,all,choices,value,select){
 group.setAttribute('aria-label',all)
 group.replaceChildren(...[['',all],...choices].map(([key,text])=>{
   const button=document.createElement('button')
   button.textContent=text
   button.value=key
   button.setAttribute('aria-pressed',String(key===value))
   button.onclick=()=>{
     select(key)
     const current=group.querySelector('[aria-pressed=true]')
     current.focus({preventScroll:true})
   }
   return button
 }))
}
function library(sub,topic,index=0){
 const s=strings[lang]
 const active=Object.entries(subjects).filter(([id])=>films.some(f=>f.subject===id))
 selectedSubject=active.some(([id])=>id===sub)?sub:''
 const subset=films.filter(item=>bySubject(item,selectedSubject))
 const topics=active.flatMap(([id,c])=>Object.keys(c.fields)
   .filter(key=>subset.some(f=>f.subject===id&&f.field===key))
   .map(key=>[key,c.fields[key][lang]]))
 selectedField=topics.some(([key])=>key===topic)?topic:''
 filters($('#subject'),s.subject,active.map(([id,c])=>[id,c.name[lang]]),selectedSubject,key=>filter(key,''))
 filters($('#field'),s.field,topics,selectedField,key=>filter(selectedSubject,key))
 const topicsBar=$('.topics'),activeTopic=$('#field button[aria-pressed=true]')
 const current=activeTopic.getBoundingClientRect(),bounds=topicsBar.getBoundingClientRect()
 if(!selectedField)topicsBar.scrollLeft=0
 else if(current.left<bounds.left||current.right>bounds.right)topicsBar.scrollLeft+=current.left-bounds.left-(bounds.width-current.width)/2
 const shown=subset.filter(f=>matches(f,selectedSubject,selectedField))
 $('#count').textContent=s.count(shown.length)
 posters($('#films'),shown)
 picks=shown.slice(0,5)
 spotlight(index)
}
function filter(sub,field){
 const params=new URLSearchParams()
 if(sub)params.set('subject',sub)
 if(field)params.set('field',field)
 returnTo=params.size?'#/library?'+params:'#/'
 history.replaceState({slide:0},'',returnTo)
 library(sub,field)
}
function renderSynopsis(item, paragraphs) {
 const section=$('#synopsis'), body=$('#synopsis-body'), toggle=$('#synopsis-toggle')
 const labels={
  zh:['短片简介','展开详情','收起'],
  de:['Zum Kurzfilm','Mehr erfahren','Weniger anzeigen'],
  en:['About this film','Read more','Show less']
 }[lang]
 const keepOpen=section.dataset.film===item.id && !body.hidden
 section.dataset.film=item.id
 section.hidden=!paragraphs?.length
 $('#synopsis-title').textContent=labels[0]
 $('#synopsis-lead').textContent=paragraphs?.[0]||''
 body.replaceChildren(...(paragraphs||[]).slice(1).map(text=>{
  const p=document.createElement('p')
  p.textContent=text
  return p
 }))
 toggle.hidden=!body.childElementCount
 function expand(open) {
  body.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  toggle.querySelector('span').textContent=labels[open?2:1]
 }
 expand(keepOpen && !toggle.hidden)
 toggle.onclick=()=>{
  expand(body.hidden)
  if(body.hidden && toggle.getBoundingClientRect().top<80) section.scrollIntoView({block:'start'})
 }
}

function render(){
 const s=strings[lang]
 document.documentElement.lang=lang==='zh'?'zh-CN':lang
 document.title=(film?title(film):s.name)+' · vSpace Cinema'
 for(const el of document.querySelectorAll('[data-copy]'))el.textContent=s[el.dataset.copy]
 document.body.classList.toggle('home',!film)
 $('#home').hidden=!!film
 $('#detail').hidden=!film
 $('nav').hidden=!film
 $('.place').hidden=!!film
 if(!film){
   library(selectedSubject,selectedField,slide)
   return
 }
 const f=film[lang], assets=mediaDirectory(film)
 for(const a of document.querySelectorAll('.back'))a.href=returnTo
 $('#related').hidden=films.length<2
 posters($('#related .posters'),recommendations(film))
 $('.close').setAttribute('aria-label',s.close)
 $('#category').textContent=subjects[film.subject].name[lang]+' · '+category(film)+'   /   '+s.film+'\u00a0'+number(film)
 $('#keyart').src=assets+'cinema.jpg?v='+(film.artVersion||5)
 for(const a of document.querySelectorAll('[data-section]'))a.href='#/'+film.id+'/'+a.dataset.section
 $('#next').hidden=films.length<2
 $('#next strong').textContent=title(another())
 $('#credits').replaceChildren()
 if(film.credits){
   $('#credits').append(s.credits)
   for(const [text,href] of film.credits){
     const a=document.createElement('a')
     a.href=href;a.textContent=text;a.target='_blank';a.rel='noopener noreferrer'
     $('#credits').append(a)
   }
 }
 $('#film-title').replaceChildren(...f.title.map(t=>{let b=document.createElement('span');b.textContent=t;return b}))
 $('#teaser').textContent=f.teaser
 renderSynopsis(film,f.synopsis)
 $('.watch time').textContent=film.duration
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
 $('#lablinks').replaceChildren(...film.labs.map(([name,code,url],i)=>{
   const a=document.createElement('a')
   a.href=url;a.target='_blank';a.rel='noopener noreferrer'
   a.innerHTML='<span></span><b></b><small></small><svg><use href="#arrow"/></svg>'
   a.querySelector('span').textContent=name
   a.querySelector('b').textContent=f.labTitles?.[i]||f.topic
   a.querySelector('small').textContent=code
   return a
 }))
}
function route(){
 const [path,query]=location.hash.slice(1).split('?')
 const [,id,section]=path.split('/')
 const previous=film
 // Preserve previously shared links ending in /library and the original chapter anchors.
 const legacy=['chapters','experiments'].includes(path)
 film=legacy?(previous||films[0]):section==='library'?undefined:films.find(item=>item.id===id)
 if(modal.open)modal.close()
 if(!film){
   const params=new URLSearchParams(query)
   selectedSubject=params.get('subject')||''
   selectedField=params.get('field')||''
   slide=history.state?.slide||0
   returnTo=id==='library'||section==='library'?'#/library'+(query?'?'+query:''):'#/'
 }else{
   returnTo=history.state?.returnTo||returnTo
   history.replaceState({...history.state,returnTo},'')
 }
 render()
 const target=legacy?path:section
 if(film&&['chapters','experiments'].includes(target)){
   document.getElementById(target).scrollIntoView()
 }else if(!film&&(id==='library'||section==='library'||path==='library')){
   $('#library').scrollIntoView({behavior:'instant'})
 }else{
   window.scrollTo({top:0,behavior:'instant'})
   if(film)$('#film-title').focus({preventScroll:true})
 }
}
function watch(at){
 if(!modal.open)modal.showModal()
 end.hidden=true
 const src=mediaDirectory(film)+film.file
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
$('#next').onclick=()=>{
 film=another()
 history.pushState({returnTo},'','#/'+film.id)
 render()
 window.scrollTo({top:0,behavior:'instant'})
 watch(0)
 $('.close').focus()
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a&&a.hash===location.hash&&a.hash.startsWith('#/')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   e.preventDefault()
   route()
 }
})
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{video.pause();end.hidden=true}
$('#lang').value=lang
$('#lang').onchange=e=>{lang=e.target.value;render()}
window.addEventListener('hashchange',route)
route()
