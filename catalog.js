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
 id:"080-score",
 subject:"physik",
 field:"elektrizitaet",
 duration:"01:24",
 file:"score-v01-zh.mp4",
 poster:"cinema",
 stills:["0098","0436","0814","1170","2267"],
 at:[0,12,24,36,72],
 labs:[["vSpace CC","E-B10","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-B10"],["vSpace CC","B-D10","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-D10"],["vSpace ZCode","FU-B02","https://familywangwang.github.io/vSpace_ZCode/#/funktionen/proportionale-zuordnungen"]],
 zh:{"title":["把片尾曲","画在纸上"],"teaser":"录音室送来的谱子只有一道笔迹和三个小孔。沿着这条直线点两下，为什么会听到两个不同的音？","shots":["没有音符的谱子","沉默的复制品","笔迹里的碳","夹子和触头","最后四拍"],"question":"把发声器的规则改成电阻越大、声音越低，四拍中哪一拍会变成最低音？","topic":"电阻、石墨与音高","labTitles":["导线的电阻与什么有关？","碳的同素异形体","正比例"],"synopsis":["我要给短片录一段片尾曲。送到录音室的纸上只有一条铅笔线和三个小孔。我顺着直线点了两下，第二声竟然更高。","我用绝缘油墨印了一条一模一样的线，发声器却安静了。换回原稿，声音又回来了。原来铅笔留下的石墨里，有些电子能沿着碳原子铺成的薄层移动。","我把左端夹住，依次在三个孔下落针。触头离夹子越远，两点之间的笔迹就越长。在这个模拟装置里，我标定出三个位置的净电阻，分别是 1、1.5 和 2 千欧。","我给发声器定下规则，每千欧配 220 赫兹。这样，从最短的一段跳到最长的一段，频率正好翻倍。我按短、长、中、短录完四拍，给片尾签上一个金砂十字。"]},
 de:{"title":["Musik vom","Bleistift"],"teaser":"Auf dem Notenblatt sind nur ein Strich und drei Löcher. Warum höre ich zwei verschiedene Töne, wenn ich die gerade Linie antippe?","shots":["Keine Noten","Die stumme Kopie","Im Graphit","Klemme und Spitze","Vier Schläge"],"question":"Wenn ein größerer Widerstand einen tieferen Ton auslöst, welcher der vier Töne ist dann der tiefste?","topic":"Widerstand, Graphit und Tonhöhe","labTitles":["Wovon hängt der Widerstand eines Drahtes ab?","Diamant, Graphit und Fulleren","Proportionale Zuordnungen"],"synopsis":["Ich soll die Musik für den Abspann aufnehmen. Im Studio liegt ein Blatt mit einem Bleistiftstrich und drei Löchern. Ich tippe zweimal auf den geraden Strich. Der zweite Ton ist höher.","Ich drucke eine Kopie mit isolierender Farbe. Stille. Auf dem Original höre ich den Ton wieder. Der Bleistift hat Graphit hinterlassen. Darin können sich Elektronen entlang der Kohlenstoffschichten bewegen.","Ich befestige die Klemme links und setze die Spitze unter jedes Loch. Je weiter rechts sie aufsetzt, desto länger ist der Abschnitt zwischen den Kontakten. In der Simulation erhalte ich für dieses Blatt nach der Kalibrierung 1, 1,5 und 2 Kiloohm.","Am Tongenerator stelle ich 220 Hertz pro Kiloohm ein. Vom kürzesten zum längsten Abschnitt verdoppelt sich die Frequenz. Ich spiele zuerst den kürzesten Abschnitt, dann den längsten, den mittleren und wieder den kürzesten. Zum Schluss zeichne ich mit goldenem Sand ein Kreuz in den Abspann."]},
 en:{"title":["A pencil line","for the credits"],"teaser":"The score is a straight line and three little holes. How can two taps on a flat line sound so different?","shots":["A score with no notes","The silent copy","Inside graphite","Clip and probe","Four beats"],"question":"If greater resistance produced a lower pitch, which of the four beats would sound lowest?","topic":"Resistance, graphite and pitch","labTitles":["What affects the resistance of a wire?","Allotropes of carbon","Direct proportion"],"synopsis":["I need to record the closing music. The score that arrives at the studio has a pencil line and three holes. I tap the straight line twice. The second note is higher.","I print an identical line in insulating ink. Silence. The sound comes back when I put the original sheet under the probe. The pencil left graphite on the paper. Some electrons can move along the layers of carbon atoms in graphite.","I fix a clip at the left and touch the line below each hole. As the probe moves to the right, the section between the contacts gets longer. In this simulation, the calibrated readings on the sheet are 1, 1.5 and 2 kilohms.","I set the tone generator to 220 hertz per kilohm. Going from the shortest stretch to the longest doubles the frequency. I record four beats, moving from the shortest stretch to the longest, then to the middle one and back to the shortest. A cross in gold sand is my signature as the credits roll."]}
},
{
 id:"079-recharge",
 subject:"chemie",
 field:"elektrochemie",
 duration:"01:24",
 file:"recharge-v01-zh.mp4",
 poster:"cinema",
 stills:["0044","0506","0957","1341","1616"],
 at:[0,12,30,42,48],
 labs:[["vSpace CC","Z-D05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=Z-D05"],["vSpace ZCode","CE-C03","https://familywangwang.github.io/vSpace_ZCode/#/elektrochemie/batterien-akkus"]],
 zh:{"title":["充电时，","谁走了回头路？"],"teaser":"我想再拍一次灯塔的光，手机却只剩一格电。接上电源，电池里的两路粒子会怎么走？","shots":["只剩一格电","从石墨出发","两路同框","换接电源","谁回去了？"],"question":"充电时，锂离子和电子各从哪边出发？哪一个能穿过隔膜？","topic":"锂离子电池的充放电","labTitles":["锂离子电池","电池、蓄电池与燃料电池"],"synopsis":["我想拍下灯塔第二次扫过海面的光。可第一张刚拍完，手机就只剩一格电。这一格电，是怎么点亮取景屏的？","我把电量格放大，跟着一枚金色的锂离子钻出石墨层。它沿电解质穿过隔膜，进入正极材料。石墨负极放出的电子却过不了隔膜，得绕到电池外面，经过亮着的屏幕才能抵达正极。","我关掉屏幕，等两路都停下来，再接上充电电源。金色的锂离子沿原路回到石墨层间，电源也通过外电路把电子送回负极。两路都掉了头，谁也没换路。","外部电源补进能量，电池里能用的化学能又增加了。我重新打开相机，等到灯光扫过海面，按下了第二次快门。"]},
 de:{"title":["Wer kehrt","beim Laden um?"],"teaser":"Ich will den Lichtkegel des Leuchtturms noch einmal fotografieren. Ein Balken bleibt. Was passiert im Akku, wenn ich das Ladegerät anschließe?","shots":["Ein letzter Balken","Im Graphit","Zwei Wege","Gerät wechseln","Auf dem Rückweg"],"question":"An welcher Elektrode starten Lithium-Ionen und Elektronen beim Laden? Wer kommt durch den Separator?","topic":"Laden und Entladen eines Lithium-Ionen-Akkus","labTitles":["Lithium-Ionen-Akku","Batterien, Akkus und Brennstoffzellen"],"synopsis":["Ich möchte ein zweites Foto machen, wenn der Lichtkegel des Leuchtturms wieder übers Wasser streicht. Nach dem ersten Bild zeigt der Akku nur noch einen Balken. Wie hält er das Display am Leuchten?","Ich zoome in den Balken und folge einem goldenen Lithium-Ion. Es verlässt die Graphitschichten am Minuspol und wandert im Elektrolyten durch den Separator zur positiven Elektrode. Das Elektron kommt dort nicht durch. Es nimmt den Weg außen über das Display zum Pluspol.","Ich schalte das Display aus. Als beide Ströme zum Stillstand kommen, schließe ich das Ladegerät an. Die Lithium-Ionen kehren zwischen die Graphitschichten zurück. Das Ladegerät führt die Elektronen über den äußeren Stromkreis zum Minuspol zurück. Beide kehren um und bleiben auf ihren eigenen Wegen.","Mit der Energie aus dem Ladegerät speichert der Akku wieder mehr chemische Energie. Ich öffne die Kamera. Als der Lichtkegel über das Wasser gleitet, drücke ich zum zweiten Mal ab."]},
 en:{"title":["What changes","direction?"],"teaser":"I want one more shot of the lighthouse beam, but my phone is down to one bar. What happens inside the battery when I plug it in?","shots":["One bar left","Inside graphite","Two routes","Switching over","The return trip"],"question":"Which side do lithium ions and electrons each leave during charging? Which can cross the separator?","topic":"Charging and discharging a lithium-ion battery","labTitles":["The lithium-ion battery","Batteries, rechargeable cells and fuel cells"],"synopsis":["I want a second photo of the lighthouse beam sweeping across the water. After the first shot, my phone has just one bar left. How is that last bar keeping the screen lit?","I zoom in on the bar and follow a gold lithium ion out from between layers of graphite at the negative electrode. It travels through the electrolyte and crosses the separator to reach the positive electrode. An electron released at the negative electrode can’t cross the separator. It takes the outside route through the screen circuit instead.","I switch off the screen. Once both flows stop, I connect the charger. Lithium ions head back between the graphite layers. The charger sends electrons back to the negative electrode through the external circuit. Both reverse direction and each sticks to its own route.","Energy from the charger builds up the battery’s store of chemical energy again. I open the camera. When the beam sweeps across the water, I get my second shot."]}
},
{
 id:"078-rim",
 subject:"mathe",
 field:"analysis",
 duration:"01:24",
 file:"rim-v01-zh.mp4",
 poster:"cinema",
 stills:["0103","0489","0620","1165","2113"],
 at:[0,12,18,30,66],
 labs:[["vSpace CC","A-D22","https://familywangwang.github.io/vSpace_CC/lesson.html?id=A-D22"],["vSpace CC","G-B05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B05"]],
 zh:{"title":["车一直向前，","红点真在倒退？"],"teaser":"我给轨道车拍慢镜头，发现轮缘上的一滴红漆越过刻线后，居然又从原路退了回来。","shots":["录像看错了？","滚完一圈","从车头看","追两条光迹","尖点和回环"],"question":"车速不变，把标记从踏面移到更靠近轮轴的位置，它还会在最低点停住吗？","topic":"摆线和轮缘的运动","labTitles":["摆线与滚动轨迹","圆的周长与滚动车轮"],"synopsis":["我在检修台拍了一辆一路向右的轨道车。慢放时，轮子上的一滴红漆竟向左退了一小段。我怀疑是相机漏拍了。","我先核对车轮滚一圈走了多远，又从车头那边看了一眼。压着钢轨的是踏面，红漆却在旁边凸出的轮缘上，离轮轴远了十分之一。","我在踏面上添了一个白点，沿着地上的刻度追踪两点。白点接触轨道时，车轴把它向右带，转动把它向左带，快慢刚好抵消。红点转过同样的角度，要走更长的弧，经过最低处时真的在向左走。","白点画出的摆线留了一个尖点，红点的轨迹多出一个小圈。我留下了这段录像，连地上的刻度也一起留在画面里。"]},
 de:{"title":["Fährt der Punkt","rückwärts?"],"teaser":"Der Wagen rollt nach rechts. In der Zeitlupe wandert ein roter Farbtupfer am Rad ein Stück zurück. Täuscht die Kamera?","shots":["Eine Täuschung?","Eine Umdrehung","Blick von vorn","Zwei Lichtspuren","Spitze und Schleife"],"question":"Bleibt eine Markierung am tiefsten Punkt noch kurz stehen, wenn du sie näher an die Achse versetzt?","topic":"Zykloide und Spurkranz","labTitles":["Die Zykloide","Kreisumfang und rollendes Rad"],"synopsis":["Ich filme einen Wagen auf dem Prüfstand. Er fährt nach rechts, aber ein roter Punkt am Rad läuft kurz nach links. Hat die Kamera Bilder ausgelassen?","Ich prüfe die Strecke pro Umdrehung und schaue von vorn auf das Rad. Die Lauffläche liegt auf der Schiene. Der rote Punkt sitzt daneben auf dem Spurkranz, zehn Prozent weiter von der Achse entfernt.","Auf die Lauffläche setze ich einen weißen Punkt. Bei der Berührung mit der Schiene hebt seine Bewegung nach links durch die Drehung die Fahrt nach rechts gerade auf. Der rote Punkt legt beim gleichen Drehwinkel einen längeren Bogen zurück. Ganz unten bewegt er sich tatsächlich nach links.","Die weiße Zykloide hat eine Spitze. Die rote Spur bildet eine kleine Schleife. Ich behalte die Aufnahme samt der festen Skala im Bild."]},
 en:{"title":["Can the dot","move back?"],"teaser":"The rail car keeps moving right. In slow motion a spot of red paint on the wheel goes left. Is the camera playing tricks?","shots":["Missing frames?","One full turn","Front view","Two light trails","Cusp and loop"],"question":"If you move the mark closer to the axle, will it still stop for an instant at its lowest point?","topic":"Cycloids and wheel flanges","labTitles":["The cycloid","Circumference and a rolling wheel"],"synopsis":["I film a rail car on a test track. The car moves right, yet in slow motion a speck of red paint on the wheel slips back to the left. Did my camera miss some frames?","I check the distance covered in one turn, then look at the wheel from the front. The tread rests on the rail. The paint is on the flange beside it, ten per cent farther from the axle.","I add a white dot to the tread. At contact, rotation carries it left just as fast as the axle carries it right. The red dot sweeps a longer arc through the same angle. At the bottom it really does move left relative to the track.","The white dot traces a cycloid with a sharp cusp. The red trace has an extra loop. I keep the footage and leave the fixed scale in the shot."]}
},
{
 id:"077-retrograde",
 subject:"physik",
 field:"astronomie",
 duration:"01:24",
 file:"retrograde-v01-zh.mp4",
 poster:"cinema",
 stills:["0125","0330","0804","1350","2037"],
 at:[0,6,18,30,60],
 labs:[["vSpace CC","U-D01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-D01"],["vSpace ZCode","AS-B04","https://familywangwang.github.io/vSpace_ZCode/#/astronomie/weltbilder"]],
 zh:{"title":["哪一晚，","火星掉了头？"],"teaser":"观测社的照片排到一半，火星突然走回头路。我差点把中间几张照片的日期换掉。","shots":["日期贴反了？","对齐三颗星","火星折返","内圈超车","换个地方看"],"question":"从地球看木星也会逆行吗？把观察位置换到太阳中心，再看同一段时间。","topic":"火星的视逆行","labTitles":["行星的逆行","从地心说到日心说"],"synopsis":["观测社要展出一排夜空照片。我按日期把它们铺开，火星先往左走，走到一半却往右退了回来。","我怀疑相机歪了，挑出三颗亮星，把照片一张张对齐。每十天看一张，恒星稳稳地待在原处。火星还是先慢下来，往回退，再恢复原来的方向。","我把这段日子放进轨道模型。地球从内圈赶上火星，从它和太阳之间穿过。两颗行星一直朝同一个方向绕太阳转，从地球望向火星的视线却转了向。这就是我们看到的逆行。","把地球赶到正中那天记作零，模型里的两次停顿在前后各约三十六天。从太阳中心看，火星始终朝一个方向走。我保留了照片的顺序，在每张旁边添上拍摄时地球的位置。"]},
 de:{"title":["Wann kehrt","der Mars um?"],"teaser":"Auf unseren Himmelsfotos läuft der Mars plötzlich zurück. Fast hätte ich die Daten auf den Abzügen vertauscht.","shots":["Falsches Datum?","Drei Fixsterne","Rückwärts am Himmel","Innen überholen","Standortwechsel"],"question":"Läuft auch Jupiter von der Erde aus gesehen zeitweise rückwärts? Vergleiche denselben Zeitraum von der Sonne aus.","topic":"Die scheinbare Rückwärtsbewegung des Mars","labTitles":["Rückläufige Planeten","Vom geozentrischen zum heliozentrischen Weltbild"],"synopsis":["Für die Ausstellung unserer Astronomiegruppe lege ich die Fotos in zeitlicher Reihenfolge aus. Der Mars zieht nach links und plötzlich wieder nach rechts.","War die Kamera schief? Ich richte die Bilder an drei hellen Sternen aus. Von Aufnahme zu Aufnahme vergehen zehn Tage. Die Sterne bleiben an ihrem Platz. Der Mars wird langsamer, läuft zurück und zieht schließlich wieder nach links.","Im Modell sehe ich, wie die Erde auf der inneren Bahn zwischen Sonne und Mars hindurchzieht. Beide Planeten kreisen weiter im gleichen Sinn um die Sonne. Beim Überholen schwenkt aber die Blickrichtung von der Erde zum Mars zurück.","Im Modell liegen die beiden Stillstände etwa 36 Tage vor und nach der Opposition. Vom Sonnenzentrum aus betrachtet zieht der Mars in einer Richtung weiter. Ich lasse die Bilder in ihrer Reihenfolge und ergänze bei jedem die Position der Erde."]},
 en:{"title":["When did Mars","turn around?"],"teaser":"Halfway through sorting our astronomy club’s photos, I nearly swap two dates. Mars seems to be going backwards.","shots":["Dates out of order?","Align three stars","Mars doubles back","Passing on the inside","A different view"],"question":"Does Jupiter also appear to move backwards from Earth? Compare the same dates as seen from the centre of the Sun.","topic":"Apparent retrograde motion of Mars","labTitles":["Retrograde motion of planets","From a geocentric to a heliocentric view"],"synopsis":["I lay out our astronomy club’s photos in date order. Mars moves left across the sky, then starts heading back to the right.","Did the camera tilt? I line up three bright stars in every photo. The images are ten days apart. The stars stay put, but Mars still slows down, doubles back and heads left again.","I replay those dates from above the orbits. Earth passes between Mars and the Sun on the inside track. Both planets keep circling the Sun in the same direction. As Earth overtakes Mars, our line of sight swings back against the stars.","In this model Mars appears to pause about 36 days before and after opposition. From the centre of the Sun it keeps moving in one direction. I leave the dates alone and mark Earth’s position beside each photo."]}
},
{
 id:"076-cloud",
 subject:"chemie",
 field:"kinetik",
 duration:"01:30",
 file:"cloud-v01-zh.mp4",
 poster:"cinema",
 stills:["0132","0477","1181","1697","2115"],
 at:[0,12,30,48,66],
 labs:[["vSpace CC","R-D04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-D04"],["vSpace CC","T-C04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C04"]],
 zh:{"title":["最后一格，","透明液体里起了云"],"teaser":"我用一面透明的模拟液滴墙写“云”。左边那格本来就该留白，右边这格怎么也没亮？","shots":["缺了一点","两种离子都在","越过粉线","长出晶粒","放大白云"],"question":"重新开始，如果把两种离子混合后的初始浓度都减半，离子积会变成原来的多少？","topic":"溶度积与沉淀","labTitles":["溶度积","检验反应与物质识别"],"synopsis":["展厅里，我用一面模拟液滴墙写“云”。放映开始了，最后一点却没亮。我把它和旁边该留白的那格一起调了出来。","背光一样，两格都清澈。我翻出刚混合时的记录，两格都有银离子和氯离子。问题出在浓度上。两种离子的浓度乘起来，结果都低于氯化银的溶度积。","我只把右格两种离子的初始浓度各调成两倍。乘积变成四倍，越过了标线。过了一会儿，银离子和氯离子开始成对进入晶体。达到平衡时，水里仍有这两种离子。","我把晶粒的信号放大，右格亮出一团白云，补齐了最后一点。真的溶液里，晶粒少、光程短都可能让白色难以察觉。没看到白色，不能断定没有氯离子。"]},
 de:{"title":["Eine Wolke im","letzten Feld"],"teaser":"Auf der Wand aus simulierten Tropfen fehlt ein Punkt im Schriftzeichen für Wolke. Was fehlt dem letzten Tropfen?","shots":["Ein Punkt fehlt","Beide Ionen sind da","Über der Linie","Kristalle wachsen","Die Wolke leuchtet"],"question":"Wie ändert sich das Ionenprodukt, wenn beide Anfangskonzentrationen nach dem Mischen halbiert werden?","topic":"Löslichkeitsprodukt und Fällung","labTitles":["Löslichkeitsprodukt","Nachweisreaktionen"],"synopsis":["Meine Wand aus simulierten Tropfen soll das chinesische Zeichen für Wolke zeigen. Der letzte Punkt bleibt dunkel. Ich vergleiche ihn mit dem Feld daneben, das frei bleiben soll.","Gleiches Licht, zwei klare Felder. Laut Protokoll enthalten beide nach dem Mischen Silberionen und Chloridionen. Das Produkt ihrer Konzentrationen liegt in beiden Fällen unter dem Löslichkeitsprodukt von Silberchlorid.","Nur rechts verdopple ich beide Anfangskonzentrationen. Das Ionenprodukt vervierfacht sich und überschreitet die Linie. Erst nach einer Weile lagern sich Silberionen und Chloridionen im Verhältnis eins zu eins im Kristall ein. Auch im Gleichgewicht bleiben beide Ionensorten im Wasser.","Ich verstärke das Signal der Kristalle. Eine weiße Wolke ergänzt den letzten Punkt. In einer echten Lösung können wenige Teilchen und ein kurzer Lichtweg die Trübung schwer erkennbar machen. Auch eine klare Probe kann Chlorid enthalten."]},
 en:{"title":["A cloud in","the last cell"],"teaser":"My wall of simulated droplets is missing the last stroke of the Chinese character for cloud. Why is that cell still clear?","shots":["One missing dot","Both ions are there","Crossing the line","Crystals grow","Lighting the cloud"],"question":"In a fresh simulation, what happens to the ion product if both initial concentrations after mixing are halved?","topic":"Solubility product and precipitation","labTitles":["Solubility product","Chemical identification tests"],"synopsis":["My wall of simulated droplets is supposed to spell out 云, the Chinese character for cloud. The last dot stays dark. I bring up the cell next to it, which should stay blank.","Both cells look clear under the same backlight. The mixing records show that both contain silver ions and chloride ions. In each cell, multiplying the two concentrations gives a value below the solubility product of silver chloride.","On the right alone, I double both initial concentrations. Their product quadruples and crosses the line. After a delay, silver and chloride ions begin joining a crystal in equal numbers. Both kinds of ion remain in solution at equilibrium.","I amplify the signal from the crystals. A white cloud fills in the missing dot. In a real sample, too few particles or a short light path can make cloudiness hard to see. A clear sample can still contain chloride."]}
},
{
 id:"075-brace",
 subject:"mathe",
 field:"figuren",
 duration:"01:24",
 file:"brace-v01-zh.mp4",
 poster:"cinema",
 stills:["0063","0429","0811","1032","2265"],
 at:[0,12,24,30,60],
 labs:[["vSpace CC","G-B07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B07"],["vSpace CC","G-B13","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B13"]],
 zh:{"title":["差一毫米","就能撑起来？"],"teaser":"灯市快开了。两根撑杆咔哒一声接上，招牌的顶角却还贴着底梁。","shots":["七十五号灯牌","各自画一道弧","只够平躺","一变二","斜撑锁住方框"],"question":"两根杆分别长 4 厘米和 5 厘米，底边取哪些整厘米数能围成三角形？","topic":"三角形不等式与几何刚性","labTitles":["三角形不等式","活动四边形"],"synopsis":["赶在灯市开场前，我得把七十五号招牌模型装好。两根撑杆明明接上了，顶角却一点也没离开底梁。","我把四厘米和五厘米的杆各固定一头，让另一头在桌上画弧。底座相隔九点一厘米时，两道弧还差一毫米。往里推一毫米，接头咔哒一响，却只能排成直线。","再推一毫米，两道弧有了上下两个交点。我选上面那个，顶角一下高了近七毫米。可把底边缩到一厘米，两杆又叠到了一起。底边得比两杆的长度差大，也得比它们的和小。","旁边的方框一推就歪。我把它扶正，装上定长斜撑。框里两个三角形的边长都固定了，方框再也歪不过去。灯亮了。"]},
 de:{"title":["Fehlt nur","ein Millimeter?"],"teaser":"Gleich öffnet der Lichtmarkt. Die Stäbe rasten ein, doch die Spitze meines Schilds liegt immer noch flach.","shots":["Schild Nummer 75","Zwei Kreisbögen","Nur eine Gerade","Aus eins wird zwei","Die Diagonalstrebe"],"question":"Welche ganzzahligen Längen in Zentimetern bilden mit 4 cm und 5 cm ein Dreieck?","topic":"Dreiecksungleichung und Formstabilität","labTitles":["Dreiecksungleichung","Das Gelenkviereck"],"synopsis":["Vor der Eröffnung des Lichtmarkts muss mein Modell für Schild Nummer 75 fertig sein. Die Stäbe greifen ineinander, doch die Spitze liegt auf der Grundseite.","Ich befestige die vier und fünf Zentimeter langen Stäbe an je einem Ende. Die freien Enden zeichnen Kreisbögen. Bei 9,1 Zentimetern Abstand fehlt ein Millimeter. Ich schiebe die Halterung um diesen Millimeter nach innen. Klick! Die Stäbe liegen auf einer Geraden.","Noch ein Millimeter und die Bögen schneiden sich in zwei Punkten. Der obere liegt fast sieben Millimeter über der Grundseite. Bei einem Zentimeter Abstand liegen die Stäbe wieder flach. Die Grundseite muss länger als die Differenz und kürzer als die Summe der Stablängen sein.","Auch der quadratische Rahmen lässt sich verschieben. Ich richte ihn auf und befestige eine starre Diagonale. Nun sind in beiden Dreiecken alle drei Seiten festgelegt. Das Schild leuchtet."]},
 en:{"title":["What can one","millimetre do?"],"teaser":"The lights are about to come on. Two rods click together, but the peak of my sign still lies flat.","shots":["Sign number 75","Two arcs","A straight line","One point becomes two","Bracing the square"],"question":"Which whole numbers of centimetres can form the third side of a triangle with sides of 4 cm and 5 cm?","topic":"Triangle inequality and rigidity","labTitles":["The triangle inequality","The hinged quadrilateral"],"synopsis":["I need to finish my model of sign number 75 before the lantern market opens. The two rods meet, yet the peak rests right on the base.","I pin one end of each rod to the base. The other ends trace arcs with radii of four and five centimetres. With the pins 9.1 centimetres apart, the arcs miss by one millimetre. I slide one pin in by that much. Click! The rods lie in a straight line.","One more millimetre gives me two intersections. I choose the upper one, almost seven millimetres above the base. At a pin spacing of one centimetre the rods lie flat again. The base must be longer than the difference in rod lengths and shorter than their sum.","The square frame still skews. I square it up and add a rigid diagonal. Now all three sides of each triangle have fixed lengths. Time to switch on the lights."]}
},
{
 id:"074-brake",
 subject:"physik",
 field:"elektrizitaet",
 duration:"01:24",
 file:"brake-v01-zh.mp4",
 poster:"cinema",
 stills:["0036","0249","0934","1723","2134"],
 at:[0,6,24,48,66],
 labs:[["vSpace CC","E-D19","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-D19"],["vSpace CC","E-D06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-D06"]],
 zh:{"title":["没碰到它，","谁踩了刹车？"],"teaser":"展柜里的铜摆片很快就停了。我带了润滑油，侧灯却照出了两条完整的亮缝。","shots":["找擦痕","两条亮缝","电流转向","切开大圈","三次摆幅"],"question":"保持释放角不变，换成开槽铜片，摆幅还会像整片那样迅速减小吗？","topic":"涡流与磁阻尼","labTitles":["涡流","法拉第电磁感应定律与楞次定律"],"synopsis":["展柜里的铜摆片刚响了几声，摆幅就小得几乎看不见了。我提着油壶赶过去，打算找找哪里蹭住了。","从侧面看，铜片和两块磁铁之间各有一条亮缝。我没碰转轴，只把磁铁移远。还是从三十度松开，这回铜片来来回回摆了好久。","我跟着铜片上的一圈虚线穿过磁场。进去时，圈里的磁通增加，出来时又减少。铜片里感应出的环形电流换了方向，两次受到的磁力却都在给铜片减速，一部分机械能变成了热。","我把磁铁装回去，换上开了细槽的铜片。大圈被截断，小圈还能绕通。它比原来多摆了好几趟。我把润滑油收了起来。"]},
 de:{"title":["Wer bremst","das Pendel?"],"teaser":"Das Kupferpendel schwingt kaum noch. Ich habe schon die Ölkanne in der Hand, da sehe ich zwei Lichtspalte.","shots":["Auf Spurensuche","Zwei Lichtspalte","Der Strom kehrt um","Schlitze im Kupfer","Drei Ausschläge"],"question":"Wie schnell klingt die Schwingung bei gleichem Startwinkel ab, wenn das Blech Schlitze hat?","topic":"Wirbelströme und magnetische Dämpfung","labTitles":["Wirbelströme","Faradaysches Induktionsgesetz und Lenzsche Regel"],"synopsis":["Nach wenigen Klicks bewegt sich das Kupferpendel in der Vitrine kaum noch. Ich hole Öl und suche nach Schleifspuren.","Von der Seite sehe ich auf beiden Seiten des Blechs Licht. Ich lasse das Lager in Ruhe und rücke die Magnete weg. Aus denselben 30 Grad schwingt das Pendel jetzt lange weiter.","Ich verfolge einen gestrichelten Kreis auf dem Blech. Beim Eintritt ins Magnetfeld nimmt der magnetische Fluss durch ihn zu, beim Austritt nimmt er ab. Der Wirbelstrom wechselt die Richtung. Die magnetische Kraft bremst das Blech beide Male. Ein Teil der mechanischen Energie wird zu Wärme.","Die Magnete kommen zurück. Schmale Schlitze im neuen Blech unterbrechen große Strombahnen. Kleine Wirbel bleiben möglich, doch das Pendel schwingt viel länger. Die Ölkanne kann ich wieder wegstellen."]},
 en:{"title":["What slowed","the pendulum?"],"teaser":"The copper pendulum slows to a crawl. I reach for the oil can, then spot two slivers of light.","shots":["Looking for scratches","Two clear gaps","Current reverses","Breaking the loop","Three trials"],"question":"At the same release angle, how fast does the swing die away with a slotted plate?","topic":"Eddy currents and magnetic damping","labTitles":["Eddy currents","Faraday’s law of induction and Lenz’s law"],"synopsis":["After just a few clicks, the copper pendulum in the display case barely moves. I grab an oil can and look for signs of rubbing.","From the side I see light between the plate and each magnet. I leave the pivot alone and move the magnets away. Released from the same 30 degrees, the plate swings for much longer.","I follow a dotted circle on the copper. Magnetic flux through it increases on the way into the field and decreases on the way out. The eddy current reverses, yet the magnetic force slows the plate both times. Some mechanical energy becomes heat.","I put the magnets back and try a slotted plate. The slots interrupt large current loops. Small ones can still form, but the plate keeps swinging much longer. I put away the oil can."]}
},
{
 id:"073-locked",
 subject:"chemie",
 field:"organik",
 duration:"01:24",
 file:"locked-v01-zh.mp4",
 poster:"cinema",
 stills:["0101","0564","0979","1526","2247"],
 at:[0,11,29,41,65],
 labs:[["vSpace CC","C-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=C-C02"],["vSpace CC","C-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=C-C01"]],
 zh:{"title":["只差半圈，","为什么转不过去？"],"teaser":"展柜只有一座底托，两张结构图却都要用。把模型的一头转半圈，能省下一套吗？","shots":["一座底托","试转单键","金色甲基","轨道错开","两种结构"],"question":"在模型里把双键右端扭近直角，侧向重叠和能量会怎样变化？","topic":"双键与顺反异构","labTitles":["烯烃与双键","绕单键旋转与构象"],"synopsis":["展柜里只有一座底托，却送来了两张 2-丁烯结构图。我以为把模型的右端转半圈，就能让它一件顶两件。","我先用乙烷试手。沿碳碳单键看，前面不动，后面一组氢可以转过去。这个过程也要越过一道能垒，乙烷在室温下经常能做到。","换回 2-丁烯，金球代表甲基。侧过模型，能看到中央两个碳的 p 轨道并排重叠，形成 π 键。假设强行扭一端，这部分重叠就会减弱。要转到直角，得付出很多能量。","把整件翻过来，两个甲基仍然在同一侧。第一张图画的是顺式，第二张图里甲基分居两侧，是反式。通常条件下，它们不能靠绕双键自由转动来互换。我给展柜又装了一座底托。"]},
 de:{"title":["Warum klemmt","die Drehung?"],"teaser":"Zwei Zeichnungen, ein Sockel. Reicht eine halbe Drehung, damit ein Modell zu beiden Zeichnungen passt?","shots":["Ein Sockel","Einfachbindung","Methylgruppen","Die p-Orbitale","Zwei Formen"],"question":"Wie ändern sich seitliche Überlappung und Energie, wenn du das rechte Ende fast um 90° verdrehst?","topic":"Doppelbindung und cis-trans-Isomerie","labTitles":["Alkene und Doppelbindungen","Drehung und Konformation"],"synopsis":["Für die Vitrine habe ich nur einen Sockel, aber zwei Zeichnungen von But-2-en. Eine halbe Drehung am rechten Ende müsste doch reichen, um mit einem Modell beide Formen zu zeigen.","Zuerst probiere ich es mit Ethan. Beim Blick entlang der C–C-Einfachbindung sehe ich, wie sich die hintere Gruppe gegenüber der vorderen dreht. Auch dafür gibt es eine Energiebarriere. Ethan überwindet sie bei Raumtemperatur häufig.","Bei But-2-en stehen die goldenen Kugeln für Methylgruppen. Die beiden mittleren Kohlenstoffatome bilden durch seitliche Überlappung ihrer p-Orbitale eine π-Bindung. Verdrehe ich im Modell ein Ende, nimmt die Überlappung ab. Eine Verdrehung um 90° kostet viel Energie.","Drehe ich das ganze Modell um, bleiben beide Methylgruppen auf derselben Seite. Das ist die cis-Form. Bei der trans-Form liegen sie auf entgegengesetzten Seiten. Unter normalen Bedingungen lassen sich beide Formen nicht durch freie Drehung ineinander überführen. Ich montiere einen zweiten Sockel."]},
 en:{"title":["Why won’t it","turn halfway?"],"teaser":"Two drawings and one display stand. Can a half turn at one end make one model fit both drawings?","shots":["One stand","Single bond","Methyl groups","Orbital overlap","Two forms"],"question":"What happens to sideways overlap and energy as you twist the right end toward 90° in the model?","topic":"Double bonds and cis–trans isomers","labTitles":["Alkenes and double bonds","Rotation and conformations"],"synopsis":["I have one stand for the display case and two drawings of but-2-ene. I think I can use a single model if I turn its right end halfway around.","I try ethane first. Looking down its carbon–carbon single bond, I can see the back group turn while the front stays put. There is an energy barrier, but ethane often crosses it at room temperature.","Back on but-2-ene, the gold balls mark the methyl groups. The p orbitals on the two central carbons overlap sideways to form a π bond. Forcing one end to twist in the model weakens that overlap. Reaching a right angle would cost a lot of energy.","I flip the whole model. The two methyl groups stay on the same side, the cis form. The other drawing shows them on opposite sides, the trans form. Under ordinary conditions the two cannot switch by free rotation about the double bond. I install a second stand."]}
},
{
 id:"072-ribbon",
 subject:"mathe",
 field:"figuren",
 duration:"01:23",
 file:"ribbon-v01-zh.mp4",
 poster:"cinema",
 stills:["0098","0295","0828","1332","2414"],
 at:[0,5,23,41,71],
 labs:[["vSpace CC","I-C04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=I-C04"]],
 zh:{"title":["一刀剪完，","怎么还是一条？"],"teaser":"道具清单上写着四只手环。两只宽纸环都沿正中剪了一圈，桌上却只多出一只。","shots":["道具清单","两次裁切","倒回接缝","亮珠追边","场牌挂带"],"question":"先别剪。让小蚂蚁沿莫比乌斯带的中线走几圈，才能回到原处的同一面？","topic":"莫比乌斯带与中线裁切","labTitles":["莫比乌斯带与环面"],"synopsis":["美术组等着四只手环。我把两只宽纸环都沿正中剪了一圈，蓝环分成了两只，橙环却怎么也分不开。","我怀疑有一小段没剪到。回放里，剪刀明明已经回到起点。再往前看，粘橙环时，我把纸带的一头翻了半圈。摊平去看，接缝处的三角标分居中线两侧。","我让一颗亮珠从三角标旁出发，沿着新剪出的边走。绕完原来的一圈，它到了圆点旁。继续沿同一条边走第二圈，它才回到三角标。","普通纸环的两半各自接回，所以能剪成两只。橙色的莫比乌斯带把两半首尾接在一起，剪完只得到一条半宽、约两倍长的双面带。我把两只蓝环交给演员，长环留给了场牌。"]},
 de:{"title":["Ein Schnitt,","nur ein Ring?"],"teaser":"Zwei breite Papierringe sollen vier Armbänder ergeben. Nach dem Schneiden liegen nur drei Teile auf dem Tisch.","shots":["Requisiten","Zwei Schnitte","Die Klebenaht","Der neuen Kante nach","Ein Band fürs Schild"],"question":"Wie viele Runden muss die Ameise vor dem Schnitt auf der Mittellinie laufen, bis sie am Start wieder auf derselben Seite steht?","topic":"Das Möbiusband aufschneiden","labTitles":["Möbiusband und Torus"],"synopsis":["Für den Auftritt brauche ich vier Armbänder. Ich schneide beide Papierringe längs in der Mitte durch. Der blaue zerfällt in zwei Ringe, der orange bleibt zusammen.","Habe ich ein Stück übersehen? In der Aufnahme kommt die Schere genau am Start an. Beim Kleben hatte ich ein Ende des orangefarbenen Streifens um eine halbe Drehung verdreht. Flach ausgelegt liegen die beiden Dreiecke auf verschiedenen Seiten der Mittellinie.","Eine leuchtende Perle folgt der neuen Schnittkante. Nach einer Runde ist sie am Punkt auf der anderen Seite der Naht. Erst nach einer zweiten Runde steht sie wieder beim Dreieck.","Beim blauen Ring schließt sich jede Hälfte für sich. Beim Möbiusband führt eine Hälfte in die andere. So entsteht ein einziges zweiseitiges Band, halb so breit und etwa doppelt so lang. Die beiden blauen Armbänder gehen auf die Bühne. An das lange Band hänge ich das Schild."]},
 en:{"title":["One cut,","still one loop?"],"teaser":"I need four wristbands. I cut both paper loops down the middle and end up with just three pieces.","shots":["Prop list","Two cuts","The seam","Follow the bead","A badge strap"],"question":"Before cutting, how many laps must the ant walk along the centerline to return to the same spot on the same side?","topic":"Cutting a Möbius strip","labTitles":["The Möbius strip and the torus"],"synopsis":["I promised the stage crew four wristbands. I cut straight down the middle of two paper loops. The blue one splits into two narrow rings. The orange one stays together.","Did I miss a spot? The replay shows the scissors coming right back to the start. Earlier, I gave one end of the orange strip a half turn before gluing it. Laid flat, the two triangles sit on opposite sides of the centerline.","I start a glowing bead beside the triangle and let it follow the new cut edge. After one lap it reaches the dot across the gap. It takes a second lap along that same edge to get back to the triangle.","Each half of the blue ring joins back to itself. On the orange Möbius strip, each half leads into the other. The cut gives me one two-sided loop, half as wide and about twice as long. The actors get two blue wristbands and I use the long loop for a badge."]}
},
{
 id:"071-springs",
 subject:"physik",
 field:"mechanik",
 duration:"01:23",
 file:"springs-v01-zh.mp4",
 poster:"cinema",
 stills:["0102","0459","1002","1549","2429"],
 at:[0,11,23,41,71],
 labs:[["vSpace CC","M-C19","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-C19"],["vSpace ZCode","ME-B03","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/hook"]],
 zh:{"title":["多挂一根，","怎么掉得更低？"],"teaser":"相机太低，车头挡住了取景。多装一根弹簧，镜头居然沉得更低了。","shots":["挡住白门","换个接法","对齐零点","谁在分担","重新取景"],"question":"把相机换成两倍重的砝码，在弹性范围内，两根并排的弹簧会伸长多少？","topic":"弹簧的串联与并联","labTitles":["弹簧的串联与并联","胡克定律"],"synopsis":["越野车还没开，车头就挡住了远处的白门。我想给相机多挂一根弹簧，把镜头抬高一点。","我把第二根接在原来那根下面，镜头反而更低了。把它们并排装在横梁两端，白门又露了出来。这两次到底差了多少？","我把三段录像倒回空载时，才发现首尾相接的弹簧本来就更长。我对齐三个下挂点，再看同一台重 2 牛的相机让它们各自下沉了多少。","单根伸长 10 厘米。并排时两根相同的弹簧各扛一半，横梁只降了 5 厘米。串起来时每根都扛全部，连中间的扣环也下降了 10 厘米，最下端一共降了 20 厘米。我选了并联。开起来有多颠，还得另测。"]},
 de:{"title":["Mehr Federn,","tiefer als zuvor?"],"teaser":"Die Motorhaube verdeckt das Tor. Eine zweite Feder soll die Kamera anheben. Doch die Kamera sinkt noch tiefer.","shots":["Vor dem Start","Zwei Aufbauten","Nullpunkte","Geteilte Last","Freie Sicht"],"question":"Wie weit dehnen sich zwei parallele Federn im linearen Bereich bei doppelter Last?","topic":"Federn in Reihe und parallel","labTitles":["Federn kombinieren","Das hookesche Gesetz"],"synopsis":["Schon im Stand verdeckt die Motorhaube das weiße Tor. Ich möchte die Kamera mit einer zweiten Feder etwas höher hängen.","Ich hänge die zweite Feder unter die erste. Die Kamera sinkt noch tiefer. Erst als ich die Federn nebeneinander an einer Querstrebe befestige, kommt das Tor ins Bild.","Ich spule alle drei Aufnahmen zurück. Die Federn in Reihe sind schon ohne Last länger. Ich richte die unteren Aufhängepunkte im unbelasteten Zustand auf gleicher Höhe aus und vergleiche die Wege unter derselben Last von 2 N.","Eine Feder dehnt sich um 10 cm. Parallel teilen sich die gleichen Federn die Last. Die Strebe sinkt nur um 5 cm. In Reihe trägt jede die volle Last. Der mittlere Ring sinkt um 10 cm, das untere Ende um 20 cm. Ich wähle die Parallelschaltung. Wie ruhig die Kamera während der Fahrt bleibt, muss ich noch testen."]},
 en:{"title":["One more spring,","even lower?"],"teaser":"The hood blocks the shot. I fit a second spring to lift the camera and watch it sink even lower.","shots":["Blocked view","Two layouts","Zero marks","Sharing the load","Clear view"],"question":"How far will the parallel springs stretch if you double the load within the linear range?","topic":"Series and parallel springs","labTitles":["Combining springs","Hooke’s law"],"synopsis":["The rover is still parked, but its hood blocks the white gate in the distance. I add a second spring to raise the camera.","I hook the extra spring below the first. The camera drops even lower. When I mount the two springs side by side on a crossbar, the gate comes back into view.","I rewind all three recordings. The springs joined end to end were longer even before I attached the camera. I line up the unloaded attachment points and measure how far each one drops under the same 2 N load.","One spring stretches 10 cm. In parallel, the identical springs share the load and the bar drops just 5 cm. In series, each bears the full load. The middle ring drops 10 cm and the bottom drops 20 cm. I pick the parallel setup. I still need a separate test for bumps on the road."]}
},
{
 id:"070-infrared",
 subject:"chemie",
 field:"kinetik",
 duration:"01:23",
 file:"infrared-v01-zh.mp4",
 poster:"cinema",
 stills:["0083","0422","0785","1134","2123"],
 at:[0,11,23,35,59],
 labs:[["vSpace CC","R-D14","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-D14"],["vSpace CC","B-C03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-C03"]],
 zh:{"title":["直直的分子，","怎么接住红外光？"],"teaser":"二氧化碳的两头明明互相抵消，透射谱上却有一道缺口。配音员把定格画面换成了慢动作。","shots":["录音中断","直线形定格","对称伸缩","弯向两边","对回光谱"],"question":"二氧化碳的一根键伸长、另一根缩短时，分子的总偶极矩会怎样变化？","topic":"分子振动与红外吸收","labTitles":["温室气体：吸收热辐射的分子","分子的空间构型"],"synopsis":["天文社请我给一段红外观测配音。红外光穿过二氧化碳后，有一段明显变弱。看着手里的分子模型，我却不知道该怎么解释。","平衡时，碳居中，两颗氧分列两侧。两根键的偶极矩大小相等、方向相反。就算让两边同时伸长、同时缩短，仪表上的总偶极矩还是零。","我换了一段弯曲振动的慢镜头。两个氧一起往下，碳往上，两支箭头的竖直分量叠加起来。分子弯向另一边，指针也跟着反向。","原来，静止画面漏掉了总偶极矩的变化。这种弯曲能吸收波长约 15 微米的红外光，正好对应示意谱上的低谷。重新录音时，我把分子弯曲的动作和这段光谱放在了一起。"]},
 de:{"title":["Ein gerades Molekül","nimmt Infrarot auf?"],"teaser":"Im Standbild heben sich die beiden Bindungsdipole von CO₂ auf. Woher kommt dann die Senke im Infrarotspektrum?","shots":["Aufnahmestopp","Das Standbild","Streckung","Biegung","Zum Spektrum"],"question":"Wie ändert sich das gesamte Dipolmoment, wenn sich eine Bindung verlängert und die andere verkürzt?","topic":"Molekülschwingungen und Infrarotabsorption","labTitles":["Treibhausgase und Wärmestrahlung","Die räumliche Gestalt von Molekülen"],"synopsis":["Ich soll eine Infrarotbeobachtung für die Astronomie-AG vertonen. Nach dem Durchgang durch Kohlendioxid ist die Strahlung in einem kleinen Bereich schwächer. Mit dem starren Modell in der Hand gerate ich ins Stocken.","Im Gleichgewicht liegt der Kohlenstoff zwischen den beiden Sauerstoffatomen. Die Bindungsdipole sind gleich groß und entgegengesetzt. Auch wenn sich beide Bindungen gleichzeitig gleich stark dehnen oder verkürzen, bleibt das gesamte Dipolmoment null.","Ich spiele die Biegeschwingung langsam ab. Beide Sauerstoffatome bewegen sich nach unten, der Kohlenstoff nach oben. Nun addieren sich die senkrechten Komponenten der Pfeile. Bei der Biegung zur anderen Seite kehrt sich der Ausschlag um.","Im Standbild war die Änderung des Dipolmoments unsichtbar. Diese Biegeschwingung kann Infrarotstrahlung bei etwa 15 Mikrometern absorbieren. Genau dort liegt die Senke in unserem schematischen Spektrum. Beim zweiten Versuch zeige ich die Bewegung und das Spektrum zusammen."]},
 en:{"title":["How can straight CO₂","absorb infrared?"],"teaser":"The two bond dipoles cancel in a still image. To explain a dip in the infrared spectrum, the narrator switches to slow motion.","shots":["Recording stops","A still image","Stretching","Bending","The spectrum"],"question":"What happens to the net dipole if one bond gets longer while the other gets shorter?","topic":"Molecular motion and infrared absorption","labTitles":["Greenhouse gases and thermal radiation","The shape of molecules"],"synopsis":["The astronomy club asks me to narrate an infrared observation. After passing through carbon dioxide, the light is weaker in one narrow band. I look at the model in my hand and get stuck.","At equilibrium the carbon sits between two oxygen atoms. The bond dipoles are equal and opposite. Even when both bonds lengthen and shorten together by the same amount, the net dipole stays at zero.","I switch to a slow-motion view of bending. Both oxygens move down and the carbon moves up. The vertical parts of the two arrows now add together. When the bend reverses, the needle swings the other way.","The still image left out the changing dipole. This bending mode can absorb infrared light at a wavelength of about 15 micrometers, right where our illustration shows a dip in transmission. I start recording again, this time showing the motion alongside the spectrum."]}
},{
 id:"069-contour",
 subject:"mathe",
 field:"analysis",
 duration:"01:24",
 file:"contour-v01-zh.mp4",
 poster:"cinema",
 stills:["0097","0442","1177","1487","2215"],
 at:[0,11,29,41,65],
 labs:[["vSpace CC","A-D06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=A-D06"],["vSpace CC","A-D10","https://familywangwang.github.io/vSpace_CC/lesson.html?id=A-D10"]],
 zh:{"title":["朝哪边迈，","升得最快？"],"teaser":"通信车绕着山坡开了好远，高度计却没动。只剩一格电，下一步该往哪边开？","shots":["最后一格电","沿线试开","三条路线","看落点高度","转向山心"],"question":"把起点挪到山的另一侧，怎样在地图上找到起步时爬升最快的方向？","topic":"等高线与梯度方向","labTitles":["等高线","梯度与方向导数"],"synopsis":["火山训练场的通信车只剩最后一格电。要接通信号，我得把车从高度 1.21 的铜桩旁开到至少 1.50 的地方。","我先在沙盘上试开，沿着最醒目的曲线走了一大段，高度计纹丝不动。原来这是一条等高线，上面的每个点都一样高。","回到铜桩，我在俯视图上画了一个小圆，让三台模拟车沿不同方向走到圆边。水平距离都是 0.30，向山心走的车升到 1.57，斜走的只到 1.43，沿切线直走的反倒降到了 1.16。","切线只在起步时和弧线一样平。继续直走，车就偏到了外侧。我把车头转向升高的一侧，垂直穿过等高线，终于接通了信号。这个方向叫梯度方向，它告诉我从这个点出发，往哪边爬升最快。"]},
 de:{"title":["Wo geht es am","steilsten bergauf?"],"teaser":"Der Rover fährt weit um den Hang, doch die Höhe bleibt gleich. Für die letzte Fahrt reicht der Akku gerade noch.","shots":["Wenig Energie","Auf der Linie","Drei Wege","Im Profil","Zum Gipfel"],"question":"Wo zeigt der Gradient hin, wenn der Rover auf der anderen Seite des Bergs startet?","topic":"Höhenlinien und Gradient","labTitles":["Höhenlinien","Gradient und Richtungsableitung"],"synopsis":["Der Funkrover hat nur noch einen Balken auf der Akkuanzeige. Für eine Verbindung muss er im Geländemodell von der Messmarke auf Höhe 1,21 bis mindestens auf 1,50 kommen.","Ich teste eine Fahrt an der auffälligsten Linie entlang. Selbst nach einer langen Strecke bleibt der Höhenmesser stehen. Auf dieser Höhenlinie liegen alle Punkte gleich hoch.","Zurück an der Marke zeichne ich in der Draufsicht einen kleinen Kreis. Drei virtuelle Fahrzeuge fahren zum Rand. Alle legen horizontal 0,30 Einheiten zurück. Richtung Gipfel erreiche ich 1,57, schräg dazu 1,43 und auf der geraden Tangente nur 1,16.","Die Tangente ist nur beim Start so flach wie der Bogen. Geradeaus entferne ich mich vom Gipfel. Also fahre ich senkrecht zur Höhenlinie bergauf und bekomme Funkkontakt. Der Gradient zeigt an diesem Punkt in die Richtung des steilsten Anstiegs."]},
 en:{"title":["Which way is","steepest?"],"teaser":"The rover has covered a long stretch of hillside without gaining any height. It has one bar of power left. Which way should it turn?","shots":["One bar left","Follow the line","Three routes","Side view","Turn uphill"],"question":"If the rover started on the opposite slope, how would you find the direction of steepest ascent on the map?","topic":"Contours and the gradient","labTitles":["Contour lines","Gradient and directional derivatives"],"synopsis":["The radio rover has one bar of power left. To get a signal on the training ground, it needs to climb from the copper post at 1.21 to a height of at least 1.50.","I test a route along the brightest curve on the model. The rover travels a long way and the altimeter never moves. Every point on this contour line is at the same height.","Back at the post, I draw a small circle on the map. Three virtual rovers drive to its edge, each covering 0.30 horizontal units. The one heading toward the summit reaches 1.57. The diagonal run ends at 1.43. Following the straight tangent takes the third rover down to 1.16.","The tangent is level only at the start. Going straight takes the rover outside the curve. I turn uphill at right angles to the contour and get a signal. At this point the gradient points in the direction of steepest ascent."]}
},{
 id:"068-transit",
 subject:"physik",
 field:"astronomie",
 duration:"01:27",
 file:"transit-v01-zh.mp4",
 poster:"cinema",
 stills:["0105","0481","1018","1551","2241"],
 at:[0,11,23,47,66],
 labs:[["vSpace CC","U-D06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-D06"]],
 zh:{"title":["第三次","暗下去之前"],"teaser":"两段变暗的记录被标成坏帧。值班生没有按下删除键，她先写下了第三次变暗的时间。","shots":["山顶告警","对齐两晚","遮住星盘","预报第七晚","量出半径"],"question":"让行星从星盘边缘擦过，同样大小的行星还会挡住这么多光吗？","topic":"凌星与亮度曲线","labTitles":["寻找系外行星：凌星与视向速度"],"synopsis":["山顶观测站把两段变暗的记录标成了坏帧。轮到我值夜班时，我决定先找出两次异常有什么共同点。","我把目标星和旁边一颗星的亮度画在一起。第一晚和第四晚，目标星都在同一时刻暗了约 1%，参照星却始终平稳。","我用暗球遮住发光圆盘。球影滑进盘面，亮度开始下降。整个球影都在里面时，曲线中间出现了熟悉的平底。我在第七晚的空白记录上提前画了一道线，第三次低谷果然落在这里。","如果是一颗行星完整经过亮度均匀的星盘，遮住 1% 的光意味着它的半径约为恒星的十分之一。两颗星互相遮挡也可能留下类似记录。我把删除标记换成了凌星候选。"]},
 de:{"title":["Vor dem dritten","Helligkeitsabfall"],"teaser":"Zwei Aufnahmen gelten als fehlerhaft. Bevor die Nachtschicht sie löscht, trägt sie einen dritten Termin ein.","shots":["Nachtwache","Zwei Nächte","Vor der Scheibe","Nacht sieben","Der Radius"],"question":"Wie ändert sich der Lichtverlust, wenn derselbe Planet den Stern nur am Rand streift?","topic":"Transit und Lichtkurve","labTitles":["Exoplaneten aufspüren"],"synopsis":["In der Bergsternwarte hat das System zwei Messreihen zum Löschen markiert. Ich habe Nachtdienst und möchte herausfinden, was die beiden gemeinsam haben.","In der ersten und vierten Nacht wird unser Zielstern zur gleichen Uhrzeit um etwa 1 % schwächer. Die Helligkeit des Vergleichssterns daneben bleibt konstant.","Ich schiebe eine dunkle Kugel vor eine leuchtende Scheibe. Sobald der ganze Schattenriss innerhalb der Scheibe liegt, bleibt die Kurve unten flach. Ich markiere auf der noch leeren Aufzeichnung der siebten Nacht einen Zeitpunkt. Genau dort erscheint die dritte Senke.","Bei einer gleichmäßig hellen Sternscheibe und einem vollständig davorliegenden Planeten entspricht 1 % Lichtverlust einem Zehntel des Sternradius als Planetenradius. Auch zwei Sterne können einander verdecken. Ich kennzeichne die Messung als möglichen Transit und behalte sie."]},
 en:{"title":["Before the","third dip"],"teaser":"The observatory flags two dips as faulty readings. On the night shift, a student marks when a third one should arrive.","shots":["Night shift","Two nights","The bright disk","Night seven","The radius"],"question":"How much light would the same planet block if it only grazed the edge of the star?","topic":"Transits and light curves","labTitles":["Finding exoplanets"],"synopsis":["The mountain observatory has flagged two stretches of data for deletion. I’m on the night shift and want to find out what they have in common.","On nights one and four our target star dims by about 1% at the same time of night. A nearby comparison star stays steady.","I slide a dark ball across a bright disk. As soon as its whole silhouette fits inside, I see the familiar flat bottom of the dip. I mark a time on the blank chart for night seven. The third dip arrives right on cue.","For a uniformly bright star with a planet silhouetted entirely inside its disk, a 1% loss of light implies a planet with about a tenth of the star’s radius. Two stars eclipsing each other can also cause dips. I keep the data and flag a possible transit."]}
},{
 id:"067-peaks",
 subject:"chemie",
 field:"teilchen",
 duration:"01:26",
 file:"peaks-v01-zh.mp4",
 poster:"cinema",
 stills:["0105","0577","1050","1530","1960"],
 at:[0,10,27,39,56],
 labs:[["vSpace CC","B-B03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-B03"],["vSpace CC","T-D01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-D01"]],
 zh:{"title":["为什么中间那格","是空的？"],"teaser":"质谱上 36 和 38 各有一座峰。我把光标移到 37，搭档却拦住了我。","shots":["缺了一格？","核对氯核","配上氢","追踪落点","对调数量"],"question":"如果两种离子数量相等，平均值会落在哪里？那里会出现一座峰吗？","topic":"氯的同位素与质谱峰","labTitles":["同位素：同一元素，质量不同","质谱法与同位素"],"synopsis":["修复一份氯化氢质谱时，我看见 36 和 38 各有一座峰。光标移到空着的 37，搭档让我先别动。","他调出两份氯原子核的记录。金色的质子都是 17 个，蓝色的中子却从 18 个变成了 20 个。两份样本都是氯，质量数相差二。","我们分别配上氢-1，只看带一个正电荷的两种分子离子。按整数质量数计算，它们恰好落在 36 和 38。把两束的数量对调，峰的高低跟着反转，位置却没变。","回到原来约三比一的比例，平均读数是 36.5。这个位置和 37 一样，都没有离子落下。我关掉了补峰工具，保留这份简化谱里原有的空白。"]},
 de:{"title":["Warum bleibt","die Mitte leer?"],"teaser":"Im Massenspektrum sehe ich bei 36 und 38 je einen Peak. Als ich den Cursor auf 37 schiebe, hält mich mein Kollege auf.","shots":["Eine Lücke","Zwei Chlorkerne","Wasserstoff dazu","Die Treffer","Mengen tauschen"],"question":"Wo läge der Mittelwert bei gleicher Anzahl beider Ionen? Gäbe es dort einen Peak?","topic":"Chlorisotope im Massenspektrum","labTitles":["Isotope eines Elements","Massenspektrometrie und Isotope"],"synopsis":["Ich soll ein Massenspektrum von Chlorwasserstoff wiederherstellen. Bei 36 und 38 sehe ich je einen Peak. Bevor ich bei 37 etwas ergänze, hält mich mein Kollege auf.","Wir vergleichen zwei Chlorkerne. Beide haben 17 goldene Protonen. Beim Zählen der blauen Neutronen kommen wir einmal auf 18 und einmal auf 20. Es sind zwei Isotope desselben Elements.","Wir kombinieren beide mit Wasserstoff-1 und betrachten nur die einfach positiv geladenen Molekülionen. Die nominalen Werte für Masse durch Ladung sind 36 und 38. Vertauschen wir die Anzahlen der beiden Ionensorten, wechseln die Peaks ihre Höhe und bleiben am selben Ort.","Im ursprünglichen Modell mit einem Verhältnis von drei zu eins liegt der Mittelwert bei 36,5. Dort landet ebenso wenig ein Ion wie bei 37. Ich schließe das Werkzeug und lasse die Lücke in diesem vereinfachten Spektrum stehen."]},
 en:{"title":["Why is the","middle empty?"],"teaser":"There are peaks at 36 and 38. I move the cursor to 37, but my partner stops me before I can fill in the gap.","shots":["A missing peak?","Two chlorine nuclei","Add hydrogen","Track the ions","Swap the counts"],"question":"With equal numbers of both ions, where would the mean fall? Would you see a peak there?","topic":"Chlorine isotopes in a mass spectrum","labTitles":["Isotopes of an element","Mass spectrometry and isotopes"],"synopsis":["I’m restoring a mass spectrum of hydrogen chloride. There’s a peak at 36 and another at 38. As I move the cursor to the empty space at 37, my partner stops me.","We pull up records of two chlorine nuclei. Both have 17 gold protons. Counting the blue neutrons gives us 18 in one and 20 in the other. The two isotopes differ by two in mass number.","We pair each with hydrogen-1 and follow only the singly charged positive molecular ions. Their nominal mass-to-charge ratios are 36 and 38. Swapping the numbers of ions reverses the peak heights while both positions stay put.","At the original three-to-one ratio, the mean is 36.5. No ion lands there, just as none lands at 37. I close the repair tool and leave the gap in this simplified spectrum exactly as I found it."]}
},{
 id:"066-birthday",
 subject:"mathe",
 field:"stochastik",
 duration:"01:21",
 file:"birthday-v01-zh.mp4",
 poster:"cinema",
 stills:["0117","0576","1122","1650","2130"],
 at:[0,10,27,39,63],
 labs:[["vSpace CC","P-C07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-C07"],["vSpace ZCode","ST-B03","https://familywangwang.github.io/vSpace_ZCode/#/stochastik/laplace-zahlprinzip"]],
 zh:{"title":["第 23 个人","来了"],"teaser":"摄影师问遍了全社，没人和她同一天过生日。她却在后排找到了要拍的那一对。","shots":["合影集合","从我找起","数一数配对","日历留空","两种概率"],"question":"换成 30 人，至少有一对同生日和至少有人与你同生日的概率各是多少？","topic":"生日问题与补事件","labTitles":["生日问题","拉普拉斯概率与计数原理"],"synopsis":["第 23 位社员赶到后，摄影社还想再拍一张特别的合照。站到镜头前的两个人，得在同一天过生日。","我是拿遥控快门的 01 号，生日是 4 月 3 日。我把自己的日期和其余 22 人挨个比了一遍，一个也没对上。再往后排看，08 号和 23 号都写着 9 月 14 日。","刚才那 22 次比较都经过我，可全社能凑出 253 对。假设每个人的生日彼此独立，一年 365 天机会均等，我们在日历上逐个划掉已经有人占用的日期，先算所有人生日都不同的概率。","算下来，23 人中至少有一对同生日的机会约为 50.73%。如果只找和我同日的人，机会约为 5.86%。我拿起相机，让后排那两位站到一起。"]},
 de:{"title":["Nummer 23","ist da"],"teaser":"Niemand im Fotoclub hat am selben Tag Geburtstag wie die Fotografin. Doch in der letzten Reihe findet sie ein Paar.","shots":["Das Gruppenfoto","Mein Geburtstag","Paare zählen","Freie Tage","Zwei Fragen"],"question":"Wie ändern sich beide Wahrscheinlichkeiten, wenn die Gruppe auf 30 Personen wächst?","topic":"Geburtstagsproblem und Gegenereignis","labTitles":["Das Geburtstagsproblem","Laplace-Wahrscheinlichkeit und Zählprinzip"],"synopsis":["Jetzt sind alle 23 da. Unser Fotoclub will noch ein besonderes Foto machen. Die beiden vor der Kamera sollen am selben Tag Geburtstag haben.","Ich bin Nummer 01 mit dem Fernauslöser. Ich habe am 3. April Geburtstag. Bei keinem der anderen 22 steht dieses Datum. Hinten entdecke ich zwei Karten mit dem 14. September, die von Nummer 08 und Nummer 23.","Bei meinen 22 Vergleichen war ich immer dabei. Im ganzen Club gibt es aber 253 Paare. Wir nehmen an, dass die Geburtstage unabhängig und über 365 Tage gleich verteilt sind. Im Kalender zählen wir die freien Tage und berechnen zuerst die Chance, dass alle Geburtstage verschieden sind.","Mit 23 Personen liegt die Wahrscheinlichkeit für mindestens ein Paar bei etwa 50,73 %. Dass jemand meinen Geburtstag teilt, hat nur etwa 5,86 % Wahrscheinlichkeit. Ich hole die beiden aus der letzten Reihe vor die Kamera."]},
 en:{"title":["Number 23","arrives"],"teaser":"Nobody at the photography club shares the photographer’s birthday. Then she spots two matching dates in the back row.","shots":["Group photo","Start with me","Count the pairs","Free dates","Two questions"],"question":"In a group of 30, what are the chances of any match and of someone sharing your birthday?","topic":"Birthdays and complementary events","labTitles":["The birthday problem","Laplace probability and the counting principle"],"synopsis":["The last member of our photography club arrives, bringing us to 23. We want one extra photo of two people who share a birthday.","I’m number 01, the one with the remote shutter. My birthday is April 3. I check the other 22 dates against mine and draw a blank. Then I spot September 14 twice in the back row, on cards 08 and 23.","All 22 comparisons involved me. The entire group has 253 possible pairs. Assuming independent birthdays with all 365 days equally likely, we cross off dates as we go and work out the probability that everyone has a different birthday.","At 23 people, the chance of at least one match is about 50.73%. The chance of anyone matching me is only about 5.86%. I pick up the camera and bring the pair from the back row together."]}
},{
 id:"065-decay",
 subject:"physik",
 field:"atome",
 duration:"01:26",
 file:"decay-v01-zh.mp4",
 poster:"cinema",
 stills:["0078","0485","1250","1610","2320"],
 at:[0,11,32,44,68],
 labs:[["vSpace CC","K-C03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=K-C03"],["vSpace CC","F-C04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=F-C04"]],
 zh:{"title":["剩下的那颗，","轮到它了吗？"],"teaser":"展厅里，600 颗骰子掷到六点就熄灯。金边的 313 号连过六轮，下一轮该它了吗？","shots":["锁定金边","看整盘","三次退场","跨过半数线","换上新骰"],"question":"把每轮的退出条件改为掷出五点或六点，整盘平均还要几轮才能减半？","topic":"半衰期与独立试验","labTitles":["半衰期","掷骰子“衰变”与指数函数"],"synopsis":["展览开场，我给 600 颗骰子中的 313 号镶上金边，想提前猜出它会在哪一轮熄灯。","每轮只掷还亮着的骰子，掷到六点就退出。第四轮结束，场上只剩 271 颗。第六轮过去，金边还亮着，我差点给它挂上“下轮退场”的牌子。","我调出另外两次记录。同一编号有时第二轮就走了，有时留到第五轮。把三次的总数画出来，却都在第四轮跌破了 300 颗。","一颗新骰子和这颗撑了六轮的旧骰子，下一轮掷出六点的机会一样大。这也解释了为什么半衰期能告诉我们一大群同类原子核平均还剩多少，却点不出下一个衰变的是谁。"]},
 de:{"title":["Ist Nummer 313","jetzt dran?"],"teaser":"Bei einer Sechs geht das Licht aus. Nummer 313 hat sechs Runden überstanden. Ist sie jetzt an der Reihe?","shots":["Der Goldrand","600 Würfel","Drei Aufnahmen","Unter die Hälfte","Ein neuer Würfel"],"question":"Nach wie vielen Runden wäre im Mittel noch die Hälfte übrig, wenn auch eine Fünf zum Ausscheiden führte?","topic":"Halbwertszeit und unabhängige Versuche","labTitles":["Halbwertszeit","Würfelzerfall und Exponentialfunktionen"],"synopsis":["Für die Ausstellung markiere ich einen von 600 Würfeln mit einem goldenen Rand. Kann ich vorhersagen, in welcher Runde das Licht von Nummer 313 ausgeht?","In jeder Runde werden nur die Würfel geworfen, die noch leuchten. Bei einer Sechs scheidet der Würfel aus. Nach vier Runden sind es noch 271. Nach sechs leuchtet der Goldrand immer noch. Fast hänge ich ein Schild auf, das für die nächste Runde das Aus ankündigt.","Ich hole zwei weitere Aufnahmen. Einmal scheidet Nummer 313 schon in Runde zwei aus, einmal in Runde fünf. Die Gesamtzahl sinkt in allen drei Durchgängen in der vierten Runde unter 300.","Ein frischer Würfel hat beim nächsten Wurf genau dieselbe Chance auf eine Sechs wie Nummer 313. Auch die Halbwertszeit sagt uns, wie viele Kerne einer Sorte im Mittel übrig bleiben. Welcher einzelne Kern als Nächstes zerfällt, bleibt offen."]},
 en:{"title":["Is its turn","coming up?"],"teaser":"Roll a six and the light goes out. After six rounds, die 313 is still glowing. Is it due for a six?","shots":["The gold rim","All 600 dice","Three replays","Below half","A fresh die"],"question":"If a five also knocked a die out, how many rounds would it take to halve the expected count?","topic":"Half-life and independent trials","labTitles":["Half-life","Dice decay and exponential functions"],"synopsis":["As the exhibition opens, I put a gold rim around one of the 600 dice. Can I predict the round when number 313 will go dark?","Only the dice still lit get another roll. A six takes a die out. Just 271 are left after four rounds. Six rounds in, the gold rim is still glowing. I almost put up a sign predicting it will go out on the next roll.","I pull up two more recordings. In one, 313 is out in round two. In the other, it lasts until round five. When I plot the totals, all three runs dip below 300 in round four.","I put a fresh die beside 313. Both have the same chance of rolling a six next time. In much the same way, half-life tells us how many nuclei of a given kind we can expect to remain, while the identity of the next one to decay is still a mystery."]}
},{
 id:"064-plating",
 subject:"chemie",
 field:"elektrochemie",
 duration:"01:22",
 file:"plating-v01-zh.mp4",
 poster:"cinema",
 stills:["0103","0605","1045","1533","1870"],
 at:[0,10,27,39,55],
 labs:[["vSpace CC","Z-C06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=Z-C06"],["vSpace ZCode","CE-D02","https://familywangwang.github.io/vSpace_ZCode/#/elektrochemie/faraday-gesetze"]],
 zh:{"title":["同样多的铜，","哪块镀得厚？"],"teaser":"两块铭牌镀完铜，秤上显示的增重一模一样。把截面放大，铜边却一厚一薄。","shots":["机库里的铭牌","两路电流","铜离子的去向","只称增重","把铜铺开"],"question":"如果正面面积变成三倍，要多大电荷量才能保持同样厚？","topic":"电荷与镀层厚度","labTitles":["镀铜与电镀","法拉第定律，质量与电荷"],"synopsis":["设计师为飞行器做了两块大小不同的铭牌，想让它们正面的铜层一样厚。她决定先让两块牌增重一样多。","在虚拟镀槽里，小牌用 1 安的电流镀了 600 秒，大牌用 2 安镀了 300 秒。两次通过的电荷量都是 600 库仑。一个铜离子在铭牌上得到两个电子，就留下一个铜原子。","假设电流全部用于镀铜，两块牌各增加约 0.198 克。可把截面按同一倍率放大，小牌的铜层约厚 22 微米，大牌却只有约 11 微米。","原来背面和边缘都被遮住了，大牌要镀的正面面积恰好是小牌的两倍。同样多的铜均匀铺开，面积翻倍，平均厚度就减半。她给大牌再加 600 库仑，两层铜终于一样厚。"]},
 de:{"title":["Gleiche Kupfermenge,","gleiche Schichtdicke?"],"teaser":"Zwei Schilder nehmen beim Verkupfern gleich viel an Masse zu. Im Querschnitt ist eine Schicht aber nur halb so dick.","shots":["Im Hangar","Zwei Stromstärken","Ein Kupferion","Massenzunahme","Kupfer verteilen"],"question":"Welche Ladung braucht man für die gleiche Schichtdicke auf der dreifachen Fläche?","topic":"Ladung und Schichtdicke","labTitles":["Verkupfern durch Galvanisieren","Faraday-Gesetze zu Masse und Ladung"],"synopsis":["Eine Konstrukteurin entwirft zwei verschieden große Schilder für ein Raumfahrzeug. Beide sollen vorn eine gleich dicke Kupferschicht bekommen. Zunächst achtet sie nur auf die Massenzunahme.","In der Simulation fließt beim kleinen Schild 600 Sekunden lang ein Strom von 1 Ampere, beim großen 300 Sekunden lang einer von 2 Ampere. In beiden Fällen fließen 600 Coulomb. Jedes Kupferion nimmt am Schild zwei Elektronen auf und wird zu einem Kupferatom.","Wenn der gesamte Strom zur Kupferabscheidung beiträgt, kommen bei beiden Schildern etwa 0,198 Gramm hinzu. Bei gleicher Vergrößerung zeigt der Querschnitt aber rund 22 Mikrometer auf dem kleinen und nur 11 auf dem großen Schild.","Rückseiten und Kanten sind abgedeckt. Die freie Fläche des großen Schildes ist doppelt so groß. Gleichmäßig verteilt ergibt dieselbe Menge Kupfer dort nur die halbe Schichtdicke. Weitere 600 Coulomb am großen Schild gleichen den Unterschied aus."]},
 en:{"title":["Same copper mass,","same thickness?"],"teaser":"Two plates gain exactly the same mass in a simulation. In cross section, one copper layer is only half as thick.","shots":["In the hangar","Two currents","A copper ion","The mass gain","Spread the copper"],"question":"How much charge would keep the thickness the same if the area tripled?","topic":"Charge and coating thickness","labTitles":["Electroplating with copper","Faraday’s laws of electrolysis"],"synopsis":["A designer wants the same copper thickness on the fronts of two different-sized spacecraft nameplates. She starts by aiming for the same increase in mass.","In the simulation, the small plate gets 1 ampere for 600 seconds and the large one gets 2 amperes for 300 seconds. Both runs pass 600 coulombs. At the surface, each copper ion gains two electrons and becomes a copper atom.","If all the current goes into depositing copper, each plate gains about 0.198 grams. Yet at the same magnification the cross sections show about 22 micrometres of copper on the small plate and only 11 on the large one.","The backs and edges are masked. The exposed face of the larger plate has twice the area. Spreading the same amount of copper evenly over twice the area halves the average thickness. Another 600 coulombs for the larger plate bring the two layers to the same thickness."]}
},{
 id:"063-paper",
 subject:"mathe",
 field:"pythagoras",
 duration:"01:17",
 file:"paper-v01-zh.mp4",
 poster:"cinema",
 stills:["0082","0416","0853","1124","1821"],
 at:[0,10,20,30,58],
 labs:[["vSpace CC","I-C11","https://familywangwang.github.io/vSpace_CC/lesson.html?id=I-C11"],["vSpace ZCode","PY-B02","https://familywangwang.github.io/vSpace_ZCode/#/pythagoras/vergroessern"]],
 zh:{"title":["半张纸，为什么","不能缩到一半？"],"teaser":"剧社要把一张 A3 海报印成两份 A4 节目单。按下 50%，纸上怎么空出这么大一块？","shots":["开演之前","第一份试印","能放下几份","折纸转直角","拉到纸边"],"question":"从 A3 直接缩到 A5，长和宽各要缩到多少？","topic":"相似与面积","labTitles":["DIN A 纸张规格与根号 2","放大与缩小，长度和面积"],"synopsis":["剧社快开演了，负责打印的同学想在一张 A3 纸上印两份 A4 节目单。把缩放设成 50%，第一份却小得像张卡片。","她把试印的图贴在原稿左上角。旁边还能放一份，下面又能排两份。原来打印机把长和宽都减半了，所以每份只占原来面积的四分之一。","她拿透明样纸对折，再转过一个直角。看着橙色角标就能发现，原来的短边变成了半张纸的长边。要让两张纸形状相同，理想的长宽比得是根号 2。","她沿对角线把缩图拉到半张纸的边缘。这时长和宽都约为原来的 70.71%，两份恰好拼满原稿。实际打印还得考虑纸张尺寸取整和打印边距。"]},
 de:{"title":["Halbes Blatt,","halbe Größe?"],"teaser":"Aus einem A3-Plakat sollen zwei A4-Programme werden. Warum bleibt beim Drucken mit 50 % so viel Papier frei?","shots":["Vor der Premiere","Der Probedruck","Wie viele passen?","Falten und drehen","Bis an den Rand"],"question":"Welchen Maßstab brauchst du, um direkt von A3 auf A5 zu kommen?","topic":"Ähnlichkeit und Fläche","labTitles":["Das DIN-A-Format und die Wurzel aus 2","Vergrößern von Längen und Flächen"],"synopsis":["Kurz vor der Vorstellung will eine Schülerin zwei A4-Programme auf einen A3-Bogen drucken. Bei 50 % wird das erste Motiv kaum größer als eine Karte.","Sie legt den Probedruck links oben auf die Vorlage. Daneben passt noch ein Exemplar, darunter zwei weitere. Der Drucker hat beide Seitenlängen halbiert. Jedes Motiv belegt also nur ein Viertel der ursprünglichen Fläche.","Sie faltet ein transparentes Blatt und dreht es um 90 Grad. Die orange Ecke verrät, wie die kurze Seite des Bogens zur langen Seite des halben Blatts wird. Damit beide Formate dieselbe Form haben, muss das ideale Seitenverhältnis der Quadratwurzel aus zwei entsprechen.","Sie zieht das Motiv diagonal bis zum Rand des halben Blatts. Beide Seiten messen jetzt etwa 70,71 % der ursprünglichen Länge. Zwei Exemplare füllen die Vorlage aus. Beim Drucken spielen auch gerundete Papiermaße und Druckränder eine Rolle."]},
 en:{"title":["Half a sheet,","half the size?"],"teaser":"The theatre club wants two A4 programmes from an A3 poster. Why is there so much empty paper when the printer is set to 50%?","shots":["Before the show","Test print","How many fit?","Fold and turn","Drag to the edge"],"question":"What scale would take you straight from A3 to A5?","topic":"Similarity and area","labTitles":["A series paper and the square root of 2","Scaling lengths and areas"],"synopsis":["The show is about to start. A student wants to print two A4 programmes on one A3 sheet. At 50%, the first copy comes out the size of a small card.","She lines it up with the top left corner of the original. One more copy fits beside it and two more fit underneath. The printer has halved both dimensions, so each copy covers only a quarter of the area.","She folds a transparent sheet in half and turns it through a right angle. The orange corner shows how the original short edge becomes the long edge of the half sheet. For both shapes to match, the ideal ratio of long to short sides must be the square root of two.","She drags the corner diagonally to the edge of the half sheet. Both sides are now about 70.71% of their original lengths. Two copies fill the original outline. In practice, rounded paper dimensions and printer margins also matter."]}
},{
 id:"062-focus",
 subject:"physik",
 field:"optik",
 duration:"01:26",
 file:"focus-v01-zh.mp4",
 poster:"cinema",
 stills:["0061","0377","0666","1320","2000"],
 at:[0,10,15,37,51],
 labs:[["vSpace CC","O-D17","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-D17"],["vSpace ZCode","OP-B10","https://familywangwang.github.io/vSpace_ZCode/#/optik/bilder-sammellinse"]],
 zh:{"title":["谁把后排也","拍清了？"],"teaser":"胶带封住了对焦环。三扇门上原本只能看清一个数字，摄影师却用一张照片拍全了密码。","shots":["片场密码","封住对焦环","收光圈再补光","追踪三个像点","量一量光斑"],"question":"如果灯光不够，还能怎样让照片亮起来？","topic":"光圈与景深","labTitles":["光圈与景深","凸透镜成像"],"synopsis":["摄影师要用一张照片拍下三扇门上的密码。对焦环被胶带封住，只有中门的数字清楚，另外两位怎么拍？","她试着收小光圈。画面一下暗了，等她把灯调亮，前后两扇门的数字也隐约能认出来了。可对焦环上的胶带还好端端地贴着。","沿着三块门牌各追一个光点，就会发现，只有中门的光正好在传感器上会聚。前门的光还没聚拢，后门的光已经散开，各自留下一片光斑。","按片中忽略衍射的几何模型，从 f/2 收到 f/8，光斑直径缩至四分之一。再收到 f/16，两侧光斑才都小于约定的 30 微米。景深变大了，精确合焦的位置没变。她终于能照着照片打开三道门。"]},
 de:{"title":["Wie wird auch die","hintere Tür scharf?"],"teaser":"Der Fokusring ist festgeklebt. Wie bekommt die Fotografin trotzdem alle drei Ziffern auf ein einziges Foto?","shots":["Der Türcode","Fokusring fixiert","Blende und Licht","Drei Bildpunkte","Die Kreise messen"],"question":"Wie lässt sich das Foto aufhellen, wenn die Lampen zu schwach sind?","topic":"Schärfentiefe","labTitles":["Blende und Schärfentiefe","Bilder an Sammellinsen"],"synopsis":["Eine Fotografin muss den Code auf drei Türen mit einem einzigen Foto festhalten. Der Fokusring ist festgeklebt. Wie kann sie mehr als die mittlere Ziffer erkennen?","Sie schließt die Blende ein Stück. Das Bild wird dunkler. Als sie die Lampen heller stellt, zeichnen sich auch die beiden anderen Ziffern ab. Das Klebeband sitzt noch fest.","Wir verfolgen das Licht von je einem Punkt auf den drei Schildern. Nur bei der mittleren Tür treffen sich die Strahlen genau auf dem Sensor. Bei der vorderen laufen sie noch zusammen, bei der hinteren schon wieder auseinander. Beide Lichtpunkte erscheinen als kleine Kreise.","Im geometrischen Modell ohne Beugung sinkt der Kreisdurchmesser von f/2 bis f/8 auf ein Viertel. Erst bei f/16 liegen beide Kreise unter der gewählten Grenze von 30 Mikrometern. Die Schärfentiefe nimmt zu, die eingestellte Entfernung bleibt gleich. Mit dem Code vom Foto öffnet die Fotografin die Türen."]},
 en:{"title":["How did the back","door get sharper?"],"teaser":"The focus ring is taped in place. Only one digit is clear. Can the photographer capture the entire code in one shot?","shots":["The door code","Lock the focus","Stop down and relight","Trace three points","Measure the blur"],"question":"If the lamps cannot get any brighter, how else could you brighten the photo?","topic":"Depth of field","labTitles":["Aperture and depth of field","Images formed by a converging lens"],"synopsis":["A photographer needs a single shot of a three-digit code, one digit on each door. The focus ring is taped down. How can she read more than the middle digit?","She narrows the aperture. The image goes dark, but when she turns up the lights, she can just make out the other two digits. The tape is still in place.","Follow the light from one point on each sign. Only the rays from the middle door meet right on the sensor. Those from the near door are still converging, while those from the far door have already crossed. Each leaves a small disc of light.","In this geometric model, which ignores diffraction, going from f/2 to f/8 cuts the blur diameter to a quarter of its original size. It takes f/16 to bring both discs below the chosen limit of 30 micrometres. Depth of field increases while the focus distance stays put. The photographer uses the code in the photo to open all three doors."]}
},{
 id:"061-slip",
 subject:"chemie",
 field:"teilchen",
 duration:"01:16",
 file:"slip-v01-zh.mp4",
 poster:"cinema",
 stills:["0126","0378","0810","1179","1685"],
 at:[0,10,20,36,46],
 labs:[["vSpace CC","B-C09","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-C09"],["vSpace ZCode","CT-C03","https://familywangwang.github.io/vSpace_ZCode/#/teilchen/ionen-ionengitter"]],
 zh:{"title":["为什么一块弯，","一块裂？"],"teaser":"撤展时，金属书签弯了，盐晶却碎成两片。沿着同一条缝推一格，看看邻居换成了谁。","shots":["撤展当晚","透光的缝","盯住邻居","同号对齐","书签为何还连着"],"question":"如果沿缝移动两个格距，食盐模型里上下相邻的离子会是什么符号？","topic":"金属键与离子晶格","labTitles":["金属键与金属的延展性","离子与离子晶格"],"synopsis":["撤展那晚，箱里先是一阵摩擦声，接着一声脆响。修复师打开箱子，发现两件展品留下了不同的伤痕。","他转动检查灯。光从金属书签的折痕上滑过，两端还连着。照到旁边的盐晶时，光却从裂缝里透了出来。要弄清这两道痕为什么不同，他把目光转向材料内部。","在两幅简化的模型里，他固定下半边，把上面两排粒子向右挪一格。盐晶里，一颗负离子原本对着正离子，现在对面也成了负离子。沿这个方向错位，同号离子靠近，排斥增强，晶体容易裂开。","金属里的正原子实也换了邻居，能在它们之间移动的电子却仍把它们结合在一起。这就解释了为什么许多金属弯了还能连成一片。这次，修复师得为盐晶留两个位置。"]},
 de:{"title":["Warum biegt sich","nur das Metall?"],"teaser":"Das Lesezeichen ist verbogen, der Salzkristall zerbrochen. Was ändert sich an der Grenze zwischen zwei Schichten?","shots":["Beim Abbau","Licht im Spalt","Die Nachbarn","Gleiche Ladungen","Was Metall zusammenhält"],"question":"Welche Ladungen stehen sich nach einer Verschiebung um zwei Plätze gegenüber?","topic":"Metallbindung und Ionengitter","labTitles":["Metallbindung und Verformbarkeit","Ionen und Ionengitter"],"synopsis":["Ein Schaben, dann ein Knacken. Was ist im Kasten des Restaurators passiert?","Das Licht seiner Prüflampe wandert über den Knick im Metalllesezeichen. Beide Enden hängen noch zusammen. Beim Salzkristall daneben fällt das Licht durch einen Spalt. Was hat sich im Inneren verändert?","In zwei vereinfachten Modellen hält er die untere Hälfte fest und verschiebt die oberen Reihen um einen Platz nach rechts. Im Salz steht einem negativen Ion jetzt ein weiteres negatives Ion gegenüber. Vorher war es ein positives. Bei dieser Verschiebung kommen sich gleichnamige Ladungen nahe. Die Abstoßung nimmt zu und der Kristall kann leichter brechen.","Auch die positiven Atomrümpfe im Metall haben neue Nachbarn. Die beweglichen Elektronen halten sie weiterhin zusammen. So können sich viele Metalle biegen, ohne zu brechen. Für das Salz braucht der Restaurator nun zwei Plätze."]},
 en:{"title":["Why does one bend","and the other break?"],"teaser":"A metal bookmark bends. The salt crystal beside it splits. Move one layer and watch who ends up next door.","shots":["Packing up","Light in the gap","Track the neighbours","Like charges","What holds metal together"],"question":"Which charges would face each other after a shift of two lattice spacings?","topic":"Metallic bonding and ionic lattices","labTitles":["Metallic bonding and malleability","Ions and ionic lattices"],"synopsis":["A scrape, then a sharp crack. What happened inside the conservator’s case?","Light from an inspection lamp sweeps across a crease in a metal bookmark. The two ends are still joined. Beside it, light shines through a gap in a salt crystal. What changed inside the materials?","In two simplified models, the conservator holds the lower layers still and slides the top two rows one place to the right. In the salt, a negative ion that once faced a positive ion now faces another negative one. A shift in this direction brings like charges close together. Stronger repulsion makes the crystal more likely to split.","The positive ion cores in the metal have new neighbours too. Electrons moving among them still hold the structure together. That helps explain why many metals can bend without breaking. The conservator now needs two spaces for the salt."]}
},
{
 id:"060-reel",
 subject:"mathe",
 field:"figuren",
 duration:"01:21",
 file:"reel-v01-zh.mp4",
 poster:"cinema",
 stills:["0060","0382","0714","1138","2040"],
 at:[0,10,15,31,54],
 labs:[["vSpace CC","G-C20","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-C20"],["vSpace ZCode","GM-B01","https://familywangwang.github.io/vSpace_ZCode/#/groessen/flaechen-zerlegen"]],
 zh:{"title":["剩下半卷，","还够放半场吗？"],"teaser":"卷盘正好到中线，放映却提前结束了。把两个红色片头对齐，重新量一遍。","shots":["提前黑屏","旧刻线","比一圈","胶片的侧面","重刻半程线"],"question":"卷芯和满卷半径不变，胶片厚度翻倍，能装下多长的胶片？","topic":"圆环面积与卷长","labTitles":["一卷纸有多长？","割补法与面积守恒"],"synopsis":["放映员照着卷盘上的中线估算剩余时间，银幕却提前黑了。那条线量出的，究竟是什么的一半？","他把满卷最外面的一圈胶片和贴着卷芯的一圈放在一起，红色片头对齐，两边以相同的速度走带。内圈只走了两秒，外圈却要六秒。原来，同样是一圈，越靠外就越长。","他换到侧面看卷盘。胶片厚度相同、卷得紧密时，扣掉卷芯后，圆环面积占满卷胶片面积的几分之几，剩余片长就占几分之几。","卷芯半径两厘米，满卷六厘米。外缘退到四厘米时，径向厚度恰好剩一半，胶片却只剩八分之三。要在走带速度不变时留足半场，他得把半程线往外移，刻在离轴心约四点四七厘米的地方。"]},
 de:{"title":["Halbe Rolle,","halber Film?"],"teaser":"Die Rolle steht auf der mittleren Marke. Trotzdem geht das Licht zu früh aus. Zwei rote Filmenden bringen uns auf die Spur.","shots":["Zu früh dunkel","Die alte Marke","Eine Runde","Im Querschnitt","Die neue Marke"],"question":"Wie viel Film passt auf dieselbe Rolle, wenn er doppelt so dick ist?","topic":"Kreisring und Filmlänge","labTitles":["Wie lang ist die Papierrolle?","Flächen zerlegen und ergänzen"],"synopsis":["Der Film endet zu früh. Was halbiert die mittlere Markierung auf der Rolle?","Er legt eine Windung vom äußeren Rand und eine vom Kern nebeneinander. Die roten Anfänge liegen auf gleicher Höhe. Bei gleicher Bandgeschwindigkeit ist die innere Windung nach zwei Sekunden durch, die äußere erst nach sechs. Weiter außen steckt in jeder Runde mehr Film.","Von der Seite sieht der Film wie ein Kreisring aus. Ist er gleichmäßig dick und lückenlos gewickelt, entspricht der Anteil der verbliebenen Ringfläche dem Anteil der verbleibenden Filmlänge. Der Kern zählt dabei nicht mit.","Der Kern hat zwei Zentimeter Radius, die volle Rolle sechs. Bei vier Zentimetern ist die Wicklung noch halb so dick, aber nur drei Achtel des Films sind übrig. Für die halbe Spielzeit bei gleichbleibendem Tempo setzt er die Marke weiter außen, rund 4,47 Zentimeter von der Achse entfernt."]},
 en:{"title":["Half a reel,","half a show?"],"teaser":"The film reaches the middle mark, but the screen goes dark early. Line up two red leaders to find the faulty measurement.","shots":["Early blackout","The old mark","One turn","An edge view","A new halfway mark"],"question":"How much film would fit if the film were twice as thick and both radii stayed the same?","topic":"Ring area and film length","labTitles":["How long is a paper roll?","Rearranging shapes without changing area"],"synopsis":["The screen goes dark early. What does the halfway mark on the reel measure?","He lines up the red leaders of two strips, one turn from the outside of a full reel and one from the core. At the same feed speed, the inner turn takes two seconds to run through. The outer one takes six. Each turn holds more film the farther out it sits.","Viewed edge on, the wound film forms a ring. For tightly wound film of uniform thickness, the fraction of ring area left equals the fraction of film length left. The core is excluded from both measurements.","The core radius is two centimetres and the full radius is six. At four, half the radial thickness remains but only three eighths of the film. To leave half the running time at a constant speed, he moves the mark out to about 4.47 centimetres from the centre."]}
},
{
 id:"059-spin",
 subject:"physik",
 field:"mechanik",
 duration:"01:18",
 file:"spin-v01-zh.mp4",
 poster:"cinema",
 stills:["0037","0302","0618","0973","1743"],
 at:[0,5,20,26,46],
 labs:[["vSpace CC","M-D08","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-D08"],["vSpace CC","M-D07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-D07"]],
 zh:{"title":["谁又推了","转椅一把？"],"teaser":"白点每过光门一次就响一声。演员双脚离地，声音却越来越密。","shots":["动捕棚里","白点追上来","检查鞋底","叠起两条轨道","伸回旧标记"],"question":"如果只把两只配重伸回一半，提示音会回到原来的节拍吗？","topic":"角动量守恒","labTitles":["角动量与角动量守恒","转动惯量"],"synopsis":["动捕棚里，演员想录下一圈匀速旋转。拍到一半，记录圈数的提示音忽然密了起来。谁碰了转椅？","椅边有个白点，每次经过光门，棚里就响一声。两声之间的时间缩短，说明转一圈用的时间变少了。她把录像切到侧面，两只鞋一直悬在空中。再看俯拍，变化恰好发生在她把两只配重拉向身体的时候。","配重还是每只三千克，离转轴的距离却缩短了一半。重量越集中在轴附近，转动惯量就越小。忽略外力矩时，角动量保持不变，转速便随之升高。","她慢慢把手伸回原来的位置，熟悉的节拍回来了。再看收臂那一刻，多出来的转动能也有了来处。把配重往里拉，得靠她自己的肌肉做功。"]},
 de:{"title":["Wer gab dem Stuhl","noch einen Schubs?"],"teaser":"Bei jeder Runde piept es einmal. Die Füße sind in der Luft. Warum folgen die Töne plötzlich so schnell aufeinander?","shots":["Im Studio","Der weiße Punkt","Blick auf die Schuhe","Zwei Bahnen","Arme wieder raus"],"question":"Was hörst du, wenn die Gewichte nur halb so weit zurückwandern?","topic":"Drehimpulserhaltung","labTitles":["Drehimpuls und Drehimpulserhaltung","Das Trägheitsmoment"],"synopsis":["Eine Drehung im Studio, dann piept es schneller. Wer hat den Stuhl angeschubst?","Ein weißer Punkt am Stuhl löst bei jedem Durchgang durch die Lichtschranke einen Ton aus. Kürzere Abstände bedeuten kürzere Runden. Die Seitenkamera zeigt beide Füße in der Luft. Erst von oben erkennt sie, wann sich das Tempo ändert. Genau da zieht sie die Gewichte an sich.","Beide Gewichte wiegen weiterhin je drei Kilogramm. Doch ihr Abstand zur Drehachse hat sich halbiert. Dadurch sinkt das Trägheitsmoment. Solange das äußere Drehmoment vernachlässigbar ist, bleibt der Drehimpuls erhalten. Die Drehgeschwindigkeit steigt.","Als sie die Arme wieder ausstreckt, kehrt der alte Takt zurück. Woher kam die zusätzliche Rotationsenergie? Beim Heranziehen der Gewichte haben ihre Muskeln Arbeit verrichtet."]},
 en:{"title":["Who spun the chair","even faster?"],"teaser":"The sensor beeps once a turn. Both feet are off the floor, yet the beeps get closer together. Who gave the chair a push?","shots":["In the studio","The white dot","Check the boots","Two orbits","Arms out again"],"question":"Will the original timing return if the weights go only halfway back?","topic":"Conservation of angular momentum","labTitles":["Angular momentum and its conservation","Moment of inertia"],"synopsis":["The chair spins faster and the beeps get closer together. Who gave it a push?","A white dot on the chair triggers a beep each time it passes a sensor. Shorter gaps mean quicker turns. The side camera shows both feet clear of the floor. From above, she spots the moment the chair speeds up. It happens just as she pulls the weights in.","Each weight still has a mass of three kilograms, but its distance from the axis has halved. Moving that mass inward reduces the moment of inertia. With negligible external torque, angular momentum stays constant, so the chair spins faster.","She stretches her arms back out and the original rhythm returns. The replay also reveals where the extra rotational energy came from. Her muscles did work pulling the weights inward."]}
},
{
 id:'058-finish',
 subject:"chemie",
 field:"kinetik",
 duration:"01:20",
 file:"finish-v01-zh.mp4",
 poster:"cinema",
 stills:["0254","0491","1198","1777","2295"],
 at:[0,15,38,50,68],
 labs:[["vSpace CC","R-C03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-C03"],["vSpace ZCode","CK-C02","https://familywangwang.github.io/vSpace_ZCode/#/kinetik/katalysator"]],
 zh:{synopsis:["科学展只要一张照片。反应开始十秒后，我按下快门。左边收集到的氧气多得多，照片的标题似乎已经有了。","两边各有 20 毫摩尔过氧化氢，温度和压力相同，只有左边加了催化剂。我没急着写标题，让相机继续拍。左边快停下来的时候，右边的读数还在往上走。","我跟着一个催化位点看了两轮。产物离开，位点恢复，又能参与下一轮。催化剂让反应走一条活化能更低的路，加快了反应，却没有额外提供氧气。","等到完全分解，我又拍了一张。每两份过氧化氢生成一份氧气，两边最终都是 10 毫摩尔。我交了两张照片，一张比速度，一张比总量。"],"title":["先装满的","是赢家吗？"],"teaser":"十秒钟拍下一张，等反应结束再拍一张。科学展的两张照片，为什么要配上不同的标题？","shots":["同量起跑","先拍十秒","位点又空了","两条路径","展墙上的答案"],"question":"如果只看最初十秒，能判断最终收集的氧气有多少吗？","topic":"催化与反应速率","labTitles":["活化能与催化","催化剂的再生"]},
 de:{synopsis:["Für die Wissenschaftsausstellung soll ich ein Foto machen. Nach zehn Sekunden löse ich aus. Links hat sich viel mehr Sauerstoff gesammelt. Die Bildunterschrift scheint klar.","Auf beiden Seiten sind anfangs 20 Millimol Wasserstoffperoxid, bei gleichem Druck und gleicher Temperatur. Nur links ist ein Katalysator im Spiel. Ich filme weiter. Links tut sich kaum noch etwas, rechts steigt der Wert weiter.","Ich verfolge dieselbe Stelle am Katalysator zweimal. Sobald das Produkt weg ist, wird sie wieder frei. Der Reaktionsweg hat eine niedrigere Aktivierungsenergie. Das beschleunigt die Reaktion, ohne zusätzlichen Sauerstoff zu liefern.","Nach vollständiger Zersetzung mache ich ein zweites Foto. Aus je zwei Mol Wasserstoffperoxid wird ein Mol Sauerstoff. Beide Seiten erreichen 10 Millimol. Ich gebe beide Bilder ab. Das erste zeigt das Tempo, das zweite die Gesamtmenge."],"title":["Wer zuerst voll ist,","gewinnt?"],"teaser":"Ein Foto nach zehn Sekunden, ein zweites am Ende. Warum brauchen die beiden Aufnahmen verschiedene Bildunterschriften?","shots":["Gleiche Startmenge","Nach zehn Sekunden","Die Stelle ist frei","Zwei Wege","Die Ausstellung"],"question":"Zeigt das erste Foto schon, wie viel Sauerstoff am Ende entsteht?","topic":"Katalyse und Reaktionsgeschwindigkeit","labTitles":["Aktivierungsenergie und Katalyse","Katalysatoren im Kreislauf"]},
 en:{synopsis:["The science fair needs one photograph. Ten seconds into the reaction, I take my shot. There’s far more oxygen on the left. The caption seems obvious.","Both sides start with 20 millimoles of hydrogen peroxide at the same temperature and pressure. Only the left has a catalyst. I keep filming. The reading on the left almost stops while the one on the right keeps climbing.","I watch one site on the catalyst through two cycles. Once the product leaves, the site is ready again. The catalyst offers a path with lower activation energy, speeding up the reaction without supplying extra oxygen.","When decomposition is complete, I take another photo. Every two moles of hydrogen peroxide yield one mole of oxygen. Both sides finish at 10 millimoles. I submit two pictures. One shows speed, the other shows the final amount."],"title":["First to fill,","first to win?"],"teaser":"One photograph after ten seconds. Another when the reaction ends. Why do the two pictures need different captions?","shots":["An even start","Ten seconds in","The site is free again","Two paths","On display"],"question":"Can the first photo tell you how much oxygen will form in total?","topic":"Catalysis and reaction rate","labTitles":["Activation energy and catalysis","Regenerating a catalyst"]}
},{
 id:'057-hands',
 subject:"mathe",
 field:"figuren",
 duration:"01:19",
 file:"hands-v01-zh.mp4",
 poster:"cinema",
 stills:["0074","0531","1012","1742","2312"],
 at:[0,15,25,44,68],
 labs:[["vSpace CC","G-B18","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B18"],["vSpace ZCode","FU-B04","https://familywangwang.github.io/vSpace_ZCode/#/funktionen/lineare-funktionen"]],
 zh:{synopsis:["钟楼的两根指针一重合，塔窗就会亮起来。我等到三点十五，分针准时指着三，窗户却还是黑的。","我差点拿钥匙去校时。把钟面放大，才看见两根针之间还有一道缝。我把画面倒回三点整，在玻璃上给时针的起点留了一道白印。","十五分钟过去，分针转过 90 度，刚好来到白印上。可时针每分钟也走半度，这会儿已经领先 7.5 度。分针每分钟走 6 度，减掉时针走的路，每分钟实际只能追回 5.5 度。","三点十六分，两针还差 2 度。再等约 22 秒，两点终于合在一起，整座钟楼亮了。我收起钥匙，钟走得好好的。"],"title":["三点十五，","怎么还差一点？"],"teaser":"分针明明指着三，钟楼却一盏灯也没亮。先别去校时，放大看看短针的位置。","shots":["港口等灯","玻璃上的缝","回到三点整","最后两分钟","灯亮的时刻"],"question":"六点半，两根指针之间还差多少度？","topic":"指针夹角与相对角速度","labTitles":["时针与分针的夹角","一次函数的斜率与截距"]},
 de:{synopsis:["Wenn sich die Zeiger decken, gehen im Uhrturm die Lichter an. Um Viertel nach drei zeigt der Minutenzeiger auf die Drei. Die Fenster bleiben dunkel.","Schon greife ich zum Schlüssel, um die Uhr zu stellen. Dann sehe ich einen Spalt zwischen den Zeigern. Ich spule bis drei Uhr zurück und markiere die Startposition des Stundenzeigers auf dem Glas.","In 15 Minuten dreht sich der Minutenzeiger um 90 Grad bis zur Markierung. Der kurze Zeiger ist mit einem halben Grad pro Minute schon 7,5 Grad weiter. Von den 6 Grad pro Minute, die der lange Zeiger schafft, bleiben zum Aufholen nur 5,5.","Um 3:16 Uhr fehlen noch 2 Grad. Rund 22 Sekunden später treffen sich die Zeiger und der Turm leuchtet. Ich stecke den Schlüssel wieder ein."],"title":["Viertel nach drei.","Was fehlt noch?"],"teaser":"Der Minutenzeiger steht auf der Drei. Warum bleibt der Turm dunkel? Ein Blick auf den kurzen Zeiger hilft.","shots":["Warten am Hafen","Eine Lücke","Zurück auf drei","Die letzten zwei Minuten","Licht im Turm"],"question":"Welchen Winkel bilden die Zeiger um halb sieben?","topic":"Winkel und Winkelgeschwindigkeit","labTitles":["Winkel zwischen den Uhrzeigern","Steigung und Achsenabschnitt"]},
 en:{synopsis:["The clock tower lights up when the hands overlap. At quarter past three the minute hand points straight at the three. The windows are still dark.","I almost reach for the key to reset the clock. Then I spot a gap. I rewind to three o’clock and mark where the hour hand started on the glass.","In 15 minutes the minute hand turns 90 degrees to reach my mark. But the hour hand moves half a degree a minute. It’s already 7.5 degrees ahead. The minute hand travels 6 degrees a minute, so it only closes the gap by 5.5 degrees each minute.","At 3:16 there are still 2 degrees to go. About 22 seconds later the hands meet and the tower lights up. I put the key away."],"title":["Quarter past three.","Why the gap?"],"teaser":"The minute hand points to three, but the tower stays dark. Look closer at the short hand before setting the clock.","shots":["At the harbor","A small gap","Back to three","The last two minutes","Lights on"],"question":"How far apart are the hands at half past six?","topic":"Angles and angular speed","labTitles":["Angle between clock hands","Slope and intercept"]}
},{
 id:'056-pickup',
 subject:"physik",
 field:"elektrizitaet",
 duration:"01:17",
 file:"pickup-v01-zh.mp4",
 poster:"cinema",
 stills:["0045","0411","0831","1275","1700"],
 at:[0,10,25,39,56],
 labs:[["vSpace CC","E-C17","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-C17"],["vSpace CC","S-B01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-B01"]],
 zh:{synopsis:["最后一支话筒都收好了，鼓手又敲了一下。录音机上居然留下了一道波形。我顺着线找过去，尽头是一只音箱。","功放明明关着。我先看看它平时怎么响。纸盆背面粘着一圈铜线，电流通过时，线圈在磁场里受力，推着纸盆振动。","我断开功放，把这只动圈单元接到独立供电的录音机高阻输入端。现在由鼓声推纸盆，线圈跟着在磁场里运动，产生微弱的电压。纸盆到了最远处，速度瞬间为零，电压也正好过零。","试录的 220 赫兹长音回放时音高没变。我又请鼓手敲了两下。把信号放大一听，音色变了，两下的间隔却一模一样。原来这只扬声器也能当话筒。"],"title":["拔掉电源，","音箱还在听？"],"teaser":"话筒已经收走，录音台却留下一声鼓。跟着那根线，找出是谁在听。","shots":["多出一声鼓","追到纸盆","断开功放","银标换向","再敲两下"],"question":"如果把纸盆固定住，录音机还能收到同样的信号吗？","topic":"动圈拾音与频率","labTitles":["扬声器与麦克风","音调与频率"]},
 de:{synopsis:["Alle Mikrofone sind eingepackt. Der Schlagzeuger schlägt noch einmal zu und auf der Aufnahme erscheint eine Spur. Das Kabel führt zu einem Lautsprecher.","Der Verstärker ist aus. Normalerweise fließt Strom durch eine Spule an der Membran. Im Magnetfeld wirkt eine Kraft auf die Spule und die Membran schwingt.","Ich trenne den Verstärker ab und verbinde die Schwingspule mit dem hochohmigen Eingang eines separat versorgten Rekorders. Jetzt bewegt der Schall die Membran. Die Spule erzeugt im Magnetfeld eine kleine Spannung. Am Umkehrpunkt gehen Geschwindigkeit und Spannung durch null.","Ein Testton mit 220 Hertz behält seine Tonhöhe. Ich lasse zwei Schläge aufnehmen und verstärke das Signal. Der Klang ist anders, der Abstand stimmt genau. Dieser Lautsprecher kann auch als Mikrofon dienen."],"title":["Hört die Box","ohne Strom?"],"teaser":"Alle Mikrofone sind weg. Wie kam der Trommelschlag auf die Aufnahme? Die Spur führt zur Box.","shots":["Ein Schlag zu viel","Die Membran","Verstärker trennen","Am Umkehrpunkt","Noch zwei Schläge"],"question":"Was ändert sich, wenn die Membran festgehalten wird?","topic":"Tauchspule und Frequenz","labTitles":["Lautsprecher und Mikrofon","Tonhöhe und Frequenz"]},
 en:{synopsis:["Every microphone is packed away. The drummer hits the drum once more and a waveform appears on the recorder. I follow the cable to a speaker.","Its amplifier is off. Normally current runs through a coil attached to the cone. In a magnetic field the coil feels a force and moves the cone to make sound.","I disconnect the amplifier and connect the driver to the high-impedance input of a separately powered recorder. Now sound moves the cone. The coil moves in the magnetic field and generates a tiny voltage. At each turning point the cone’s speed is zero and the voltage crosses zero too.","A 220 Hz test tone keeps its pitch. I ask for two drum hits and amplify the recording. The tone colour has changed, but the gap between hits is exact. This moving-coil speaker can double as a microphone."],"title":["Can a speaker listen","with the power off?"],"teaser":"The mics are packed away. Who recorded that last drumbeat? Follow the cable back to the speaker.","shots":["One last beat","Follow the cable","Disconnect the amp","At the turning point","Two more beats"],"question":"What signal would reach the recorder if the cone could not move?","topic":"Moving coils and frequency","labTitles":["Speaker and microphone","Pitch and frequency"]}
},{
 id:'055-fizz',
 subject:"chemie",
 field:"stoffe",
 duration:"01:21",
 file:"fizz-v01-zh.mp4",
 poster:"cinema",
 stills:["0080","0447","0750","1424","2342"],
 at:[0,11,17,32,67],
 labs:[["vSpace CC","T-D08","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-D08"],["vSpace ZCode","CK-C03","https://familywangwang.github.io/vSpace_ZCode/#/kinetik/sprudel-kohlensaeure"]],
 zh:{synopsis:["我要给气泡水录一声干净的开盖音。瓶口的嘶声早就停了，耳机里却还有一串细响。这段尾音该剪掉吗？","我把两段声音分开回放。杯壁的一道划痕里留着一点气体，一颗小泡在那里长大，浮到水面，轻轻响了一声。水里还溶着许多看不见的二氧化碳。","为看清开盖后发生了什么，我在模型里保持温度不变，让水面上方只有二氧化碳。分压从 4 巴降到 1 巴，平衡时能溶的量降到原来的四分之一，水里多出来的气体却得慢慢往外跑。","这就是我留下尾音的理由。亨利定律能告诉我平衡时溶多少，算不出每秒冒几个泡。真瓶子开口通向空气，还得分清空气总压和二氧化碳分压。"],"title":["开盖那一声","之后"],"teaser":"剪掉嘶声后面那一小段，耳机里的气泡水好像少了点什么。沿着瓶壁的一道划痕，找找第二条音轨。","shots":["打开气泡水","把声音拆开","跟住一颗泡","水面之上","接回尾音"],"question":"知道二氧化碳的分压，能算出一秒冒几个泡吗？","topic":"气体溶解与亨利定律","labTitles":["水中的气体与亨利定律","气泡水与碳酸平衡"]},
 de:{synopsis:["Ich will das Zischen einer Sprudelflasche aufnehmen. Am Flaschenhals ist es schon still, aber im Kopfhörer knistert es weiter. Soll ich den Rest wegschneiden?","Ich höre beide Spuren einzeln ab. In einem Kratzer im Glas ist etwas Gas hängen geblieben. Eine Blase wächst dort, steigt auf und platzt leise. Im Wasser steckt noch viel unsichtbares, gelöstes Kohlendioxid.","Im Modell halte ich die Temperatur konstant. Über dem Wasser ist nur Kohlendioxid. Sinkt sein Partialdruck von 4 auf 1 bar, ist die Gleichgewichtskonzentration nur noch ein Viertel so groß. Das überschüssige Gas entweicht nach und nach.","Ich lasse das Knistern drin. Das Henry-Gesetz beschreibt die Löslichkeit im Gleichgewicht. Wie viele Blasen pro Sekunde aufsteigen, bleibt offen. Bei einer offenen Flasche zählt der Anteil am Luftdruck, der auf CO₂ entfällt."],"title":["Was kommt nach","dem Zischen?"],"teaser":"Der Schnitt sitzt, doch der Aufnahme fehlt etwas. Eine Spur an der Flaschenwand führt zum zweiten Geräusch.","shots":["Sprudel aufdrehen","Zwei Tonspuren","Einer Blase folgen","Über dem Wasser","Den Ausklang retten"],"question":"Verrät der CO₂-Partialdruck, wie viele Blasen pro Sekunde aufsteigen?","topic":"Gaslöslichkeit und Henry-Gesetz","labTitles":["Gase in Wasser und Henry-Gesetz","Sprudel und Kohlensäure"]},
 en:{synopsis:["I want a clean recording of a sparkling water bottle opening. The hiss at the neck has stopped, but I can still hear tiny pops in my headphones. Should I trim the ending?","I play the two tracks separately. A scratch in the glass traps a pocket of gas. A bubble grows there, rises and pops. There’s still plenty of invisible carbon dioxide dissolved in the water.","In a model I keep the temperature steady with only carbon dioxide above the water. When its partial pressure drops from 4 bar to 1 bar, the equilibrium concentration falls to a quarter of its old value. The excess gas takes time to escape.","I keep the pops. Henry’s law tells me how much gas dissolves at equilibrium. It can’t predict the number of bubbles per second. With a real open bottle, the pressure that matters is the partial pressure of CO₂ in air."],"title":["After the hiss","dies away"],"teaser":"Trim the recording at the end of the hiss and something is missing. A scratch inside the bottle leads to a second sound.","shots":["Open the sparkling water","Two audio tracks","Follow one bubble","Above the water","Restore the tail"],"question":"Can CO₂ partial pressure tell us how many bubbles will form each second?","topic":"Gas solubility and Henry’s law","labTitles":["Gases in water and Henry’s law","Sparkling water and carbonic acid"]}
},{
 id:'054-neck',
 subject:"mathe",
 field:"funktionen",
 duration:"01:17",
 file:"neck-v01-zh.mp4",
 poster:"cinema",
 stills:["0232","0506","0996","1350","2120"],
 at:[0,15,27,41,61],
 labs:[["vSpace CC","F-B01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=F-B01"],["vSpace ZCode","KO-B02","https://familywangwang.github.io/vSpace_ZCode/#/koerper/volumen-prisma-zylinder"]],
 zh:{synopsis:["录音棚的帘子后面藏着一只瓶子，只有一盏跟着水面上升的灯露在外面。我照着灯的速度敲鼓，越敲越快。","是泵抢拍了吗？我倒回去，只听左边那声“嗒”。每隔一秒，泵都送进 20 立方厘米的水。我在灯旁贴下每秒的高度，前八秒的刻痕挨得很近，下一步突然跨出去老远。","帘子升起，第八条刻痕正对着瓶肩。瓶身的横截面积是 40 平方厘米，一拍升半厘米。到了瓶颈，面积缩到四分之一，同样多的水一拍就能升两厘米。","把刻痕连成图线，瓶肩处的折点一下就能认出来，后面那段斜率是前面的四倍。这回我跟着泵敲，灯再快也不抢拍了。"],"title":["听节拍，","猜瓶子"],"teaser":"泵声一下接一下，鼓手却突然抢拍。帘子后面，到底藏了一只什么形状的瓶子？","shots":["跟灯打鼓","倒回去贴刻痕","突然跨出一大步","拉起帘子","把刻痕连成线"],"question":"同样的泵，换成上宽下窄的瓶子，灯会怎样走？","topic":"注水图像与斜率","labTitles":["注水图像","棱柱和圆柱的体积"]},
 de:{synopsis:["Hinter dem Vorhang steht eine Flasche. Nur ein Licht, das mit dem Wasser steigt, ist zu sehen. Ich trommle dazu und werde plötzlich schneller.","Hat die Pumpe das Tempo gewechselt? Beim Zurückspulen höre ich links ein gleichmäßiges Klicken. Jede Sekunde fließen 20 Kubikzentimeter hinein. Ich markiere jede Höhe. Nach acht engen Abständen folgt ein großer Sprung.","Der Vorhang hebt sich. Die achte Marke liegt an der Flaschenschulter. Unten verteilen sich die 20 Kubikzentimeter auf 40 Quadratzentimeter. Der Pegel steigt um einen halben Zentimeter. Im Hals ist die Fläche nur ein Viertel so groß und der Pegel steigt um zwei Zentimeter.","Im Höhenverlauf verrät ein Knick die Schulter. Danach ist die Steigung viermal so groß. Diesmal halte ich mich an den Takt der Pumpe."],"title":["Hör den Takt,","errate die Flasche"],"teaser":"Die Pumpe tickt, die Trommel eilt plötzlich voraus. Welche Flasche steht hinter dem Vorhang?","shots":["Zum Licht trommeln","Zurückspulen und markieren","Ein großer Sprung","Vorhang auf","Die Punkte verbinden"],"question":"Was passiert mit dem Licht, wenn die Flasche oben breiter wird?","topic":"Füllgraph und Steigung","labTitles":["Füllgraphen","Volumen von Prisma und Zylinder"]},
 en:{synopsis:["There’s a bottle behind the studio curtain. All I can see is a light that rises with the water. I drum along with the light and suddenly I’m speeding up.","Did the pump change tempo? I rewind and listen to the click on the left. Every second the pump delivers 20 cubic centimetres. I mark the light’s height at each click. After eight small steps comes a big jump.","Up goes the curtain. The eighth mark is right at the shoulder. The bottle’s body has a cross-sectional area of 40 square centimetres, so each beat raises the water half a centimetre. In the neck the area is a quarter as big, and the same water raises the level two centimetres.","The bend in my height graph gives away the shoulder. The slope becomes four times as steep. This time I drum to the pump."],"title":["Hear the beat,","guess the bottle"],"teaser":"The pump keeps time. Why does the drummer rush ahead? A hidden bottle holds the clue.","shots":["Follow the light","Rewind and mark","A sudden leap","Lift the curtain","Connect the marks"],"question":"How would the light move if the bottle widened at the top?","topic":"Filling graphs and slope","labTitles":["Filling graphs","Volumes of prisms and cylinders"]}
},{
 id:'053-mist',
 subject:"physik",
 field:"waerme",
 duration:"01:18",
 file:"mist-v01-zh.mp4",
 poster:"cinema",
 stills:["0127","0552","0745","1280","2023"],
 at:[0,10,20,34,58],
 labs:[["vSpace CC","W-D09","https://familywangwang.github.io/vSpace_CC/lesson.html?id=W-D09"],["vSpace CC","W-B03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=W-B03"]],
 zh:{synopsis:["我从冷廊走进温室，想拍下第一朵盛开的花。相机刚举起来，取景框就白了。湿气钻进了相机里面吗？","我只擦了一下镜头外面的保护片。蓝布划过的弧线里，花心清清楚楚。可手刚离开，小水珠就又冒出来，把光散开了。","我拿来一块一直放在温室里的保护片。两块玻璃面对同一朵花，20 ℃ 的那块透亮，跟我进来的那块却只有 8 ℃。这间温室的露点约为 14.4 ℃，紧贴冷片的空气降温，水汽便凝成了小水滴。","我放下擦镜布，等镜片回暖。温度越过露点，雾还留了一会儿。等水珠慢慢蒸发，我终于对准花心，按下了快门。"],"title":["镜头里的雾","从哪边来？"],"teaser":"从冷廊走进花房，镜头突然白了。擦出一道弧，花心又在眼前。可这道弧能留多久？","shots":["花房开门","只擦外片","水珠回来了","同一朵花，两块玻璃","等镜片回暖"],"question":"换成一块已经放暖的玻璃，花还会消失吗？","topic":"露点与凝结","labTitles":["湿度、露点与云","物态变化"]},
 de:{synopsis:["Aus dem kalten Gang komme ich ins Gewächshaus, um die erste Blüte zu fotografieren. Plötzlich ist der Sucher weiß. Ist Feuchtigkeit in die Kamera geraten?","Ich wische nur außen über das Schutzglas. In der Spur des blauen Tuchs sehe ich die Blütenmitte scharf. Schon bilden sich dort wieder winzige Tropfen, die das Licht streuen.","Ein zweites Schutzglas lag die ganze Zeit im Gewächshaus. Bei 20 °C bleibt es klar. Mein Glas hat erst 8 °C. Der Taupunkt liegt hier bei etwa 14,4 °C. Direkt am kalten Glas kühlt die Luft so weit ab, dass Wasserdampf kondensiert.","Ich lege das Tuch weg. Auch als das Glas wärmer als der Taupunkt ist, brauchen die Tropfen noch Zeit zum Verdunsten. Dann kann ich scharf stellen und auslösen."],"title":["Woher kommt der Nebel","auf dem Objektiv?"],"teaser":"Aus dem kalten Gang ins Gewächshaus. Ein Wisch holt die Blüte zurück. Wie lange bleibt der Streifen klar?","shots":["Ins Gewächshaus","Nur außen wischen","Die Tropfen kehren zurück","Eine Blüte, zwei Gläser","Das Glas wird warm"],"question":"Was ändert sich, wenn das Glas schon warm ist?","topic":"Taupunkt und Kondensation","labTitles":["Luftfeuchte, Taupunkt und Wolken","Aggregatzustände und Übergänge"]},
 en:{synopsis:["I step out of a cold corridor into the greenhouse to photograph the first flower. My viewfinder goes white. Has moisture got inside the camera?","I wipe only the outside of the protective glass. The centre of the flower comes into focus along the arc of the blue cloth. Moments later tiny droplets form there again and scatter the light.","A second piece of glass has been in the greenhouse all along. At 20°C it stays clear. Mine is at 8°C. The dew point here is about 14.4°C. Air touching the cold glass cools enough for some of its water vapour to condense.","I put down the cloth. Even after the glass warms past the dew point, the drops take a little longer to evaporate. At last I focus on the flower and press the shutter."],"title":["Which side of the lens","fogged up?"],"teaser":"One wipe brings the flower back into focus in the greenhouse. How long will that clear streak last?","shots":["Inside the greenhouse","Wipe the outside","Drops return","One flower, two filters","As the glass warms"],"question":"Would the flower disappear behind a warm filter too?","topic":"Dew point and condensation","labTitles":["Humidity, dew point and clouds","Changes of state"]}
},{
 id:'052-handed',
 subject:"chemie",
 field:"organik",
 duration:"01:21",
 file:"handed-v01-zh.mp4",
 poster:"cinema",
 stills:["0066","0409","1134","1508","2340"],
 at:[0,10,20,41,63],
 labs:[["vSpace CC","C-D01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=C-D01"],["vSpace CC","G-B06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B06"]],
 zh:{synopsis:["我接到两套分子模型，一套是另一套的镜像。零件一模一样，可每次听见两声卡扣响，剩下的两个颜色就错了位。","中心的碳原子伸出四根键，分别连着氢、氯、溴和氟。我先对齐白色的氢，再绕这根键转动透明套，让绿色的氯也扣上。蓝球外面却是棕圈，棕球外面是蓝圈。","我顺着白色的键看过去。刚把蓝圈转到蓝球上，绿圈就跑了。两根不在同一直线上的键一旦对准，整件的朝向就定了。模型和镜像怎么平移、旋转都不能重合，这叫手性。","换一对带有两个相同氢原子的模型，我绕绿键转了 120 度。两个白球可以互换，这次听到了四声。"],"title":["怎么转，","都差两个颜色"],"teaser":"白色扣紧，绿色也扣紧。剩下的两个套环怎么偏偏装反了？沿着白色的键看一眼。","shots":["卡扣报警","镜印件","套上原件","沿白键看","换两个氢"],"question":"片中把溴换成了氢。实验里改把氟换成氢，得到 CH₂BrCl，镜像还能重合吗？","topic":"分子的手性与镜像","labTitles":["手性与镜像","立体的旋转对称"]},
 de:{synopsis:["Zwei Molekülmodelle, eines das Spiegelbild des anderen. Die Teile sind identisch. Warum höre ich immer nur zwei Verschlüsse einrasten?","Am Kohlenstoff sitzen Wasserstoff, Chlor, Brom und Fluor. Ich richte die weiße Bindung aus und drehe die durchsichtige Schablone darum, bis Grün passt. Jetzt stecken Blau und Braun im jeweils falschen Ring.","Drehe ich Blau an seinen Platz, wandert Grün weiter. Zwei Bindungen in verschiedenen Richtungen legen die Orientierung fest. Verschieben und Drehen allein bringen dieses Modell und sein Spiegelbild nie zur Deckung. Das nennt man Chiralität.","Beim nächsten Paar gibt es zwei gleichwertige weiße Wasserstoffatome. Ich drehe um 120 Grad um die grüne Bindung. Die weißen Kugeln dürfen die Plätze tauschen. Vier Klicks!"],"title":["Zwei Farben","vertauscht?"],"teaser":"Weiß rastet ein, Grün auch. Aber die beiden anderen Ringe sitzen verkehrt. Was zeigt der Blick entlang der weißen Bindung?","shots":["Fehlermeldung","Das Spiegelbild","Überlagern","Blick von oben","Zwei H-Atome"],"question":"Im Film ersetzt H das Br. Im Experiment ersetzt H das F. Ist das Spiegelbild von CH₂BrCl auch deckungsgleich?","topic":"Chiralität und Spiegelbilder","labTitles":["Chiralität","Drehsymmetrie von Körpern"]},
 en:{synopsis:["I have two molecular models, one the mirror image of the other. The parts are identical. Why do I only ever hear two catches click into place?","The central carbon bonds to hydrogen, chlorine, bromine and fluorine. I line up the white hydrogen and turn the transparent shell around that bond until green clicks in. The blue and brown rings are on the wrong balls.","Looking down the white bond, I see green slip away as I turn blue into place. Aligning two bonds that point in different directions fixes the whole orientation. No amount of shifting and turning can match this model to its mirror image. That’s chirality.","The next pair has two identical hydrogens. I turn the shell 120 degrees around the green bond. The white balls can trade places. This time I hear four clicks."],"title":["Two colours","out of place"],"teaser":"White clicks into place, then green. The other rings are on the wrong colours. Look down the white bond to see why.","shots":["Rejected","A mirror copy","Overlap","Along the white bond","Two H atoms"],"question":"The film replaces Br with H. In the lab, H replaces F instead. Can CH₂BrCl still match its mirror image?","topic":"Chirality and mirror images","labTitles":["Molecular chirality","Rotational symmetry"]}
},{
 id:'051-centroid',
 subject:"mathe",
 field:"figuren",
 duration:"01:21",
 file:"centroid-v01-zh.mp4",
 poster:"cinema",
 stills:["0046","0387","0877","1221","2211"],
 at:[0,10,20,37,63],
 labs:[["vSpace CC","G-B17","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B17"],["vSpace CC","M-B11","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-B11"]],
 zh:{synopsis:["展厅里，一块三角形展牌只能靠一根细柱托住。我把柱尖对准半高，刚松开夹具，底边那头就沉了下去。","展牌高 60 厘米，厚薄和材料都均匀。我先选了离底边 30 厘米的地方，后来干脆把柱尖移到底边中点。这下又过了头，往下翻的换成了顶角。","我用光把牌面扫成一排细条。靠近底边的条更长、更重。每条的中点连成一条中线，换个方向扫，又得到一条。两条中线的交点就是重心，离底边只有 20 厘米。","这回松开夹具，牌子平了。换一块顶角向左偏了 20 厘米的展牌，我只把柱尖左移约 6.7 厘米。三个顶点里只有一个动了，重心也只跟了三分之一。"],"title":["三角形的正中间","在哪儿？"],"teaser":"三角展牌支在半高处，一松开就翻。设计师把牌面分成一排细条，找到了更靠下的那个点。","shots":["松开夹具","翻向哪边","光条的中点","中线交会","换块斜板"],"question":"展牌平衡后，轻轻碰歪一点，它一定会回到水平吗？","topic":"均质三角板的重心","labTitles":["重心与三角板","重心与稳度"]},
 de:{synopsis:["Ein dreieckiges Schild soll auf einer einzigen dünnen Stütze waagerecht liegen. Ich setze die Spitze auf halber Höhe an. Kaum löse ich die Klemme, sinkt die Grundseite ab.","Das Schild ist 60 Zentimeter hoch, überall gleich dick und aus demselben Material. Zuerst habe ich es 30 Zentimeter über der Grundseite abgestützt. Jetzt probiere ich die Mitte der Grundseite selbst. Diesmal kippt die obere Ecke nach unten.","Ein Lichtstreifen wandert über das Schild. Unten sind die Streifen länger und schwerer. Ihre Mittelpunkte bilden eine Seitenhalbierende. Aus einer zweiten Richtung finde ich eine weitere. Sie schneiden sich im Schwerpunkt, nur 20 Zentimeter von der Grundseite entfernt.","Jetzt liegt das Schild waagerecht. Beim nächsten Schild sitzt die obere Ecke 20 Zentimeter weiter links. Nur einer von drei Eckpunkten hat sich verschoben. Deshalb muss die Stütze nur ein Drittel mitwandern, etwa 6,7 Zentimeter."],"title":["Wo liegt die Mitte","des Dreiecks?"],"teaser":"Das Schild kippt, obwohl die Spitze auf halber Höhe sitzt. Schmale Lichtstreifen weisen auf einen tieferen Punkt.","shots":["Loslassen","Wohin kippt es?","Streifenmitten","Schnittpunkt","Schiefe Platte"],"question":"Kehrt die Platte nach einem kleinen Stoß von selbst in die Waagerechte zurück?","topic":"Schwerpunkt eines homogenen Dreiecks","labTitles":["Schwerpunkt der Dreiecksplatte","Schwerpunkt und Standfestigkeit"]},
 en:{synopsis:["A triangular sign has to balance on the tip of a single thin post. I put the tip halfway up the sign. As soon as I release the clamp, the base dips.","The sign is 60 centimetres tall and uniform in thickness and material. My first try was 30 centimetres from the base. I move the post all the way to the midpoint of the base. This time the top corner tips down.","A sweep of light divides the sign into narrow strips. The ones near the base are longer and heavier. Their midpoints line up along a median. A sweep from another direction gives me a second median. They meet at the centre of mass, just 20 centimetres from the base.","The sign balances. On the next one, the top corner is 20 centimetres farther left. Only one of the three corners has moved, so the centre of mass shifts by just a third of that distance. I move the post about 6.7 centimetres."],"title":["Where’s the middle","of a triangle?"],"teaser":"Supported halfway up, the sign tips as soon as the clamps open. Strips of light point to a spot a little lower.","shots":["Release","Which way?","Strip centres","Two medians","A skew triangle"],"question":"Will the balanced plate return to level on its own after a slight nudge?","topic":"Centre of mass of a uniform triangle","labTitles":["A triangle on a pin","Centre of mass and stability"]}
},{
 id:'050-mirror',
 subject:"physik",
 field:"optik",
 duration:"01:19",
 file:"mirror-v01-zh.mp4",
 poster:"cinema",
 stills:["0085","0362","0856","1190","1695"],
 at:[0,10,20,35,52],
 labs:[["vSpace CC","O-B13","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B13"],["vSpace CC","O-B02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B02"]],
 zh:{synopsis:["开场前，我想在镜子里对一对发饰和鞋尖上的金星。头顶那颗亮得很，鞋尖那颗却怎么也找不到。","我连退三步，一直退到墙根。镜子里的人看着小了，鞋还是没露面。我绕到布景侧面，把眼睛和镜子后面鞋尖的虚像连起来。","我的眼睛离地 150 厘米，鞋尖贴着地面。无论站在哪块砖上，那条线都在离地 75 厘米的地方穿过镜面所在的平面。发饰顶端高 160 厘米，对应的反射点则在 155 厘米。","这面竖直的镜子正好有 80 厘米高，只是挂高了。我把下沿从 85 厘米降到 75 厘米，走回第一块砖。两颗星终于同时亮了。"],"title":["退到墙根，","还是看不到鞋？"],"teaser":"开场前，我得看清发饰和鞋尖的星星。往后退了三步，镜子里怎么还是少了鞋？","shots":["鞋尖的星星","退后三步","镜后的鞋","两个站位","下移镜子"],"question":"舞者的眼睛再高 10 厘米，看见鞋底所需的反射点会升高多少？","topic":"全身镜的高度与反射定律","labTitles":["全身镜要多大","反射定律"]},
 de:{synopsis:["Vor dem Auftritt will ich im Spiegel die goldenen Sterne am Kopfschmuck und an den Schuhspitzen vergleichen. Oben funkelt es. Wo sind meine Schuhe?","Ich gehe drei Schritte zurück, bis an die Wand. Im Spiegel wirke ich kleiner, doch die Schuhe fehlen immer noch. Von der Seite ziehe ich eine Linie vom Auge zum Spiegelbild der Schuhspitze hinter dem Spiegel.","Mein Auge ist 150 Zentimeter über dem Boden, die Schuhspitze liegt auf Bodenhöhe. Egal auf welcher Fliese ich stehe, die Linie trifft die Spiegelebene in 75 Zentimetern Höhe. Für die Spitze des Kopfschmucks in 160 Zentimetern Höhe liegt der Treffpunkt bei 155 Zentimetern.","Der senkrechte Spiegel ist mit 80 Zentimetern genau lang genug. Ich senke die Unterkante von 85 auf 75 Zentimeter und gehe zur ersten Fliese zurück. Jetzt sehe ich beide Sterne."],"title":["Ganz hinten,","keine Schuhe?"],"teaser":"Vor dem Auftritt sollen die Sterne am Kopf und an den Schuhen im Spiegel zu sehen sein. Drei Schritte zurück helfen nicht.","shots":["Sterne am Schuh","Drei Schritte","Hinter dem Spiegel","Zwei Standorte","Spiegel absenken"],"question":"Um wie viel steigt der Reflexionspunkt für die Sohle, wenn die Augen 10 cm höher liegen?","topic":"Ganzkörperspiegel und Reflexion","labTitles":["Der Ganzkörperspiegel","Das Reflexionsgesetz"]},
 en:{synopsis:["Before the curtain rises, I want to compare the gold stars on my headdress and shoes. The one above my head shines in the mirror. Where did the one on my toe go?","I take three steps back until I reach the wall. I look smaller, but my shoes are still missing. From the side of the set, I draw a line from my eye to the virtual image of my toe behind the mirror.","My eye is 150 centimetres above the floor and my toe is at floor level. Whichever tile I stand on, the line crosses the plane of the mirror at 75 centimetres. The top of my headdress is 160 centimetres high, so its reflection needs a point at 155 centimetres.","The upright mirror is exactly tall enough at 80 centimetres. I lower its bottom edge from 85 to 75 centimetres and step back onto the first tile. Both stars are there."],"title":["Still no shoes","in the mirror?"],"teaser":"I need to check the stars on my shoes and in my hair before the show. Three steps back and I still can’t see my shoes.","shots":["Stars on my shoes","Three steps back","Behind the mirror","Two distances","Lower the mirror"],"question":"If my eyes were 10 cm higher, how far up would the reflection point for my soles move?","topic":"Full-length mirrors and reflection","labTitles":["Full-length mirrors","The law of reflection"]}
},{
 id:'049-bronze',
 subject:"chemie",
 field:"stoffe",
 duration:"01:19",
 file:"bronze-v01-zh.mp4",
 poster:"cinema",
 stills:["0075","0251","0690","1047","1460"],
 at:[0,5,20,31,46],
 labs:[["vSpace CC","T-C06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C06"],["vSpace CC","M-B04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-B04"]],
 zh:{synopsis:["剧团的道具箱里混进了一枚青铜复制品。我要把纯铜徽章送回展柜，可两枚正面一样大，称出来也一样重。","天平两边都是 89.6 克。我把徽章分别浸入盛着 30 毫升水的量筒，等它们完全没入水中，再平视液面。左边正好到 40 毫升，右边却越过刻线，到了约 40.46 毫升。","多出来的体积藏在哪儿？把底边对齐，从侧面看，右边厚了约 0.36 毫米。同样重却更占地方，右边的密度更小，和模型里掺了两成锡的青铜相符。","我把左边那枚放回展柜。这次能认出来，靠的是两枚都是实心，配方也只有两种。要是背后藏着空腔，光看密度就拿不准了。"],"title":["哪枚徽章","换了配方？"],"teaser":"道具库里多出一枚青铜复制品。两枚徽章一样重，只有一边的水越过了金线。","shots":["混进来的徽章","称重","同时入水","放大液面","看侧边"],"question":"如果其中一枚背后有空腔，排水量还能直接告诉我们它的配方吗？","topic":"合金密度与排水法","labTitles":["青铜与合金密度","密度"]},
 de:{synopsis:["In der Requisitenkiste liegt eine Bronzekopie. Welches Abzeichen aus reinem Kupfer gehört zurück in die Vitrine? Von vorn sehen beide gleich groß aus, und die Waage hilft mir auch nicht.","Beide wiegen 89,6 Gramm. Ich tauche sie einzeln in zwei Messgefäße mit je 30 Millilitern Wasser. Auf Augenhöhe sehe ich den Unterschied. Links steht das Wasser genau bei 40 Millilitern, rechts bei etwa 40,46.","Ich stelle die Kanten nebeneinander. Das rechte Abzeichen ist rund 0,36 Millimeter dicker. Bei gleicher Masse hat es mehr Volumen und damit eine geringere Dichte. Das passt im Modell zur Bronze mit 20 Prozent Zinn nach Masse.","Das linke kommt zurück in die Vitrine. Ich kenne beide Rezepturen und weiß, dass die Stücke massiv sind. Bei einem versteckten Hohlraum wäre die Dichte allein kein sicherer Beweis."],"title":["Welche Plakette","ist aus Bronze?"],"teaser":"Zwei gleich schwere Plaketten, eine davon aus Bronze. Nur auf einer Seite steigt der Wasserspiegel über den Goldstrich.","shots":["Das Duplikat","Auf der Waage","Unter Wasser","Die Lupe","Von der Seite"],"question":"Wäre der Wasserstand noch eindeutig, wenn eine Plakette einen Hohlraum hätte?","topic":"Dichte von Legierungen und Wasserverdrängung","labTitles":["Bronze und die Dichte von Legierungen","Die Dichte"]},
 en:{synopsis:["A bronze copy has turned up in the theatre’s prop box. I need to put the pure copper badge back on display, but the two badges look the same size from the front and weigh exactly the same.","Each weighs 89.6 grams. I lower them into separate measuring vessels, each holding 30 millilitres of water. With both badges submerged, I read the levels at eye height. The left reaches 40 millilitres exactly. The right reaches about 40.46.","Where is the extra volume hiding? Seen edge on, the badge on the right is about 0.36 millimetres thicker. More volume for the same mass means lower density. That fits the model for bronze containing 20 percent tin by mass.","I put the left badge back on display. I could tell because both badges were solid and there were only two possible recipes. A hidden cavity would make density alone an unreliable clue."],"title":["Which badge","is bronze?"],"teaser":"One badge is a bronze replica. They weigh the same, yet the water crosses the gold line on only one side.","shots":["A spare badge","On the balance","Into the water","Zoom in","The edge"],"question":"Could you still identify the alloy from the displaced water if a badge had a hollow inside?","topic":"Alloy density and water displacement","labTitles":["Bronze and alloy density","Density"]}
},{
 id:'048-reject',
 subject:"mathe",
 field:"stochastik",
 duration:"01:17",
 file:"reject-v01-zh.mp4",
 poster:"cinema",
 stills:["0043","0384","0846","1260","2055"],
 at:[0,10,25,40,66],
 labs:[["vSpace CC","P-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-C02"],["vSpace ZCode","ST-C02","https://familywangwang.github.io/vSpace_ZCode/#/stochastik/vierfeldertafel"]],
 zh:{synopsis:["明晚就要首演，验票机却接连亮起红灯。一千张票里，有一百零八张被挑了出来。这些票都得重印吗？","我拿出底片，一张张对准右上角。金框缺了角才算错印。查完整卷，只有十张真有缺角。九张进了红箱，还有一张躲在绿箱里。机器抓到了九成错票。","再拉开红箱的夹层。那九张下面，竟然还压着九十九张好票。原来好票有九百九十张，哪怕只把其中一成挑错，也够铺满好几层。","同样是这九张，放回十张错票里，占九成。放进亮过红灯的一百零八张里，只占约 8.3%。弄清了每次在和哪一批票比，我只重印那十张缺角票，连绿箱里的那张也找了回来。"],"title":["红灯挑出的，","几张真有错？"],"teaser":"首演前，印票机亮了 108 次红灯。质检员拉开夹层，发现这批票还能救回来。","shots":["印票警报","叠上底片","九张错票","打开红箱","绿箱漏掉的票"],"question":"错票数不变，好票多一倍，两种识别率不变。红箱里错票的占比会怎样？","topic":"四格表与条件概率","labTitles":["四格表与条件概率","条件概率与四格表"]},
 de:{synopsis:["Morgen ist Premiere und am Prüfgerät leuchtet ständig die rote Lampe. Von tausend Eintrittskarten landen 108 im roten Fach. Muss ich die alle neu drucken?","Ich lege das Negativ auf jede Karte. Nur wenn dem goldenen Rahmen oben rechts eine Ecke fehlt, ist es ein Fehldruck. Auf der ganzen Rolle finde ich zehn. Neun liegen im roten Fach, eine im grünen. Das Gerät hat also 90 Prozent der Fehldrucke erkannt.","Ich ziehe den Zwischenboden im roten Fach heraus. Unter den neun liegen noch 99 einwandfreie Karten! Bei 990 guten Karten reicht es schon, jede zehnte irrtümlich auszusortieren, um auf diese Zahl zu kommen.","Dieselben neun Karten machen von den zehn Fehldrucken 90 Prozent aus. Von den 108 Karten im roten Fach sind es nur rund 8,3 Prozent. Jetzt weiß ich, auf welche Gruppe sich jede Zahl bezieht. Ich drucke nur die zehn Fehldrucke neu, auch den aus dem grünen Fach."],"title":["Rot markiert,","wirklich fehlerhaft?"],"teaser":"Vor der Premiere sortiert die Maschine 108 Karten aus. Ein Blick unter den Zwischenboden ändert alles.","shots":["Alarm in der Druckerei","Die Vorlage","Neun Fehldrucke","Das rote Fach","Eine Karte im grünen Fach"],"question":"Wie ändert sich der Fehleranteil im roten Fach bei doppelt so vielen guten Karten, gleich vielen Fehldrucken und gleichen Erkennungsraten?","topic":"Bedingte Wahrscheinlichkeit","labTitles":["Vierfeldertafel und bedingte Wahrscheinlichkeit","Bedingte Wahrscheinlichkeit mit der Vierfeldertafel"]},
 en:{synopsis:["Opening night is tomorrow and the ticket scanner keeps flashing red. It has flagged 108 tickets out of a thousand. Do I have to reprint them all?","I lay the negative over each ticket. A missing corner on the gold border at the top right means a misprint. I find just ten on the whole roll. Nine went into the red bin and one slipped into the green bin. The scanner caught 90 percent of the misprints.","I lift the tray in the red bin. Under those nine tickets are 99 perfectly good ones. With 990 good tickets on the roll, flagging just one in ten by mistake is enough to account for all 99.","Those same nine tickets make up 90 percent of the ten misprints, but only about 8.3 percent of the 108 tickets flagged red. Once I know which group each question is about, I reprint just the ten with missing corners, including the one from the green bin."],"title":["Flagged in red.","How many are faulty?"],"teaser":"The printer flags 108 tickets before opening night. A hidden tray changes the inspector’s verdict.","shots":["The alarm","Check the print","Nine faulty tickets","Open the red tray","One that got away"],"question":"What happens to the fraction of misprints in the red tray if good tickets double while misprints and both detection rates stay the same?","topic":"Conditional probability","labTitles":["Two-way tables and conditional probability","Conditional probability in a two-way table"]}
},{
 id:'047-lift',
 subject:"physik",
 field:"mechanik",
 duration:"01:18",
 file:"lift-v01-zh.mp4",
 poster:"cinema",
 stills:["0096","0555","1110","1575","1956"],
 at:[0,15,35,50,61],
 labs:[["vSpace CC","M-C17","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-C17"],["vSpace ZCode","ME-C03","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/newtonsche-gesetze"]],
 zh:{synopsis:["剪观景电梯的长镜头时，我差点删掉一段。窗外的楼层还在往下跑，乘客脚下的秤却显示他变轻了。","我找回原声。每隔四米，电梯过一层就响一声。原来一秒一响，最后一层却等了快三秒。再看窗外，楼层牌仍在下移。电梯还在往上走，只是越走越慢。","乘客的质量一直是 50 千克，重力约 490 牛。指针量的是秤向上托他的力。起步加速时，秤要托到 540 牛。升得最快又保持匀速的那一段，读数反倒回到 490 牛。","快到站时，秤只托了 440 牛。向下多出的 50 牛让人和电梯一起减速。等电梯停稳，指针才又回到中线。我把这段镜头留了下来。"],"title":["还在上升，","怎么先变轻了？"],"teaser":"摄影师差点剪掉一段观景梯录像。楼层还在往下跑，测力台的指针却掉了下去。","shots":["先掉下去的指针","一镜到底","倒查铃声","起步","上行刹车"],"question":"如果电梯向下走，快要停时，测力台的读数会怎样变？","topic":"加速度与支持力","labTitles":["电梯里的体重秤","牛顿运动定律"]},
 de:{synopsis:["Beim Schneiden einer langen Fahrt im gläsernen Aufzug hätte ich fast eine Szene gelöscht. Draußen ziehen die Stockwerke noch abwärts, aber auf der Waage scheint der Fahrgast schon leichter zu werden.","Ich hole den Originalton zurück. Alle vier Meter klingelt es beim nächsten Stockwerk. Erst jede Sekunde, dann dauert das letzte Stück fast drei Sekunden. Die Schilder wandern weiter nach unten. Der Aufzug fährt noch aufwärts und bremst dabei.","Der Fahrgast hat unverändert 50 Kilogramm Masse. Seine Gewichtskraft beträgt rund 490 Newton. Der Zeiger zeigt, wie stark die Waage ihn nach oben drückt. Beim Beschleunigen sind es 540 Newton. Bei gleichbleibender Höchstgeschwindigkeit wieder 490.","Beim Bremsen drückt die Waage nur noch mit 440 Newton. Die resultierende Kraft von 50 Newton nach unten bremst den Fahrgast mit der Kabine ab. Erst im Stand kehrt der Zeiger zur Mitte zurück. Die Szene bleibt im Film."],"title":["Noch aufwärts,","schon leichter?"],"teaser":"Die Stockwerke ziehen noch am Fenster vorbei, doch der Zeiger fällt. Was verraten die Signaltöne im Film?","shots":["Der Zeiger fällt","Die ganze Fahrt","Auf der Tonspur","Anfahren","Bremsen"],"question":"Was zeigt die Waage beim Abbremsen einer Abwärtsfahrt an?","topic":"Beschleunigung und Normalkraft","labTitles":["Die Waage im Fahrstuhl","Die newtonschen Gesetze"]},
 en:{synopsis:["I almost cut a moment from a long shot in a glass lift. Outside, floor signs are still sliding down the window. Yet the scale under the passenger’s feet says he’s getting lighter.","I bring back the original sound. A bell rings at each floor, four metres apart. The rings come a second apart until the last floor takes nearly three seconds. The signs are still moving down. The lift is going up, but it’s slowing down.","The passenger’s mass stays at 50 kilograms. Gravity pulls down with about 490 newtons. The dial measures how hard the scale pushes up. It reads 540 newtons as the lift speeds up, then drops back to 490 as the lift cruises at top speed.","As the lift brakes, the scale pushes up with just 440 newtons. The remaining 50 newtons of downward force slow the passenger along with the lift. The needle returns to the middle when the lift comes to rest. I keep the shot."],"title":["Going up,","feeling lighter?"],"teaser":"The lift is still rising when the needle drops. A filmmaker checks the timing of the chimes.","shots":["The needle drops","One continuous take","Replay the chimes","Starting up","Braking"],"question":"What would the scale read as the lift slows to a stop on the way down?","topic":"Acceleration and normal force","labTitles":["The scale in the lift","Newton’s laws of motion"]}
},{
 id:'046-extract',
 subject:"chemie",
 field:"stoffe",
 duration:"01:20",
 file:"extract-v01-zh.mp4",
 poster:"cinema",
 stills:["0087","0633","1010","1430","1870"],
 at:[0,15,32,43,59],
 labs:[["vSpace CC","T-D06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-D06"]],
 zh:{synopsis:["调色室送来两份紫色样品，右边的水层明显淡些。我翻出配额记录，两边领到的溶剂明明一样多。","每份都有 30 毫升水，染料都记作 45 格。水和溶剂分成两层。在这次模拟里，达到平衡后，取同样大的体积，溶剂里的染料是水里的四倍。左边一次用完 30 毫升溶剂，带走 36 格，水里剩 9 格。","右边先用 15 毫升。溶剂的体积只有水的一半，分到的染料却是水的两倍。第一份带走 30 格，分离后，干净的第二份再从剩下的 15 格里带走 10 格。","对着同样厚的水层看，右边只剩 5 格。把收走的也加回来，两边都是 45 格。多带走的那 4 格，关键在于换上新溶剂，让余下的染料又分配了一次。"],"title":["分两次，","紫色走得更多？"],"teaser":"调色室的溶剂配额一模一样，右边的水却更淡。跟着紫色染料，查一查两份账。","shots":["两扇水窗","一样大的观察窗","一次用完","封存第一份","染料对账"],"question":"第一份达到平衡后，一直留在原处能代替换上新的一份吗？","topic":"萃取与分配系数","labTitles":["用分液漏斗萃取"]},
 de:{synopsis:["Zwei violette Proben kommen aus dem Farblabor. Rechts ist die Wasserschicht viel heller. Ich prüfe die Ausgabeliste. Beide Seiten haben gleich viel Lösungsmittel bekommen.","Jede Probe enthält 30 Milliliter Wasser und 45 Einheiten Farbstoff. Wasser und Lösungsmittel bilden zwei Schichten. In diesem Modell ist die Farbstoffkonzentration im Lösungsmittel im Gleichgewicht viermal so hoch wie im Wasser. Links nehmen 30 Milliliter auf einmal 36 Einheiten mit. Neun bleiben im Wasser.","Rechts kommen zuerst 15 Milliliter zum Einsatz. Bei halbem Volumen enthält diese Schicht doppelt so viel Farbstoff wie das Wasser. Die erste Portion nimmt 30 Einheiten mit. Nach der Trennung holt die frische zweite Portion noch zehn der übrigen 15 heraus.","Bei gleicher Schichtdicke sehe ich rechts das hellere Wasser mit nur fünf Einheiten. Zusammen mit den abgetrennten Portionen komme ich auf beiden Seiten auf 45. Die frische Portion hat dem restlichen Farbstoff eine zweite Gelegenheit gegeben, sich zu verteilen."],"title":["Zweimal extrahiert,","weniger Violett?"],"teaser":"Gleich viel Lösungsmittel, aber rechts ist das Wasser heller. Wo ist der Farbstoff geblieben?","shots":["Farbvergleich","Gleiche Volumina","Alles auf einmal","Die erste Portion","Farbstoffbilanz"],"question":"Kann längeres Warten nach Erreichen des Gleichgewichts eine frische Portion ersetzen?","topic":"Extraktion und Verteilung","labTitles":["Extraktion mit dem Scheidetrichter"]},
 en:{synopsis:["Two purple samples arrive from the colour lab. The water on the right is much paler. I check the supply log. Both sides got exactly the same amount of solvent.","Each sample starts with 30 millilitres of water and 45 units of dye. Water and solvent form separate layers. At equilibrium in this model, the dye is four times as concentrated in the solvent as in the water. On the left, all 30 millilitres of solvent take away 36 units in one go, leaving nine.","On the right the first portion is only 15 millilitres. At half the volume of the water it holds twice as much dye. I separate that portion with its 30 units. A fresh portion then takes ten of the remaining 15.","I compare water layers of equal thickness. The paler one has just five units left. Counting the dye I collected brings both totals back to 45. The fresh solvent took out four extra units by giving the remaining dye another chance to divide between the layers."],"title":["Two portions,","less purple?"],"teaser":"Both samples get the same amount of solvent. Follow the dye to find out why the water on the right is paler.","shots":["Compare the water","Equal volumes","All at once","Set aside the first portion","Account for the dye"],"question":"Once equilibrium is reached, can waiting longer replace a fresh portion of solvent?","topic":"Extraction and partitioning","labTitles":["Extraction with a separating funnel"]}
},{
 id:'045-detour',
 subject:"mathe",
 field:"stochastik",
 duration:"01:17",
 file:"detour-v01-zh.mp4",
 poster:"cinema",
 stills:["0087","0238","0617","1370","2220"],
 at:[0,5,20,41,66],
 labs:[["vSpace CC","P-C05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-C05"]],
 zh:{synopsis:["夜班的送货车正要出发，调度台上一个路口亮了红灯。仓库到车站原有十条最短路，我得撤掉几张派车单？","全程只准向东走三步、向北走两步。五步里选好哪两步向北，就定下了一条路。我把经过红灯的车票挑出来，沿着这个路口把每条路线剪成两段。","从仓库到红灯，可以先东后北，也可以先北后东。从红灯到车站还剩三步，唯一一次向北可以排在开头、中间或最后。把剪开的车票重新拼好，两种来法各接三种走法，一共撤掉六张。","我在地图上又数了一遍。仓库标一，封住的点标零，其余路口把左边和下边的数相加。算到车站，二加二，正好还有四条路能走。"],"title":["封一个路口，","少了几条路？"],"teaser":"夜班调度员只封了一个路口，手里的派车单怎么就少了一大半？","shots":["末班配送","五步到站","倒查发车单","第二排车票","验算后换个路口"],"question":"同样只封一个路口，换到西北角会怎样？","topic":"格网中的最短路线","labTitles":["数一数城市中的路线"]},
 de:{synopsis:["Kurz vor der Abfahrt des Lieferwagens leuchtet auf meinem Stadtplan eine Kreuzung rot auf. Zehn kürzeste Wege führen vom Lager zum Bahnhof. Wie viele Fahraufträge muss ich streichen?","Drei Schritte nach Osten, zwei nach Norden. Lege ich fest, welche zwei der fünf Schritte nach Norden gehen, steht die Strecke fest. Ich suche alle Aufträge heraus, die über die gesperrte Kreuzung führen, und schneide jede Route dort durch.","Bis zur Sperre geht es erst nach Osten und dann nach Norden oder umgekehrt. Auf den drei Schritten danach kann der einzige Schritt nach Norden am Anfang, in der Mitte oder am Ende stehen. Zu jedem der zwei Anfänge passen alle drei Fortsetzungen. Sechs Aufträge fallen weg.","Zur Kontrolle schreibe ich eine Eins ans Lager und eine Null an die Sperre. An jeder anderen Kreuzung addiere ich die Zahlen von links und von unten. Am Bahnhof ergibt zwei plus zwei genau vier freie Wege."],"title":["Eine Kreuzung zu,","wie viele Wege weg?"],"teaser":"Nur eine Kreuzung ist gesperrt. Wieso muss die Disponentin über die Hälfte der Fahrten streichen?","shots":["Nachtschicht","Fünf Schritte","Die Fahrt prüfen","Zweite Reihe","Gegenprobe und Ortswechsel"],"question":"Wie viele kürzeste Wege entfallen, wenn die Nordwestecke gesperrt ist?","topic":"Kürzeste Wege im Gitter","labTitles":["Wege durch die Stadt zählen"]},
 en:{synopsis:["The night delivery van is about to leave when one junction turns red on my map. There were ten shortest routes from the warehouse to the station. How many route slips do I have to cancel?","Every route goes three blocks east and two north. Choosing which two of the five steps go north fixes the whole route. I pull out the slips that pass through the closed junction and cut each route in two at that point.","To reach the junction I can go east then north, or north then east. On the three steps beyond it, the one step north can come first, second or last. I fit the slips back together. Each of the two beginnings goes with all three endings. Six slips have to go.","I check on the map by writing one at the warehouse and zero at the closed junction. At every other junction I add the counts from the left and below. At the station, two plus two gives me four routes still open."],"title":["One junction shut.","How many routes lost?"],"teaser":"A dispatcher closes one junction and loses more than half the delivery routes. Where did they go?","shots":["Night shift","Five moves","Retrace the trip","The second row","Check and move the closure"],"question":"What if the closure moves to the northwest corner?","topic":"Shortest paths on a grid","labTitles":["Counting routes through a city"]}
},{
 id:'044-hoist',
 subject:"physik",
 field:"mechanik",
 duration:"01:15",
 file:"hoist-v01-zh.mp4",
 poster:"cinema",
 stills:["0075","0396","1100","1410","1960"],
 at:[0,10,32,43,64],
 labs:[["vSpace CC","M-B06","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-B06"],["vSpace ZCode","ME-C04","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/arbeit-energie"]],
 zh:{synopsis:["排练时，我给舞台上的月亮添了一个滑轮。拉起来轻松多了，可拉手已经顶到墙，月亮还差半米才到屋脊。","第一次排练，滑轮固定在梁上。月亮重 100 牛，我用 100 牛的力拉一米，它就升一米。新添的轮子跟着月亮一起走，两段绳各分担 50 牛。","我顺着绳子往回找。月亮升半米，两段绳就各短半米，正好用完手里拉出的一米。我把起点往左移，每隔一米画个白环。第二个环通过橙色的门，月亮才升到屋脊。","在这个理想装置里，把月亮匀速抬高一米，两次都要做 100 焦的功。力省了一半，手却得多走一米。真舞台还有摩擦，得再多做些功。"],"title":["省下的力，","花在哪儿了？"],"teaser":"剧场换了个滑轮。拉手已经顶到墙，布景月亮怎么还差半米？","shots":["排练卡住了","第一次升月","两段绳子","数白环","屋脊上的月亮"],"question":"动滑轮跟着月亮升高半米，两边的绳子各短了多少？","topic":"滑轮与功","labTitles":["滑轮与滑轮组","功与能量"]},
 de:{synopsis:["Bei der Probe spendiere ich unserem Bühnenmond eine weitere Rolle. Jetzt geht das Ziehen viel leichter. Doch der Griff stößt an die Wand und dem Mond fehlt noch ein halber Meter bis zum Dachfirst.","Bei der ersten Probe war nur eine feste Rolle am Balken. Ich zog mit 100 Newton einen Meter weit und der Mond mit seiner Gewichtskraft von 100 Newton stieg um einen Meter. Die neue Rolle fährt mit dem Mond mit. Zwei Seilabschnitte tragen je 50 Newton.","Ich verfolge das Seil zurück. Steigt der Mond um einen halben Meter, werden beide Abschnitte je einen halben Meter kürzer. Da ist mein ganzer Meter geblieben! Ich starte weiter links und markiere jeden Meter am Seil. Erst beim zweiten weißen Ring erreicht der Mond den First.","Im idealen Modell verrichte ich für einen Meter Hub bei gleichbleibender Geschwindigkeit beide Male 100 Joule Arbeit. Halbe Kraft, doppelter Weg. Auf der Bühne kostet die Reibung zusätzliche Arbeit."],"title":["Weniger Kraft,","welcher Preis?"],"teaser":"Der Griff stößt an die Wand. Warum hängt der Bühnenmond nach dem Umbau einen halben Meter zu tief?","shots":["Die Probe stockt","Der erste Aufstieg","Zwei Seilstücke","Weiße Ringe","Über dem Dach"],"question":"Bewegt sich die lose Rolle einen halben Meter nach oben, wie viel kürzer wird jedes tragende Seilstück?","topic":"Rollen und Arbeit","labTitles":["Rollen und Flaschenzug","Arbeit und Energie"]},
 en:{synopsis:["I add a pulley to the stage moon for rehearsal. Pulling feels much easier, but the handle hits the wall with the moon still half a metre short of the roof ridge.","At our first rehearsal a single pulley was fixed to the beam. The moon weighed 100 newtons. I pulled with 100 newtons over one metre and up it went by one metre. The extra pulley rises with the moon, sharing the load between two lengths of rope at 50 newtons each.","I trace the rope back. When the moon rises half a metre, each length shortens by half a metre. That accounts for my whole metre of rope. I start further left and mark the rope at one-metre intervals. The moon reaches the ridge as the second white ring passes the orange gate.","In this ideal setup, lifting the moon one metre at constant speed takes 100 joules of work either way. Half the force means twice the pulling distance. On a real stage friction adds to the work."],"title":["Less force,","but at what cost?"],"teaser":"The grip hits the wall. Why is the stage moon still half a metre short after a pulley change?","shots":["A stalled rehearsal","First lift","Two strands","Count the rings","At the rooftop"],"question":"If the moving pulley rises half a metre, how much shorter does each supporting strand get?","topic":"Pulleys and work","labTitles":["Pulleys and pulley systems","Work and energy"]}
},{
 id:'043-beam',
 subject:"chemie",
 field:"stoffe",
 duration:"01:15",
 file:"beam-v01-zh.mp4",
 poster:"cinema",
 stills:["0096","0379","0697","0960","1458"],
 at:[0,10,20,30,40],
 labs:[["vSpace CC","T-D05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-D05"],["vSpace ZCode","OP-B01","https://familywangwang.github.io/vSpace_ZCode/#/optik/ausbreitung"]],
 zh:{synopsis:["调舞台灯时，我从侧面拍到的红线只有半截。光要穿过并排的两只盒子，怎么刚进第二只就消失了？","我把灯关了又开。两只盒子后面，白卡上的红点也跟着灭了又亮。既然有光到了终点，我就把盒子对调，灯和相机都留在原位。红线也换了边，一直跟着有三角标记的盒子走。","走近一看，三角盒里装的是稀胶体。分散的小颗粒让一部分红光改变方向，恰好有些光进了侧面的镜头。许多颗粒一起把光路显了出来，这就是丁达尔效应。","圆环盒里是真溶液，散向镜头的光弱得多。回到舞台，我先看白卡上有没有光点，再看侧面有没有亮线。就算光线沿途变弱，侧面看不见的那一段，光也走完了。"],"title":["光束断在了","半路？"],"teaser":"我只拍到了半截红线。换个位置，红线跟着盒子走，尽头的红点还在。","shots":["失踪的半截","开关和白卡","对调密封盒","跟着三角标","转向镜头的光"],"question":"光点还在，为什么从侧面看不见整条光路？","topic":"胶体与丁达尔效应","labTitles":["胶体与丁达尔效应","光的传播"]},
 de:{synopsis:["Beim Einrichten des Bühnenlichts filme ich den roten Strahl von der Seite. Zwei Kästen stehen hintereinander im Licht. Wieso endet die rote Spur schon am zweiten Kasten?","Ich schalte die Lampe aus und wieder ein. Hinter beiden Kästen verschwindet ein roter Punkt auf der weißen Karte und leuchtet wieder auf. Licht kommt also an. Ich vertausche die Kästen und lasse Lampe und Kamera stehen. Die rote Linie wandert mit dem Dreieck auf die andere Seite.","Im Kasten mit dem Dreieck ist ein verdünntes Kolloid. Kleine Teilchen darin lenken einen Teil des Lichts ab. Einiges davon trifft seitlich in mein Objektiv. So machen viele Teilchen zusammen den Weg des Lichts sichtbar. Das ist der Tyndall-Effekt.","Im Kasten mit dem Ring streut eine echte Lösung viel weniger Licht zur Kamera. Zurück auf der Bühne prüfe ich beides getrennt. Der Punkt zeigt mir, dass Licht ankommt. Die Linie zeigt, wo genug davon zur Seite gestreut wird."],"title":["Wo bleibt","der Lichtstrahl?"],"teaser":"Auf der Bühne ist nur ein halber Strahl zu sehen. Nach dem Tausch der Gefäße wandert der rote Strich mit. Der Lichtfleck bleibt.","shots":["Ein halber Strahl","Die weiße Karte","Plätze tauschen","Das Dreieck","Licht zur Kamera"],"question":"Warum sehe ich den Lichtfleck, aber von der Seite nur einen Teil des Lichtwegs?","topic":"Kolloide und Tyndall-Effekt","labTitles":["Kolloide und Tyndall-Effekt","Die Ausbreitung des Lichts"]},
 en:{synopsis:["While setting up the stage lights, I film a red beam from the side. It has two boxes to cross. Why does the bright line seem to stop just as it reaches the second one?","I switch the lamp off and on. A red dot on a white card beyond both boxes disappears and comes back. Some light is getting through. I swap the boxes without moving the lamp or the camera. The line switches sides with the box marked with a triangle.","That box holds a dilute colloid. Tiny particles scattered through it send some of the red light in new directions. A little reaches my camera off to the side. Together the particles reveal the path of the beam. This is the Tyndall effect.","The true solution in the box marked with a ring scatters much less light towards the camera. Back on stage I check two things separately. The spot tells me light arrived. The line tells me where enough light scattered my way."],"title":["A beam that","stops halfway?"],"teaser":"Only half a red line shows up on camera. When I swap the cells the line moves, but the spot on the card stays put.","shots":["Half a beam","A spot on a card","Swap the cells","The triangle","Light turns towards us"],"question":"Why can I see the spot at the end but only part of the path from the side?","topic":"Colloids and the Tyndall effect","labTitles":["Colloids and the Tyndall effect","The propagation of light"]}
},{
 id:'042-slice',
 subject:"mathe",
 field:"koerper",
 duration:"01:15",
 file:"slice-v01-zh.mp4",
 poster:"cinema",
 stills:["0086","0674","0852","1194","1550"],
 at:[0,15,25,35,50],
 labs:[["vSpace CC","G-C05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-C05"],["vSpace CC","V-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=V-C01"]],
 zh:{synopsis:["我要给馆藏的方晶体补一枚截面章。匣子里明明装着正方体，打印机吐出来的印样怎么有六个角？","我怀疑套错了模板。让一片光平行于底面扫过去，印出的确是个正方形。再把光片摆到与一条体对角线垂直，从一个角往里推。先是三角形越长越大，接着三个尖各冒出一条短边。","扫到正中心，我给六个角扣上铜夹。撤掉光片一看，每枚夹子都卡在一条棱的中点。相邻夹子在同一个面上，连起来的六条边一样长。正对截面看，每个内角都是 120 度。","再往前推一点，仍有六条边，长短却变了。我把光片拉回中心，放心收下那枚正六角章。原来方向和位置都得选对。"],"title":["方块里藏着","一枚六角章"],"teaser":"方晶体的扫描台吐出一枚六角章。我沿着一条红棱，追查三个角怎么变成了六个。","shots":["奇怪的印样","从尖角进去","三个新短边","六枚铜夹","再推一点"],"question":"光片正对体对角线，离开中心后，六条边还会一样长吗？","topic":"正方体的截面","labTitles":["正方体的截面","空间直角坐标系中的点"]},
 de:{synopsis:["Ich brauche einen neuen Stempel mit dem Querschnitt unseres Kristalls. In der Schatulle liegt ein Würfel. Wieso kommt aus dem Drucker ein Sechseck?","Vielleicht ist die falsche Vorlage geladen. Ich lasse eine Lichtebene parallel zur Grundfläche durch den Würfel wandern. Ein Quadrat! Jetzt richte ich die Ebene senkrecht zu einer Raumdiagonalen aus und schiebe sie von einer Ecke aus hinein. Ein Dreieck wächst. Dann entsteht an jeder Spitze eine kurze Seite.","In der Mitte halte ich an und setze sechs Messingklammern. Jede sitzt mitten auf einer Würfelkante. Die Strecken zwischen benachbarten Klammern liegen auf je einer Würfelfläche und sind gleich lang. Von vorn sehe ich sechs Innenwinkel von je 120 Grad.","Ein Stück weiter hat der Schnitt immer noch sechs Seiten, aber sie sind unterschiedlich lang. Ich fahre zurück zur Mitte. Richtung und Lage stimmen, und der Stempel mit dem regelmäßigen Sechseck darf in die Schatulle."],"title":["Ein Sechseck","im Würfel"],"teaser":"Der Scanner druckt ein Sechseck für einen Würfel. An einer roten Kante verfolge ich, wie aus drei Ecken sechs werden.","shots":["Der Abdruck","Von der Ecke aus","Drei neue Seiten","Sechs Klammern","Ein Stück weiter"],"question":"Die Ebene steht senkrecht zur Raumdiagonalen. Bleiben die Seiten gleich lang, wenn sie die Mitte verlässt?","topic":"Würfelschnitte","labTitles":["Würfelschnitte","Punkte im räumlichen Koordinatensystem"]},
 en:{synopsis:["I need a new stamp showing a cross section of the museum’s crystal. There’s a cube in the case. Why has the printer given me a shape with six corners?","I suspect a mix-up with the template. A sheet of light parallel to the base gives me a square. I turn it perpendicular to a diagonal joining opposite corners of the cube and slide it in from one corner. A triangle grows. Then a short side appears at each tip.","I stop at the centre and mark the six corners with brass clips. Each clip sits halfway along an edge of the cube. Joining neighbouring clips gives me six equal sides, one on each face. Looking squarely at the cut, I see six interior angles of 120 degrees each.","A little further on, I still have six sides, but their lengths differ. I slide the light back to the centre. With the angle and position just right, the regular hexagon belongs in the case after all."],"title":["A hexagon","inside a cube"],"teaser":"The scanner prints a hexagon for a cube. I follow one red edge to see how three corners turn into six.","shots":["The print","Starting at a corner","Three short sides","Six brass clips","Past the centre"],"question":"Slide the plane along the body diagonal, keeping it perpendicular. Do the six sides stay equal past the centre?","topic":"Cross-sections of a cube","labTitles":["Cross-sections of a cube","Points in a 3D coordinate system"]}
},{
 id:'041-ridges',
 subject:"physik",
 field:"schwingungen",
 duration:"01:14",
 file:"ridges-v01-zh.mp4",
 poster:"cinema",
 stills:["0096","0391","0830","1590","1910"],
 at:[0,10,20,45,60],
 labs:[["vSpace CC","S-D07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D07"],["vSpace CC","S-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-C01"]],
 zh:{synopsis:["我想给一声长音拍张照片。把金砂撒在四边绷紧的方膜上，声音一响，砂粒竟然聚成了一个十字。","我猜金线下方的膜跳得最高。于是沿着同一排标出三个点，把镜头降到和膜面一样高。红点上去时蓝点往下，接着又换了方向。三点有时会排平，可落在金线上的白点从头到尾都没动。","退远一点看，穿过白点的整条线都静止着，这叫节线。起伏大的地方把砂抖开，安静的地方反倒容易留住砂。","我打散十字，换个低一点的音，让膜换一种方式振动。再把两张照片对齐，十字少了一横，竖线却完全重合。拍下这两声长音的，正是膜上一直不动的地方。"],"title":["沙子为什么","排成了十字？"],"teaser":"一声长音把金砂排成十字。要拍下跳得最高的地方，我把镜头降到和膜面一样低。","shots":["长音的照片","跟紧一粒砂","贴着膜面回放","换个低音","叠起两张底片"],"question":"三个点排成直线时，怎么认出哪一个从没动过？","topic":"方膜上的节线","labTitles":["克拉德尼图形与方膜振动","描述振动"]},
 de:{synopsis:["Ich will einen langen Ton fotografieren. Auf eine quadratische Membran, die an allen vier Seiten fest eingespannt ist, streue ich goldenen Sand. Der Ton setzt ein und der Sand bildet ein Kreuz.","Schwingt die Membran unter den goldenen Linien am stärksten? Ich markiere drei Punkte in einer Reihe und filme von der Seite. Rot steigt, Blau sinkt, dann geht es umgekehrt. Manchmal liegen alle drei auf gleicher Höhe. Nur der weiße Punkt auf der Goldspur bleibt die ganze Zeit in Ruhe.","Durch ihn verläuft eine ganze Linie, die stillsteht. Sie heißt Knotenlinie. Wo die Membran stark schwingt, hüpft der Sand weg. An den ruhigen Stellen bleibt er leichter liegen.","Ich verteile den Sand neu und rege mit einem tieferen Ton eine andere Schwingungsform an. Auf dem Leuchttisch fehlt dem zweiten Bild der Querstrich. Die senkrechten Linien decken sich genau. Beide Töne haben die Stellen sichtbar gemacht, die still bleiben."],"title":["Warum bildet der Sand","ein Kreuz?"],"teaser":"Ein langer Ton ordnet den Sand zu einem Kreuz. Wo hüpfen die Körner am höchsten? Ich senke die Kamera bis zur Membran.","shots":["Ein Foto vom Ton","Ein einzelnes Korn","In Zeitlupe von der Seite","Ein tieferer Ton","Zwei Negative"],"question":"Woran erkennt man beim Nulldurchgang den Punkt, der immer in Ruhe bleibt?","topic":"Knotenlinien einer Membran","labTitles":["Chladni-Figuren","Schwingungen beschreiben"]},
 en:{synopsis:["I want to take a photograph of a sustained note. I sprinkle gold sand on a square membrane held tight along all four edges. As the note sounds, the grains gather into a cross.","I guess the membrane jumps highest under the gold lines. I mark three points in a row and bring the camera down to their level. Red rises as blue falls, then they swap. All three line up for an instant. Only the white point on the gold line stays still throughout.","I pull back and see a whole line through the white point that never moves. It’s called a nodal line. Strong vibrations shake grains away, so the quiet spots are where the sand tends to stay.","I scatter the sand again and use a lower note to set up a different vibration pattern. When I line up the photos, the crossbar is gone but the vertical lines match exactly. The still parts of the membrane have given me a picture of each note."],"title":["Why does sand","form a cross?"],"teaser":"A sustained note draws a cross in gold sand. To find the biggest bounce, I lower the camera to the edge of the membrane.","shots":["A photo of a note","One grain","The side view","A lower note","Two negatives"],"question":"When all three dots line up, how can you tell which one never moves?","topic":"Nodal lines on a membrane","labTitles":["Chladni figures","Describing oscillations"]}
},{
 id:'040-blue',
 subject:"chemie",
 field:"stoffe",
 duration:"01:17",
 file:"blue-v01-zh.mp4",
 poster:"cinema",
 stills:["0087","0510","1011","1200","1890"],
 at:[0,10,31,37,48],
 labs:[["vSpace CC","T-C03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C03"],["vSpace CC","R-C05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-C05"]],
 zh:{synopsis:["水幕演出快开场了，舞台上的海却从中间分成了一深一浅两块蓝。右边的染料已经用完，接缝还能消掉吗？","回到配色台，右边只剩半份原液。我加透明溶剂把体积补到两倍，浓度也就减了一半。两盒液面一样高，背光各穿过一厘米，右边明显浅些。","我盯着银三角，只把右盒转了个方向。两块蓝竟然接上了。从上方看，光现在要在稀溶液里走两厘米。单看同一种绿光，每一百份走完第一厘米还剩约四十三份，再走一厘米，就只剩约十八份。","这恰好和穿过一厘米原液一样。把盒子转回去，色缝又出现了。开场前，我把长边对准光路，靠多走的那一厘米，拼出了一整片海。"],"title":["稀了一半，","怎么还是一样蓝？"],"teaser":"同一张海报的两半蓝得不一样。我把右边的色盒转了个直角，海面上的接缝消失了。","shots":["两种蓝","补到两倍体积","只转右盒","海面合上了","比较透过的绿光"],"question":"稀释到一半后，光走多远才能得到原来的吸光度？","topic":"浓度与光程","labTitles":["朗伯–比尔定律","浓度与稀释"]},
 de:{synopsis:["Gleich beginnt die Vorstellung. Mitten durch das Meer auf der Bühne läuft eine Kante zwischen zwei Blautönen. Wie bekomme ich sie weg? Für die rechte Seite ist kein Farbstoff mehr übrig.","Am Mischtisch hatte ich rechts nur eine halbe Portion. Mit klarem Lösungsmittel habe ich das Volumen verdoppelt und damit die Konzentration halbiert. Die Flüssigkeit steht in beiden Kästen gleich hoch. Bei einem Zentimeter Lichtweg wirkt die rechte Seite heller.","Ich drehe nur den Kasten mit dem silbernen Dreieck. Die Kante verschwindet. Von oben sehe ich den längeren Weg. Von hundert Teilen eines bestimmten grünen Lichts bleiben nach dem ersten Zentimeter etwa 43 übrig. Nach dem zweiten sind es noch rund 18.","Genau so viel lässt die ursprüngliche Lösung auf einem Zentimeter durch. Drehe ich zurück, ist die Kante wieder da. Zur Vorstellung richte ich die lange Seite am Lichtstrahl aus. Ein Zentimeter mehr macht aus den beiden Hälften ein Meer."],"title":["Halb so konzentriert,","genauso blau?"],"teaser":"Die beiden Hälften des Meeres haben verschiedene Blautöne. Eine Vierteldrehung der rechten Küvette lässt die Trennlinie verschwinden.","shots":["Zwei Blautöne","Doppeltes Volumen","Nur rechts drehen","Ein Meer","Grünes Licht messen"],"question":"Wie weit muss das Licht bei halber Konzentration für dieselbe Absorbanz laufen?","topic":"Konzentration und Lichtweg","labTitles":["Lambert-Beer-Gesetz","Konzentration und Verdünnen"]},
 en:{synopsis:["The show is about to start, and a sharp change of blue splits the sea down the middle of the stage. How can I hide the join when I’ve used up all the dye on the right?","At the mixing table I had only half a portion left for the right side. I doubled its volume with clear solvent, halving the concentration. The liquid reaches the same height in both boxes. With light travelling one centimetre through each, the right side looks paler.","I turn just the box with the silver triangle. The join disappears. From above I can see that light now travels two centimetres through the dilute solution. For one shade of green, about 43 out of every 100 parts of light get through the first centimetre. About 18 make it through both.","That matches one centimetre of the original solution. I turn the box back and the seam returns. For the show I line up the long side with the light. That extra centimetre gives me one continuous sea."],"title":["Half as concentrated,","just as blue?"],"teaser":"The sea on a stage poster has two shades of blue. One quarter turn of the right cell makes the seam disappear.","shots":["Two blues","Twice the volume","Turn the right cell","One sea","Measuring green light"],"question":"At half the concentration, how long must the light path be for the same absorbance?","topic":"Concentration and path length","labTitles":["The Beer–Lambert law","Concentration and dilution"]}
},{
 id:'039-stars',
 subject:"mathe",
 field:"figuren",
 duration:"01:16",
 file:"stars-v01-zh.mp4",
 poster:"cinema",
 stills:["0090","0560","1011","1401","2040"],
 at:[0,10,20,36,65],
 labs:[["vSpace CC","V-D12","https://familywangwang.github.io/vSpace_CC/lesson.html?id=V-D12"],["vSpace CC","U-C03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-C03"],["vSpace CC","U-D02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-D02"]],
 zh:{synopsis:["朋友在天文馆拍到三颗星排成一条直线。我就坐在同一排，怎么拍，金色那颗总是偏出去一点。","我往左挪了一座，又挪了一座。每次金灯连闪两下，我都能认出它来。照片里三颗星都往右跑，偏偏这颗跑得最远。抬高视角才看清，三盏灯一盏也没动。","从中座往前量，金灯只有两米远，另两盏却在六米和八米处。镜头朝向不变，横移同样的距离，最近那盏在画面上挪得最远，足足是最远那盏的四倍。","这就是视差。展厅用近处的灯把它放大了。我翻过票根，背面的星标正好指着中座。回到那里，等金灯又闪了两下，三道视线在照片上留下的点终于排成了一线。"],"title":["星座的","最佳座位"],"teaser":"朋友拍下的三颗星排成一线。我坐到隔壁，金色那颗偏偏跑了出去。","shots":["一张照片","挪一个座位","展厅上空","视线穿过取景面","等一次双闪"],"question":"如果三盏灯排成斜线，离取景平面一样远，平移相机会怎样？","topic":"中心投影与视差","labTitles":["中心投影与灯影","星座其实是立体的","恒星视差"]},
 de:{synopsis:["Auf einem Foto aus dem Planetarium stehen drei Sterne genau in einer Reihe. Ich sitze in derselben Sitzreihe, aber auf meinen Bildern tanzt der goldene Stern aus der Reihe.","Ich rücke zweimal um einen Platz nach links. Am Doppelblinken erkenne ich die goldene Lampe sofort. Im Bild wandern alle drei nach rechts, die goldene am weitesten. Von oben sehe ich, dass jede Lampe an ihrem Platz geblieben ist.","Vom mittleren Sitz aus sind es nach vorn zwei Meter bis zur goldenen Lampe, sechs und acht zu den anderen. Wenn ich die Kamera seitlich verschiebe, ohne sie zu drehen, wandert der nächste Lichtpunkt im Bild viermal so weit wie der fernste.","Das ist Parallaxe. Die nahen Lampen machen sie besonders deutlich. Auf der Rückseite meiner Karte markiert ein Stern den mittleren Sitz. Dort warte ich auf das doppelte Blinken. Endlich liegen alle drei Punkte auf einer Geraden."],"title":["Der beste Platz","für drei Sterne"],"teaser":"Auf dem Foto liegen drei Sterne auf einer Linie. Vom Nachbarsitz aus tanzt der goldene aus der Reihe.","shots":["Ein Foto","Ein Platz weiter","Blick von oben","Die Bildebene","Zweimal blinken"],"question":"Was passiert beim Platzwechsel, wenn alle drei Lampen gleich weit von der Bildebene entfernt sind?","topic":"Zentralprojektion und Parallaxe","labTitles":["Zentralprojektion","Sternbilder sind räumlich","Die Sternparallaxe"]},
 en:{synopsis:["A friend took a picture of three stars in a perfect line at the planetarium. I’m sitting in the same row, but in every shot I take, the gold star is just out of line.","I move one seat to the left, then another. I can pick out the gold light by its double flash. All three stars slide to the right in my photos, and the gold one travels furthest. From above I can see that the lights haven’t moved at all.","The gold light is just two metres forward of the middle seat. The others are six and eight metres ahead. When I move sideways without turning the camera, the nearest point shifts four times as far across the picture as the furthest one.","That shift is called parallax. The nearby lights make it easy to see. I turn my ticket over. A star marks the middle seat. Back there, I wait for the double flash and catch all three points in a straight line."],"title":["The best seat","for three stars"],"teaser":"Three stars line up in a photo. One seat over, the gold one slips out of line.","shots":["A photograph","One seat over","Above the hall","The image plane","Two flashes"],"question":"What if all three lamps are the same distance from the image plane when you move sideways?","topic":"Central projection and parallax","labTitles":["Central projection","Constellations in 3D","Stellar parallax"]}
},{
 id:'038-third',
 subject:"physik",
 field:"optik",
 duration:"01:14",
 file:"third-v01-zh.mp4",
 poster:"cinema",
 stills:["0090","0657","0795","1470","1896"],
 at:[0,10,20,30,58],
 labs:[["vSpace CC","O-D05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-D05"],["vSpace ZCode","AN-D06","https://familywangwang.github.io/vSpace_ZCode/#/analysis/vektoren-skalarprodukt"]],
 zh:{synopsis:["展厅就要开幕，灯牌上的“开”字却黑了。电源指示灯还亮着，我又拿来一片金色偏振片，想试试能不能救场。","原来两片偏振片的透振轴一横一竖。金色片斜着放在最外面，灯牌依然黑着。我保持斜线的角度，把它提起来，移到那两片中间。“开”字竟然亮了。","我把光的振动方向画成箭头。过了第一片，箭头只剩水平方向，直接往竖线上投，长度是零。有了中间的斜片，水平箭头能在斜线上留下一段。这一段再往竖线上投，也有了长度。","我只转中间片。转平或转直，字都熄了。开幕前我把它拨回 45 度。在这套理想模型里，普通背光经过这三片，每次光强都减半，最后还剩八分之一，刚好能看清那个字。"],"title":["多挡一层，","灯却亮了"],"teaser":"灯牌黑了。金色片放在最外面，什么也没变。挪到两片中间，一个字亮了起来。","shots":["开幕前的黑灯","加在最外面","移到中间","两次投影","只转金色片"],"question":"固定两端的偏振片，怎样只靠中间那片让字重新变暗？","topic":"偏振与投影","labTitles":["偏振","空间向量与数量积"]},
 de:{synopsis:["Gleich öffnet die Ausstellung, doch das Zeichen für „offen“ bleibt dunkel. Die Betriebsleuchte brennt. Ich hole noch einen goldenen Polarisationsfilter.","Die Achse des ersten Filters liegt waagerecht, die des zweiten senkrecht. Ich setze den goldenen Filter schräg ganz außen ein. Alles bleibt dunkel. Ohne ihn zu drehen, hebe ich ihn heraus und schiebe ihn zwischen die beiden anderen. Das Zeichen leuchtet auf.","Ich zeichne die Schwingung als Pfeil. Nach dem ersten Filter ist er waagerecht. Seine Projektion auf die Senkrechte hat die Länge null. Auf der schrägen Achse bleibt aber ein Stück übrig. Dieser schräge Pfeil hat wiederum eine senkrechte Komponente.","Ich drehe nur den mittleren Filter. Waagerecht wie senkrecht erlischt das Zeichen. Zur Eröffnung stelle ich ihn auf 45 Grad zurück. Im idealen Modell halbiert sich bei dieser Stellung die Intensität des anfangs unpolarisierten Lichts an jedem Filter. Ein Achtel kommt durch."],"title":["Ein Filter mehr,","und es wird hell"],"teaser":"Das Schild bleibt dunkel. Erst als ich den goldenen Filter zwischen die beiden anderen schiebe, leuchtet das Zeichen auf.","shots":["Vor der Eröffnung","Außen am Schild","Zwischen die Filter","Zwei Projektionen","Nur den goldenen drehen"],"question":"Wie lässt sich das Licht allein mit dem mittleren Filter wieder ausblenden?","topic":"Polarisation und Projektion","labTitles":["Polarisation","Vektoren und Skalarprodukt"]},
 en:{synopsis:["The exhibition is about to open, but the character for “open” on my sign has gone dark. The power indicator is still on. I fetch a third polarising filter, the gold one.","The first two filters have horizontal and vertical axes. I put the gold filter at an angle on the outside. Still dark. Without turning it, I lift it out and slide it between the other two. The sign lights up.","I draw an arrow for the light’s electric field. After the first filter the arrow is horizontal. Project it straight onto a vertical line and it has zero length. Project it onto a sloping line first and a shorter arrow remains. That sloping arrow has a vertical component too.","I turn just the middle filter. Horizontal or vertical, it blacks out the sign. I set it back to 45 degrees for opening time. In this ideal model with unpolarised backlighting, each filter now halves the intensity. One eighth of the original light gets through."],"title":["One more filter,","and the sign lights up"],"teaser":"A third filter makes no difference out front. Slide it between the other two and a glowing character appears.","shots":["Before opening night","Out in front","Between the filters","Two projections","Turn the gold filter"],"question":"Can you make the sign go dark again by turning just the middle filter?","topic":"Polarization and projection","labTitles":["Polarization","Vectors and the dot product"]}
},{
 id:'037-zinc',
 subject:"chemie",
 field:"elektrochemie",
 duration:"01:26",
 file:"zinc-v01-zh.mp4",
 poster:"cinema",
 stills:["0095","0472","1161","1584","2281"],
 at:[0,11,21,41,69],
 labs:[["vSpace ZCode","CE-D03","https://familywangwang.github.io/vSpace_ZCode/#/elektrochemie/korrosion"],["vSpace CC","Z-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=Z-C02"],["vSpace CC","Z-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=Z-C01"]],
 zh:{synopsis:["巡检到码头七号桩，我把上次的照片对准螺栓上的红标。钢桩的刻号还清清楚楚，旁边那块金属却瘦了一大圈。","倒回记录，原来少的是锌。我做了两组模型，水里都有盐和溶解的氧。一组让锌和钢用金属接通，另一组在接头间隔一片绝缘垫。过了一段时间，接通那组锌耗得更多，钢上的锈斑反倒长得慢。","放大接头，在这里锌比铁更容易交出电子。锌原子失去电子，变成锌离子进入水中。电子沿金属接头到达钢的表面，溶解的氧在那里接收电子，与水一起生成氢氧根离子。","回到七号桩，我圈出该补换的锌块。它作为牺牲阳极，靠自身消耗减慢钢的腐蚀。锌会用掉，隔着绝缘垫放在旁边，也接不通那条电子走的路。"],"title":["码头上那块","失踪的金属"],"teaser":"对准同一颗螺栓，旧照片里的一整块锌只剩薄边。为什么紧挨着的钢桩还看得清刻号？","shots":["潜灯扫过七号桩","倒放旧记录","只差一片垫片","沿金属追电子","圈出要换的锌"],"question":"在锌与钢之间垫一片绝缘材料，还能靠这块锌保护钢吗？","topic":"腐蚀与牺牲阳极","labTitles":["腐蚀与防腐","金属的氧化还原顺序","氧化还原反应：电子的转移"]},
 de:{synopsis:["Am siebten Stahlpfahl im Hafen lege ich mein letztes Foto an der roten Markierung auf dem Bolzen an. Die Nummer ist noch gut lesbar, aber das Metallstück daneben ist viel dünner geworden.","Es ist Zink. In zwei Modellen enthält das Wasser Salz und gelösten Sauerstoff. Einmal verbindet Metall das Zink mit dem Stahl, einmal trennt sie eine isolierende Scheibe. Mit leitender Verbindung schwindet mehr Zink, während die Rostflecken am Stahl langsamer wachsen.","Hier gibt Zink leichter Elektronen ab als Eisen. Zinkatome gehen als Ionen ins Wasser. Die Elektronen gelangen durch die Metallverbindung zur Stahloberfläche. Dort nimmt gelöster Sauerstoff sie auf und reagiert mit Wasser zu Hydroxidionen.","Zurück am Pfahl markiere ich den Zinkblock zum Austausch. Als Opferanode verbraucht sich das Zink und bremst so die Korrosion des Stahls. Der Vorrat hält nicht ewig. Eine isolierende Scheibe würde den Weg der Elektronen unterbrechen."],"title":["Das verschwundene","Metall am Kai"],"teaser":"Am selben Bolzen hängt nur noch ein schmaler Rest Zink. Warum ist die Nummer am Stahlpfahl noch so gut zu lesen?","shots":["Tauchgang zu K7","Im Rücklauf","Eine Trennschicht","Weg der Elektronen","Zink markieren"],"question":"Kann das Zink den Stahl auch schützen, wenn die Metallverbindung unterbrochen ist?","topic":"Korrosion und Opferanode","labTitles":["Korrosion und Korrosionsschutz","Die Redoxreihe der Metalle","Redoxreaktionen: Elektronen wandern"]},
 en:{synopsis:["At piling seven on the pier I line up my last inspection photo with the red mark on a bolt. The number on the steel piling is still clear, but the metal block beside it has shrunk.","It’s zinc. I set up two models in water containing salt and dissolved oxygen. One has a metal connection between zinc and steel. In the other an insulating washer separates them. With the connection in place, more zinc disappears but the rust patches on the steel grow more slowly.","Here zinc gives up electrons more readily than iron. Zinc atoms enter the water as ions. The electrons travel along the metal connection to the steel surface. There dissolved oxygen takes them up and reacts with water to form hydroxide ions.","Back at the piling I mark the zinc block for replacement. As a sacrificial anode it slows corrosion of the steel by being used up itself. The zinc won’t last forever. Putting it nearby with an insulating washer in the way would break the path for electrons."],"title":["The missing metal","at the pier"],"teaser":"The bolt is still there, but the zinc block is almost gone. How come the number on the steel piling is still easy to read?","shots":["Diving to K7","Old footage","One insulating pad","Tracing electrons","Marking the zinc"],"question":"Can the zinc still protect the steel if a pad interrupts their electrical connection?","topic":"Corrosion and sacrificial anodes","labTitles":["Corrosion and protection","The redox series of metals","Redox reactions and electron transfer"]}
},{
 id:'036-median',
 subject:"mathe",
 field:"stochastik",
 duration:"01:18",
 file:"median-v01-zh.mp4",
 poster:"cinema",
 stills:["0191","0386","0919","1263","1791"],
 at:[0,9,23,36,55],
 labs:[["vSpace CC","P-B07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-B07"],["vSpace ZCode","ME-B09","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/hebelgesetz"]],
 zh:{synopsis:["五台机器导出同一条片，我的三号机用时正好等于平均值。我只改了五号机的一条记录，三号怎么就亮起了领先的灯？","我核对计时纸。五号明明用了 26 秒，却被记成了 16 秒。三号没重跑，还是 14 秒。为了找出动了的那条线，我拿来五枚一样重的盘，按原来的用时摆上尺子。支点放在 14，尺子正好平衡。","只把五号从 16 推到 26，尺子右端就沉了下去。支点也得往右挪。多出的十秒摊给五台，平均用时增加两秒，新的平衡点在 16。","三号现在比平均用时少两秒。可从快到慢排，它前后依旧各有两台，中位数还是 14 秒。灯亮了，三号仍排第三。"],"title":["没快一秒，","怎么就领先了？"],"teaser":"三号机仍用 14 秒，却亮起了快于平均的灯。剪辑师从一张计时纸上找到了线索。","shots":["三号机的用时","错记的数字","五枚等重盘","推远五号盘","谁在正中间"],"question":"如果五号机再多用 5 秒，这组的平均用时和中位数各会怎样？","topic":"平均数与中位数","labTitles":["跷跷板上的平均数和中位数","杠杆原理"]},
 de:{synopsis:["Fünf Rechner exportieren denselben Film. Mein Rechner Nummer drei liegt genau im Durchschnitt. Ich korrigiere nur die Zeit von Nummer fünf. Warum leuchtet jetzt bei Nummer drei das Signal für einen Vorsprung?","Auf dem Zeitstreifen stehen 26 Sekunden für Nummer fünf. Eingetragen waren 16. Nummer drei hat weiterhin 14 Sekunden gebraucht. Ich lege fünf gleich schwere Scheiben bei den ursprünglich erfassten Zeiten auf ein Lineal. Bei 14 liegt es im Gleichgewicht.","Ich schiebe nur Nummer fünf von 16 auf 26. Das rechte Ende sinkt. Auch der Auflagepunkt muss nach rechts. Zehn Sekunden mehr, verteilt auf fünf Rechner, erhöhen den Mittelwert um zwei Sekunden. Bei 16 ist das Lineal wieder waagerecht.","Nummer drei ist jetzt zwei Sekunden schneller als der Durchschnitt. In der Rangliste stehen immer noch zwei Rechner davor und zwei dahinter. Der Median bleibt bei 14 Sekunden und mein Rechner auf Platz drei."],"title":["Plötzlich schneller","als der Schnitt?"],"teaser":"Rechner 3 braucht immer noch 14 Sekunden. Warum ist er jetzt schneller als der Durchschnitt? Der Ausdruck liefert den ersten Hinweis.","shots":["Rechner drei","Ein Tippfehler","Fünf Laufwerke","Mehr Abstand","Die Mitte"],"question":"Was passiert mit Mittelwert und Median, wenn Rechner 5 weitere fünf Sekunden braucht?","topic":"Mittelwert und Median","labTitles":["Mittelwert und Median auf der Wippe","Das Hebelgesetz"]},
 en:{synopsis:["Five computers export the same film. Mine, number three, takes exactly the average time. I correct one entry for number five. Why does the light on my machine now say it’s ahead?","The original timing slip says 26 seconds for number five. Someone entered 16. Number three still took 14 seconds. I put five equal weights on a ruler at the times originally recorded. The ruler balances at 14.","I slide just the fifth weight from 16 to 26. The right end dips, so I move the support to the right too. Ten extra seconds spread over five machines add two seconds to the mean. The ruler balances again at 16.","Number three now takes two seconds less than the average. But line the computers up from fastest to slowest and there are still two on either side of mine. The median stays at 14 seconds. The light has changed and I’m still in third place."],"title":["Suddenly faster","than average?"],"teaser":"Computer 3 still takes 14 seconds. Why is it suddenly faster than average? The editor finds a clue on a printout.","shots":["Computer 3","The typo","Five equal weights","A longer arm","The middle time"],"question":"If computer 5 takes another five seconds, how do the mean and median change?","topic":"Mean and median","labTitles":["Mean and median on a seesaw","The law of the lever"]}
},{
 id:'035-blackout',
 subject:"physik",
 field:"elektrizitaet",
 duration:"01:18",
 file:"blackout-v01-zh.mp4",
 poster:"cinema",
 stills:["0120","0296","0816","1288","2107"],
 at:[0,9,21,35,54],
 labs:[["vSpace CC","E-B03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-B03"],["vSpace ZCode","EM-B03","https://familywangwang.github.io/vSpace_ZCode/#/elektrizitaet/stromstaerke"]],
 zh:{synopsis:["拍夜车进站的镜头，车头一到红框下方，我就得熄掉中间那扇窗的灯。开关一按，整排窗户却全黑了。","我怀疑中间那颗灯坏了。换一颗再拍，三扇窗都能亮，也还是一起灭。沿着红框的缺口翻到布景背面，我才看清，电流要依次经过三盏灯才能回到电源。三盏灯串联，哪里断开，唯一的路都走不通。","我先断电，给三盏灯各留一条独立的路，把开关留在中灯这一路。改成并联后，每盏灯两端都是 6 伏，每路电流 0.50 安，合起来 1.50 安。","第三次开拍，车头到了。我断开中间那一路，总电流降到 1 安，左右两路依然畅通。汽笛响过，只有红框里那扇窗暗了下来。"],"title":["只许熄","一盏灯"],"teaser":"夜车进站，只该熄掉红框里的灯。换了一颗新灯，怎么还是整排都黑了？","shots":["夜车进站","换一颗灯","追到背面","重接三条路","只断中间"],"question":"把开关移到三路分开之前，按下去会有几盏灯熄灭？","topic":"串联与并联","labTitles":["串联与并联","电流"]},
 de:{synopsis:["Sobald die Lok des Nachtzugs unter dem roten Rahmen ankommt, soll ich am Filmset das Licht im mittleren Fenster ausschalten. Ein Klick und die ganze Reihe ist dunkel.","Vielleicht ist die mittlere Lampe kaputt. Ich tausche sie aus. Wieder leuchten alle drei und gehen zusammen aus. An der Kerbe im Rahmen erkenne ich das Fenster von hinten. Der Strom hat nur einen Weg durch alle drei Lampen zurück zur Quelle. In dieser Reihenschaltung unterbricht der Schalter den ganzen Stromkreis.","Ich trenne die Stromversorgung und gebe jeder Lampe einen eigenen Zweig. Der Schalter bleibt im mittleren. In der Parallelschaltung liegen an jeder Lampe sechs Volt an. Pro Zweig fließen 0,50 Ampere, zusammen 1,50.","Dritter Versuch. Die Lok erreicht den Rahmen. Ich öffne den mittleren Zweig. Der Gesamtstrom sinkt auf ein Ampere, links und rechts fließt der Strom weiter. Als die Lok pfeift, wird nur das Fenster im roten Rahmen dunkel."],"title":["Nur ein Licht","soll ausgehen"],"teaser":"Der Nachtzug fährt ein. Nur das rote Fenster soll dunkel werden. Warum geht trotz neuer Lampe die ganze Reihe aus?","shots":["Der Nachtzug","Lampentausch","Die Rückseite","Drei Wege","Nur die Mitte"],"question":"Welche Lampen gehen aus, wenn der Schalter vor der Verzweigung sitzt?","topic":"Reihe und Parallelschaltung","labTitles":["Reihen- und Parallelschaltung","Die Stromstärke"]},
 en:{synopsis:["As the night train pulls in on our miniature set, I have to switch off the middle window just as the engine reaches the red frame. One click and the whole row goes dark.","Maybe the middle bulb is faulty. I replace it and try again. All three light up and all three go out. A notch in the frame helps me find the window from behind. There’s just one path back to the power supply, through all three lamps in series. Opening the switch breaks that path for all of them.","With the power off, I give each lamp its own branch and leave the switch in the middle one. In parallel each lamp gets six volts. Each branch carries 0.50 amps, adding up to 1.50 amps.","Take three. The engine reaches the frame. I open the middle branch and the total falls to one amp. Current still flows on either side. As the whistle sounds, only the window in the red frame goes dark."],"title":["Just one light","should go out"],"teaser":"The night train pulls in. Only the red window should go dark. Why does the whole row go out even after a bulb swap?","shots":["The night train","A new bulb","Behind the set","Three paths","The middle switch"],"question":"How many lights go out if the switch sits before the wires branch?","topic":"Series and parallel circuits","labTitles":["Series and parallel circuits","Electric current"]}
},{
 id:'034-lines',
 subject:"chemie",
 field:"stoffe",
 duration:"01:16",
 file:"lines-v01-zh.mp4",
 poster:"cinema",
 stills:["0080","0550","0744","1466","1875"],
 at:[0,9,24,42,56],
 labs:[["vSpace ZCode","OP-B12","https://familywangwang.github.io/vSpace_ZCode/#/optik/farben"],["vSpace CC","T-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C02"]],
 zh:{synopsis:["给老站台复原夜景，原来的低压钠灯和一盏替身弄混了。隔着雨窗看，两团倒影一样黄，该把哪盏装回去？","替身用红光和绿光调出了黄。我记住灯上的铆钉，左圆右方。先让圆钉灯的光穿过分光仪的狭缝。按波长分开一看，果然有一绿一红两处亮峰。","刻度不动，换方钉灯。亮光挤在一小段黄色里。我找出档案里的钠光谱，把刻度对齐，约 589 纳米处正好重合。钠在这里有两条挨得很近的黄线，这台仪器分不开，看上去只有一条。","我关掉替身的红光，圆钉灯只剩下绿光，方钉灯一点没变。两盏灯看起来同样黄，光的组成却不同。方钉灯回到了老站台。"],"title":["两盏黄灯，","哪盏藏着钠？"],"teaser":"老站台的钠灯和红绿混光的替身弄混了。只看黄色，你分得清吗？","shots":["雨窗后的两盏灯","认准铆钉","同一把波长尺","对齐钠参考","关掉红路"],"question":"如果关掉替身的红光，哪个峰会消失？原灯的记录会变吗？","topic":"混光与钠的特征光谱","labTitles":["颜色与光谱","焰色反应与线状光谱"]},
 en:{synopsis:["I’m restoring an old station platform at night. The original low-pressure sodium lamp has got mixed up with a stand-in. Through the rain-streaked window both reflections look equally yellow. Which lamp belongs here?","The stand-in mixes red and green light. I note the rivets, round on the left and square on the right. First I aim the spectrometer at the round one. Sorted by wavelength, the light shows two peaks, one green and one red.","I keep the scale fixed and try the square one. The light clusters in a narrow strip of yellow. I line it up with the archived sodium spectrum. The peak matches at about 589 nanometres. Sodium has two yellow lines so close together here that this instrument shows them as one.","I switch off the red light in the stand-in. The round one turns green and the square one stays yellow. The same colour can come from different mixes of wavelengths. The lamp with the square rivet goes back on the platform."],"title":["Two yellow lamps,","which has sodium?"],"teaser":"A sodium lamp and its red-green stand-in look alike. Which one belongs on the old platform?","shots":["Two lamps in the rain","Watch the rivets","One wavelength scale","Match the sodium peak","Switch off red"],"question":"Which peak disappears when you turn off the red channel? What happens to the original lamp?","topic":"Light mixing and the sodium spectrum","labTitles":["Colours and spectra","Flame tests and line spectra"]},
 de:{synopsis:["Für die alte Bahnsteigbeleuchtung suche ich die ursprüngliche Natriumdampf-Niederdrucklampe. Sie wurde mit einer Nachbildung vertauscht. Durch die regennasse Scheibe sehen beide Spiegelbilder gleich gelb aus.","Die Nachbildung mischt rotes und grünes Licht. Ich merke mir die Nieten, links rund und rechts eckig. Zuerst fällt das Licht der linken Lampe durch den Spalt des Spektrometers. Nach Wellenlängen getrennt zeigt es zwei Spitzen, eine grüne und eine rote.","Bei gleicher Skala prüfe ich die Lampe mit der eckigen Niete. Ein schmaler gelber Streifen trifft bei etwa 589 Nanometern genau auf die Markierung im archivierten Natriumspektrum. Die beiden gelben Natriumlinien liegen so dicht beieinander, dass dieses Gerät sie als eine zeigt.","Ich schalte das rote Licht der Nachbildung aus. Links bleibt Grün, rechts ändert sich nichts. Derselbe gelbe Farbeindruck kann ganz unterschiedlich entstehen. Die Lampe mit der eckigen Niete kommt zurück auf den Bahnsteig."],"title":["Zwei gelbe Lampen,","wo ist Natrium?"],"teaser":"Eine Natriumlampe und ihr rot-grünes Double leuchten fast gleich. Welche gehört auf den alten Bahnsteig?","shots":["Zwei Lampen im Regen","Die Nieten","Eine gemeinsame Skala","Natrium als Referenz","Rot ausschalten"],"question":"Welcher Peak verschwindet ohne den roten Kanal? Ändert sich das Spektrum der Originallampe?","topic":"Lichtmischung und Natriumspektrum","labTitles":["Farben und Spektren","Flammenfärbung und Linienspektren"]}
},{
 id:'033-wheel',
 subject:"mathe",
 field:"funktionen",
 duration:"01:16",
 file:"wheel-v01-zh.mp4",
 poster:"cinema",
 stills:["0184","0434","0852","1515","1897"],
 at:[0,13,22,44,59],
 labs:[["vSpace CC","F-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=F-C01"],["vSpace ZCode","AN-D02","https://familywangwang.github.io/vSpace_ZCode/#/analysis/ableitungsfunktion"]],
 zh:{synopsis:["我想把一盏升起的纸灯笼接成摩天轮上的灯。剪接那一帧，两盏灯都正好挨着屋顶的亮线。怎么一放，灯就掉头往下了？","我把两张候选画面并排放大。灯下一模一样的缺角星告诉我，拍到的是同一个座舱。把镜头拉远，跟着它转一圈，原来它和屋顶齐平了两次。","一次从线下升上来，另一次已经过了最高点，从线上落下来。单看那一刻的高度，根本分不清。回到剪辑台，我把两段各往回退了两帧。A 的灯刚才还在线下，B 的灯却在线上方。","我接上 A，灯笼的上升动作顺着座舱延续下去。要让动作接得上，除了这一帧的位置，还得看前后几帧的高度往哪个方向变。"],"title":["照片拍对了，","方向却反了"],"teaser":"让纸灯笼接上摩天轮的灯。两张照片都对齐了屋顶，为什么只有一张能用？","shots":["灯笼突然掉头","两张同高截图","追踪缺角星","退两帧找线索","重剪上升镜头"],"question":"把亮线升到最高点，轮子一圈还能拍到两张方向不同的照片吗？","topic":"圆周高度与变化方向","labTitles":["摩天轮与正弦函数","导函数与局部斜率"]},
 en:{synopsis:["I want a rising paper lantern to turn into a light on a Ferris wheel. Both lights meet the roofline exactly at the cut. Why does the light suddenly start falling?","I enlarge the two candidate shots. A star with a chipped point tells me I’m looking at the same cabin in both. I pull back and follow it for a full turn. It reaches the height of the roof twice.","The first time it rises to the line from below. The next time it has passed the top and comes down from above. Height alone can’t tell me which shot to use. Back at the editing desk I step back two frames in each clip. In A the light was below the line. In B it was above.","I cut to A. The cabin carries the lantern’s upward motion smoothly on. To match the movement I need both the height at the cut and the way that height changes from one frame to the next."],"title":["Right frame,","wrong direction"],"teaser":"A paper lantern rises into a Ferris wheel light. Two frames line up with the roof. Which one fits the cut?","shots":["An abrupt turn","Two matching stills","Follow the star","Back two frames","Try the cut again"],"question":"If the line touches the very top, can one turn still give you two different directions there?","topic":"Height and direction of change","labTitles":["Ferris wheel and the sine function","The derivative and local slope"]},
 de:{synopsis:["Eine aufsteigende Papierlaterne soll im Film zum Licht einer Riesenradgondel werden. Beim Schnitt liegen beide Lichter genau auf der Dachlinie. Warum geht es plötzlich abwärts?","Ich vergrößere die beiden Aufnahmen, die zur Wahl stehen. Der Stern mit der abgebrochenen Spitze verrät mir, dass es dieselbe Gondel ist. In der Totalen folge ich ihr eine Runde lang. Zweimal erreicht sie die Höhe des Dachs.","Einmal steigt sie von unten zur Linie auf. Beim zweiten Mal hat sie den höchsten Punkt schon hinter sich und kommt von oben. Ein Standbild auf Dachhöhe verrät mir die Richtung nicht. Ich gehe in beiden Aufnahmen zwei Bilder zurück. Bei A liegt das Licht noch unter der Linie, bei B darüber.","Ich schneide auf A. Jetzt setzt die Gondel den Aufstieg der Laterne fort. Für einen fließenden Übergang brauche ich die Höhe im Moment des Schnitts und die Richtung, in der sie sich in den benachbarten Bildern ändert."],"title":["Richtiges Bild,","falsche Richtung"],"teaser":"Eine Papierlaterne soll in ein Riesenradlicht übergehen. Zwei Bilder passen zur Dachkante. Welches passt zum Schnitt?","shots":["Ein Richtungswechsel","Auf gleicher Höhe","Dem Stern folgen","Zwei Bilder zurück","Der neue Schnitt"],"question":"Gibt es am höchsten Punkt noch zwei Aufnahmen mit verschiedenen Bewegungsrichtungen pro Runde?","topic":"Höhe und Änderungsrichtung","labTitles":["Riesenrad und Sinusfunktion","Ableitungsfunktion und lokale Steigung"]}
},{
 id:'032-thaw',
 subject:"physik",
 field:"waerme",
 duration:"01:14",
 file:"thaw-v01-zh.mp4",
 poster:"cinema",
 stills:["0067","0374","1024","1338","2135"],
 at:[0,10,22,40,56],
 labs:[["vSpace CC","W-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=W-C02"],["vSpace CC","W-C10","https://familywangwang.github.io/vSpace_CC/lesson.html?id=W-C10"]],
 zh:{synopsis:["给冰唱片拍封面，我特意选了摸起来更凉的铝板。唱针还没落下，最外圈的刻纹怎么就被水淹了？","我拿探头量了又量，铝板和木板都是 20 度。换两块没碰过的板，各放一片同样大小、重 6 克的冰。快放画面里，铝板上的水先漫过刻线，冰的上沿也降得更快。","让手指和冰先后碰一碰同样温度的板，热走的方向就清楚了。手比板暖，铝板能更快地带走手上的热，所以摸着凉。换成冰，板比冰暖，铝板又能更快地把热送给冰。","冰水还是 0 度，传来的热用在了融化上，每化掉一克冰就要吸收约 334 焦。再拍一次，我换上木板，赶快按下快门。这回，最外圈的刻纹也留下了。"],"title":["摸着更凉，","冰却化得更快？"],"teaser":"冰唱片的外圈刻纹糊了。摸上去更凉的铝板，真的更适合放冰吗？","shots":["冰唱片失焦","互换温度探头","同样的两片冰","热往哪边走","消失的刻纹"],"question":"冰还在 0 °C，边缘却越来越薄。传进来的热去了哪里？","topic":"热传导与熔化吸热","labTitles":["热传导","饮料中的冰块与熔化热"]},
 en:{synopsis:["For the cover shot of a record made of ice, I pick the aluminium sheet because it feels cooler. Before the needle even drops, water blurs the outer groove.","I check the temperature in several places. The aluminium and the wood both read 20 degrees Celsius. On two untouched boards I place identical six-gram pieces of ice. In time-lapse the water crosses the mark on the aluminium first. The top of that ice sinks faster too.","I compare what happens when a finger and then ice touch the boards at the same starting temperature. My hand is warmer. Aluminium carries heat away faster, so it feels cooler. With ice, the board is warmer. Now the aluminium transfers heat into the ice faster.","The ice and water stay at zero degrees Celsius. The incoming energy goes into melting ice, about 334 joules per gram. For the next shot I choose wood and press the shutter straight away. This time I catch even the outer groove."],"title":["Colder to touch,","quicker to melt?"],"teaser":"The grooves in an ice record are vanishing. Did the photographer pick the wrong surface?","shots":["An icy record","Swap the probes","Identical samples","Follow the heat","Save the grooves"],"question":"How can the ice get thinner when its temperature stays at 0 °C?","topic":"Heat transfer and melting","labTitles":["Conduction","Ice cubes and the heat of fusion"]},
 de:{synopsis:["Für das Cover einer Schallplatte aus Eis wähle ich die Aluplatte, weil sie sich kühler anfühlt. Noch bevor die Nadel aufsetzt, verschwimmt die äußerste Rille im Wasser.","Ich messe mehrmals nach. Aluminium und Holz haben beide 20 Grad. Auf zwei unberührte Platten lege ich gleich große Eisstücke von je sechs Gramm. Im Zeitraffer läuft auf dem Aluminium zuerst Wasser über die Markierung. Auch die Oberkante des Eises sinkt schneller.","Ich vergleiche die beiden Berührungen. Die Hand ist wärmer als die Platte. Aluminium führt die Wärme schneller ab und fühlt sich deshalb kühler an. Beim Eis ist die Platte wärmer. Jetzt gelangt die Wärme auf dem Aluminium schneller ins Eis.","Das Eiswasser bleibt bei null Grad. Die Energie wird zum Schmelzen gebraucht, rund 334 Joule pro Gramm Eis. Für den zweiten Versuch nehme ich Holz und drücke sofort ab. Diesmal ist auch die letzte Rille auf dem Bild."],"title":["Fühlt sich kälter an,","schmilzt schneller?"],"teaser":"Die Rillen der Eisplatte verschwimmen. War das kühle Aluminium die richtige Wahl?","shots":["Eine Platte aus Eis","Fühler tauschen","Zwei gleiche Eisstücke","Wohin fließt Wärme?","Die Rillen retten"],"question":"Wie kann das Eis dünner werden, wenn seine Temperatur bei 0 °C bleibt?","topic":"Wärmeleitung und Schmelzen","labTitles":["Wärmeleitung","Eiswürfel im Getränk und Schmelzwärme"]}
},{
 id:'031-pocket',
 subject:"chemie",
 field:"reaktionen",
 duration:"01:12",
 file:"pocket-v01-zh.mp4",
 poster:"cinema",
 stills:["0087","0400","0843","1373","1992"],
 at:[0,10,20,34,52],
 labs:[["vSpace CC","R-C11","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-C11"],["vSpace ZCode","CR-B02","https://familywangwang.github.io/vSpace_ZCode/#/reaktionen/massenerhaltung"]],
 zh:{synopsis:["雪夜拍完星轨，我把暖手包放回盘里。同一段称量记录，一行说它重了，另一行却纹丝不动。秤坏了吗？","热像里，橙色缝线圈住的地方亮了起来。包里的铁粉和氧气结合，放出了热。我把记录倒回去，只看橙线里的材料。蓝点代表的氧从外面进来，等第四份也进了包，读数从 20 克升到 20.16 克。","再放一遍，这次连空气和密闭舱一起称。刚才越过橙线的氧，从一开始就在秤上。它进了暖手包，却始终没穿过舱壁，整舱的读数一直是 120 克。","我把两行记录摆回一起。包里增加的 0.16 克，正好是空气里少掉的那份氧。两次称量都对，先看清秤上包括了什么，就知道该去哪里找这点差额了。"],"title":["暖手包","多出来的重量"],"teaser":"同一只暖手包，两条记录。一个读数增加，另一个纹丝不动。","shots":["两份称量记录","热像里的暖斑","只看橙色缝线","倒回去称整舱","那份氧去了哪里"],"question":"如果把舱里的空气也放上秤，哪些东西穿过了称量范围的外边界？","topic":"铁的氧化与质量守恒","labTitles":["暖手包与铁的氧化放热","质量守恒定律"]},
 de:{synopsis:["Nach einer Nacht mit Sternspuraufnahmen lege ich den Handwärmer zurück auf die Schale. Zwei Zeilen im selben Protokoll widersprechen sich. Eine zeigt eine Zunahme, die andere bleibt unverändert. Spinnt die Waage?","Im Wärmebild leuchtet die Fläche innerhalb der orangefarbenen Naht auf. Eisenpulver verbindet sich mit Sauerstoff und gibt Wärme ab. Ich spule zurück und wiege nur das Material innerhalb der Naht. Als die vierte Portion Sauerstoff hineingelangt, ist die Anzeige von 20 auf 20,16 Gramm gestiegen.","Beim zweiten Durchlauf wiege ich die ganze geschlossene Kammer samt Luft. Der Sauerstoff war von Anfang an mit auf der Waage. Er überquert die Naht, bleibt aber in der Kammer. Die Anzeige bleibt bei 120 Gramm.","Ich lege beide Zeilen nebeneinander. Die 0,16 Gramm, die im Beutel dazugekommen sind, fehlen der Luft. Beide Messungen stimmen. Erst wenn ich weiß, was alles auf der Waage liegt, kann ich die Differenz zuordnen."],"title":["Mehr Gewicht","im Handwärmer"],"teaser":"Zwei Aufzeichnungen vom selben Handwärmer. Ein Messwert steigt, der andere bleibt gleich.","shots":["Zwei Messwerte","Das Wärmebild","Die orange Naht","Die ganze Kammer","Wo ist der Sauerstoff?"],"question":"Was überquert die Systemgrenze, wenn die Luft in der Kammer mitgewogen wird?","topic":"Oxidation und Massenerhaltung","labTitles":["Wärme aus rostendem Eisen","Gesetz der Massenerhaltung"]},
 en:{synopsis:["After a night photographing star trails in the snow, I put my hand warmer back on the tray. Two readings from the same recording disagree. One goes up, the other stays put. Is the scale broken?","In the thermal image the patch inside the orange seam lights up. Iron powder combines with oxygen and releases heat. I rewind and weigh just the material inside the seam. By the time the fourth portion of oxygen enters, the reading has risen from 20 to 20.16 grams.","I replay the same moment with the entire sealed chamber on the scale, air included. That oxygen was on the scale from the start. It crossed the seam but never crossed the chamber wall. The reading stays at 120 grams.","I put the records side by side. The extra 0.16 grams in the warmer exactly matches the oxygen lost from the air. Both readings are right. Knowing what was on the scale tells me where to look for the difference."],"title":["The extra weight","in a hand warmer"],"teaser":"Two readings for the same hand warmer. One rises. The other never moves.","shots":["Two records","A thermal image","The orange seam","Weigh the chamber","Where the oxygen went"],"question":"If the air inside the chamber is on the scale too, what crosses the outer boundary?","topic":"Iron oxidation and mass conservation","labTitles":["Heat from rusting iron","Conservation of mass"]}
},{
 id:'030-pinhole',
 subject:"mathe",
 field:"pythagoras",
 duration:"01:08",
 file:"pinhole-v01-zh.mp4",
 poster:"cinema",
 stills:["0159","0435","0929","1331","1944"],
 at:[0,12,22,36,53],
 labs:[["vSpace CC","O-B09","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B09"],["vSpace ZCode","PY-B01","https://familywangwang.github.io/vSpace_ZCode/#/pythagoras/zentrische-streckung"]],
 zh:{synopsis:["屋顶影展还差一张完整的夜景。楼顶的灯闪两下，街口的灯闪一下，我的暗箱却把这两盏灯都裁掉了。","暗箱已经抵住栏杆，没法再往后挪。我试着把里面的纸往后拉，结果连招牌都跑出了纸边。纸只有八厘米高，楼的像却已经长到了十二厘米。","我顺着两盏灯的光找过去。楼顶那束穿过小孔，落到下方。街口那束穿过同一个孔，跑到了上方。两束光过了孔就越离越远。于是我反过来，把纸朝小孔推。","楼和暗箱都没动。纸到孔的距离减半，像高也减半，变成六厘米。单闪和双闪终于都留在纸上。直到取出照片，我才把倒着的楼转正，夹上屋顶的晾片绳。"],"title":["把整栋楼","装进暗箱"],"teaser":"楼顶的双闪灯被裁掉了。暗箱不能后退，纸该往哪边推？","shots":["少了两盏灯","连招牌也不见了","两束光穿过一个孔","推近一半","把照片转正"],"question":"如果纸再矮一点，该把纸推向小孔，还是拉远？","topic":"小孔成像与位似","labTitles":["小孔照相机","位似（中心缩放）"]},
 en:{synopsis:["I need a night shot of the whole building for our rooftop exhibition. The light on the roof flashes twice and the one at street level flashes once. My pinhole camera cuts both of them off.","The camera is already up against the railing. I can’t step back, so I pull the paper further back inside the box. Now even the sign slips off the edge. The paper is eight centimetres tall and the image has grown to twelve.","I follow the light. The ray from the roof goes through the pinhole and down. The one from the street goes through the same hole and up. Beyond the hole they spread further apart. I try moving the paper towards the hole instead.","The building and camera stay put. Halving the distance from the hole to the paper halves the image height to six centimetres. Both flashes fit. Only when I take out the print do I turn the building right side up and clip the photo to the line."],"title":["Fit a tower","in a box"],"teaser":"The rooftop beacon is missing. The camera has to stay put. Which way should the screen move?","shots":["Two missing lights","The sign slips out","Two rays, one hole","Half the distance","Turn the print upright"],"question":"With a shorter sheet, would you move it closer to the hole or farther away?","topic":"Pinhole projection and dilation","labTitles":["Pinhole camera","Dilation from a centre"]},
 de:{synopsis:["Für die Ausstellung auf dem Dach fehlt mir eine Nachtaufnahme vom ganzen Haus. Oben blinkt ein Licht zweimal, unten an der Straße eines einmal. Auf dem Papier in meiner Lochkamera fehlen beide.","Die Kamera steht schon am Geländer. Weiter zurück kann ich nicht. Ich ziehe das Papier im Kasten nach hinten. Jetzt verschwindet sogar das Schild. Das Bild ist zwölf Zentimeter hoch, das Papier nur acht.","Ich folge den Lichtstrahlen. Vom Dach geht es durchs Loch nach unten, von der Straße durchs selbe Loch nach oben. Hinter dem Loch laufen die Strahlen immer weiter auseinander. Also schiebe ich das Papier auf das Loch zu.","Haus und Kamera bleiben stehen. Bei halbem Abstand zwischen Papier und Loch ist das Bild nur noch halb so hoch, sechs Zentimeter. Beide Blinklichter passen aufs Blatt. Erst als ich das Foto herausnehme, drehe ich das Haus richtig herum und hänge das Bild an die Leine."],"title":["Ein Turm","im Kasten"],"teaser":"Das Blinklicht auf dem Dach fehlt. Die Kamera steht fest. Wohin muss der Schirm?","shots":["Zwei Lichter fehlen","Auch das Schild fehlt","Zwei Strahlen, ein Loch","Der halbe Abstand","Das Foto umdrehen"],"question":"Muss ein niedrigeres Blatt näher ans Loch oder weiter weg?","topic":"Lochkamera und zentrische Streckung","labTitles":["Lochkamera","Zentrische Streckung"]}
},{
 id:'029-delay',
 subject:"physik",
 field:"astronomie",
 duration:"01:12",
 file:"delay-v01-zh.mp4",
 poster:"cinema",
 stills:["0057","0438","0639","1098","1999"],
 at:[0,10,19,32,55],
 labs:[["vSpace CC","U-C04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=U-C04"],["vSpace ZCode","ME-B01","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/geschwindigkeit"]],
 zh:{synopsis:["模拟火星任务值班时，我只想要一张照片，收件箱却连响两声。两张里都有同一块裂开的岩石，难道照片重传了？","我对准岩石，把照片来回切换。第二张里的尘卷风往右挪了。画面确实不同，可相机为什么拍了两次？值班记录上，第一条指令发出才十秒，我就因为没收到回音按了重试。","这次模拟中，地球和火星相隔六千万公里，无线电信号单程要走两百秒。我按第二下时，第一条指令还在路上。火星车先后收到两条指令，隔了十秒按下两次快门。","照片传回来也各要两百秒。到第四百秒和第四百一十秒，我才先后收到它们。下一次我只按一下，等了六分四十秒，正好一张。真实的地火距离会变，等待时间也得跟着变。"],"title":["火星为什么","拍了两张？"],"teaser":"模拟值班，我只想拍一张。收件箱里两张照片的岩石一模一样，尘卷风却换了地方。","shots":["两张照片","我按了什么","还在路上","照片要回来","只按一次"],"question":"地火距离加倍，第一张要等多久？两张照片到达的间隔会变吗？","topic":"地火通信与光行时","labTitles":["与火星通信：光也需要时间","速度"]},
 en:{synopsis:["On duty for a simulated Mars mission, I ask for one photo. My inbox chimes twice. Both pictures show the same cracked rock. Did the file come through twice?","I line the pictures up using the rock. In the second one a dust devil has moved to the right. Two different shots. Why did the camera fire twice? My log shows I hit retry after just ten seconds of silence.","In this simulation Mars is 60 million kilometres from Earth. A radio signal takes 200 seconds each way. When I pressed the button again, the first command was still in flight. Both reached the rover and triggered the camera ten seconds apart.","Each photo takes another 200 seconds to come back. They arrive 400 and 410 seconds after my first command. Next time I press once and wait six minutes and forty seconds. One photo arrives. In a real mission the wait changes as the distance between the planets changes."],"title":["Why did Mars ","take two pictures?"],"teaser":"I wanted one picture from the rover. The rocks in my two images match, but the dust devil has moved.","shots":["Two pictures","The retry key","Still in flight","Journey back","Press once"],"question":"If the distance doubles, when does the first picture arrive? How far apart are the two arrivals?","topic":"Radio delay to Mars","labTitles":["Radio signals to Mars","Speed"]},
 de:{synopsis:["Bei meiner Schicht in einer simulierten Marsmission bestelle ich ein Foto. Zweimal meldet sich der Posteingang. Beide Bilder zeigen denselben rissigen Felsen. Kam die Datei doppelt an?","Ich richte die Bilder am Felsen aus. Auf dem zweiten steht der Staubwirbel weiter rechts. Es sind verschiedene Aufnahmen. Im Protokoll entdecke ich, dass ich schon nach zehn Sekunden ohne Antwort auf „Erneut senden“ gedrückt habe.","In der Simulation trennen Erde und Mars 60 Millionen Kilometer. Ein Funksignal braucht 200 Sekunden für eine Strecke. Beim zweiten Tastendruck war der erste Befehl noch unterwegs. Beide kamen an und lösten die Kamera im Abstand von zehn Sekunden aus.","Auch der Rückweg dauert je 200 Sekunden. Die Bilder erreichen mich nach 400 und 410 Sekunden. Diesmal drücke ich nur einmal. Nach sechs Minuten und vierzig Sekunden kommt genau ein Foto. In Wirklichkeit ändert sich mit der Entfernung auch die Wartezeit."],"title":["Warum macht der Rover ","zwei Fotos?"],"teaser":"Ein Foto war geplant. Die Felsen auf den zwei Bildern sind dieselben. Aber der Staubteufel ist weitergezogen.","shots":["Zwei Fotos","Erneut senden","Noch unterwegs","Der Rückweg","Einmal drücken"],"question":"Was ändert sich bei doppelter Entfernung an der Wartezeit und am Abstand zwischen den Bildern?","topic":"Signallaufzeit zum Mars","labTitles":["Funkkontakt zum Mars","Geschwindigkeit"]}
},{
 id:'027-stagger',
 subject:"mathe",
 field:"groessen",
 duration:"01:10",
 file:"stagger-v01-zh.mp4",
 poster:"cinema",
 stills:["0052","0390","0630","1219","1945"],
 at:[0,7,20,30,48],
 labs:[["vSpace ZCode","GM-B02","https://familywangwang.github.io/vSpace_ZCode/#/groessen/kreiszahl-pi"],["vSpace CC","G-B19","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B19"]],
 zh:{"title":["谁把起跑线","画歪了？"],"teaser":"夜跑前，我把两条起跑线挪到同一排。两辆同速小车跑完一圈，终点相机却没拍到它们并排。","shots":["两条白线","同速试跑","轮子当尺","拆开两圈","还原起点"],"question":"如果只跑一个弯，外道的起点该往前移多远？","topic":"弧长与起跑线前伸","labTitles":["圆周率 π：周长与直径","跑道上的前伸距离"]},
 en:{"title":["Who moved ","the start line?"],"teaser":"I lined up the starts for the night race. Two cars drove at the same speed. Why did only one reach the finish in time?","shots":["Out of line","Same speed","Measuring wheel","Unroll the laps","Restore the stagger"],"question":"How far should the outer car start ahead for a race with just one bend?","topic":"Arc length and staggered starts","labTitles":["Pi, circumference and diameter","Staggered starts on a running track"]},
 de:{"title":["Wer hat die Startlinie ","verschoben?"],"teaser":"Vor dem Nachtlauf lege ich beide Starts auf eine Höhe. Beide Wagen fahren gleich schnell. Warum kommt einer später an?","shots":["Zwei Linien","Probefahrt","Das Messrad","Zwei Runden auslegen","Start mit Vorgabe"],"question":"Wie weit vorn sollte der äußere Wagen bei nur einer Kurve starten?","topic":"Bogenlänge und Vorgabe","labTitles":["Kreiszahl π, Umfang und Durchmesser","Die Vorgabe auf der Laufbahn"]}
},{
 id:'026-beats',
 subject:"physik",
 field:"schwingungen",
 duration:"01:06",
 file:"beats-v01-zh.mp4",
 poster:"cinema",
 stills:["0046","0543","0684","1355","1830"],
 at:[0,9,25,37,55],
 labs:[["vSpace ZCode","SW-B01","https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/tonhoehe"],["vSpace CC","S-D03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D03"],["vSpace CC","S-D10","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-D10"]],
 zh:{"title":["鼓手没来，","谁在打拍子？"],"teaser":"空场试音。鼓轨已经静音，摄影师的鞋尖却还跟着一阵忽强忽弱的声音。","shots":["空着的鼓凳","逐路独听","追回半秒","拧低一格","找回入场拍"],"question":"如果把第二路从 442 Hz 调到 438 Hz，在哪一刻拍会消失？最后每秒又有几拍？","topic":"两个近频音的拍","labTitles":["音调与频率","波的叠加与驻波","拍：当两个音几乎相同时"]},
 en:{"title":["No drummer, ","so who keeps time?"],"teaser":"The drum track is muted at soundcheck. The photographer’s foot still taps along to a swelling note.","shots":["The empty stool","Solo each track","Half a second","One step down","A cue for the band"],"question":"Turn the second tone from 442 Hz down to 438 Hz. Where do the beats stop, and how fast do they return?","topic":"Acoustic beats","labTitles":["Pitch and frequency","Superposition and standing waves","Beats between two similar tones"]},
 de:{"title":["Kein Schlagzeuger. ","Wer gibt den Takt an?"],"teaser":"Die Schlagzeugspur ist stumm. Beim Soundcheck wippt der Fuß des Fotografen trotzdem im Takt.","shots":["Der leere Hocker","Spuren einzeln hören","Eine halbe Sekunde","Ein Schritt tiefer","Einsatz für die Band"],"question":"Du senkst den zweiten Ton von 442 Hz auf 438 Hz. Wann verschwindet die Schwebung? Wie schnell ist sie am Ende?","topic":"Schwebung","labTitles":["Tonhöhe und Frequenz","Überlagerung und stehende Wellen","Schwebung bei fast gleichen Tönen"]}
},{
 id:'028-flakes',
 subject:"chemie",
 field:"stoffe",
 duration:"01:20",
 file:"flakes-v01-zh.mp4",
 poster:"cinema",
 stills:["0141","0355","0942","1625","1938"],
 at:[0,10,20,43,60],
 labs:[["vSpace ZCode","ME-B06","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/auftrieb"],["vSpace ZCode","ME-B05","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/dichte"],["vSpace CC","T-B08","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-B08"]],
 zh:{"title":["同一个瓶子，","怎么分了两路？"],"teaser":"我在水面出口等我的空瓶。蓝盖的缺口到了，瓶肩上那道闪电却不见了。","shots":["两个记号","守错出口","瓶里的空气","各称 10 cm³","同时松开"],"question":"如果混进一片也会浮的 PE，水面出口还能只收到 PP 吗？","topic":"塑料的浮沉分离","labTitles":["浮力与浮沉","密度","分离塑料：漂浮还是下沉"]},
 en:{"title":["One bottle,","two exits?"],"teaser":"I waited for my bottle at the surface. The notch in the blue cap came through. Where was the lightning-shaped scratch?","shots":["Two marks","The wrong exit","Trapped air","10 cm³ each","Let go together"],"question":"If a piece of PE also floats, can we be sure that everything at the surface is PP?","topic":"Sorting plastics by density","labTitles":["Buoyancy and floating","Density","Separating plastics: float or sink"]},
 de:{"title":["Eine Flasche,","zwei Wege?"],"teaser":"Ich warte am oberen Auslass auf meine Flasche. Die Kerbe im blauen Deckel ist da. Wo ist der blitzförmige Kratzer?","shots":["Zwei Spuren","Falscher Auslass","Luft in der Flasche","Je 10 cm³","Gleichzeitig loslassen"],"question":"Wenn auch ein Stück PE schwimmt, kommt dann oben noch ausschließlich PP an?","topic":"Kunststoffe nach Dichte trennen","labTitles":["Auftrieb und Schwimmen","Dichte","Kunststoffe trennen: Schwimmen oder Sinken"]}
},{
 id:'025-chain',
 subject:"chemie",
 field:"organik",
 duration:"01:10",
 file:"chain-v02-zh.mp4",
 poster:"cinema",
 artVersion:2,
 stills:["0045","0267","0822","1440","1901"],
 at:[0,4,18,30,58],
 labs:[["vSpace CC","C-D03","https://familywangwang.github.io/vSpace_CC/lesson.html?id=C-D03"],["vSpace ZCode","CW-D02","https://familywangwang.github.io/vSpace_ZCode/#/organik/radikalische-polymerisation"]],
 zh:{"title":["气泡里的秘密"],"teaser":"杯子还没拆，我先按破了杯柄旁的一颗气泡。空气跑了，手指间还捏着什么？","shots":["拆箱","一声脆响","从乙烯开始","再数一次","揭开包装"],"question":"若只看链中间的十个乙烯重复单元，共有多少个碳和氢原子？","topic":"聚乙烯与聚合","labTitles":["单体与聚合物","自由基聚合"]},
 en:{"title":["Inside the wrap"],"teaser":"I popped a bubble next to the handle before I unwrapped the mug. The air escaped. What’s still between my fingers?","shots":["Unboxing","One pop","Ethene","Count again","The reveal"],"question":"How many carbon and hydrogen atoms are in ten repeat units inside the chain?","topic":"Polyethylene","labTitles":["Monomers and polymers","Radical polymerization"]},
 de:{"title":["Das Geheimnis der Folie"],"teaser":"Noch bevor ich die Tasse auspacke, lasse ich eine Luftblase am Henkel platzen. Die Luft ist weg. Was halte ich noch zwischen den Fingern?","shots":["Das Paket","Ein Knall","Ethen","Nachzählen","Auspacken"],"question":"Wie viele C- und H-Atome enthalten zehn Wiederholungseinheiten im Inneren der Kette?","topic":"Polyethylen","labTitles":["Monomere und Polymere","Radikalische Polymerisation"]}
},{
 id:'024-sprint',
 subject:"mathe",
 field:"analysis",
 duration:"01:02",
 file:"sprint-v02-zh.mp4",
 poster:"cinema",artVersion:2,
 stills:["0072","0229","0504","0920","1495"],
 at:[0,6,10,28,46],
 labs:[["vSpace CC","A-D01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=A-D01"],["vSpace ZCode","AN-D01","https://familywangwang.github.io/vSpace_ZCode/#/analysis/aenderungsraten"]],
 zh:{"title":["过线那一刻"],"teaser":"车身中点对准白线，画面定格。手上只有时间和路程，怎么知道赛车那一刻有多快？","shots":["跟车","白线定格","找到白点","两点连线","逼近切线"],"question":"如果改用过线前的一小段时间，平均速度会从哪一侧接近过线速度？","topic":"瞬时变化率","labTitles":["割线与切线","平均与瞬时变化率"]},
 en:{"title":["At the line"],"teaser":"Freeze the frame as the centre of the car crosses the line. How can two readings, time and distance, help us find its speed at that instant?","shots":["On track","Freeze frame","The white dot","Join the dots","The tangent"],"question":"If we used a short interval before the crossing, would the average approach the speed at the line from above or below?","topic":"Instantaneous speed","labTitles":["Secants and tangents","Rates of change"]},
 de:{"title":["Genau auf der Linie"],"teaser":"Standbild beim Überqueren der Linie. Wie lässt sich aus Zeit und Strecke herausfinden, wie schnell der Wagen in diesem Augenblick war?","shots":["Auf der Strecke","Standbild","Der weiße Punkt","Die Sekante","Zur Tangente"],"question":"Wie nähert sich das Durchschnittstempo der Momentangeschwindigkeit, wenn du ein kurzes Intervall vor der Linie betrachtest?","topic":"Momentangeschwindigkeit","labTitles":["Sekante und Tangente","Änderungsraten"]}
},{
 id:'023-coil',
 subject:"physik",
 field:"elektrizitaet",
 duration:"01:12",
 file:"coil-v02-zh.mp4",
 poster:"cinema",
 artVersion:2,
 stills:["0056","0525","0810","1194","1897"],
 at:[0,16,20,33,60],
 labs:[["vSpace CC","E-C05","https://familywangwang.github.io/vSpace_CC/lesson.html?id=E-C05"],["vSpace ZCode","EM-C03","https://familywangwang.github.io/vSpace_ZCode/#/elektrizitaet/induktion"]],
 zh:{"title":["风没停，电压呢？"],"teaser":"风机一直在转，耳机里的音却每圈消失两次。跟着线圈上的金点，能猜到下一次吗？","shots":["海上听风","标出空拍","定格峰顶","四分之一圈","原速再听"],"question":"线圈转快一倍，两次空拍的间隔和电压峰值各会怎么变？","topic":"电磁感应","labTitles":["电磁感应","发电机"]},
 en:{"title":["The missing beat"],"teaser":"The turbine keeps turning, but the tone cuts out twice per turn. Can you follow the gold dot on the coil and predict the next gap?","shots":["Offshore","Mark the gap","Freeze frame","Quarter turn","Play it back"],"question":"If the coil spins twice as fast, what happens to the time between gaps and to the peak voltage?","topic":"Induction","labTitles":["Electromagnetic induction","Generators"]},
 de:{"title":["Der fehlende Ton"],"teaser":"Das Windrad dreht sich gleichmäßig, doch zweimal pro Umdrehung verstummt der Ton. Wann ist es wieder so weit? Achte auf den goldenen Punkt an der Spule.","shots":["Auf See","Tonlücke","Standbild","Vierteldrehung","Wiedergabe"],"question":"Die Spule dreht sich doppelt so schnell. Wie ändern sich der Abstand zwischen den Tonlücken und die Spitzenspannung?","topic":"Induktion","labTitles":["Elektromagnetische Induktion","Generatoren"]}
},{
 id:'022-dipole',
 subject:"chemie",
 field:"teilchen",
 duration:"01:06",
 file:"dipole-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0083","0515","0788","1208","1949"],
 at:[0,12,24,30,53],
 labs:[["vSpace CC","B-C04","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-C04"],["vSpace ZCode","CT-C04","https://familywangwang.github.io/vSpace_ZCode/#/teilchen/molekuelgeometrie-polaritaet"]],
 zh:{"title":["谁有正负两头？"],"teaser":"开馆前，金色铭牌差点装错了。二氧化碳有两个氧，为什么还要把牌退回来？","shots":["试装","反向抵消","换牌","拆开箭头","核对与锁定"],"question":"假如两条相同的极性键正好反向，净偶极矩是多少？","topic":"分子极性","labTitles":["极性键","分子几何与极性"]},
 en:{"title":["Which one is polar?"],"teaser":"Just before opening time, the gold plaque is about to click into place. With two oxygens in carbon dioxide, what could go wrong?","shots":["Trial fit","Opposite pulls","The swap","Splitting arrows","Final check"],"question":"What if two identical bond dipoles point in opposite directions?","topic":"Molecular polarity","labTitles":["Polar bonds","Molecular geometry"]},
 de:{"title":["Welches ist polar?"],"teaser":"Kurz vor der Eröffnung rastet das goldene Schild fast am falschen Platz ein. Was bewirken die beiden Sauerstoffatome im Kohlendioxid?","shots":["Anprobe","Aufhebung","Tausch","Pfeile zerlegen","Endkontrolle"],"question":"Was passiert bei zwei gleich großen, entgegengesetzten Bindungsdipolen?","topic":"Polarität","labTitles":["Polare Bindungen","Molekülgeometrie"]}
},{
 id:'021-stage',
 subject:"mathe",
 field:"groessen",
 duration:"01:02",
 file:"stage-v02-zh.mp4",
 poster:"cinema",artVersion:2,
 stills:["0075","0353","0506","0741","1248"],
 at:[0,9,13,22,35],
 labs:[["vSpace CC","I-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=I-C02"],["vSpace ZCode","GM-C01","https://familywangwang.github.io/vSpace_ZCode/#/groessen/kreisflaeche-sektoren"]],
 zh:{"title":["圆舞台，长走秀台"],"teaser":"开演前，圆舞台得改成长走秀台。跟住地板上的七颗金灯，看半径最后落在哪儿。","shots":["临时换台","一条半径","搬动灯带","两个半圆","八十块"],"question":"金灯排成的斜边和台面的竖直宽度，哪一个会随分块数改变？","topic":"圆的面积","labTitles":["圆面积公式","扇形重排"]},
 en:{"title":["Stage to runway"],"teaser":"The show needs a runway. Follow seven golden lights as the crew rearranges a round stage. Where does its radius end up?","shots":["Change of plan","One radius","Moving the lights","Two semicircles","Eighty pieces"],"question":"As the number of pieces increases, which changes length, the gold strip or the vertical width of the runway?","topic":"Area of a circle","labTitles":["Circle area","Rearranging sectors"]},
 de:{"title":["Bühne wird Laufsteg"],"teaser":"Kurz vor der Show wird die runde Bühne zum Laufsteg. Folge den sieben goldenen Lichtern. Wo landet der Radius?","shots":["Planänderung","Ein Radius","Leuchtspur","Zwei Halbkreise","Achtzig Teile"],"question":"Was verändert sich bei feinerer Teilung, die Länge der goldenen Leiste oder die senkrechte Breite der Bühne?","topic":"Kreisfläche","labTitles":["Kreisfläche","Kreissektoren"]}
},{
 id:'020-gap',
 subject:"physik",
 field:"waerme",
 duration:"00:44",
 file:"gap-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0072","0183","0535","0781","1159"],
 at:[0,5,10,23.5,36],
 labs:[["vSpace CC","W-B02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=W-B02"],["vSpace ZCode","WA-B02","https://familywangwang.github.io/vSpace_ZCode/#/waerme/waermeausdehnung"]],
 zh:{"title":["桥上两声响"],"teaser":"录海风时，耳机里多了两声鼓点。是谁在打拍子，桥上的缝又为什么不能填平？","shots":["录音回放","车轮压缝","钢梁延时","一百米","再听一次"],"question":"同种材料、同样温差，梁长减半时伸长量怎么变？","topic":"热胀冷缩","labTitles":["热胀冷缩","热膨胀"]},
 en:{"title":["Two beats on the bridge"],"teaser":"Two drumbeats turn up in a recording of the sea breeze. Where do they come from, and why leave a gap in the bridge?","shots":["Playback","Wheel crossing","Time lapse","100 metres","Listen again"],"question":"How does halving the length affect expansion at the same temperature change?","topic":"Thermal expansion","labTitles":["Thermal expansion","Expansion of solids"]},
 de:{"title":["Zwei Schläge"],"teaser":"Zwei Schläge in einer Aufnahme vom Meer. Woher kommen sie und warum braucht die Brücke eine Fuge?","shots":["Aufnahme","Zwei Achsen","Zeitraffer","100 Meter","Noch einmal"],"question":"Wie ändert sich die Ausdehnung bei halber Länge und gleicher Erwärmung?","topic":"Wärmeausdehnung","labTitles":["Wärmeausdehnung","Ausdehnung fester Körper"]}
},{
 id:'019-salt',
 subject:"chemie",
 field:"stoffe",
 duration:"01:30",
 file:"salt-v02-zh.mp4",
 poster:"cinema",artVersion:2,
 stills:["0062","0841","1545","2099","1157"],
 at:[0,18,40,61,76],
 labs:[["vSpace CC","T-B02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-B02"],["vSpace ZCode","CS-C01","https://familywangwang.github.io/vSpace_ZCode/#/stoffe/loeslichkeitskurve"]],
 zh:{"title":["海边下雪了？"],"teaser":"想拍下最后一滴水消失的瞬间，耙子却先捞起了一堆白晶。倒影还在晃，盐从哪儿来的？","shots":["等最后一滴","红缺口旁","盐去哪儿了","晶体的棱","选哪张照片"],"question":"收盐前，假如温度仍是 20°C，把水从 50 克补到 100 克，晶体会怎样？","topic":"蒸发结晶","labTitles":["溶解与溶解度","溶解度曲线"]},
 en:{"title":["Snow at the shore?"],"teaser":"I wanted to film the last drop evaporating. The rake came up full of white crystals while the water still rippled. Where did the salt come from?","shots":["The last drop","The red notch","Where’s the salt?","A growing edge","The chosen shot"],"question":"Before the harvest, what would happen to the crystals if you topped up the water from 50 g to 100 g at 20°C?","topic":"Crystallization","labTitles":["Solubility","Solubility curves"]},
 de:{"title":["Schnee am Meer?"],"teaser":"Ich wollte filmen, wie der letzte Tropfen verdunstet. Doch schon liegt Salz auf dem Rechen, während sich das Wasser noch kräuselt. Woher kommt es?","shots":["Letzter Tropfen","Rote Kerbe","Wo ist das Salz?","Kristallkante","Die Auswahl"],"question":"Was passiert mit den Kristallen, wenn du vor der Ernte bei 20 °C die Wassermenge von 50 auf 100 g erhöhst?","topic":"Kristallisation","labTitles":["Löslichkeit","Löslichkeitskurven"]}
},{
 id:'018-angle',
 subject:"mathe",
 field:"figuren",
 duration:"01:26",
 file:"angle-v02-zh.mp4",
 poster:"cinema",artVersion:2,
 stills:["0054","0374","1000","1755","2360"],
 at:[0,9,28,56,72],
 labs:[["vSpace CC","G-B08","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-B08"],["vSpace ZCode","GW-B03","https://familywangwang.github.io/vSpace_ZCode/#/figuren/satz-des-thales"]],
 zh:{"title":["怎么甩不掉它们？"],"teaser":"直飞时，两盏灯都跑出了白线。镜头不能变焦，换一条什么航线才能一镜到底？","shots":["直飞失手","回看记录","连出航线","只转镜头","一镜到底"],"question":"如果飞机停在圆上，镜头向左转，两盏灯会往哪边跑？","topic":"泰勒斯定理","labTitles":["泰勒斯定理","半圆上的直角"]},
 en:{"title":["Locked in frame"],"teaser":"On a straight flight, both beacons drift past their marks. Can you keep them in place in one take without zooming?","shots":["First take","Replay","Trace the path","Pan right","One take"],"question":"The drone hovers on the arc. Which way do the lights move if you pan left?","topic":"Thales’ theorem","labTitles":["Thales’ theorem","Right angles in a semicircle"]},
 de:{"title":["Fest im Bild"],"teaser":"Beim Geradeausflug wandern beide Lichter über die Markierungen hinaus. Auf welcher Flugbahn bleiben sie auch ohne Zoom an ihrem Platz?","shots":["Erster Flug","Rückblick","Flugbahn","Schwenk","Ein Take"],"question":"Die Drohne schwebt auf dem Kreisbogen. Wohin wandern die Lichter, wenn du die Kamera nach links schwenkst?","topic":"Satz des Thales","labTitles":["Satz des Thales","Rechter Winkel im Halbkreis"]}
},{
 id:'017-eclipse',
 subject:"physik",
 field:"optik",
 duration:"01:20",
 file:"eclipse-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0027","0234","1078","1506","2310"],
 at:[0,4,25,48,71],
 labs:[["vSpace CC","O-B01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B01"],["vSpace ZCode","OP-B03","https://familywangwang.github.io/vSpace_ZCode/#/optik/finsternisse"]],
 zh:{"title":["同一秒，两个太阳？"],"teaser":"想趁太阳被遮严时偷偷切个镜头。可同一秒的海港，怎么还亮着一弯？","shots":["剪个片头","偷偷切一刀","镜头盖的线索","追踪月影","片头有了"],"question":"同一秒，从山顶往海港换个机位，太阳露出的部分会怎样变化？","topic":"本影和半影","labTitles":["本影、半影与日食月食","日食与月食"]},
 en:{"title":["Two views of one Sun"],"teaser":"I tried to hide a cut by switching cameras at totality. Why was a crescent of sunlight still visible at the harbor?","shots":["The edit","A hidden cut","The lens cap","Moon shadow","The opening"],"question":"At the same instant, how much of the Sun can you see from the summit, halfway down the coast and at the harbor?","topic":"Umbra and penumbra","labTitles":["Shadows","Eclipses"]},
 de:{"title":["Eine Sonne, zwei Bilder"],"teaser":"Im Moment der totalen Sonnenfinsternis wollte ich unbemerkt die Kamera wechseln. Warum leuchtet am Hafen noch eine Sichel?","shots":["Der Plan","Der Schnitt","Objektivdeckel","Mondschatten","Der Vorspann"],"question":"Wie viel von der Sonne sieht man im selben Moment auf dem Gipfel, auf halber Strecke und am Hafen?","topic":"Kern- und Halbschatten","labTitles":["Schatten","Finsternisse"]}
},{
 id:'016-exchange',
 subject:"chemie",
 field:"kinetik",
 duration:"01:32",
 file:"exchange-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0238","0798","1290","1911","2385"],
 at:[0,20,37,55,76],
 labs:[["vSpace CC","R-D01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=R-D01"],["vSpace ZCode","CK-D03","https://familywangwang.github.io/vSpace_ZCode/#/kinetik/dynamisches-gleichgewicht"]],
 zh:{"title":["没人下车？"],"teaser":"科学夜就缺吉他手了。车门开了又关，门外还是两个人。你听见那两个音了吗？","shots":["等吉他手","回看 3 号门","两个音","速率光带","开场了"],"question":"让正、逆反应的速率常数不同，达到平衡时，哪两个量仍会相等？","topic":"动态平衡","labTitles":["化学平衡","动态平衡"]},
 en:{"title":["No one got off?"],"teaser":"We’re still missing our guitarist for Science Night. Two people outside the train before the doors opened. Still two after. Did you hear those notes?","shots":["Waiting","Replay at door 3","Two notes","Reaction rates","Showtime"],"question":"If the forward and reverse rate constants differ, which two quantities are still equal at equilibrium?","topic":"Dynamic equilibrium","labTitles":["Chemical equilibrium","Dynamic equilibrium"]},
 de:{"title":["Niemand ausgestiegen?"],"teaser":"Für die Wissenschaftsnacht fehlt uns noch der Gitarrist. Vor der Zugtür stehen zwei Leute, nach dem Schließen wieder zwei. Hast du die beiden Töne gehört?","shots":["Warten","Rückblick an Tür 3","Zwei Töne","Reaktionstempo","Auftritt"],"question":"Welche zwei Größen sind im Gleichgewicht gleich, auch wenn Hin- und Rückreaktion unterschiedliche Geschwindigkeitskonstanten haben?","topic":"Dynamisches Gleichgewicht","labTitles":["Chemisches Gleichgewicht","Dynamisches Gleichgewicht"]}
},{
 id:'015-arc',
 subject:"mathe",
 field:"funktionen",
 duration:"01:24",
 file:"arc-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0164","0506","0870","1152","2273"],
 at:[0,10,18,35,61],
 labs:[["vSpace CC","F-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=F-C02"],["vSpace ZCode","FU-C01","https://familywangwang.github.io/vSpace_ZCode/#/funktionen/wurf-parabel"]],
