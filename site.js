const $=s=>document.querySelector(s)
const strings={
 zh:{name:'科学短片馆',play:'播放短片',try:'动手实验',chapters:'镜头导览',labs:'关联实验',meta:'中文短片   ·   建议开启声音',close:'关闭',replay:'再看一次',fail:'视频加载失败，请重试'},
 de:{name:'Wissenschaftskino',play:'Film starten',try:'Ausprobieren',chapters:'Kapitel',labs:'Experimente',meta:'Film auf Chinesisch · Mit Ton ansehen',close:'Schließen',replay:'Nochmal ansehen',fail:'Video nicht geladen. Bitte erneut versuchen.'},
 en:{name:'Science shorts',play:'Play film',try:'Try it',chapters:'Chapters',labs:'Related experiments',meta:'Chinese short · Sound recommended',close:'Close',replay:'Watch again',fail:'Video unavailable. Please retry.'}
}
Object.assign(strings.zh,{all:'全部短片',subject:'全部学科',field:'全部分类',another:'接着看',credits:'影像数据',current:'当前',film:'短片'})
Object.assign(strings.en,{all:'All films',subject:'All subjects',field:'All topics',another:'Watch next',credits:'Image data',current:'Selected',film:'Film'})
Object.assign(strings.de,{all:'Alle Filme',subject:'Alle Fächer',field:'Alle Themen',another:'Weiter mit',credits:'Bilddaten',current:'Ausgewählt',film:'Film'})
const modal=$('dialog'), video=$('video'), end=$('.end')
let film, lang='zh'
const subject=$('#subject'),field=$('#field')
const title=item=>item[lang].title.join(lang==='zh'?'':' ')
const number=item=>item.id.split('-')[0]
const category=item=>subjects[item.subject].fields[item.field][lang]
const another=()=>films[(films.indexOf(film)+1)%films.length]
function options(select,heading,values,selected){
 select.setAttribute('aria-label',heading)
 const available=values.map(([id,text])=>new Option(text,id))
 select.replaceChildren(new Option(heading,''),...available)
 select.value=values.some(([id])=>id===selected)?selected:''
}
function library(sub=subject.value,topic=field.value){
 const s=strings[lang]
 const active=Object.entries(subjects).filter(([id])=>films.some(f=>f.subject===id))
 options(subject,s.subject,active.map(([id,c])=>[id,c.name[lang]]),sub)
 const subset=films.filter(f=>!subject.value||f.subject===subject.value)
 const topics=active.flatMap(([id,c])=>Object.keys(c.fields)
   .filter(key=>subset.some(f=>f.subject===id&&f.field===key))
   .map(key=>[id+'/'+key,c.fields[key][lang]]))
 options(field,s.field,topics,topic)
 const shown=subset.filter(f=>!field.value||f.subject+'/'+f.field===field.value)
 $('#count').textContent=String(shown.length).padStart(2,'0')
 $('#films').replaceChildren(...shown.map(item=>{
   const a=document.createElement('a')
   a.href='#/'+item.id
   a.innerHTML='<span class="still"><img alt="" loading="lazy"><time></time></span><span class="info"><small></small><strong></strong><em></em></span><svg><use href="#chevron"/></svg>'
   a.querySelector('img').src='media/'+item.id+'/'+item.stills[0]+'.jpg'
   a.querySelector('time').textContent=item.duration
   a.querySelector('small').textContent=number(item)+'  /  '+subjects[item.subject].name[lang]+' · '+category(item)
   a.querySelector('strong').textContent=title(item)
   if(item===film)a.setAttribute('aria-current','page')
   a.querySelector('em').textContent=item===film?s.current:item[lang].topic
   return a
 }))
}
function filter(){
 library()
 const params=new URLSearchParams()
 if(subject.value)params.set('subject',subject.value)
 if(field.value)params.set('field',field.value.split('/')[1])
 const url='#/'+film.id+'/library'+(params.size?'?'+params:'')
 if(location.hash.startsWith('#/'+film.id+'/library'))history.replaceState(null,'',url)
 else history.pushState(null,'',url)
}
subject.onchange=()=>{field.value='';filter()}
field.onchange=()=>{if(field.value)subject.value=field.value.split('/')[0];filter()}
function render(){
 const s=strings[lang], f=film[lang], assets='media/'+film.id+'/'
 document.documentElement.lang=lang==='zh'?'zh-CN':lang
 document.title=title(film)+' · vSpace Cinema'
 for(const el of document.querySelectorAll('[data-copy]'))el.textContent=s[el.dataset.copy]
 $('.close').setAttribute('aria-label',s.close)
 $('#category').textContent=subjects[film.subject].name[lang]+' · '+category(film)+'   /   '+s.film+'\u00a0'+number(film)
 $('#keyart').src=assets+'cinema.jpg?v=5'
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
 $('h1').replaceChildren(...f.title.map(t=>{let b=document.createElement('span');b.textContent=t;return b}))
 $('#teaser').textContent=f.teaser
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
 const [path,query]=location.hash.slice(1).split('?')
 const [,id,section]=path.split('/')
 const current=films.find(item=>item.id===id)||films[0]
 if(modal.open)modal.close()
 if(current!==film){film=current;render()}
 const params=new URLSearchParams(query)
 const sub=params.get('subject')||''
 library(sub,sub+'/'+params.get('field'))
 const target=section||path
 if(['library','chapters','experiments'].includes(target)){
   document.getElementById(target).scrollIntoView()
 }else{
   window.scrollTo({top:0,behavior:'instant'})
   if(location.hash.startsWith('#/'))$('h1').focus({preventScroll:true})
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
$('#next').onclick=()=>{
 film=another()
 history.pushState(null,'','#/'+film.id)
 render()
 library('','')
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
$('#lang').onchange=e=>{lang=e.target.value;render();library()}
window.addEventListener('hashchange',route)
route()
