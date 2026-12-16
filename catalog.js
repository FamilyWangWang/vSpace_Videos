// Relative assets work under a Pages project path and in a local file preview.
const films = [{
 id: '001-doppler', duration: '00:12', file: 'doppler-zh.mp4', stills: ['0065','0120','0180','0310'],
 at: [0,3,6.24,9.34],
 labs: [
  ['vSpace CC','S-D04','https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D04'],
  ['vSpace ZCode','SW-D03','https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/doppler']
 ],
 zh: {
   category:'声音实验　 /　短片 001',title:['警笛声，','怎么变低了？'],
   teaser:'同一辆救护车，车里和路边听到的声音一样吗？',
   shots:['听，车来了','车前的波峰','擦肩而过','谜底揭晓'],
   question:'把车停下来，换成你向声源跑去。听到的音调还会变吗？',
   topic:'多普勒效应'
 },
 de: {
   category:'AKUSTIK　/　FILM 001',title:['Warum klingt die','Sirene tiefer?'],
   teaser:'Hört man im Rettungswagen denselben Ton wie am Straßenrand?',
   shots:['Der Wagen kommt','Wellen vor dem Wagen','Im Vorbeifahren','Die Auflösung'],
   question:'Der Wagen steht still und du läufst auf ihn zu. Ändert sich die Tonhöhe auch dann?',
   topic:'Der Dopplereffekt'
 },
 en: {
   category:'SOUND　/　FILM 001',title:['Why does the','pitch drop?'],
   teaser:'Does the siren sound the same inside the ambulance and on the sidewalk?',
   shots:['Here it comes','Waves up front','Passing by','The reveal'],
   question:'Stop the ambulance and run toward it. Does the pitch still change?',
   topic:'The Doppler effect'
 }
}];