zh:{"title":["穿过光环的瞬间"],"teaser":"水每穿过一个环，就响一声。三个环，为什么只听见了两声？","shots":["喷泉乐器","消失的第三声","猜错的中点","追一滴水","开场了"],"question":"从最高点算，水滴水平走到一半时，已经落下了总高度的几分之几？","topic":"二次函数","labTitles":["水柱与抛物线","竖直上抛与高度变化"]},
 en:{"title":["Through the ring"],"teaser":"Each ring plays a note when water passes through. Three rings, so why only two notes?","shots":["Water music","Missing note","The midpoint","One drop","Showtime"],"question":"When a drop has traveled half the horizontal distance from the peak to the water, what fraction of the total height has it fallen?","topic":"Quadratics","labTitles":["Water jet","Vertical throw and height over time"]},
 de:{"title":["Durch den Ring"],"teaser":"Jeder Ring spielt einen Ton, wenn Wasser hindurchfliegt. Drei Ringe, aber nur zwei Töne?","shots":["Wassermusik","Der dritte Ton","Die Mitte","Ein Tropfen","Auftritt"],"question":"Ein Tropfen hat vom Scheitel aus die halbe Strecke in waagerechter Richtung zurückgelegt. Welchen Anteil der gesamten Fallhöhe hat er schon geschafft?","topic":"Quadratische Funktionen","labTitles":["Wasserstrahl","Höhe beim senkrechten Wurf"]}
},{
 id:'014-ice',
 subject:"physik",
 field:"mechanik",
 duration:"01:20",
 file:"ice-v02-zh.mp4", artVersion:6,
 poster:"cinema",
 stills:["0047","0695","1350","1755","2286"],
 at:[0,17,26,53,68],
 labs:[["vSpace CC","M-C07","https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-C07"],["vSpace ZCode","ME-B06","https://familywangwang.github.io/vSpace_ZCode/#/mechanik/auftrieb"]],
 zh:{"title":["水去哪儿了？"],"teaser":"两段录像里，水面起初都齐着金线。冰都化完了，为什么只响了一次铃？","shots":["水位铃","倒回起点","浮冰排水","岸上融水","再放一次冰"],"question":"把岸上的冰放在漂浮的船里，融水流入湖中，结果会怎样？","topic":"浮力与排水","labTitles":["浮力与沉浮","浮力"]},
 en:{"title":["Where did the water go?"],"teaser":"Both recordings start with the water at the gold line. The ice melts in both. Why does the bell ring only once?","shots":["The bell","Rewind","Floating ice","Meltwater","One more try"],"question":"What if the ice melted in a floating boat and drained into the lake?","topic":"Buoyancy","labTitles":["Floating","Buoyancy"]},
 de:{"title":["Wo ist das Wasser?"],"teaser":"Beide Aufnahmen beginnen mit dem Wasser an der goldenen Linie. Das Eis schmilzt beide Male. Warum klingelt es nur einmal?","shots":["Die Glocke","Zurückspulen","Schwimmendes Eis","Schmelzwasser","Noch ein Versuch"],"question":"Was wäre, wenn das Eis in einem schwimmenden Boot schmilzt und das Wasser in den See fließt?","topic":"Auftrieb","labTitles":["Schwimmen","Auftrieb"]}
},{
 id:'013-ions',
 subject:"chemie",
 field:"elektrochemie",
 duration:"00:46",
 file:"ions-v01-zh.mp4",
 poster:"0321",
 stills:["0052","0216","0321","0588","0757"],
 at:[0,5,9,16,22],
 labs:[["vSpace CC","B-C01","https://familywangwang.github.io/vSpace_CC/lesson.html?id=B-C01"],["vSpace ZCode","CE-B01","https://familywangwang.github.io/vSpace_ZCode/#/elektrochemie/leitfaehigkeit"]],
 zh:{"title":["消失的低音"],"teaser":"演出前的试音，两杯透明溶液里只有一杯能触发低音。你能猜出是哪杯吗？","shots":["试音","A 杯","B 杯","中性分子","带电粒子"],"question":"盐水稀释后，离子还在，低音却可能消失。为什么？","topic":"溶液的导电性","labTitles":["离子键和盐晶体","溶液导电性"]},
 en:{"title":["The missing bass"],"teaser":"Two clear liquids at sound check. Only one triggers a bass line. Which one?","shots":["Sound check","Cup A","Cup B","Neutral molecules","Charged particles"],"question":"Why might dilution silence the bass even if ions remain?","topic":"Conductivity","labTitles":["Ionic bonding","Conductivity in solutions"]},
 de:{"title":["Der fehlende Bass"],"teaser":"Zwei klare Lösungen beim Soundcheck. Nur eine löst den Bass aus. Welche?","shots":["Soundcheck","Becher A","Becher B","Neutrale Moleküle","Geladene Teilchen"],"question":"Warum kann der Bass beim Verdünnen verstummen, obwohl noch Ionen da sind?","topic":"Leitfähigkeit","labTitles":["Ionenbindung","Leitfähigkeit von Lösungen"]}
},{
 id:'012-cone',
 subject:"mathe",
 field:"koerper",
 duration:"00:48",
 file:"cone-v02-zh.mp4",
 poster:"cinema",artVersion:2,
 stills:["0060","0234","0329","0452","0684"],
 at:[0,6,9,12,21],
 labs:[["vSpace CC","G-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-C02"],["vSpace ZCode","KO-C01","https://familywangwang.github.io/vSpace_ZCode/#/koerper/pyramide-kegel"]],
 zh:{"title":["半箱水？"],"teaser":"三秒就到了半高金线。再接三秒，飞艇就能带着满箱水出发吗？","shots":["云海飞艇","开始进水","停在金线","剖开水箱","接着计时"],"question":"水位到总高度的三分之一时，进水表上会显示几秒？","topic":"相似圆锥的体积","labTitles":["圆锥体积","棱锥与圆锥"]},
 en:{"title":["Half a tank?"],"teaser":"Three seconds to reach the halfway mark. Will another three fill the tank and send the airship on its way?","shots":["Above the clouds","Water flows","At the gold ring","A smaller cone","Clock resumes"],"question":"What time will the meter show when the water reaches a third of the height?","topic":"Similar cones","labTitles":["Cone volume","Pyramids and cones"]},
 de:{"title":["Halb voll?"],"teaser":"Nach drei Sekunden steht das Wasser auf halber Höhe. Kann das Luftschiff nach weiteren drei Sekunden mit vollem Tank starten?","shots":["Über den Wolken","Ventil auf","Am Goldring","Der kleine Kegel","Die Uhr läuft weiter"],"question":"Welche Zeit zeigt die Uhr bei einem Drittel der Füllhöhe an?","topic":"Ähnliche Kegel","labTitles":["Kegelvolumen","Pyramiden und Kegel"]}
},{
 id:'011-wave',
 subject:"physik",
 field:"schwingungen",
 duration:"00:46",
 file:"wave-v01-zh.mp4",
 poster:"0157",
 stills:["0049","0157","0301","0441","0660"],
 at:[0,4,9,13,18],
 labs:[["vSpace CC","S-C02","https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-C02"],["vSpace ZCode","SW-D01","https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/harmonisch"]],
 zh:{"title":["再等一拍"],"teaser":"闭馆前，我想录到十二个摆同时奏响。偏偏它们越摆越乱。","shots":["闭馆前","第一声","从上面看","绳长的秘密","分成两队"],"question":"如果第十二个摆在 36 秒内只摆了 28 次半，它会停在哪一侧？","topic":"摆的周期与同步","labTitles":["单摆","简谐振动"]},
 en:{"title":["One more beat"],"teaser":"Can I record twelve pendulums playing together before the gallery closes?","shots":["Closing time","First note","From above","String lengths","Two teams"],"question":"Where would the last bob be after 28 and a half cycles?","topic":"Pendulum periods","labTitles":["The pendulum","Harmonic oscillations"]},
 de:{"title":["Noch ein Takt"],"teaser":"Schaffe ich es vor Feierabend, alle zwölf Pendel im Gleichklang aufzunehmen?","shots":["Kurz vor Schluss","Erster Ton","Von oben","Fadenlängen","Zwei Gruppen"],"question":"Wo wäre das letzte Pendel nach 28,5 Schwingungen?","topic":"Schwingungsdauer","labTitles":["Das Fadenpendel","Harmonische Schwingungen"]}
},{
 id:'010-orbit',subject:'physik',field:'astronomie',duration:'00:48',file:'orbit-v01-zh.mp4',poster:'0291',
 stills:['0058','0175','0291','0633','0997'],at:[0,4,8,16,32],
 labs:[
   ['vSpace CC','M-D16','https://familywangwang.github.io/vSpace_CC/lesson.html?id=M-D16'],
   ['vSpace ZCode','AS-C02','https://familywangwang.github.io/vSpace_ZCode/#/astronomie/satelliten']
 ],
 credits:[['Blue Marble · Reto Stockli, NASA’s Goddard Space Flight Center','https://svs.gsfc.nasa.gov/12564/']],
 zh:{
   title:['掉不下来的卫星'],teaser:'天台的耳机里传来四个音。发出信号的卫星一直在下落，为什么还在天上？',
   shots:['天台值班','信号来了','飞近卫星','关掉引力','绕地一周'],
   question:'同一高度出发，横向速度略低于圆轨道速度，卫星还会一直保持这个高度吗？',
   topic:'卫星与圆轨道',labTitles:['卫星轨道与地球静止卫星','卫星与地球']
 },
 en:{
   title:['Falling','around Earth'],teaser:'Four notes in my headphones. If the satellite sending them is always falling, what keeps it up?',
   shots:['Rooftop shift','First signal','In orbit','Gravity off','One full orbit'],
   question:'What happens to the altitude if the satellite starts just below circular speed?',
   topic:'Circular orbits',labTitles:['Satellite orbits','Satellites and Earth']
 },
 de:{
   title:['Im Fall','um die Erde'],teaser:'Vier Töne im Kopfhörer. Der Satellit, der sie sendet, fällt ständig. Warum bleibt er oben?',
   shots:['Auf dem Dach','Empfang','Im All','Ohne Schwerkraft','Eine Runde'],
   question:'Bleibt die Höhe gleich, wenn der Satellit etwas langsamer als auf einer Kreisbahn startet?',
   topic:'Kreisbahnen',labTitles:['Satellitenbahnen','Satelliten und die Erde']
 }
},{
 id:'009-beacon',subject:'mathe',field:'pythagoras',duration:'00:46',file:'beacon-v01-zh.mp4',poster:'0194',
 stills:['0038','0194','0298','0526','0852'],at:[0,4,8,12,25],
 labs:[
   ['vSpace CC','G-C14','https://familywangwang.github.io/vSpace_CC/lesson.html?id=G-C14'],
   ['vSpace ZCode','PY-C05','https://familywangwang.github.io/vSpace_ZCode/#/pythagoras/vermessung']
 ],
 zh:{
   title:['灯塔少了多少？'],teaser:'港口模型只差塔尖那盏红灯。可我在码头测出的高度，怎么跟图纸对不上？',
   shots:['未完的模型','港口图纸','码头架仪器','对准红灯','侧面找误差'],
   question:'仪器升高半米，测同一盏灯时，仰角会增大还是减小？',
   topic:'用正切测高',labTitles:['用正切测量高度','测量高度和距离']
 },
 en:{
   title:['The missing','metres'],teaser:'One red light to finish my model harbour. Why does the lighthouse measure shorter than the plans say?',
   shots:['The model','The beacon','On the pier','Line of sight','Side view'],
   question:'Raise the instrument by half a metre. Does the angle of elevation increase or decrease?',
   topic:'Measuring height',labTitles:['Heights and tangents','Surveying heights and distances']
 },
 de:{
   title:['Die fehlenden','Meter'],teaser:'Am Hafenmodell fehlt nur das rote Licht. Warum ist der Turm bei meiner Messung zu kurz?',
   shots:['Das Modell','Das rote Licht','Am Kai','Durchs Fernrohr','Seitenansicht'],
   question:'Wird der Höhenwinkel größer oder kleiner, wenn das Gerät einen halben Meter höher steht?',
   topic:'Höhenmessung',labTitles:['Höhen mit dem Tangens','Höhen und Entfernungen']
 }
},{
 id:'008-echo',subject:'physik',field:'schwingungen',duration:'00:45',file:'echo-v01-zh.mp4',poster:'0045',
 stills:['0045','0165','0280','0556','0783'],at:[0,4,8,16,24],
 labs:[
   ['vSpace CC','S-B04','https://familywangwang.github.io/vSpace_CC/lesson.html?id=S-B04'],
   ['vSpace ZCode','SW-B04','https://familywangwang.github.io/vSpace_ZCode/#/schwingungen/echolot']
 ],
 zh:{
   title:['山谷里的第二声'],teaser:'只敲了一下杯子，录音机却收到了两声。戴上耳机，听听对岸能不能跟上我的暗号。',
   shots:['营地采音','敲杯子','望向对岸','回放录音','追踪声路'],
   question:'如果朝岩壁走近一半，再敲一次，两声之间会隔多久？',
   topic:'回声测距',labTitles:['回声','回声与回声测距']
 },
 en:{
   title:['The second','sound'],teaser:'One tap on my mug, two sounds on the recording. Can the far bank copy a rhythm too?',
   shots:['At camp','One tap','Across the water','Playback','Follow the sound'],
   question:'If you move halfway to the cliff, how long will you wait for the echo?',
   topic:'Echo ranging',labTitles:['Echoes','Echo sounding']
 },
 de:{
   title:['Der zweite','Klang'],teaser:'Ein Schlag an den Becher, zwei Töne auf der Aufnahme. Kann die Felswand auch meinen Rhythmus nachmachen?',
   shots:['Im Lager','Ein Schlag','Am anderen Ufer','Aufnahme','Schallweg'],
   question:'Wie lange dauert das Echo auf halber Strecke zur Felswand?',
   topic:'Entfernung durch Schall',labTitles:['Das Echo','Echo und Echolot']
 }
},{
 id:'007-ink',subject:'chemie',field:'stoffe',duration:"01:00",file:'ink-v02-zh.mp4',poster:"cinema",artVersion:2,
 stills:["0156","0402","0575","0961","1470"],at:[0,10,15,27,42],
 labs:[
   ['vSpace CC','T-C01','https://familywangwang.github.io/vSpace_CC/lesson.html?id=T-C01'],
   ['vSpace ZCode','CS-B03','https://familywangwang.github.io/vSpace_ZCode/#/stoffe/papierchromatografie']
 ],
 zh:{
   title:['黑墨水里藏了','几种颜色？'],teaser:"同一支笔，同样的黑点。第一张滤纸上黄色走得最远。换一种溶剂，你猜它还能排第一吗？",
   shots:["两枚黑点","先看左边","押一种颜色","纸纤维之间","量一量"],
   question:"把黑墨水换成绿色墨水，再换一次溶剂。哪条色带离起点最远？",
   topic:'纸色谱',labTitles:['色谱法','纸色谱与萃取']
 },
 en:{
   title:['How many colours','hide in black ink?'],teaser:"One pen leaves two black dots. Yellow travels farthest on the first strip. Will it still lead when we change the solvent?",
   shots:["Two ink dots","The first strip","Make a guess","Paper fibres","Measure"],
   question:"Try green ink with both solvents. Which band travels farthest in each case?",
   topic:'Paper chromatography',labTitles:['Chromatography','Paper chromatography and extraction']
 },
 de:{
   title:['Was steckt in','schwarzer Tinte?'],teaser:"Ein Stift, zwei schwarze Punkte. Auf dem ersten Streifen wandert Gelb am weitesten. Bleibt es mit einem anderen Lösungsmittel vorn?",
   shots:["Zwei Punkte","Erster Streifen","Dein Tipp","Papierfasern","Nachmessen"],
   question:"Probiere grüne Tinte mit beiden Lösungsmitteln aus. Welche Farbe kommt jeweils am weitesten?",
   topic:'Papierchromatografie',labTitles:['Chromatografie','Papierchromatografie und Extraktion']
 }
},{
 id:'006-doors',subject:'mathe',field:'stochastik',duration:"00:54",file:'doors-v02-zh.mp4',poster:"cinema",artVersion:2,
 stills:["0072","0377","0547","0729","1065"],at:[0,8,16,20,41],
 labs:[
   ['vSpace CC','P-C03','https://familywangwang.github.io/vSpace_CC/lesson.html?id=P-C03'],
   ['vSpace ZCode','ST-B04','https://familywangwang.github.io/vSpace_ZCode/#/stochastik/simulationen']
 ],
 zh:{
   title:['最后两扇门，','换吗？'],teaser:"你选了 A。系统知道能量芯在哪儿，特意打开一扇空门。最后两扇门，机会一样吗？",
   shots:["先选 A","空门开了","换不换","三种藏法","数数金框"],
   question:"如果芯在 A，系统也可以开 B。这会改变坚持和换门的胜负吗？",
   topic:'三门问题',labTitles:['三门问题','概率模拟与三门问题']
 },
 en:{
   title:['Two doors left.','Switch?'],teaser:"You pick A. The system knows where the core is and opens an empty bay. Are the two remaining doors equally likely to hide it?",
   shots:["Pick A","An empty bay","Stay or switch?","Three hiding spots","Count the hits"],
   question:"If the core is in A, the system could open B instead of C. Would that change which strategy wins?",
   topic:'The Monty Hall problem',labTitles:['The Monty Hall problem','Probability simulations']
 },
 de:{
   title:['Zwei Türen übrig.','Wechseln?'],teaser:"Du wählst A. Das System weiß, wo der Kern steckt, und öffnet eine leere Kammer. Sind beide übrigen Türen gleich wahrscheinlich?",
   shots:["Wahl von A","Leere Kammer","Wechseln?","Drei Verstecke","Treffer zählen"],
   question:"Der Kern liegt in A. Was ändert sich für die beiden Strategien, wenn das System B statt C öffnet?",
   topic:'Das Ziegenproblem',labTitles:['Das Ziegenproblem','Simulationen zum Zufall']
 }
},{
 id:'005-prism',subject:'physik',field:'optik',duration:"01:20",file:'prism-v02-zh.mp4',poster:"cinema",artVersion:2,
 stills:["0072","0680","1200","1710","2188"],at:[0,13,24,55,64],
 labs:[
   ['vSpace CC','O-B05','https://familywangwang.github.io/vSpace_CC/lesson.html?id=O-B05'],
   ['vSpace ZCode','OP-B08','https://familywangwang.github.io/vSpace_ZCode/#/optik/totalreflexion']
 ],
 zh:{
   title:['光去哪儿了？'],teaser:"水下相机对准岸上的 5 号牌。镜头还朝着水面，怎么拍到了池底的橙色灯环？",
   shots:["水下取景","追踪橙光","只转一度","换成水","找回号码牌"],
   question:"把入射角固定在 45°，分别让光从水和有机玻璃射向空气。哪一次还有光透出？",
   topic:'全反射',labTitles:['全反射','全反射与临界角']
 },
 en:{
   title:['Where did','the light go?'],teaser:"I aim my underwater camera at the number 5 above the pool. Why can I see the orange ring on the bottom when I’m still looking up?",
   shots:["Underwater","Follow the light","One degree","Try water","Back to 5"],
   question:"Set the angle of incidence to 45°. When does light still pass into the air, from water or from acrylic?",
   topic:'Total internal reflection',labTitles:['Total internal reflection','The critical angle']
 },
 de:{
   title:['Wo bleibt','das Licht?'],teaser:"Unter Wasser richte ich die Kamera auf die 5 am Beckenrand. Wie kommt der orange Leuchtring vom Boden ins Bild, obwohl ich nach oben schaue?",
   shots:["Unter Wasser","Dem Licht nach","Ein Grad mehr","Mit Wasser","Zurück zur 5"],
   question:"Stell den Einfallswinkel auf 45°. Aus welchem Stoff gelangt noch Licht in die Luft, aus Wasser oder aus Plexiglas?",
   topic:'Totalreflexion',labTitles:['Totalreflexion','Totalreflexion und Grenzwinkel']
 }
},{
 id:'004-indicator',subject:'chemie',field:'saeuren',duration:"01:04",file:'indicator-v02-zh.mp4',poster:"cinema",artVersion:2,
 stills:["0242","0514","0728","1092","1630"],at:[0,11,19,29,49],
 labs:[
   ['vSpace CC','H-C01','https://familywangwang.github.io/vSpace_CC/lesson.html?id=H-C01'],
   ['vSpace ZCode','CB-C01','https://familywangwang.github.io/vSpace_ZCode/#/saeuren/saeuren-basen-alltag']
 ],
 zh:{
   title:['同一滴，','三种颜色？'],teaser:"三滴液体同时落下，管里却出现了三种颜色。把画面倒回去，看看它们到底来自哪一瓶。",
   shots:["三滴落下","倒放追踪","橙色羽流","光去了哪儿","比色"],
   question:"两份样品都让通用指示剂变成橙色。只凭这个现象，能认定它们是同一种物质吗？",
   topic:'通用指示剂与 pH',labTitles:['指示剂和 pH 值','日常生活中的酸和碱']
 },
 en:{
   title:['Same liquid,','three colours?'],teaser:"Three drops fall together and three colours appear. Rewind to find where the drops came from, then follow the light through each sample.",
   shots:["Three drops","Rewind","Orange plume","Light and dye","Compare"],
   question:"Two samples turn the indicator orange. Is that enough to identify them as the same substance?",
   topic:'Universal indicator and pH',labTitles:['Indicators and pH','Everyday acids and bases']
 },
 de:{
   title:['Eine Lösung,','drei Farben?'],teaser:"Drei Tropfen fallen gleichzeitig. Drei Farben erscheinen. Spule zurück und finde heraus, aus welcher Flasche die Tropfen kommen.",
   shots:["Drei Tropfen","Rücklauf","Orange Spur","Licht und Farbe","Farbvergleich"],
   question:"Zwei Proben färben den Indikator orange. Reicht das, um in beiden denselben Stoff zu erkennen?",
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
