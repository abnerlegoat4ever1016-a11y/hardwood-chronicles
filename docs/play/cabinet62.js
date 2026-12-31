import {directoryPlayer} from './player-search.js?v=0.9.18.61';
import {honorLabel62,honorOrder62,playerHonors62,inJournal64} from './honors62.js?v=0.9.18.61';
import {yearLabel62} from './career62.js?v=0.9.18.61';
import {comparisonLedger} from './legacy-metrics.js?v=0.9.18.61';
import {compose65,hall66,object65,placement65,inspect65,rotatable65} from './museum65.js?v=0.9.18.61';

const category=h=>inJournal64(h)?'journal':['champion','mvp','fmvp'].includes(h.key)?'major':'other';
const stamp=h=>h.calendarYear?String(h.calendarYear):yearLabel62(h.year);
export function collection62(w,p){
  // Pre-simulation records are available only on the separate historical profiles.
  const items=p.historical58?comparisonLedger(w,p.id).accolades
    .filter(a=>a.calendarYear||a.year!=null&&a.year<2003).map(a=>({...a,key:a.award})):playerHonors62(w,p.id);
  return items.sort((a,b)=>honorOrder62(a)-honorOrder62(b)||b.year-a.year||(b.date??'').localeCompare(a.date??''));
}

// The book is another presentation of the same ledger, never a second award source.
export function journal64(items){
  const years=new Map(),totals=new Map();
  for(const h of items){
    if(!inJournal64(h))continue;
    if(!years.has(h.year))years.set(h.year,[]);
    years.get(h.year).push(h);
    totals.set(h.key,(totals.get(h.key)??0)+1);
  }
  const pages=[...years].sort(([a],[b])=>b-a);
  for(const [,rows] of pages)rows.sort((a,b)=>(b.date??'').localeCompare(a.date??''));
  return {totals,pages};
}
const crest='<svg viewBox="0 0 160 68" aria-hidden="true" fill="none" stroke="currentColor">'+
  '<g stroke-width="1.8"><circle cx="80" cy="37" r="24"/><path d="M56 37h48M80 13v48M62 21Q80 37 62 53M98 21Q80 37 98 53"/></g>'+
  '<path d="M50 29H6L19 37H50M50 41H20L34 49H52M56 53H36L48 61H66 M110 29H154L141 37H110M110 41H140L126 49H108M104 53H124L112 61H94"/>'+
  '<path fill="currentColor" stroke="none" d="M80 0l4 5-4 5-4-5zM63 7l3 3-3 3-3-3zM97 7l3 3-3 3-3-3z"/></svg>';
