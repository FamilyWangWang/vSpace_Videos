// Relative assets work under a Pages project path and in a local file preview.
// Match the course subject / field identifiers. Only occupied categories are shown.
const label = (zh,de,en) => ({zh,de,en})
const subjects = {
 physik:{ name:label('物理','Physik','Physics'), fields:{
   grundlagen:label('基础','Grundlagen','Fundamentals'),
   mechanik:label('力学','Mechanik','Mechanics'),
   optik:label('光学','Optik','Optics'),
   waerme:label('热学','Wärmelehre','Heat'),
   elektrizitaet:label('电与磁','Elektrizität und Magnetismus','Electricity and magnetism'),
   schwingungen:label('振动与波','Schwingungen und Wellen','Oscillations and waves'),
   astronomie:label('天文学','Astronomie','Astronomy'),
   atome:label('原子与核物理','Atom- und Kernphysik','Atomic and nuclear physics'),
   quanten:label('量子与相对论','Quanten und Relativität','Quantum physics and relativity')
 }},
 mathe:{ name:label('数学','Mathematik','Mathematics'), fields:{
   groessen:label('量与测量','Größen und Messen','Measurement'),
   figuren:label('图形、角与变换','Figuren und Winkel','Shapes and angles'),
   pythagoras:label('勾股、相似与三角函数','Pythagoras und Trigonometrie','Pythagoras and trigonometry'),
   koerper:label('立体与展开图','Körper und Netze','Solids and nets'),
   funktionen:label('函数与对应','Funktionen','Functions'),
   analysis:label('微积分','Analysis','Calculus'),
   stochastik:label('统计与概率','Stochastik','Statistics and probability'),
   zahlen:label('看得见的数','Zahlen','Numbers')
 }},
 chemie:{ name:label('化学','Chemie','Chemistry'), fields:{
   stoffe:label('物质与混合物','Stoffe und Gemische','Substances and mixtures'),
   reaktionen:label('化学反应','Chemische Reaktionen','Chemical reactions'),
   teilchen:label('粒子、原子与化学键','Teilchen und Bindungen','Particles and bonds'),
   kinetik:label('能量、动力学与平衡','Kinetik und Gleichgewicht','Kinetics and equilibrium'),
   saeuren:label('酸与碱','Säuren und Basen','Acids and bases'),
   elektrochemie:label('电化学','Elektrochemie','Electrochemistry'),
   organik:label('有机化学与材料','Organische Chemie','Organic chemistry')
 }}
}

