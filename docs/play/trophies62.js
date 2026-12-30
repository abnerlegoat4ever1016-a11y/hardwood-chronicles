// The cabinet draws one metal palette and one master for each distinct
// exhibit, regardless of how many seasons the player has won that award.
const stops=(colors,at)=>colors.split(' ').map((color,i,a)=>
  '<stop offset="'+(at?.[i]??i/(a.length-1))+'" stop-color="#'+color+'"/>').join('');
const band=(id,colors,axis='')=>'<linearGradient id="t62-'+id+'" '+axis+'>'+stops(colors)+'</linearGradient>';
const url=id=>'url(#t62-'+id+')';
const paint=id=>id.startsWith('#')||id==='none'?id:url(id);
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+paint(fill)+'" '+extra+'/>';
const rim=(d,width=.9,color='#fff5c4')=>path(d,'none','stroke="'+paint(color)+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"');
const rect=(x,y,w,h,id,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+paint(id)+'"/>';
const oval=(x,y,w,h,id)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+paint(id)+'"/>';
const use=(id,extra='')=>'<use href="#t62-'+id+'" '+extra+'/>';
const group=(transform,svg)=>'<g transform="'+transform+'">'+svg+'</g>';
const stamp=(text,x,y,size,color='#3c2013')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font:bold '+size+'px Georgia,serif;letter-spacing:.5px;fill:'+color+'">'+text+'</text>';
const finish={
  gold:'603419 b77c31 ebc06c fff4bf ffffe0 e9bc67 bf7b2b 844514 6d390d b87424 e8b85d ffeaa2 ab7126 754213',
  silver:'29323e 899faf d6e4ef ffffff f2f5f6 b1bfca 6c8197 344657 223040 698398 d6e3f0 fbfdfd 95a6b4 495263',
  bronze:'331607 99542c dea366 f5c187 b9753d 844221 4b2311 311707 733d20 ba6e3a ecaa65 723713 2b1308',
  ebony:'0c0c12 454452 282933 1b1c25 181b24 11131c 080b10 272631 3c3c44 141620',
  oak:'2f1510 613427 52261a 421d13 29110d 321910 623326 482117 270e09',
  label:'946539 e2b265 e5c792 fce9b4 f2d290 c18a3f',
  jewel:'213b56 6e96aa deeef4 7490a5 213c50 afcbd7 f3faf8 577a92 243442',
  gilded:'fff9cf ecae39 98602d 633211 d48f2f fff6bb 9e5c1f',
  crystal:'86b8cb 1d4159 25374e 0f1622 29475c 608da5',
  tile:'142031 2a384c 131924 28313f 121a26'
};
const vertical=new Set(['gilded','tile','crystal']);
const orb={
  gold:'ffffff fff9cb fde395 e0a347 91521b 4f240b d8993c fff9c1',
  silver:'ffffff e9ffff c4d2d7 8495a7 344356 121c2a 92aabc e0f7ff',
  bronze:'ffe9bd f5cd92 e0a16b aa5d31 5b2d14 2f140b c07337 edbe8b'
};
function sparkle(x,y,s=1){
  return group('translate('+x+' '+y+') scale('+s+')',
    path('M-6 0Q-.4-.4 0-9Q.4-.4 6 0Q.4.4 0 9Q-.4.4-6 0','#fffff2')+oval(0,0,.85,.85,'#fff'));
}
// The seams rotate with the ball. The softbox and reflections stay in the room.
function globe(metal){
  const seams='M-20 0Q-.4 5 20 0M-4-20C-.4-13 0 9-4 20M-14.1-14.4C-6.3-8-6.3 8-14.1 14.4M13-15.5C1.1-11 1.1 11 13 15.5';
  const lights=Array.from({length:12},(_,i)=>{
    const x=(32*i-176)/10;
    return oval(x,(2.9-.015*x*x).toFixed(2),.43,.24,'#ffffffbb');
  }).join('');
  return '<g id="t62-ball-'+metal+'" clip-path="'+url('ball-cut')+'">'+oval(0,0,20,20,metal+'-orb')+
    path('M-19.7-2Q1 5 19.7-4Q17 12 11 14L9 14Q-2 19-13 13Q-18 9-19.7-2','#20120b31')+
    path('M-19.4 1Q0 6 19.2-1L18 5Q2 6-6 4L-18 5Z','#130f164f')+
    path('M-19-4Q-16-11-10-12L-14-4ZM-7-14Q0-18 7-16Q0-12-1-4L-7-5ZM11-11L15-9L17-4L14-3Z','#fffbd59c')+
    path('M-11 7Q-1 9 8 6L9 12Q0 19-10 12Z','#ffdb882b')+
    rim('M-18-6Q-14-14-6-17M-17 8Q-13 16-3 18M11 14Q17 9 18 6',.66,'#ffffc5a3')+
    rim('M-17-2Q2 4 18-3',.44,'#ffffdcb3')+lights+
    rim('M-16 7Q-4 11 12 8M-12 14Q-3 19 8 15',.3,'#fff8c155')+
    group('rotate(-23)',group('translate(.2 .48)',rim(seams,.82,'#fff4baad'))+rim(seams,.8,'#21110cdf'))+
    oval(-7.2,-10.8,4.3,1.65,'#fffff895')+
    rim('M-19 4A19.4 19.4 0 0 1-1-19.4M13 14.5A19 19 0 0 1 1 19.6',.47,'#fff5d6dc')+
    sparkle(-10,-10,.53)+'</g>';
}
function sphere(x,y,r,metal='gold'){
  return group('translate('+x+' '+y+') scale('+r/20+')',use('ball-'+metal));
}
function plate(tag,cy,wide=51){
  const left=56-wide/2;
  return rect(left-1,cy-6.5,wide+2,13,'#160f0a',1.4)+rect(left,cy-6.2,wide,12.4,'gilded')+
    rect(left+.75,cy-5.5,wide-1.5,11,'label',.7)+rim('M'+(left+2)+' '+(cy-4.8)+'h'+(wide-4),.5)+
    oval(left+3.5,cy,.85,.85,'#6b4217')+oval(112-left-3.5,cy,.85,.85,'#6b4217')+
    stamp(tag,56,cy+2,tag.length>8?5.1:5.8);
}
function plinth(tag,metal='gold',wood=false){
  return rect(15,135,82,7,'ebony',1.7)+rect(17,134,78,2.3,metal)+rim('M17 134.4H95',.45)+
    path('M18 134L21 113H91L94 134Z',wood?'oak':'ebony')+
    path('M21 113H91L87 117H25Z','#ffffff2f')+path('M21 113L25 117L23 134H18Z','#ffffff21')+
    path('M91 113L87 117L89 134H94Z','#0005')+rect(19,111,74,2.7,metal)+rect(14,108,84,4,'ebony')+
    rim('M14.5 108.7H97M17 141H95',.57,'#ffffff88')+
    oval(56,107.8,41.7,1.8,'tile')+plate(tag,124.5)+rim('M22 137.8H90',.4,'#9f9277');
}
function circleBase(tag,modern,metal='gold'){
  const body=modern?'gold':'ebony';
  return oval(56,139,40,4,'ebony')+rect(16,132,80,7,metal,0)+oval(56,138,40,3.5,metal)+
    oval(56,132,40,3,'gilded')+oval(56,131,38,3,body)+rect(18,116,76,15,body,0)+
    oval(56,116,38,3.3,'gilded')+oval(56,115,37,2.6,metal)+oval(56,115,32,2,'#20120688')+
    rim('M18 132Q56 138 94 132M18 138Q56 144 94 138',.7,'#ffecae90')+
    rim('M18 134Q56 140 94 134',.78,'#5027026b')+
    (modern?rect(27,120,58,11,'#522c1177',.8)+stamp(tag,56,127.5,5.8,'#fffbe4'):plate(tag,125,58));
}
function champion(modern){
  // Engraved net follows the taper, including the reflected side of the rim.
  const mesh='M29 56L59 85M31 72L70 109M36 90L63 115M37 107L45 115M50 59L57 66M31 72L46 58M35 87L57 66M36 103L59 81M40 115L63 93M57 115L69 104';
  return circleBase('CHAMPIONS',modern)+
    path('M36 115C38 85 23 52 16 43L61 53C54 67 58 91 79 115Q56 119 36 115Z','gold')+
    path('M36 115Q39 81 22 49L36 55Q47 81 43 116Z','#fff3a366')+
    path('M50 60Q50 104 64 116L78 115Q53 88 61 54Z','#46210b8a')+
    path('M20 48L59 57L56 68L26 61Z','#2a11044f')+
    rim('M38 115Q39 83 22 50M40 114Q42 87 33 58M49 63Q50 103 62 115',.78)+
    rim(mesh,.65,'#5e340eb8')+group('translate(0 .52)',rim(mesh,.48,'#fff1b0d5'))+
    rim('M24 58Q39 74 36 114M57 60Q52 81 75 114',.46,'#fffccbc5')+
    group('rotate(16 39 49)',oval(41,46,30,5,'gilded')+oval(41,46,27,3,'#49240f')+
      path('M11 46Q41 55 71 46V53Q41 63 11 53Z','gold')+rim('M12 46Q41 55 70 46M12 53Q41 62 69 53',.85))+
    sphere(63.5,35,26.5)+rim('M32 52Q44 58 61 61',.76,'#ffefb5')+
    sparkle(23,45,.55)+sparkle(80,119,.42);
}
function finals(modern){
  return circleBase('FINALS MVP',modern,'silver')+
    path('M27 114Q37 81 20 43L56 58Q46 85 72 115Z','silver')+
    path('M43 114Q39 82 26 51L34 58Q45 85 51 115Z','#101c38a6')+
    path('M26 54Q40 66 53 63L52 70L31 77Z','#10213759')+
    path('M37 115Q46 91 63 82Q86 66 89 32L74 51C71 89 24 76 24 115Z','gold')+
    path('M23 115C24 76 73 86 73 51L87 31Q83 74 54 83Q29 96 29 115Z','silver')+
    rim('M24 112C27 83 74 86 78 46M29 59Q39 65 51 66',.75,'#f2feff')+
    rim('M28 113C35 81 69 90 82 55',.74,'#fffadf')+
    sphere(56,modern?31:34,modern?23:21)+
    path('M19 41Q53 73 90 33Q84 54 72 58Q46 73 23 54Z','silver')+
    rim('M19 41Q53 73 90 33M23 54Q50 74 78 54',1,'#fff')+
    rim('M23 47Q54 73 87 40',.5,'#394c6bac')+sparkle(35,52,.66);
}
// Cast reliefs use a neutral, faceless figure. The pose changes with the award.
function athlete(high=false,metal='bronze'){
  const limb=d=>path(d,metal,'stroke="#3e2010" stroke-width=".38" stroke-linejoin="round"');
  const edge=(d,w=.6)=>rim(d,w,'#ffe3a7');
  const shade=d=>path(d,'#32170983');
  const head=limb('M48 26L48 21Q45 18 46 16Q44 10 49 7Q55 4 59 9L60 14L61 17L59.5 18L58 22Q57 23 54 23L56 27L52 29Z')+
    shade('M47 17Q43 8 52 6Q57 5 59 10L51 11L49 16L47 15ZM50 18L55 23L54 23L55 26L51 25Z')+
    edge('M47 13Q46 8 53 7M51 13L54 12L59 13M56 14L58 16M53 16L51 17M51 19L55 22L57 22M47 18L48 20')+
    rim('M54 14L56 14M57 19L59 19M49 15L49 18',.65,'#371605');
  const arms=limb(high?'M58 28Q63 25 66 24L73 16Q76 11 80 8L83 3L84 7L90 5L90 10L81 12Q78 22 71 30Q65 39 60 36Z':
    'M59 29Q64 23 69 27Q73 31 73 35L78 43Q80 39 87 38L92 34L97 32L95 34L101 32L100 35L95 39Q91 40 89 42L79 50Q76 53 73 51L64 41Q60 36 59 29Z')+
    limb(high?'M43 28Q36 26 33 32L24 43Q18 45 13 50L9 52L4 56L5 58L11 55L16 56L14 53L25 51Q32 50 42 39Z':
    'M43 27Q36 23 33 30L30 40Q29 46 26 48Q21 51 19 58L14 64Q9 64 6 69L8 70L13 67L18 70L23 71L19 66Q21 61 28 57Q33 53 34 49Q40 41 42 34Z')+
    (high?edge('M65 28L74 19L79 9M33 36L26 47L14 55'):edge('M62 29Q67 25 70 30M68 33L73 42M78 45Q83 41 90 39M94 36L99 34M35 31L31 43L27 49Q23 52 21 57L15 65M9 67L14 65L19 68'))+
    (high?'':shade('M64 39L69 39L76 50L81 49Q76 55 73 50ZM27 57L33 49Q33 54 27 57ZM35 40L39 30L40 36L35 45Z'));
  const legs=limb(high?'M36 75L30 82L26 87Q22 90 19 90L8 85L4 86L13 73L16 74L15 79L19 81L24 75L32 66Z':
    'M34 71L45 76Q42 84 38 86Q37 92 32 98L29 103L30 109H16L14 107L21 104Q25 101 27 96Q27 91 31 86L33 83Z')+
    limb(high?'M59 74L66 87Q64 93 70 100L69 108H83L84 106L76 102Q73 97 75 87L70 73L68 69Z':
    'M59 76L67 68L78 77Q81 80 79 85L77 100L78 104L87 107L87 109H71L70 102L71 99L69 89L70 83Q65 82 59 76Z')+
    (high?edge('M10 80L16 84L21 85L34 70M64 80L69 87Q67 89 72 97M70 106H80')+shade('M18 87L24 86L21 89L17 88ZM71 96L74 91L74 99Z'):edge('M36 80L34 86L30 92L28 98M22 106L26 104M66 75L75 81L73 86L74 96M73 103L77 104L80 106')+
      rim('M16 107H28M71 107H83M27 99L30 100M71 98L76 99',.62,'#462716'));
  const jersey=limb('M40 26L47 25Q52 30 57 25L63 26Q61 35 65 37L61 46L58 51L61 56L41 57L40 54L42 48L38 38Q42 35 40 26Z')+
    limb('M41 55L59 55L68 63L75 70L63 79L52 73L46 82L30 76Q31 68 35 65Z')+
    edge('M42 27Q43 36 40 38M46 27Q53 35 58 27M61 29L61 35M50 34Q53 32 58 33M43 48L47 53M44 54L58 53M41 57L59 57M40 60Q35 66 33 72M32 74L45 80M63 77L73 69',.84)+
    shade('M42 41L47 49L55 51L45 51ZM49 52L59 45L57 49ZM57 57L73 69L66 67L60 62ZM45 75L49 60L50 71L46 79ZM61 37L64 37L60 44L54 46Z')+
    edge('M45 39Q49 42 56 39M56 62L64 71M42 62L39 72M39 72L42 74M59 50L57 54');
  return arms+legs+jersey+head+edge('M45 43L47 47M54 51L57 48M53 62L52 72M42 67L41 74M43 55L58 55')+
    shade('M44 61L39 73L40 65L34 71ZM56 39L62 38L57 41L47 45L45 42L50 43ZM47 28L50 31L55 32L48 33Z')+
    edge('M46 34Q50 37 57 34M44 58H58M42 61L36 72M55 63L60 68L61 73M39 76L42 77',.38)+
    (high?'':edge('M22 105L26 107M24 104L29 106M74 105H78M74 106H79M69 35L71 39M94 37L97 36M25 56L20 62',.4))+
    (high?sphere(87,5,8,'gold'):sphere(14,79,11,metal));
}
function mvp(modern){
  return plinth('MVP',modern?'gold':'bronze',!modern)+
    (modern?path('M27 108L35 98L33 89L47 74L67 84L79 107Z','bronze')+
      path('M31 105L43 86L50 79L43 100L55 92L62 85L56 102L72 94L77 105Z','#27131d78')+
      rim('M31 103L35 97L34 90L50 75M38 103L53 88L50 97L65 90',.58)+
      group('translate(10 8) scale(.92)',athlete(true,'gold'))+sparkle(86,10,.45):
      group('translate(4 0)',athlete()));
}
function star(x,y,r,metal){
  const points=Array.from({length:10},(_,i)=>[x+Math.sin(Math.PI*i/5)*r*(i%2?.46:1),y-Math.cos(Math.PI*i/5)*r*(i%2?.46:1)].map(n=>+n.toFixed(2)));
  return path('M'+points.join('L')+'Z',metal,'stroke="#fffadc9e" stroke-width=".7"')+
    points.map(([a,b],i)=>path('M'+x+' '+y+'L'+a+' '+b+'L'+points[(i+1)%10]+'Z',i%2?'#fff4c34d':'#200e085b')).join('');
}
function wreath(metal){
  const branch=rim('M56 94Q29 85 29 62',.8,metal)+Array.from({length:8},(_,i)=>
    group('translate(56 63) rotate('+(1-i*12)+') translate(-27 0)',
      path('M0 0Q-6-4-3-10Q1-8 0 0M1 1Q0-5 4-6Q6-3 1 1',metal))).join('');
  return branch+group('translate(112 0) scale(-1 1)',branch);
}
function shield(metal){
  return path('M34 46L56 37L78 46Q75 76 56 87Q36 74 34 46Z',metal)+
    path('M38 49L56 41L74 49Q70 75 56 82Q40 70 38 49Z','tile')+
    rim('M39 49L56 42L73 49Q68 74 56 81Q41 69 39 49',.78,'#ffecadba')+sphere(56,59,11,metal);
}
function jersey(metal,number){
  return path('M30 42L45 34Q56 49 67 34L82 42Q73 60 83 63L80 89H32L29 63Q39 60 30 42Z',metal)+
    path('M34 44L45 39Q56 53 67 39L78 44Q71 56 79 65L77 85H35L33 65Q41 56 34 44Z','tile')+
    rim('M35 82H77M37 65L39 78M75 65L73 78',.8,metal)+
    (number?'<text x="56" y="72" text-anchor="middle" style="font:900 22px Arial,sans-serif;fill:#ffdf96">'+number+'</text>':star(56,65,16,metal));
}
function plaque(key,tag,metal,number){
  const crest=key==='jersey'?jersey(metal,number):key==='allDefense'?shield(metal):
    key==='allStar'?star(56,65,30,metal)+sphere(56,64,11,metal):
    wreath(metal)+(key==='hall'?star(56,62,19,'gold'):sphere(56,64,17,metal));
  return path('M16 17H96V121L85 134H27L16 121Z','oak')+
    path('M20 21H92V119L82 129H30L20 119Z','ebony')+
    rect(22,23,68,99,metal)+rect(23.5,24.5,65,96,'tile')+
    rim('M27 29H85V116H27Z',.55,metal)+
    path('M25 25H87V50L25 76Z','#fffef511')+
    [26,86].map(x=>oval(x,27,1.05,1.05,metal)+oval(x,118,1.05,1.05,metal)).join('')+
    (['allDefense','jersey','allStar'].includes(key)?'':star(56,38,4.6,metal))+
    crest+plate(tag,106)+rim('M26 23H86',.52,'#fffaddaf');
}
const tags={roy:'ROY',sixth:'6TH MAN',dpoy:'DPOY',mip:'MIP',pts:'PTS',ast:'AST',stl:'STL',reb:'REB',blk:'BLK',
  allStar:'ALL-STAR',allStarMvp:'AS MVP',allDefense:'DEFENSE',allNBA:'ALL-NBA',allRookie:'ROOKIE',weekly:'WEEK',jersey:'JERSEY',hall:'HOF'};
// This small cast numeral is a relief, so it keeps the same facets at all sizes.
function sixth(){
  return path('M75 36Q58 39 53 51C82 42 89 90 57 90C17 90 33 26 75 23ZM56 61A9 9 0 1 0 56 79A9 9 0 1 0 56 61','gold','fill-rule="evenodd"')+
    rim('M37 72Q34 35 74 24M54 54Q66 49 73 59M48 76Q56 86 64 76',.9);
}
function ascent(){
  return path('M39 63L56 46L73 63V78L56 62L39 78ZM39 83L56 66L73 83V94L56 79L39 94Z','gold')+
    rim('M40 64L56 48L72 64M40 84L56 68L72 84',.8)+star(56,32,13,'gold');
}
function glass(key){
  const tag=tags[key];
  let mesh='';
  for(let i=0;i<6;i++){
    const y=24+11*i,x=32+i*1.2;
    mesh+=rim('M'+x+' '+y+'L'+(109-x)+' '+(y+24)+'M'+(112-x)+' '+y+'L'+(x+3)+' '+(y+24),.5,'#ffffff5c');
  }
  return plinth(tag,'silver')+path('M24 19L56 8L88 19L77 108H35Z','jewel')+
    path('M29 24L56 14L83 24L73 104H39Z','crystal')+mesh+
    rim('M25 19L56 9L87 19L77 106H36L25 19L37 28H75L86 20M30 24L39 103H73L82 24',.88,'#e7fafb')+
    path('M29 25L56 14L83 25L80 43L33 67Z','#ddfaff21')+
    (key==='dpoy'?shield('gold'):key==='mip'?ascent():key==='sixth'?group('translate(11 12) scale(.8)',sixth()):star(56,58,26,'gold'))+
    sparkle(30,22,.58);
}
function starMvp(modern){
  let levels='';
  for(let i=0;i<(modern?4:2);i++){
    const x=23+i*4,y=104-i*14;
    levels+=rect(x,y-14,112-2*x,14,i%2?'jewel':'silver')+rim('M'+x+' '+(y-12)+'h'+(112-2*x),1,'#ffffff')+
      rim('M'+x+' '+(y-2)+'h'+(112-2*x),1,'#142036')+rect(x+4,y-10,104-2*x,6,'#172b4955');
  }
  const center=modern?36:54;
  return plinth('AS MVP','silver')+rect(21,104,70,5,'silver')+levels+star(56,center,31,'silver')+
    sphere(56,center,12,'gold')+sparkle(56,center-29,.43);
}
function statue(key){
  const award=key==='sixth'?sixth():key==='mip'?ascent():null;
  return plinth(tags[key],'bronze',true)+(award?
    path('M24 107L28 26L56 12L84 26L88 107Z','bronze')+
    path('M28 104L31 28L56 16L81 28L84 104Z','tile')+award:
    group('translate(9 10) scale(.9)',athlete(key==='dpoy','bronze')));
}
function leader(key){
  const metal={pts:'gold',reb:'bronze',ast:'silver',blk:'gold',stl:'silver'}[key];
  const inset=key==='blk'?group('translate(34 62) scale(.39)',shield('silver')):
    key==='stl'?group('translate(36 64) scale(.36)',ascent()):star(56,87,10,key==='reb'?'gold':'silver');
  return plinth(tags[key],metal)+path('M25 108Q46 88 41 52H71Q66 88 87 108Z',metal)+
    path('M38 104Q48 82 48 63H64Q64 82 74 104Z','#0e1324a8')+
    rim('M36 105Q48 76 46 62M76 105Q64 76 66 62',.72,'#fff7e8')+
    inset+oval(56,61,25,7,metal)+sphere(56,37,27,metal)+
    path('M30 55Q56 75 82 55L75 66Q56 77 37 66Z',metal)+rim('M30 55Q56 75 82 55',.72);
}
function exhibit(key,era,tier,number){
  if(key==='mvp')return mvp(era);
  if(key==='champion')return champion(era);
  if(key==='fmvp')return finals(era);
  if(key==='allStarMvp')return starMvp(era);
  if(['dpoy','roy','sixth','mip'].includes(key))return era?glass(key):statue(key);
  if(['pts','reb','ast','blk','stl'].includes(key))return leader(key);
  return plaque(key,Object.hasOwn(tags,key)?tags[key]:'NBA',tier===3?'bronze':tier===2||key==='weekly'?'silver':'gold',number);
}
const modernYear={champion:2021,fmvp:2021,allStarMvp:2021,mvp:2022,dpoy:2022,roy:2022,sixth:2022,mip:2022};
const jerseyNo=h=>h.key==='jersey'&&/^\d{1,2}$/.test(h.number)?String(h.number):'';
const shape=h=>[
  /^[a-zA-Z]+$/.test(h.key)?h.key:'award',Number(h.year>=modernYear[h.key]),[2,3].includes(h.tier)?h.tier:1,
  ...(jerseyNo(h)?[jerseyNo(h)]:[])
].join('-');
// Use symbols once. Repeated awards still have independent dates and controls.
export function metals62(items){
  const symbols=new Map();
  for(const h of items)if(!symbols.has(shape(h)))symbols.set(shape(h),h);
  if(!symbols.size)return '';
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
    '<clipPath id="t62-ball-cut"><circle r="20"/></clipPath>'+
    Object.entries(finish).map(([id,colors])=>band(id,colors,vertical.has(id)?'x2="0" y2="1"':'')).join('')+
    Object.entries(orb).map(([id,colors])=>
      '<radialGradient id="t62-'+id+'-orb" cx=".4" cy=".32" r=".71" fx=".31" fy=".25">'+
      stops(colors,[0,.14,.34,.54,.71,.84,.95,1])+'</radialGradient>'+globe(id)).join('')+
    [...symbols].map(([k,h])=>'<g id="t62-'+k+'">'+exhibit(h.key,h.year>=modernYear[h.key],h.tier,jerseyNo(h))+'</g>').join('')+'</defs></svg>';
}
export function miniature62(item){
  return '<svg viewBox="0 0 112 148" aria-hidden="true" focusable="false">'+use(shape(item))+'</svg>';
}
