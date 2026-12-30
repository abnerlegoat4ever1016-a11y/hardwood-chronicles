// Original miniature exhibits. One set of metal finishes and silhouettes per case.
const band=(id,colors,axis='')=>'<linearGradient id="t62-'+id+'" '+axis+'>'+colors.split(' ').map((color,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+color+'"/>').join('')+'</linearGradient>';
const url=id=>'url(#t62-'+id+')';
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+(fill.startsWith('#')||fill==='none'?fill:url(fill))+'" '+extra+'/>';
const rim=(d,width=.9,color='#fff5c4')=>path(d,'none','stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round"');
const rect=(x,y,w,h,id,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+url(id)+'"/>';
const use=(id,extra='')=>'<use href="#t62-'+id+'" '+extra+'/>';
const stamp=(text,x,y,size,color='#3c2013')=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font:bold '+size+'px Georgia,serif;letter-spacing:.5px;fill:'+color+'">'+text+'</text>';
const finish={
  gold:'522509 c07818 ffe284 fffed9 c48321 955104 f8c959 fff9be af6509 572507',
  silver:'22293a 8192a4 fdfefa a8c3d0 5f7082 31394d afc4d0 ffffff bccbd5 525464',
  bronze:'35180b 804022 e79752 f7cc91 a1552c 642e19 bc7341 e9a464 6c3117 48220d',
  ebony:'080d13 48414a 24232a 14161e 080b0f 25212a 4d463e 090d15',
  oak:'28170f 73432c 4a2919 6a3c23 28150c',
  label:'a67538 efcb80 fbe6a5 c59856',
  jewel:'163853 6e96aa deeef4 7490a5 213c50 afcbd7 f3faf8 577a92 243442'
};
function sphere(x,y,r,metal='gold',tilt=-22){
  return '<g transform="translate('+x+' '+y+') rotate('+tilt+') scale('+r/20+')">'+
    '<circle r="20" fill="'+url(metal+'-orb')+'" stroke="#fff9df" stroke-opacity=".65" stroke-width=".55"/>'+
    rim('M-20 0H20M0-20Q-6 0 0 20M-12-16C-5-5-6 5-12 16M12-16C3-9 2 8 12 16',.95,'#281906ad')+
    rim('M-19 .7H19M.65-19.4Q-5.1 0 .65 19.6M12.7-15C4-9 3 9 12.7 15',.52,'#fffde19e')+
    '<ellipse cx="-4" cy="-13" rx="9" ry="3" fill="#ffffff" opacity=".36"/>'+rim('M-16-10Q-12-17-3-18M11 14Q16 9 17 6',1.2)+'</g>';
}
function plinth(tag,metal='gold',wood=false){
  return rect(18,134,76,8,'ebony')+rect(20,133,72,2,metal)+
    path('M23 133L26 111L86 111L89 133Z',wood?'oak':'ebony')+
    rect(23,110,66,4,metal)+rect(14,108,84,3,'ebony')+rect(34,117,44,12,'label')+
    rim('M35 128H77V118H35Z',.5,'#835423')+stamp(tag,56,125,5.6)+rim('M21 135H90',.7);
}
function champion(modern){
  // Tilted rim and offset basketball above a flared net.
  const base=modern?rect(18,126,78,14,'gold',3)+rect(20,116,74,10,'gold',3)+rim('M20 127H93M21 131H92',1,'#7d4a09'):
    rect(14,130,84,10,'gold')+rect(17,127,78,4,'gold')+rect(21,117,70,10,'gold')+stamp('CHAMPIONS',56,124,4.6);
  return base+path('M36 117C38 85 23 52 16 43L61 53C54 67 58 91 79 117Z','gold')+
    path('M36 116Q39 81 22 49L36 55Q47 81 43 116Z','#fff3a365')+
    path('M50 60Q50 104 64 117L78 117Q53 88 61 54Z','#5722024d')+
    rim('M38 115Q39 83 22 50M40 114Q42 87 33 58M49 63Q50 103 62 115',1.3)+
    rim('M31 73L56 90M35 89L67 109M35 81L55 68M36 103L59 85M45 115L65 101',.75,'#ffec9ca1')+
    '<g transform="rotate(16 38 49)">'+rect(12,44,57,9,'gold',3)+rim('M14 45H66',1.6)+'</g>'+
    sphere(63,34,27)+rim('M19 129H92M24 118H87',.9);
}
function finals(modern){
  return rect(23,133,66,7,'gold')+rect(26,128,60,6,'silver')+
    path('M30 128Q35 90 21 50L56 59Q46 96 70 128Z','silver')+
    path('M43 128Q39 87 26 56L34 58Q45 91 51 128Z','#101c3866')+
    path('M37 127Q47 101 62 91Q83 74 85 39L72 55C71 91 24 87 24 127Z','gold')+
    path('M23 128C24 86 72 93 70 55L82 32Q78 78 54 89Q30 104 29 128Z','silver')+
    rim('M24 122C30 94 74 91 76 53M28 57L50 65',1.5,'#f2feff')+
    sphere(56,modern?32:36,modern?23:21,'gold',-33)+
    path('M19 42Q53 72 85 39Q82 52 77 54Q50 79 23 55Z','silver')+
    rim('M19 42Q53 72 85 39',1.5,'#ffffff')+rect(26,125,59,4,'gold')+
    stamp('FINALS MVP',56,133,4.6);
}
// Cast reliefs use a neutral, faceless figure. The pose changes with the award.
function athlete(high=false,metal='bronze'){
  const limb=d=>path(d,metal,'stroke="#3e2010" stroke-width=".38" stroke-linejoin="round"');
  const edge=(d,w=.6)=>rim(d,w,'#ffe3a7');
  const shade=d=>path(d,'#32170983');
  const head=limb('M49 27Q50 25 48 22L46 20Q45 17 47 17C44 8 50 6 55 7Q62 8 61 15L60 16L61 19L59 20L58 24Q57 25 54 24L55 28L49 29Z')+
    shade('M47 17Q43 8 53 7Q60 7 61 12Q57 10 51 12L50 17L49 18L48 16ZM50 20L56 24L54 24L54 27L51 25Z')+
    edge('M47 13Q47 9 54 8M51 14L54 12L59 13M55 15L58 15M56 18L58 19M52 19L55 22L57 22M47 18L48 20')+
    rim('M54 16L56 16M58 20L59 20M52 16L53 18',.65,'#371605');
  const arms=limb(high?'M58 28Q63 27 65 24L72 17Q74 11 80 5L86 5L81 12Q78 22 71 30Q65 39 60 36Z':
    'M59 29Q64 23 69 27Q73 31 73 35L78 43Q80 39 87 38L92 34L97 32L95 34L101 32L100 35L95 39Q91 40 89 42L79 50Q76 53 73 51L64 41Q60 36 59 29Z')+
    limb(high?'M43 28Q36 26 33 32L24 46L14 53L12 58L30 51L42 39Z':
    'M43 27Q36 23 33 30L30 40Q29 46 26 48Q21 51 19 58L14 64Q9 64 6 69L8 70L13 67L18 70L23 71L19 66Q21 61 28 57Q33 53 34 49Q40 41 42 34Z')+
    (high?edge('M65 28L74 19L79 9M33 36L26 47L14 55'):edge('M62 29Q67 25 70 30M68 33L73 42M78 45Q83 41 90 39M94 36L99 34M35 31L31 43L27 49Q23 52 21 57L15 65M9 67L14 65L19 68'))+
    (high?'':shade('M64 39L69 39L76 50L81 49Q76 55 73 50ZM27 57L33 49Q33 54 27 57ZM35 40L39 30L40 36L35 45Z'));
  const legs=limb(high?'M34 75L22 81L30 99L36 103L33 107L22 104L12 81L32 67Z':
    'M34 71L45 76Q42 84 38 86Q37 92 32 98L29 103L30 109H16L14 107L21 104Q25 101 27 96Q27 91 31 86L33 83Z')+
    limb(high?'M59 74L67 91L64 103L62 108H76L76 104L72 102L76 86L68 69Z':
    'M59 76L67 68L78 77Q81 80 79 85L77 100L78 104L87 107L87 109H71L70 102L71 99L69 89L70 83Q65 82 59 76Z')+
    (high?'':edge('M36 80L34 86L30 92L28 98M22 106L26 104M66 75L75 81L73 86L74 96M73 103L77 104L80 106')+
      rim('M16 107H28M71 107H83M27 99L30 100M71 98L76 99',.62,'#462716'));
  const jersey=limb('M40 26L47 25Q52 30 57 25L63 26Q61 35 65 37L61 46L58 51L61 56L41 57L40 54L42 48L38 38Q42 35 40 26Z')+
    limb('M41 55L59 55L68 63L75 70L63 79L52 73L46 82L30 76Q31 68 35 65Z')+
    edge('M42 27Q43 36 40 38M46 27Q53 35 58 27M61 29L61 35M50 34Q53 32 58 33M43 48L47 53M44 54L58 53M41 57L59 57M40 60Q35 66 33 72M32 74L45 80M63 77L73 69',.84)+
    shade('M42 41L47 49L55 51L45 51ZM49 52L59 45L57 49ZM57 57L73 69L66 67L60 62ZM45 75L49 60L50 71L46 79ZM61 37L64 37L60 44L54 46Z')+
    edge('M45 39Q49 42 56 39M56 62L64 71M42 62L39 72');
  return arms+legs+jersey+head+(high?sphere(87,7,7,'gold'):sphere(14,79,11,metal));
}
function mvp(modern){
  return plinth('MVP',modern?'gold':'bronze',!modern)+
   (modern?'<g transform="translate(7 4) scale(.96)">'+athlete(true,'gold')+'</g>':athlete());
}
function star(x,y,r,metal){
  const points=Array.from({length:10},(_,i)=>[x+Math.sin(Math.PI*i/5)*r*(i%2?.46:1),y-Math.cos(Math.PI*i/5)*r*(i%2?.46:1)]);
  return path('M'+points.join('L')+'Z',metal)+points.map(([a,b],i)=>path('M'+x+' '+y+'L'+a+' '+b+'L'+points[(i+1)%10]+'Z',i%2?'#fff4c351':'#37180540')).join('');
}
function plaque(tag,metal){
  return path('M16 19H96V121L85 134H27L16 121Z','oak')+
    path('M20 23H92V119L82 129H30L20 119Z','ebony')+
    rect(23,26,66,96,metal)+rect(25,28,62,92,'ebony')+
    star(56,66,34,metal)+sphere(56,64,14,metal)+
    rect(30,100,52,13,'label')+stamp(tag,56,109,6)+rim('M26 30H85',1.2);
}
const tags={roy:'ROY',sixth:'6TH MAN',dpoy:'DPOY',mip:'MIP',pts:'PTS',ast:'AST',stl:'STL',reb:'REB',blk:'BLK',
  allStar:'ALL-STAR',allStarMvp:'AS MVP',allDefense:'DEFENSE',allNBA:'ALL-NBA',allRookie:'ROOKIE',weekly:'WEEK',jersey:'JERSEY',hall:'HOF'};
function glass(tag){
  let mesh='';
  for(let y=0;y<6;y++)mesh+=rim('M30 '+(24+12*y)+'l51 28m0 -28l-51 28',.75,'#ffffff8c');
  return plinth(tag,'silver')+path('M26 19H86L77 108H35Z','jewel')+
    path('M32 25H80L72 100H40Z','#13334999')+mesh+rim('M28 20H85L77 106H37L28 20L38 29H76L84 21',1.2,'#f0fcff')+
    (tag==='DPOY'?path('M38 48L56 40L74 48Q73 71 56 83Q38 70 38 48Z','gold'):star(56,58,24,'gold'))+sphere(56,58,10);
}
function starMvp(modern){
  let levels='';
  for(let i=0;i<(modern?4:2);i++){
    const x=25+i*4,y=104-i*14;
    levels+=rect(x,y-14,112-2*x,14,i%2?'jewel':'silver')+rim('M'+x+' '+(y-11)+'h'+(112-2*x),1.2,'#ffffff');
  }
  return plinth('AS MVP','silver')+rect(23,104,66,5,'silver')+levels+star(56,modern?32:51,31,'silver')+sphere(56,modern?32:51,11,'gold');
}
function statue(key,label){
  if(key==='sixth')return plinth(label,'bronze',true)+path('M27 107L31 25H55L84 60L73 108Z','bronze')+star(52,70,25,'gold');
  return plinth(label,'bronze',true)+'<g transform="translate(9 11) scale(.88)">'+athlete(key==='dpoy','bronze')+'</g>';
}
function exhibit(key,era,tier){
  if(key==='mvp')return mvp(era);
  if(key==='champion')return champion(era);
  if(key==='fmvp')return finals(era);
  if(key==='allStarMvp')return starMvp(era);
  if(['dpoy','roy','sixth','mip'].includes(key))return era?glass(tags[key]):statue(key,tags[key]);
  if(['pts','reb','ast','blk','stl'].includes(key))return plinth(tags[key],'gold')+
    path('M30 108L49 56H63L82 108Z','gold')+star(56,90,15,'bronze')+sphere(56,45,28);
  return plaque(tags[key]??'NBA',tier===3?'bronze':tier===2||key==='weekly'?'silver':'gold');
}
const modernYear={champion:2021,fmvp:2021,allStarMvp:2021,mvp:2022,dpoy:2022,roy:2022,sixth:2022,mip:2022};
const shape=h=>[/^[a-zA-Z]+$/.test(h.key)?h.key:'award',Number(h.year>=modernYear[h.key]),Number(h.tier)||1].join('-');
// Use symbols once. Repeated awards still have independent dates and controls.
export function metals62(items){
  const symbols=new Map();
  for(const h of items)if(!symbols.has(shape(h)))symbols.set(shape(h),h);
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
   Object.entries(finish).map(([id,colors])=>band(id,colors)).join('')+
   Object.entries({gold:['fffdef','ffe492','df9719','80400b','f0b545'],silver:['fff','dfedf1','8b9eb3','192636','b3bccf'],bronze:['ffe4af','e69a64','9f5221','36150c','cc7a41']}).map(([id,colors])=>
     '<radialGradient id="t62-'+id+'-orb" cx=".4" cy=".32" r=".71" fx=".31" fy=".25">'+
       colors.map((s,i)=>'<stop stop-color="#'+s+'" offset="'+[0,.22,.52,.84,1][i]+'"/>').join('')+'</radialGradient>').join('')+
     [...symbols].map(([k,h])=>'<g id="t62-'+k+'">'+exhibit(h.key,h.year>=modernYear[h.key],h.tier)+'</g>').join('')+'</defs></svg>';
}
export function miniature62(item){
  return '<svg viewBox="0 0 112 148" aria-hidden="true" focusable="false">'+use(shape(item))+'</svg>';
}