// Newest first. Each film keeps its own permanent ID, regardless of subject and sort order.
const films = [{
 id:'007-ink',subject:'chemie',field:'stoffe',duration:'00:42',file:'ink-v01-zh.mp4',poster:'0932',
 stills:['0025','0310','0500','0700','0932'],at:[0,8,12,22,32],
 labs:[
   ['vSpace CC','T-C01','https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C01'],
   ['vSpace ZCode','CS-B03','https://familywangwang.github.io/vSpace_ZCode/#/stoffe/papierchromatografie']
 ],
 zh:{
   title:['黑墨水里藏了','几种颜色？'],teaser:'同一支笔画下两个黑点。换一种溶剂，跑在最前面的染料也会换吗？',
   shots:['两个黑点','润湿滤纸','色带分离','谁跑在前面','量一量'],
   question:'同样的滤纸，换一种溶剂，黄色染料还能跑得最远吗？',
   topic:'纸色谱',labTitles:['色谱法','纸色谱与萃取']
 },
 en:{
   title:['How many colours','hide in black ink?'],teaser:'One pen, two dots. Will the same dye lead the race in two different solvents?',
   shots:['Two dots','Wetting the paper','Colours separate','The leaders','Measure the bands'],
   question:'Will the yellow dye still travel furthest if we change the solvent?',
   topic:'Paper chromatography',labTitles:['Chromatography','Paper chromatography and extraction']
 },
 de:{
   title:['Was steckt in','schwarzer Tinte?'],teaser:'Ein Stift, zwei Punkte. Liegt in beiden Lösungsmitteln derselbe Farbstoff vorn?',
   shots:['Zwei Punkte','Nasses Papier','Farbtrennung','Wer führt?','Laufstrecken'],
   question:'Wandert Gelb auch in einem anderen Lösungsmittel am weitesten?',
   topic:'Papierchromatografie',labTitles:['Chromatografie','Papierchromatografie und Extraktion']
 }
},{
 id:'006-doors',subject:'mathe',field:'stochastik',duration:'00:44',file:'doors-v01-zh.mp4',poster:'0880',
 stills:['0055','0355','0735','0880','1025'],at:[0,8,20,25,30],
 labs:[
   ['vSpace CC','P-C03','https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-C03'],
   ['vSpace ZCode','ST-B04','https://familywangwang.github.io/vSpace_ZCode/#/stochastik/simulationen']
 ],
 zh:{
   title:['最后两扇门，','换吗？'],teaser:'你锁定了 A。知道答案的系统打开一扇空门。改选另一扇，胜率会变吗？',
   shots:['锁定初选','系统开门','藏在 A','藏在 B','藏在 C'],
   question:'如果系统不知道能量芯的位置，随机开门碰巧开到空门，换门还有优势吗？',
   topic:'三门问题',labTitles:['三门问题','概率模拟与三门问题']
 },
 en:{
   title:['Two doors left.','Switch?'],teaser:'You chose A. The system knows the answer and opens an empty door. Should you switch?',
   shots:['Pick a door','The system acts','Behind A','Behind B','Behind C'],
   question:'What if the system picked a door at random and just happened to reveal an empty bay?',
   topic:'The Monty Hall problem',labTitles:['The Monty Hall problem','Probability simulations']
 },
 de:{
   title:['Zwei Türen übrig.','Wechseln?'],teaser:'Du wählst A. Das System kennt die Lösung und öffnet eine leere Kammer. Lohnt sich der Wechsel?',
   shots:['Erste Wahl','Eine Tür öffnet sich','Hinter A','Hinter B','Hinter C'],
   question:'Was ändert sich, wenn das System zufällig eine leere Kammer öffnet, ohne die Lösung zu kennen?',
   topic:'Das Ziegenproblem',labTitles:['Das Ziegenproblem','Simulationen zum Zufall']
 }
},{
 id:'005-prism',subject:'physik',field:'optik',duration:'00:42',file:'prism-v01-zh.mp4',poster:'0307',
 stills:['0019','0307','0542','0765','1055'],at:[0,8,17,25,34],
 labs:[
   ['vSpace CC','O-B05','https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B05'],
   ['vSpace ZCode','OP-B08','https://familywangwang.github.io/vSpace_ZCode/#/optik/totalreflexion']
 ],
 zh:{
   title:['光去哪儿了？'],teaser:'只转一度，上半圈的光点就消失了。看看光学台的另一侧。',
   shots:['消失的光点','两条光路','逼近临界角','全反射','反向转动'],
   question:'把有机玻璃换成水，射向空气时的临界角会怎样变？',
   topic:'全反射',labTitles:['全反射','全反射与临界角']
 },
 en:{
   title:['Where did','the light go?'],teaser:'One more degree and the upper spot disappears. Watch the other side of the optical bench.',
   shots:['Vanishing spot','Two rays','Critical angle','Total reflection','Turn back'],
   question:'How does the critical angle change if light enters air from water instead of acrylic?',
   topic:'Total internal reflection',labTitles:['Total internal reflection','The critical angle']
 },
 de:{
   title:['Wo bleibt','das Licht?'],teaser:'Ein Grad mehr und der obere Lichtpunkt verschwindet. Schau auf die andere Seite.',
   shots:['Der Lichtpunkt','Zwei Strahlen','Grenzwinkel','Totalreflexion','Zurückdrehen'],
   question:'Wie ändert sich der Grenzwinkel zur Luft, wenn Wasser das Plexiglas ersetzt?',
   topic:'Totalreflexion',labTitles:['Totalreflexion','Totalreflexion und Grenzwinkel']
 }
},{
 id:'004-indicator',subject:'chemie',field:'saeuren',duration:'00:43',file:'indicator-v01-zh.mp4',poster:'0245',
 stills:['0144','0245','0495','0680','1050'],at:[0,5,11,19,30],
 labs:[
   ['vSpace CC','H-C01','https://familywangwang.github.io/vSpace_CC/lesson.html?id=H-C01'],
   ['vSpace ZCode','CB-C01','https://familywangwang.github.io/vSpace_ZCode/#/saeuren/saeuren-basen-alltag']
 ],
 zh:{
   title:['同一滴，','三种颜色？'],teaser:'三滴液体同时落下，三支试管却显出不同的颜色。倒放镜头，追查滴液的来源。',
   shots:['三滴待落','入水显色','倒放追踪','微距看扩散','对照色卡'],
   question:'两份样品都显橙色，就能确定它们是同一种物质吗？',
   topic:'通用指示剂与 pH',labTitles:['指示剂和 pH 值','日常生活中的酸和碱']
 },
 en:{
   title:['Same liquid,','three colours?'],teaser:'Three drops fall together. Three colours bloom. Rewind to find out where the drops came from.',
   shots:['Three drops','First colour','Trace the source','Diffusion up close','Read the chart'],
   question:'If two samples turn orange, must they be the same substance?',
   topic:'Universal indicator and pH',labTitles:['Indicators and pH','Everyday acids and bases']
 },
 de:{
   title:['Eine Lösung,','drei Farben?'],teaser:'Drei Tropfen fallen gleichzeitig. Drei Farben erscheinen. Spule zurück und finde heraus, woher die Tropfen kommen.',
   shots:['Drei Tropfen','Farbumschlag','Rückblick','Diffusion im Detail','Farbskala'],
   question:'Zwei Proben färben sich orange. Enthalten sie denselben Stoff?',
   topic:'Universalindikator und pH-Wert',labTitles:['Indikatoren und pH-Wert','Säuren und Basen im Alltag']
 }
},{
 id:'003-cube',subject:'mathe',field:'koerper',duration:'00:47',file:'cube-v01-zh.mp4',poster:'0339',
 stills:['0055','0339','0504','0933','1182'],at:[0,8,12,23,37],
 labs:[
   ['vSpace CC','G-C09','https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-C09'],
   ['vSpace ZCode','PY-C01','https://familywangwang.github.io/vSpace_ZCode/#/pythagoras/satz-des-pythagoras']
 ],
 zh:{
   title:['晚出发一秒，','谁先到？'],teaser:'两台车速度一样。沿着正方体表面跑，能靠选路追回一秒吗？',
   shots:['挑战规则','延迟发车','跨棱竞速','摊平赛道','慢动作冲线'],
   question:'把正方体的棱长缩短一半。青车还追得上吗？',
   topic:'表面上的最短路径',labTitles:['表面上的最短路径','勾股定理']
 },
 en:{
   title:['A second late.','Who wins?'],teaser:'Two rovers, one speed. Can a shortcut across a cube make up a second?',
   shots:['The rules','Delayed start','Over the edge','Unfold the track','Slow-motion finish'],
   question:'Halve the edge length of the cube. Can the cyan rover still catch up?',
   topic:'Shortest paths',labTitles:['Shortest paths on surfaces','Pythagorean theorem']
 },
 de:{
   title:['Eine Sekunde später.','Wer gewinnt?'],teaser:'Zwei Rover, gleiches Tempo. Spart der kürzere Weg über den Würfel eine Sekunde?',
   shots:['Die Regeln','Späterer Start','Über die Kante','Strecke aufklappen','Ziel in Zeitlupe'],
   question:'Halbiere die Kantenlänge des Würfels. Holt der türkise Rover noch auf?',
   topic:'Kürzeste Wege',labTitles:['Kürzeste Wege auf Oberflächen','Satz des Pythagoras']
 }
},{
 id:'002-moon', subject:'physik', field:'astronomie', duration:'00:44', file:'moon-v02-zh.mp4', poster:'0003',
 stills:['0001','0002','0003','0004'], at:[0,15,23,29],
 labs:[
   ['vSpace CC','U-B02','https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-B02'],
   ['vSpace ZCode','AS-B02','https://familywangwang.github.io/vSpace_ZCode/#/astronomie/mondphasen']
 ],
 credits:[
   ['Moon · NASA’s Scientific Visualization Studio','https://svs.gsfc.nasa.gov/4720/'],
   ['Blue Marble · Reto Stockli, NASA’s Goddard Space Flight Center','https://svs.gsfc.nasa.gov/12564/']
 ],
 zh:{
   title:['月牙之外'],teaser:'拍一弯月牙，为什么连暗处的月海也拍到了？',
   shots:['月牙里的暗纹','回放十天的月相','从月球看地球','追踪那束光'],
   question:'把月球移到满月的位置。从月面回望，地球还会这么亮吗？',topic:'月相'
 },
 de:{
   title:['Jenseits der','Mondsichel'],teaser:'Warum zeigt das Foto einer Mondsichel auch die Mondmeere im Schatten?',
   shots:['Spuren im Dunkeln','Zehn Tage im Zeitraffer','Blick auf die Erde','Dem Licht auf der Spur'],
   question:'Stell den Vollmond ein. Wie hell wäre die Erde jetzt vom Mond aus?',topic:'Mondphasen'
 },
 en:{
   title:['Beyond the','Crescent'],teaser:'How can a photo of a thin crescent reveal plains in the lunar night?',
   shots:['Hidden in the shadow','Ten days of moon phases','Earth from the Moon','Tracing the light'],
   question:'Move the Moon to its full phase. How bright would Earth look from the Moon now?',topic:'Moon phases'
 }
},{
 subject:'physik', field:'schwingungen', poster:'cinema',
 id: '001-doppler', duration: '00:40', file: 'doppler-v04-zh.mp4', stills: ['0037','0314','0525','0810'],
 at: [0,9,16,22],
 labs: [
  ['vSpace CC','S-D04','https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D04'],
  ['vSpace ZCode','SW-D03','https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/doppler']
 ],
 zh: {
   title:['谁偷偷','换了音？'],
   teaser:'同一辆救护车，车里和路边听到的声音一样吗？',
   shots:['雨夜里的警笛','听音挑战','揭晓录音','让声音现形'],
   question:'把车停下来，换成你向声源跑去。听到的音调还会变吗？',
   topic:'多普勒效应'
 },
 de: {
   title:['Wer hat den','Ton verändert?'],
   teaser:'Hört man im Rettungswagen denselben Ton wie am Straßenrand?',
   shots:['Sirene im Regen','Hörtest','Die Auflösung','Schall sichtbar machen'],
   question:'Der Wagen steht still und du läufst auf ihn zu. Ändert sich die Tonhöhe auch dann?',
   topic:'Der Dopplereffekt'
 },
 en: {
   title:['Who changed','the pitch?'],
   teaser:'Does the siren sound the same inside the ambulance and on the sidewalk?',
   shots:['Siren in the rain','Listening challenge','The reveal','Seeing sound'],
   question:'Stop the ambulance and run toward it. Does the pitch still change?',
   topic:'The Doppler effect'
 }
}];
