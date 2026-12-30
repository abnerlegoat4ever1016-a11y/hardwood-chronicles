// Each slot is [horizontal center, object height, foot above floor edge, depth].
// A case has a raised rear line and a shorter, staggered front line.
const arrangements={
  1:[[50,72,14,1]],
  2:[[39,71,15,0],[64,60,11,1]],
  3:[[48,70,16,0],[25,53,11,1],[75,61,12,1]],
  4:[[43,70,16,0],[70,63,17,0],[19,50,12,1],[58,48,9,2]],
  5:[[47,70,17,0],[22,64,16,0],[72,63,17,0],[34,48,9,2],[86,49,11,1]],
  6:[[46,70,16,0],[24,64,16,0],[70,68,18,0],[12,44,10,1],[57,45,9,2],[85,54,11,1]],
  7:[[47,70,17,0],[23,60,19,0],[72,67,17,0],[14,48,11,1],[57,40,9,2],[37,44,12,1],[83,51,11,2]]
};
const models=new Set(['champion','fmvp','allStar','allNBA','allDefense','dpoy','stat']);
const tiles={hall:0,jersey:1,sixth:2,mip:3,allStarMvp:4,allRookie:5};
const marks={mvp:'MVP',fmvp:'FMVP',champion:'CHAMPION',allDefense:'DEFENSE',allNBA:'ALL-NBA',
  allStar:'ALL-STAR',dpoy:'DPOY',pts:'PTS',reb:'REB',ast:'AST',blk:'BLK',stl:'STL'};
export const design65=h=>models.has(h.key)||h.key==='mvp'||Object.hasOwn(tiles,h.key)?h.key:'stat';
export const rotatable65=h=>models.has(design65(h));
export const anglePath65=(h,n)=>'./gallery65/'+design65(h)+(n===3?'':'-'+n)+'.webp';

// Keep each award's original index. Vary the silhouettes, without cloning any win.
export function compose65(records,book,compact=false){
  const bins=new Map(),layers=[],limit=compact?3:7;
  for(const entry of records){
    const k=design65(entry.h);
    if(!bins.has(k))bins.set(k,[]);
    bins.get(k).push(entry);
  }
  const order=['mvp','fmvp','champion','allNBA','allDefense','allStar','dpoy','stat',
    'sixth','mip','allRookie','allStarMvp','hall','jersey'];
  let remain=records.length+Number(book);
  while(remain){
    const shelf=layers.length;
    let count=Math.min(!compact&&remain>limit&&shelf%3===1?6:limit,remain);
    if(remain===limit+1)count--;
    const batch=[],cover=!layers.length&&book;
    while(batch.length<count-Number(cover)){
      for(const key of order){
        const group=bins.get(key);
        if(group?.length)batch.push(group.shift());
        if(batch.length===count-Number(cover))break;
      }
    }
    if(cover)batch.push({book:true});
    const positions=compact&&count===3?[[49,66,17,0],[21,42,10,1],[79,42,11,2]]:arrangements[count];
    // Alternate which side carries the tall pieces and vary foreground
    // spacing on successive shelves, keeping each base on the wooden floor.
    layers.push(batch.map((entry,i)=>{
      const [x,height,bottom,z]=positions[i];
      const offset=!shelf||compact?0:((shelf*3+i*7)%5)-2;
      const slot=[(shelf%2?100-x:x)+offset,Math.min(88-bottom,height+offset*1.8),bottom,z];
      return {...entry,slot};
    }));
    remain-=count;
  }
  return layers;
}
export function object65(h,esc){
  const k=design65(h),tile=tiles[k],mark=marks[h.key]??'';
  const plaque=h.calendarYear||(Number.isFinite(h.year)?h.year+1:''),level=['','I','II','III'][h.tier]??'';
  const art=tile==null?
    '<img draggable="false" alt="" src="'+anglePath65(h,3)+'">'+
    '<i class="shine65" style="--mask:url('+anglePath65(h,3)+')"></i>':
    '<span class="tile65" style="background-position:'+(tile%3*50)+'% '+(tile<3?0:100)+'%"></span>';
  const engraving=k==='jersey'&&h.number!=null?'<em class="jersey65">'+esc(h.number)+'</em>':
    tile!=null?'':'<em class="stamp65">'+mark+(level?' '+level:'')+'<b>'+esc(plaque)+'</b></em>';
  return '<span class="casting65 '+k+'" aria-hidden="true">'+art+engraving+'</span>';
}
export function placement65(slot){
  const [x,h,r,z]=slot;
  return '--x:'+x+'%;--h:'+h+';--foot:'+r+'%;--z:'+z;
}

// Four additional Cycles renders share a fixed camera and studio lighting.
// Decode before exchanging the front view so a slow connection never blanks it.
export function inspect65(display,h){
  if(!rotatable65(h))return;
  const img=display.querySelector('.casting65 img'),figure=img.parentElement;
  const [left,right]=display.querySelectorAll('.spin65 button');
  const angle=display.querySelector('.spin65 output');
  const renders=[1,2,3,4,5].map(n=>{
    const frame=new Image();frame.src=anglePath65(h,n);return frame;
  });
  let current=3,start;
  const turn=async n=>{
    n=Math.max(1,Math.min(5,n));
    if(n===current)return;
    current=n;
    const frame=renders[n-1];
    try{await frame.decode()}catch{return}
    if(n!==current||!img.isConnected)return;
    img.src=frame.src;
    figure.classList.toggle('angled65',n!==3);
    angle.textContent=(n-3)*22+'°';
    left.disabled=n===1;right.disabled=n===5;
  };
  left.onclick=()=>turn(current-1);
  right.onclick=()=>turn(current+1);
  figure.onpointerdown=e=>{
    start={x:e.clientX,n:current};figure.setPointerCapture(e.pointerId);
  };
  figure.onpointermove=e=>{
    if(start)turn(start.n+Math.round((e.clientX-start.x)/Math.max(28,figure.clientWidth*.17)));
  };
  figure.onlostpointercapture=()=>{start=null};
}

// Size the hall by the number of objects. Keep runs of a given award together
// when possible, and split long runs across as many shelves as they need.
export function hall66(records,showBook,capacity){
  const width=Math.max(1,Math.floor(capacity)||1);
  const bins=new Map(),rows=[];
  for(const item of records){
    const key=item.h.key;
    if(!bins.has(key))bins.set(key,[]);
    bins.get(key).push(item);
  }
  const rank=['champion','fmvp','mvp','allNBA','allDefense','allStar'];
  const kinds=[...new Set([...rank,...bins.keys()])].filter(k=>bins.has(k));
  let free=0;
  function put(key,group){
    const parts=Math.ceil(group.length/width),size=Math.ceil(group.length/parts);
    for(let i=0;i<group.length;i+=size){
      const pieces=group.slice(i,i+size);
      if(free<pieces.length){rows.push([]);free=width}
      rows.at(-1).push({key,pieces,total:group.length});
      free-=pieces.length;
    }
  }
  for(const key of kinds){
    const entries=bins.get(key);
    entries.sort((a,b)=>(a.h.calendarYear??a.h.year)-(b.h.calendarYear??b.h.year));
    put(key,entries);
  }
  if(showBook)put('journal',[{book:true}]);
  return rows;
}
