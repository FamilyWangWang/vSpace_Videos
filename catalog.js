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
