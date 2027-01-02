import {clubLogos} from './team-logos.js?v=0.9.18.87';

const teamName={CLE:'骑士',ATL:'老鹰',BOS:'凯尔特人',CHA:'山猫',CHI:'公牛',DAL:'小牛',DEN:'掘金',DET:'活塞',GSW:'勇士',HOU:'火箭',IND:'步行者',LAC:'快船',LAL:'湖人',MEM:'灰熊',MIA:'热火',MIL:'雄鹿',MIN:'森林狼',NJN:'篮网',NOH:'黄蜂',NYK:'尼克斯',ORL:'魔术',PHI:'76人',PHO:'太阳',POR:'开拓者',SAC:'国王',SAS:'马刺',SEA:'超音速',TOR:'猛龙',UTA:'爵士',WAS:'奇才'};
export const team=id=>Object.hasOwn(teamName,id)?teamName[id]:id;

// Theme colours and original fallback artwork for fictional or missing identities.
// Three inks per identity: display colour, trim, and a dark ink for text and the sidebar.
// Colours are screen adaptations. Franchise IDs stay stable even when a team moves.
const badges = {
  // Wing, shamrock, horns, and a sabre over a shield.
  ATL:['#a71930','#ffcc43','#33111c','M10 21L36 18Q46 16 50 25L54 32 44 29 31 47 21 46 35 31 17 32 13 28 33 25 12 25Z','M41 23l4 1'],
  BOS:['#006b43','#eed597','#042f22','M30 35C14 46 9 29 18 26Q20 19 28 27C16 9 41 8 37 24C49 12 56 34 42 34C54 46 36 51 34 37L29 51 23 50Q29 43 30 35Z','M32 32l-1-9 M32 32l-9-2 M32 32l9-5 M32 32l9 8'],
  CHI:['#bb1534','#f3d8da','#21161f','M11 16Q18 25 25 23L32 21 39 23Q46 25 53 16Q54 29 43 32L39 47 32 52 25 47 21 32Q10 29 11 16Z','M24 32l5 3 M40 32l-5 3 M29 45h6'],
  CLE:['#860038','#ffbd31','#041e42','M17 17H40L34 23H23V34L17 42ZM27 45L32 49Q48 42 47 25L41 31 39 37 32 42ZM16 48L21 41 18 37 21 34 24 36Q40 18 51 15Q47 24 28 40L30 44 27 46 24 44 19 51Z'],
  // A running horse, alpine ridgeline, piston and suspension bridge.
  DAL:['#00538a','#a9d2ef','#061f32','M15 46L28 32 19 34 28 23 21 24 39 12 39 20 51 35 46 41 33 34 34 41 29 48Z','M38 27l2 1 M17 37l-3 3'],
  DEN:['#234e79','#ffca51','#102a43','M9 40L21 22 25 27 33 12 46 32 49 28 55 40ZM26 32L33 26 39 31 33 20ZM17 43H48L42 48H22Z'],
  DET:['#b2153c','#c8e4ff','#103057','M17 17H47V21H17ZM17 24H47V33H38V40A8 8 0 1 1 26 40V33H17ZM32 40a4 4 0 1 0 .1 0Z','M23 28H41'],
  GSW:['#174c91','#ffc537','#0c2250','M10 37H54V41H10ZM20 18H25V49H20ZM39 18H44V49H39ZM10 30L20 22V26L10 34ZM44 22L54 30V34L44 26ZM25 21Q32 33 39 21V26Q32 38 25 26Z'],
  // Lift-off, track chevrons, sailboat and a sunset over water.
  HOU:['#b31c37','#f5e1d5','#311020','M27 36Q28 18 42 12Q46 30 34 39ZM36 22a3 3 0 1 0 .1 0ZM26 26L15 35 25 34ZM39 37L39 48 33 42ZM27 40L32 43 20 51Z'],
  IND:['#0b3764','#ffca31','#061e38','M14 17H24L35 32 24 47H14L25 32ZM29 17H40L51 32 40 47H29L40 32Z'],
  LAC:['#164b90','#ff9892','#092545','M31 11L16 35H31ZM34 16L50 35H34ZM11 38H53L46 45H18ZM20 48Q26 45 32 48T44 48V51Q39 54 32 51T20 51Z'],
  LAL:['#552583','#fdb927','#2b1249','M13 34A19 19 0 0 1 51 34ZM12 37H52L49 41H15ZM20 44H44L39 48H25Z','M18 29L27 25 35 26 45 19 M25 33L36 30 43 31'],
  // Bear's paw, flame, antlers and a lone wolf.
  MEM:['#344e7b','#b5d9f4','#121f3b','M19 42Q17 34 27 29Q32 25 37 29Q47 34 45 42Q43 49 32 45Q21 49 19 42ZM15 24a4 6 -24 1 0 .1 0ZM24 15a4 6 -12 1 0 .1 0ZM37 15a4 6 12 1 0 .1 0ZM48 24a4 6 24 1 0 .1 0Z'],
  MIA:['#9e1639','#ffb144','#291219','M35 11Q35 22 25 29L20 23Q10 43 29 51Q23 42 34 35Q32 41 37 43L36 51Q55 43 44 22L40 29Q42 17 35 11Z'],
  MIL:['#19543b','#eddfbf','#122f25','M16 15L19 24 24 27 21 13 26 18 30 31 34 31 38 18 43 13 40 27 45 24 48 15 51 25 43 33 40 35 45 34 40 40 35 51 29 51 24 40 19 34 24 35 13 25Z','M29 39l1 1 M35 39l-1 1'],
  MIN:['#114872','#a1db70','#102536','M13 16L27 22 32 17 37 22 51 16 47 31 51 36 42 40 32 51 22 40 13 36 17 31Z','M20 28L28 33 M44 28L36 33 M29 42H35'],
  // Net, hornet, skyline and comet.
  NJN:['#284477','#ef9b9d','#182338','M11 16H53V21H11ZM14 24H19L25 45H39L45 24H50L43 50H21ZM22 24H27L30 45H27ZM37 24H42L37 45H34ZM17 31H47V35H17Z'],
  NOH:['#146171','#fce473','#331f53','M27 29Q16 14 12 23Q9 33 25 34L16 40Q23 44 28 37ZM37 29Q48 14 52 23Q55 33 39 34L48 40Q41 44 36 37ZM28 23a5 5 0 1 0 8 0L32 18ZM28 32H36L35 42 32 51 29 42Z','M29 37H35'],
  NYK:['#125096','#ff9a46','#11294b','M11 43V28H17V21H23V43H26V20H29L32 10 35 20H38V43H41V25H47V31H53V43ZM19 46H45L40 50H24Z'],
  ORL:['#0064a2','#d3e4f1','#0a213a','M38 11L41 20 51 20 43 26 46 36 38 30 30 36 33 26 25 20 35 20ZM12 46Q15 32 29 29Q19 35 18 46ZM20 51Q25 39 37 36Q29 43 27 51ZM13 29L16 25 19 29 16 33ZM41 43L44 39 47 43 44 47Z'],
  // Liberty bell, solar rays, trailblazed fir and crown.
  PHI:['#165396','#f5adb7','#102845','M14 41L20 35Q18 19 29 18V13H35V18Q46 19 44 35L50 41ZM25 44H39Q32 57 25 44Z','M34 22L29 29 34 32 30 39'],
  PHO:['#482573','#ff9940','#291838','M32 10L37 20 48 16 44 27 54 32 44 37 48 48 37 44 32 54 27 44 16 48 20 37 10 32 20 27 16 16 27 20ZM32 22a10 10 0 1 0 .1 0ZM32 26a6 6 0 1 0 .1 0Z'],
  POR:['#b21d35','#f5ede7','#211d21','M32 10L46 28H40L51 40H36V51H28V40H13L24 28H18Z','M30 40L37 33 29 30 35 24'],
  SAC:['#573288','#decee8','#26173c','M12 21L25 30 32 14 39 30 52 21 46 41H18ZM20 44H44V49H20Z','M32 30V36'],
  // Spur wheel, observation tower, claw and eighth notes.
  SAS:['#414751','#d5d8de','#181b21','M30 11H34L36 24 45 15 49 19 40 28 53 30V34L40 36 49 45 45 49 36 40 34 53H30L28 40 19 49 15 45 24 36 11 34V30L24 28 15 19 19 15 28 24ZM32 27a5 5 0 1 0 .1 0Z'],
  SEA:['#006344','#ffc551','#073729','M29 11H35V19H39L47 24H17L25 19H29ZM20 27H44L39 31H25ZM27 34H37L43 50H38L32 38 26 50H21Z'],
  TOR:['#6b3280','#ff9292','#281d36','M12 35L18 23 32 13 24 25 16 46ZM23 42L30 24 45 14 35 27 25 51ZM35 44L41 29 53 22 46 32 37 51Z'],
  UTA:['#293959','#a6e0dc','#112536','M24 21L47 14V39C47 49 31 50 31 42Q31 36 42 35V24L29 28V44C29 53 13 54 13 46Q13 39 24 40Z'],
  WAS:['#184d76','#f1cc8f','#142736','M31 10L34 22 44 27 35 29 32 40 28 30 18 27 28 22ZM42 12L45 17 51 19 45 21 42 26 40 21 34 19 40 17ZM15 46L25 33 29 37 21 51ZM41 36L45 40 41 44 37 40Z'],
  // Expansion clubs and approved changes in engine/franchises.js.
  CHA:['#174d83','#ff9855','#112947','M15 15L25 23 32 20 39 23 49 15 48 28 53 32 46 34 51 39 39 44 32 50 25 44 13 39 18 34 11 32 16 28Z','M22 30L28 32 M42 30L36 32 M30 38H34L32 41Z'],
  LOU:['#963135','#ffdc9e','#372230','M14 23Q22 15 31 18Q41 16 48 25L51 39 40 42 35 34 30 34 24 46 14 43Q22 29 14 23Z','M20 21Q32 23 35 31 M40 27l1 1'],
  OKC:['#16619a','#ffb552','#102e49','M32 12H47L34 27H49L19 53 28 36H15Z'],
  BKN:['#2e3035','#f1f2f3','#121315','M14 17H24V45H14ZM40 17H50V45H40ZM10 39H54V43H10ZM24 23Q32 33 40 23V28Q32 37 24 28Z','M19 22V33 M45 22V33'],
  KCK:['#30558f','#f5c367','#162b4a','M29 13H35V35H29ZM26 35Q16 26 20 21L13 24Q11 35 26 35ZM38 35Q48 26 44 21L51 24Q53 35 38 35ZM13 39H51L44 45H20ZM29 45H35V52H29Z'],
  NOP:['#183e5e','#d3b879','#10273b','M15 22L27 21Q28 11 38 17Q47 22 39 32L52 31Q49 50 29 47Q16 39 31 31Q38 25 34 23L27 28Z','M27 40Q39 40 43 36'],
  CHH:['#285064','#7ddee1','#261f45','M12 19L25 24 32 17 39 24 52 19 49 31 39 34 48 39 38 42 32 51 26 42 16 39 25 34 15 31Z','M23 27L30 31 M41 27L34 31 M29 38H35'],
};
const renamed={
  'Charlotte Hornets':['CHH','夏洛特黄蜂'],'Louisville':['LOU','路易斯维尔'],
  'Oklahoma City':['OKC','俄克拉荷马城'],'Oklahoma City Thunder':['OKC','雷霆'],
  'Brooklyn Nets':['BKN','布鲁克林篮网'],'New Orleans Pelicans':['NOP','鹈鹕'],
  'Kansas City':['KCK','堪萨斯城'],'Seattle':['SEA','西雅图']
};
const base=['#384d63','#efcb8c','#172a3b','M14 24H50V28H14ZM18 33H46V37H18ZM23 42H41V46H23Z'];

