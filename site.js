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
function showTitle(el,item){
 if(lang!=='zh'||!['083-checkcard','084-cork','085-icefront','086-still','087-waggle','088-detour','089-meeting'].includes(item.id)){el.textContent=title(item);return}
 el.replaceChildren(...item.zh.title.map(part=>{
   const line=document.createElement('span')
   line.textContent=part
   line.style.display='block'
   return line
 }))
}
const number=item=>item.id.split('-')[0]
const category=item=>subjects[item.subject].fields[item.field][lang]
const bySubject=(item,id)=>!id||item.subject===id
const matches=(item,sub,key)=>bySubject(item,sub)&&(!key||item.field===key)
// Ordered viewing paths. Numbers refer to permanent film IDs, not catalog positions.
const collections=[
 {id:'deepblue',name:label('潜入深蓝','Ab ins tiefe Blau','Into the deep blue'),order:[105,106,107]},
 {id:'offshore',name:label('灯塔那边有什么','Draußen am Leuchtturm','Out by the lighthouse'),order:[102,103,104]},
 {id:'island',name:label('登岛第一天','Erster Tag auf der Insel','First day on the island'),order:[99,100,101]},
 {id:'closing',name:label('闭馆前的最后三件事','Drei Dinge vor Schluss','Three things before closing'),order:[96,97,98]},
 {id:'eyes',name:label('亲眼见到的可靠吗','Traust du deinen Augen?','Can you trust your eyes?'),order:[93,94,95]},
 {id:'traces',name:label('从痕迹追回去','Spurensuche','Following the evidence'),order:[90,91,92]},
 {id:'finding',name:label('找到目的地','Wege zum Ziel','Finding the way'),order:[87,88,89]},
 {id:'moving',name:label('究竟什么在移动','Was bewegt sich?','What’s moving?'),order:[84,85,86]},
 {id:'clues',name:label('消失的线索','Verschwundene Spuren','Vanishing clues'),order:[81,82,83]},
 {id:'light',name:label('光的秘密','Licht und Farbe','Light & colour'),order:[5,38,43,40,34,50,62,30,17]},
 {id:'sound',name:label('声音侦探','Klangdetektive','Sound detectives'),order:[1,8,26,11,41,54,23,56,80]},
 {id:'space',name:label('太空探索','Reise ins All','Into space'),order:[2,17,39,68,77,29,10]},
 {id:'daily',name:label('生活中的数学','Mathe im Alltag','Everyday maths'),order:[57,27,21,63,60,45,36,9]},
 {id:'matter',name:label('材料档案','Materiallabor','Inside materials'),order:[61,49,28,25,37,64,31,79,80]},
 {id:'chance',name:label('直觉会骗人吗？','Zufall und Risiko','Against the odds'),order:[6,66,48,36,65,16]},
 {id:'shapes',name:label('空间魔术','Geometrische Tricks','Shape shifters'),order:[42,3,72,51,75,18,39,12,52,73]},
 {id:'force',name:label('运动现场','In Bewegung','On the move'),order:[59,47,44,71,74,24,15,78,33,69]},
 {id:'water',name:label('水的旅程','Wege des Wassers','Water stories'),order:[14,32,53,84,85,86,19,55,12,20,70]},
 {id:'lab',name:label('颜色与分子','Farben und Moleküle','Colour & molecules'),order:[7,4,46,76,58,13,22,67,34,52,16,40,43]},
 {id:'stage',name:label('幕后工程','Hinter der Bühne','Backstage'),order:[80,35,13,44,21,15,26,33,40,48]}
]
const bands={B:'7–8',C:'9–10',D:'11–13'}
const discovery={
 zh:['主题合集','展开全部','收起','实验年级','全部年级','年级','退出合集','本轮已看完','返回片库'],
 de:['Filmreihen','Alle anzeigen','Weniger','Klassenstufe der Experimente','Alle Klassen','Klasse','Reihe verlassen','Alle Filme gesehen','Zur Filmauswahl'],
 en:['Collections','Show all','Show less','Experiment grades','All grades','Grades','Leave collection','End of selection','Back to library']
}
const copy=i=>discovery[lang][i]
const bandOf=code=>code.match(/-([BCD])\d+$/)?.[1]
const gradeName=k=>lang==='zh'?bands[k]+' 年级':copy(5)+' '+bands[k]
const inGrade=(f,g)=>!g||f.labs.some(l=>bandOf(l[1])===g)
const serial=f=>parseInt(f.id,10)
const collectionFor=id=>collections.find(c=>c.id===id)
function members(c){
 if(!c)return films
 const byNumber=new Map(films.map(f=>[serial(f),f]))
 return c.order.map(n=>byNumber.get(n)).filter(Boolean)
}
let currentSet, grade='', expanded=false
function seriesBar(){
 const bar=$('#series'),left=bar.scrollLeft
 $('#series-title').textContent=copy(0)
 $('#show-series span').textContent=copy(expanded?2:1)
 $('#show-series').setAttribute('aria-expanded',String(expanded))
 bar.classList.toggle('expanded',expanded)
 bar.replaceChildren(...collections.map(c=>[c,members(c)]).filter(([,items])=>items.length).map(([c,items])=>{
   const button=document.createElement('button')
   button.type='button'
   button.value=c.id
   button.setAttribute('aria-pressed',String(c===currentSet))
   button.innerHTML='<img alt=""><span></span><strong></strong>'
   button.querySelector('img').src=mediaDirectory(items[0])+'cinema.jpg'
   button.querySelector('span').textContent=strings[lang].count(items.length)
   button.querySelector('strong').textContent=c.name[lang]
   button.onclick=()=>{
     currentSet=currentSet===c?undefined:c
     grade=''
     filter('','')
     bar.querySelector('[value="'+c.id+'"]').focus({preventScroll:true})
     if(expanded)$('#library').scrollIntoView({block:'start'})
   }
   return button
 }))
 bar.scrollLeft=left
 const chosen=bar.querySelector('[aria-pressed=true]')
 if(chosen&&!expanded)bar.scrollLeft=chosen.offsetLeft-(bar.clientWidth-chosen.offsetWidth)/2
 $('#exit-series').hidden=!currentSet
 $('#exit-series').setAttribute('aria-label',copy(6))
 $('#exit-series span').textContent=currentSet?.name[lang]||''
}
$('#exit-series').onclick=()=>{
 currentSet=undefined
 filter('','')
 $('#library-title').focus({preventScroll:true})
}
$('#show-series').onclick=()=>{expanded=!expanded;seriesBar()}
$('#grade').onchange=e=>{grade=e.target.value;filter(selectedSubject,selectedField)}
// A viewing round starts at the library. Keep its membership and visited titles
// scoped to this history entry, including reloads. No persistent user tracking.
let seen=new Set(), pool=films
function beginRound(previous){
 const state=history.state||{}
 const params=new URLSearchParams(returnTo.split('?')[1]||'')
 const c=collectionFor(params.get('collection'))
 const selected=members(c).filter(f=>inGrade(f,params.get('grade'))&&matches(f,params.get('subject'),params.get('field')))
 pool=(c||selected.length<films.length)&&selected.includes(film)?selected:films
 if(state.visited)seen=new Set(state.visited)
 else if(!previous||(!pool.includes(previous)&&previous!==film))seen=new Set()
 seen.add(film.id)
 history.replaceState({...state,returnTo,visited:[...seen]},'')
}
function recommendations(item,items=films,visited=new Set()){
 const n=serial(item)
 const available=items.filter(f=>f!==item&&!visited.has(f.id))
 // Inside an explicit collection or filter follow the order shown, wrapping once.
 if(items!==films){
  const at=items.indexOf(item)
  return items.slice(at+1).concat(items.slice(0,at)).filter(f=>!visited.has(f.id)).slice(0,3)
 }
 const paths=collections.filter(c=>c.order.includes(n))
 const score=f=>{
   const m=serial(f)
   const distance=Math.min(...paths.map(({order})=>{
     if(!order.includes(m))return Infinity
     return (order.indexOf(m)-order.indexOf(n)+order.length)%order.length
   }))
   if(distance===1)return 0
   if(item.subject===f.subject&&item.field===f.field)return 1
   if(Number.isFinite(distance))return 2+distance/20
   return item.subject===f.subject?3:4
 }
 const sorted=available.sort((a,b)=>score(a)-score(b))
 const other=sorted.find(f=>f!==sorted[0]&&f.subject!==item.subject&&score(f)<3)
 if(other&&sorted.indexOf(other)>2)sorted.splice(2,0,...sorted.splice(sorted.indexOf(other),1))
 return sorted.slice(0,3)
}
// The Pages projects are siblings, as are their local working copies.
function mediaDirectory(item){
 const n=Number(item.id.slice(0,3))
 const base=n>=108?'../vSpace_Videos_03/':n>=44?'../vSpace_Videos_02/':''
 return base+'media/'+item.id+'/'
}
const another=()=>recommendations(film,pool,seen)[0]
function posters(container,items){
 container.replaceChildren(...items.map(item=>{
   const a=document.createElement('a')
   a.href='#/'+item.id
   a.innerHTML='<span class="still"><img alt="" loading="lazy"><time></time><svg><use href="#play"/></svg></span><strong></strong><small></small>'
   a.querySelector('img').src=mediaDirectory(item)+(item.poster||item.stills[0])+'.jpg'+(item.artVersion?'?v='+item.artVersion:'')
   a.querySelector('time').textContent=item.duration
   showTitle(a.querySelector('strong'),item)
   a.querySelector('small').textContent=number(item)+'  /  '+subjects[item.subject].name[lang]+' · '+category(item)
   return a
 }))
}
function spotlight(index){
 slide=(index+picks.length)%picks.length
 const item=picks[slide], s=strings[lang]
 $('#panorama').src=mediaDirectory(item)+'cinema.jpg?v='+(item.artVersion||5)
 showTitle($('#highlight-title'),item)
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
 const s=strings[lang], source=members(currentSet)
 seriesBar()
 const selector=$('#grade')
 selector.setAttribute('aria-label',copy(3))
 selector.title=copy(3)
 const levels=Object.keys(bands).filter(g=>source.some(f=>inGrade(f,g)))
 if(!levels.includes(grade))grade=''
 const options=document.createElement('optgroup')
 options.label=copy(3)
 options.append(...levels.map(k=>new Option(gradeName(k),k)))
 selector.replaceChildren(new Option(copy(4),''),options)
 selector.value=grade
 const graded=source.filter(f=>inGrade(f,grade))
 const active=Object.entries(subjects).filter(([id])=>graded.some(f=>f.subject===id))
 selectedSubject=active.some(([id])=>id===sub)?sub:''
 const subset=graded.filter(item=>bySubject(item,selectedSubject))
 const topics=active.flatMap(([id,c])=>Object.keys(c.fields)
   .filter(key=>subset.some(f=>f.subject===id&&f.field===key))
   .map(key=>[key,c.fields[key][lang]]))
 selectedField=topics.some(([key])=>key===topic)?topic:''
 filters($('#subject'),s.subject,active.map(([id,c])=>[id,c.name[lang]]),selectedSubject,key=>filter(key,''))
 filters($('#field'),s.field,topics,selectedField,key=>filter(selectedSubject,key))
 const topicsBar=$('.topics'),activeTopic=$('#field button[aria-pressed=true]')
 updateTopics()
 const current=activeTopic.getBoundingClientRect(),bounds=topicsBar.getBoundingClientRect()
 if(!selectedField)topicsBar.scrollLeft=0
 else if(current.left<bounds.left||current.right>bounds.right)topicsBar.scrollLeft+=current.left-bounds.left-(bounds.width-current.width)/2
 const shown=subset.filter(f=>matches(f,selectedSubject,selectedField))
 $('#count').textContent=s.count(shown.length)
 posters($('#films'),shown)
 picks=shown.slice(0,5)
 spotlight(index)
}
function updateTopics(){
 const button=$('#show-topics'), open=button.getAttribute('aria-expanded')==='true'
 const group=$('#field')
 button.hidden=!open&&group.scrollWidth<=$('.topic-row').clientWidth
 button.setAttribute('aria-label',strings[lang].field+' · '+copy(open?2:1))
}
$('#show-topics').onclick=()=>{
 const open=$('.topic-row').classList.toggle('open')
 $('#show-topics').setAttribute('aria-expanded',String(open))
 updateTopics()
 if(!open)$('#field [aria-pressed=true]').scrollIntoView({block:'nearest',inline:'nearest'})
}
window.addEventListener('resize',()=>{if(!film)updateTopics()})
function filter(sub,field){
 $('.topic-row').classList.remove('open')
 $('#show-topics').setAttribute('aria-expanded','false')
 library(sub,field)
 const params=new URLSearchParams()
 if(currentSet)params.set('collection',currentSet.id)
 if(grade)params.set('grade',grade)
 if(selectedSubject)params.set('subject',selectedSubject)
 if(selectedField)params.set('field',selectedField)
 returnTo=params.size?'#/library?'+params:'#/'
 history.replaceState({slide:0},'',returnTo)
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
 const related=recommendations(film,pool,seen)
 $('#related').hidden=!related.length
 posters($('#related .posters'),related)
 $('.close').setAttribute('aria-label',s.close)
 $('#category').textContent=subjects[film.subject].name[lang]+' · '+category(film)+'   /   '+s.film+'\u00a0'+number(film)
 $('#keyart').src=assets+'cinema.jpg?v='+(film.artVersion||5)
 for(const a of document.querySelectorAll('[data-section]'))a.href='#/'+film.id+'/'+a.dataset.section
 const next=related[0]
 $('#next span').textContent=next?s.another:copy(7)
 $('#next strong').textContent=next?title(next):copy(8)
 $('#next use').setAttribute('href',next?'#play':'#grid')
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
 $('#meta').textContent=f.subtitles?({de:'Deutsche Untertitel · Mit Ton ansehen',en:'English subtitles · Sound recommended'})[lang]:s.meta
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
   if(bandOf(code))a.querySelector('small').dataset.grade=gradeName(bandOf(code))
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
   currentSet=collectionFor(params.get('collection'))
   grade=params.get('grade')||''
   selectedSubject=params.get('subject')||''
   selectedField=params.get('field')||''
   slide=history.state?.slide||0
   returnTo=id==='library'||section==='library'?'#/library'+(query?'?'+query:''):'#/'
 }else{
   returnTo=history.state?.returnTo||returnTo
   beginRound(previous)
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
// The film has Chinese text. Offer timed translations without fetching another movie.
function syncSubtitles(item,language){
 const key=item.id+'-'+language
 if(video.dataset.captions===key)return
 video.dataset.captions=key
 for(const track of video.querySelectorAll('track')){
   track.track.mode='disabled'
   URL.revokeObjectURL(track.src)
   track.remove()
 }
 const lines=item[language].subtitles
 if(!lines)return
 const clock=sec=>'00:'+String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0')+'.000'
 // Keep translations above the scale and pressure readings during close-ups.
 const cueLine=i=>((item.id==='096-atlas'&&i>=4&&i<9)||(item.id==='098-diver'&&i>=4&&i<8))?'5% position:44% size:80%':'73% size:94%'
 const cues=lines.map((text,i)=>clock(i*6)+' --> '+clock((i+1)*6)+' line:'+cueLine(i)+' align:center\n'+text)
 const track=document.createElement('track')
 track.kind='subtitles'
 track.label=language==='de'?'Deutsch':'English'
 track.srclang=language
 track.src=URL.createObjectURL(new Blob(['WEBVTT\n\n'+cues.join('\n\n')+'\n'],{type:'text/vtt'}))
 video.append(track)
 track.track.mode='showing'
}
function watch(at){
 if(!modal.open)modal.showModal()
 end.hidden=true
 const src=mediaDirectory(film)+film.file
 if(video.getAttribute('src')!==src||video.error)video.src=src
 syncSubtitles(film,lang)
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
 const next=another()
 if(!next){modal.close();location.hash=returnTo;return}
 const previous=film
 film=next
 history.pushState({returnTo},'','#/'+film.id)
 beginRound(previous)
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
