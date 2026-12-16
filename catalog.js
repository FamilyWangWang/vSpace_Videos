// Relative assets work under a Pages project path and in a local file preview.
const films = [{
 id: '001-doppler', duration: '00:40', file: 'doppler-v04-zh.mp4', stills: ['0037','0314','0525','0810'],
 at: [0,9,16,22],
 labs: [
  ['vSpace CC','S-D04','https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D04'],
  ['vSpace ZCode','SW-D03','https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/doppler']
 ],
 zh: {
   category:'声音实验　 /　短片 001',title:['谁偷偷','换了音？'],
   teaser:'同一辆救护车，车里和路边听到的声音一样吗？',
   shots:['雨夜里的警笛','听音挑战','揭晓录音','让声音现形'],
   question:'把车停下来，换成你向声源跑去。听到的音调还会变吗？',
   topic:'多普勒效应'
 },
 de: {
   category:'AKUSTIK　/　FILM 001',title:['Wer hat den','Ton verändert?'],
   teaser:'Hört man im Rettungswagen denselben Ton wie am Straßenrand?',
   shots:['Sirene im Regen','Hörtest','Die Auflösung','Schall sichtbar machen'],
   question:'Der Wagen steht still und du läufst auf ihn zu. Ändert sich die Tonhöhe auch dann?',
   topic:'Der Dopplereffekt'
 },
 en: {
   category:'SOUND　/　FILM 001',title:['Who changed','the pitch?'],
   teaser:'Does the siren sound the same inside the ambulance and on the sidewalk?',
   shots:['Siren in the rain','Listening challenge','The reveal','Seeing sound'],
   question:'Stop the ambulance and run toward it. Does the pitch still change?',
   topic:'The Doppler effect'
 }
}];