export function openCabinet62(w,id,en,esc,focusYear){
  const p=directoryPlayer(w.players,id);
  if(!p)return;
  const t=(a,b)=>en?b:a,items=collection62(w,p),years=[...new Set(items.map(h=>h.year).filter(Number.isFinite))].sort((a,b)=>b-a);
  const el=document.createElement('dialog');
  el.className='cabinet62';el.dataset.raw='';el.setAttribute('aria-labelledby','case-title62');
  const title=t('奖项柜','Trophy case'),open=t('点击柜门开启','Open the doors');
  const origin=p.historical58?t('现实档案 · 截至 2002–03','Historical record through 2002–03'):t('本宇宙','This timeline');
  const doors=['left','right'].map(side=>'<span class="door62 '+side+'"></span>').join('');
  const groups=[['major',t('MVP、FMVP 与总冠军','MVPs & championships')],['other',t('赛季荣誉','Season honors')],['journal',t('荣誉簿','Honor book')]];
  const bookTitle=esc((p.name.split(' ')[0]==='LeBron'?'Lebron':p.name.split(' ')[0])+"'s legacy");
  const byKind=new Map();
  for(const h of items)if(!inJournal64(h))byKind.set(h.key,(byKind.get(h.key)??0)+1);
  const kindOptions=[...byKind].map(([key,n])=>'<option value="kind-'+esc(key)+'">'+esc(honorLabel62({key},en))+' × '+n+'</option>').join('');
  const quantity=n=>en?n+(n===1?' award':' awards'):n+' 项';

  el.innerHTML='<div class="case-head62"><div><small>'+origin+' · '+title+'</small><h2 id="case-title62">'+esc(p.name)+'</h2></div>'+
    '<strong>'+quantity(items.length)+'</strong><button type="button" class="exit62" aria-label="'+t('关闭','Close')+'">×</button></div>'+
    '<div class="case62"><div class="room62" inert><div class="filter62">'+
    '<select aria-label="'+t('赛季','Season')+'"><option value="">'+t('全部赛季','All seasons')+'</option>'+
    (items.some(h=>h.calendarYear)?'<option value="induction">'+t('名人堂与球衣退役','Inductions & retired numbers')+'</option>':'')+
    years.map(y=>'<option value="'+y+'" '+(String(y)===String(focusYear)?'selected':'')+'>'+yearLabel62(y)+'</option>').join('')+'</select>'+
    '<select aria-label="'+t('奖项分类','Collection')+'"><option value="">'+t('全部荣誉','All honors')+'</option>'+
    groups.filter(([k])=>items.some(h=>category(h)===k)).map(([k,label])=>'<option value="'+k+'">'+label+'</option>').join('')+(kindOptions?'<optgroup label="'+t('生涯奖杯','Career trophies')+'">'+kindOptions+'</optgroup>':'')+'</select>'+
    '<span role="status"></span><button class="shut62">'+t('合上柜门','Shut doors')+'</button></div>'+
    '<div class="shelves62" tabindex="0" aria-label="'+title+'"></div>'+
    '<footer class="rail65"><div class="caption65"></div><button class="mode66" type="button"></button><nav aria-label="'+t('切换展架','Display shelves')+'">'+
    '<button type="button" aria-label="'+t('上一层','Previous shelf')+'">‹</button><output></output>'+
    '<button type="button" aria-label="'+t('下一层','Next shelf')+'">›</button></nav></footer></div>'+
    '<button type="button" class="doors62" aria-label="'+open+'">'+doors+
    '<span class="plate62">'+crest+'<b>'+esc(p.name)+'</b><small>'+open+'</small></span></button>'+
    '<div class="exhibit62" hidden></div></div>';
  const [year,group]=el.querySelectorAll('select'),room=el.querySelector('.room62'),door=el.querySelector('.doors62');
  const shelf=el.querySelector('.shelves62'),display=el.querySelector('.exhibit62');
  const count=el.querySelector('[role=status]');
  const back='<button type="button" class="return62">'+t('返回奖项柜','Back to case')+'</button>';
  const rail=room.querySelector?.('.rail65'),caption=rail?.querySelector('.caption65');
  const mode=rail?.querySelector('.mode66');
  const [up,down]=rail?.querySelectorAll('nav button')??[];
  const compact=globalThis.matchMedia?.('(max-width:670px) and (orientation:portrait)');
  let book,focus,page=0,layers=[],panorama=[...byKind.values()].reduce((a,b)=>a+b,0)>7;
  let width=0;
  const capacity=()=>Math.max(3,Math.min(14,Math.floor(shelf.clientWidth/70)));
  const isWall=()=>panorama&&!!mode;
  function describe(button){
    if(!caption||!button)return;
    caption.textContent=button.getAttribute('aria-label');
  }
  function updateRail(index){
    if(!rail||isWall())return;
    page=Math.max(0,Math.min(index,layers.length-1));
    rail.querySelector('output').textContent=layers.length?t('展架 ','Shelf ')+(page+1)+' / '+layers.length:'';
    up.disabled=!page;down.disabled=page>=layers.length-1;
    rail.querySelector('nav').hidden=layers.length<=1;
    describe(shelf.children[page]?.querySelector('button'));
    if(!layers.length)caption.textContent='';
  }
  if(rail){
    const go=delta=>shelf.children[page+delta]?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
    up.onclick=()=>go(-1);down.onclick=()=>go(1);
    shelf.onscroll=()=>{if(isWall())return;const n=Math.round(shelf.scrollTop/shelf.clientHeight);if(n!==page)updateRail(n)};
    shelf.onfocusin=e=>describe(e.target.closest('button'));
    shelf.onpointerover=e=>describe(e.target.closest('button'));
    shelf.onkeydown=e=>{
      if(isWall())return;
      if(['ArrowDown','ArrowUp','PageDown','PageUp'].includes(e.key)){
        e.preventDefault();go(e.key.endsWith('Down')?1:-1);
      }
    };
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
      let frame=0,pos=0;
      shelf.onpointermove=e=>{
        if(e.pointerType!=='mouse'||frame||isWall())return;
        pos=e.clientX;
        frame=requestAnimationFrame(()=>{
          frame=0;
          const active=shelf.children[page];
          if(!active)return;
          const box=active.getBoundingClientRect();
          active.style.setProperty('--eye',((pos-box.left)/box.width-.5).toFixed(2));
        });
      };
    }
  }
  const render=()=>{
    const filtered=items.map((h,i)=>({h,i})).filter(({h})=>(!year.value||(year.value==='induction'?h.calendarYear:h.year===Number(year.value)))&&(!group.value||category(h)===group.value||'kind-'+h.key===group.value));
    count.textContent=filtered.length+' / '+items.length;
    const entries=filtered.filter(({h})=>inJournal64(h)).map(({h})=>h);
    book=journal64(entries);
    const trophies=filtered.filter(({h})=>!inJournal64(h));
    const wall=isWall();
    if(mode){
      room.classList.toggle('wall66',wall);
      mode.textContent=wall?t('展架近景','Close-up'):t('展厅全景','Full hall');
      mode.setAttribute('aria-pressed',String(wall));
      count.textContent=t('奖杯 '+trophies.length+' 座 · 入册 '+entries.length+' 项',trophies.length+' trophies · '+entries.length+' in book');
    }
    const piece=({h,i,book:cover,slot})=>{
      const style=slot?' style="'+placement65(slot)+'"':'';
      if(cover)return '<button type="button" class="ledger64" data-count="'+entries.length+'"'+style+
        ' aria-label="'+t('翻阅荣誉簿','Open honor book')+' · '+quantity(entries.length)+'">'+
        '<span class="cover64"><b>'+bookTitle+'</b><small>'+quantity(entries.length)+'</small></span></button>';
      const title=esc(honorLabel62(h,en)+' · '+stamp(h)+(h.team?' · '+h.team:''));
      return '<button type="button" class="relic62" data-exhibit="'+i+'" data-key="'+esc(h.key)+'" data-season="'+(h.year??'induction')+'"'+
        style+' aria-label="'+title+'">'+object65(h,esc)+(wall?'<span class="year66">'+esc(h.calendarYear??(h.year+1))+'</span>':'')+'</button>';
    };
    const empty='<p class="void62">'+(items.length?t('该赛季没有这一类奖项。','No matching awards this season.'):t('还没有获奖记录','No recorded honors yet'))+'</p>';
    if(wall){
      width=capacity();
      const rows=hall66(trophies,!!entries.length,width);
      const bay=({key,pieces,total})=>{
        const book=key==='journal',name=book?t('荣誉簿','Journal'):honorLabel62({key},en);
        const number=book?entries.length:total;
        const amount=pieces.length<total?pieces.length+' / '+total:number;
        return '<div class="bay66" style="--slots:'+pieces.length+'" role="group" aria-label="'+esc(name)+' × '+number+'">'+
          '<div class="line66">'+pieces.map(piece).join('')+'</div>'+
          '<div class="brass66"><span>'+esc(name)+'</span><b>× '+amount+'</b></div></div>';
      };
      shelf.style.setProperty('--rows',rows.length);
      shelf.innerHTML=rows.map(row=>'<div class="rack66">'+row.map(bay).join('')+'</div>').join('')||empty;
      rail.querySelector('nav').hidden=true;
      caption.textContent=t('奖杯 '+trophies.length+' 座 · 荣誉簿 '+entries.length+' 项',trophies.length+' trophies · '+entries.length+' in book');
      page=0;
    }else{
      layers=compose65(trophies,entries.length>0,!!compact?.matches);
      shelf.innerHTML=layers.map(row=>'<section class="scene65">'+row.map(piece).join('')+'</section>').join('')||empty;
      updateRail(0);
    }
    shelf.scrollTop=0;
  };
  const flip=opened=>{
    el.classList.toggle('opened62',opened);
    door.inert=opened;room.inert=!opened;
    if(opened){render();year.focus({preventScroll:true});}
    else door.focus({preventScroll:true});
  };
  function readBook(){
    const {pages,totals}=book;
    const pager=pages.map(([season,rows],i)=>'<option value="'+i+'">'+yearLabel62(season)+' · '+quantity(rows.length)+'</option>').join('');
    const stats=[...totals].map(([key,n])=>'<li>'+esc(honorLabel62({key},en))+'<b>'+n+'</b></li>').join('');
    display.innerHTML='<div class="reading64"><div class="spread64"><div class="index64">'+crest+'<h3>'+bookTitle+'</h3>'+
      '<ul>'+stats+'</ul></div><div class="leaf64"><div class="turn64">'+
      '<button type="button" aria-label="'+t('上一页','Previous page')+'">‹</button><select aria-label="'+t('荣誉簿赛季','Book season')+'">'+pager+'</select>'+
      '<button type="button" aria-label="'+t('下一页','Next page')+'">›</button></div>'+
      '<ul tabindex="0" aria-label="'+t('获奖记录','Award entries')+'"></ul><small aria-live="polite"></small></div></div>'+back+'</div>';
    const picker=display.querySelector('select'),[prev,next]=display.querySelectorAll('.turn64 button');
    const rows=display.querySelector('.leaf64 ul'),folio=display.querySelector('.leaf64 small');
    function turn(i){
      const [y,entries]=pages[i];
      const active=document.activeElement;
      picker.selectedIndex=i;prev.disabled=i===0;next.disabled=i===pages.length-1;
      if(active===prev&&prev.disabled||active===next&&next.disabled)picker.focus({preventScroll:true});
      rows.innerHTML=entries.map(h=>'<li data-key="'+esc(h.key)+'"><span>'+esc(honorLabel62(h,en))+'</span>'+
        '<time>'+esc(h.date||yearLabel62(y))+'</time><b>'+esc(h.team??'')+'</b></li>').join('');
      rows.scrollTop=0;
      folio.textContent=yearLabel62(y)+'   ·   '+(i+1)+' / '+pages.length;
    }
    picker.onchange=()=>turn(picker.selectedIndex);
    prev.onclick=()=>turn(picker.selectedIndex-1);
    next.onclick=()=>turn(picker.selectedIndex+1);
    turn(0);
    picker.focus({preventScroll:true});
  }
  const closeView=()=>{display.hidden=true;display.innerHTML='';room.inert=false;focus?.focus({preventScroll:true});};
  const close=()=>{if(!display.hidden)closeView();else el.close();};
  if(mode)mode.onclick=()=>{panorama=!panorama;render()};
  const resize=mode&&typeof ResizeObserver==='function'?new ResizeObserver(()=>{
    if(!isWall()||door.inert===false||width===capacity())return;
    const old=focus?.dataset?.exhibit;
    render();
    if(!display.hidden)focus=shelf.querySelector(old==null?'.ledger64':'[data-exhibit="'+old+'"]');
  }):null;
  resize?.observe(shelf);
  room.addEventListener('change',render);
  compact?.addEventListener('change',render);
  el.addEventListener('cancel',e=>{e.preventDefault();close()});
  el.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(btn===door)return flip(true);
    if(btn?.matches('.shut62'))return flip(false);
    if(btn?.matches('.exit62,.return62')||e.target===el)return close();
    if(!btn?.matches('.ledger64,[data-exhibit]'))return;
    focus=btn;room.inert=true;display.hidden=false;
    if(btn.matches('.ledger64'))return readBook();
    const h=items[+btn.dataset.exhibit];
    const info=[h.calendarYear??yearLabel62(h.year),h.team,h.number!=null?'#'+h.number:null,h.date,
      h.value!=null?h.value.toFixed(2)+t(' / 场',' per game'):'',h.gp?h.gp+t(' 场',' games'):''].filter(Boolean);
    display.innerHTML='<div class="detail65">'+object65(h,esc)+'<div class="museumLabel65"><h3>'+esc(honorLabel62(h,en))+'</h3><p>'+esc(info.join(' · '))+'</p>'+
      (rotatable65(h)?'<div class="spin65"><button aria-label="'+t('向左转','Turn left')+'">‹</button><output>0°</output><button aria-label="'+t('向右转','Turn right')+'">›</button></div>':'')+
      back+'</div></div>';
    if(rail)inspect65(display,h);
    display.querySelector('button').focus({preventScroll:true});
  });
  el.addEventListener('close',()=>{resize?.disconnect();compact?.removeEventListener('change',render);el.remove()},{once:true});
  document.body.append(el);el.showModal();flip(!!focusYear);
}