export function clubDisplay(w,id=w.club){
  const name=w.teams?.[id]?.name??id;
  const identity=Object.hasOwn(renamed,name)?renamed[name]:null;
  const code=identity?.[0]??id;
  const nickname=identity?.[1]??team(id);
  const short=id==='CLE'?'克利夫兰骑士':nickname;
  const colors=(Object.hasOwn(badges,code)?badges[code]:base).slice(0,3);
  return {name,short,nickname,colors,code};
}

export function clubMark(w,id=w.club){
  return badgeMarkup(clubDisplay(w,id).code);
}

// Local artwork is stored as a fixed square of pixels. No original file, metadata,
// executable markup or URL enters a save or the DOM. Canvas also works offline
// with the desktop app's default-src 'self' policy.
const side=128, bytes=side*side*4, key=code=>'hardwood.mark.rgba128.'+code;
export const hasBadge=code=>typeof code==='string'&&Object.hasOwn(badges,code);

function readPixels(code){
  try{
    const data=localStorage.getItem(key(code));
    if(data?.length!==4*Math.ceil(bytes/3))return;
    const raw=atob(data);
    if(raw.length!==bytes)return;
    const pixels=new Uint8ClampedArray(bytes);
    for(let i=0;i<bytes;i++)pixels[i]=raw.charCodeAt(i);
    return pixels;
  }catch{} // No local storage or unusable pixel data. Keep the original badge.
}
export function updateBadge(code,pixels){
  if(!hasBadge(code))throw Error('Unknown badge');
  if(pixels===null)localStorage.removeItem(key(code));
  else{
    if(!(pixels instanceof Uint8ClampedArray)||pixels.length!==bytes)throw Error('Invalid artwork');
    let raw='';
    for(let i=0;i<bytes;i+=4096)raw+=String.fromCharCode(...pixels.subarray(i,i+4096));
    localStorage.setItem(key(code),btoa(raw));
  }
  for(const el of document.querySelectorAll('.club-badge[data-badge="'+code+'"]'))el.outerHTML=badgeMarkup(code);
}

export function paintBadge(pixels){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=side;
  canvas.getContext('2d').putImageData(new ImageData(pixels,side,side),0,0);
  return canvas;
}
if(typeof customElements!=='undefined'&&!customElements.get('hc-crest')){
  customElements.define('hc-crest',class extends HTMLElement{
    connectedCallback(){
      const code=this.dataset.badge;
      if(!hasBadge(code))return;
      try{
        const pixels=readPixels(code);
        if(pixels){this.replaceChildren(paintBadge(pixels));return;}
      }catch{}
      this.outerHTML=defaultBadge(code);
    }
  });
}
export function badgeMarkup(code){
  if(hasBadge(code)&&typeof customElements!=='undefined'){
    try{
      if(localStorage.getItem(key(code))?.length===4*Math.ceil(bytes/3))
        return '<hc-crest class="club-badge" data-badge="'+code+'" aria-hidden="true"></hc-crest>';
    }catch{}
  }
  return defaultBadge(code);
}

// Bound the source dimensions before decoding. Only allow binary raster formats.
// The browser decoder verifies the full file before any pixels can be used.
export function rasterSize(mime,b){
  const u16=i=>b.getUint16(i),u24=i=>b.getUint16(i,true)+(b.getUint8(i+2)<<16);
  const tag=(i,s)=>[...s].every((c,n)=>b.getUint8(i+n)===c.charCodeAt(0));
  if(mime==='image/png'&&tag(0,'\x89PNG\r\n\x1a\n')&&tag(12,'IHDR'))return [b.getUint32(16),b.getUint32(20)];
  if(mime==='image/webp'&&tag(0,'RIFF')&&tag(8,'WEBP')){
    if(tag(12,'VP8X'))return [u24(24)+1,u24(27)+1];
    if(tag(12,'VP8 ')&&tag(23,'\x9d\x01\x2a'))return [26,28].map(i=>b.getUint16(i,true)&0x3fff);
    if(tag(12,'VP8L')&&b.getUint8(20)===47){
      const x=b.getUint32(21,true);
      return [(x&0x3fff)+1,((x>>>14)&0x3fff)+1];
    }
  }
  if(mime==='image/jpeg'&&u16(0)===0xffd8){
    for(let i=2;i<b.byteLength-8&&b.getUint8(i)===255;){
      while(b.getUint8(i)===255)i++;
      const marker=b.getUint8(i++),size=u16(i);
      if(size<2||marker===0xda||marker===0xd9)break;
      if([0xc0,0xc1,0xc2].includes(marker))return [u16(i+5),u16(i+3)];
      i+=size;
    }
  }
  throw Error('Unsupported image');
}
const safeSize=(w,h)=>w>0&&h>0&&w<=4096&&h<=4096&&w*h<=12000000;
export async function fitBadge(file){
  if(!file.size||file.size>4*1024*1024)throw Error('Invalid file size');
  const size=rasterSize(file.type,new DataView(await file.arrayBuffer()));
  if(!safeSize(...size))throw Error('Invalid dimensions');
  const src=await createImageBitmap(file);
  try{
    if(!safeSize(src.width,src.height))throw Error('Invalid bitmap');
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=side;
    const context=canvas.getContext('2d'),scale=side/Math.max(src.width,src.height);
    const w=src.width*scale,h=src.height*scale;
    context.imageSmoothingQuality='high';
    context.drawImage(src,(side-w)/2,(side-h)/2,w,h);
    const {data}=context.getImageData(0,0,side,side);
    if(!data.some((v,i)=>i%4===3&&v>0))throw Error('Empty bitmap');
    return data;
  }finally{src.close();}
}

// Each badge gets its own local clip IDs. A scoreboard can be on screen at
// the same time as a training dialogue, the sidebar and the standings.
let serial=0;
function officialBadge(code){
  const [box,artwork,origin]=clubLogos[code];
  const alternate=clubLogos[code+'Dark'];
  let inside=artwork;
  if(alternate){
    const [x,y,width]=box.split(' ').map(Number);
    const [u,v,size]=alternate[0].split(' ').map(Number);
    const fit='translate('+x+' '+y+') scale('+(width/size)+') translate('+(-u)+' '+(-v)+')';
    inside='<g class="mark-light">'+artwork+'</g><g class="mark-dark" transform="'+fit+'">'+
      alternate[1].replaceAll('hcClip','hcClipDark')+'</g>';
  }
  if(inside.includes('hcClip'))inside=inside.replaceAll('hcClip','hcMark'+(++serial)+'-');
  return '<svg class="club-badge" data-badge="'+code+'" data-origin="'+origin+'" aria-hidden="true" '+
    'focusable="false" viewBox="'+box+'">'+inside+'</svg>';
}
function defaultBadge(code){
  if(hasBadge(code)&&Object.hasOwn(clubLogos,code))return officialBadge(code);
  const [primary,trim,ink,symbol,detail]=Object.hasOwn(badges,code)?badges[code]:base;
  return '<svg class="club-badge" data-badge="'+(Object.hasOwn(badges,code)?code:'HC')+'" aria-hidden="true" viewBox="0 0 64 64" focusable="false">'+
    '<circle cx="32" cy="32" r="31" fill="'+ink+'" stroke="'+trim+'" stroke-width="1.5"/>'+
    '<circle cx="32" cy="32" r="27.8" fill="'+primary+'"/>'+
    '<path d="M6 42Q30 42 58 21A28 28 0 0 1 6 42Z" fill="'+ink+'" opacity=".34"/>'+
    '<path d="'+symbol+'" fill="'+trim+'" fill-rule="evenodd"/>'+
    (detail?'<path d="'+detail+'" fill="none" stroke="'+ink+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';
}
