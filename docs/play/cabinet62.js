import {directoryPlayer} from './player-search.js?v=0.9.18.59';
import {honorLabel62,honorOrder62,playerHonors62} from './honors62.js?v=0.9.18.59';
import {yearLabel62} from './career62.js?v=0.9.18.59';
import {comparisonLedger} from './legacy-metrics.js?v=0.9.18.59';
import {metals62,miniature62} from './trophies62.js?v=0.9.18.59';

const size=h=>['champion','mvp','fmvp'].includes(h.key)?'major':h.key==='weekly'?'week':'other';
const stamp=h=>h.calendarYear?String(h.calendarYear):h.key==='weekly'&&h.date?h.date:yearLabel62(h.year);
export function collection62(w,p){
  // Pre-simulation records are available only on the separate historical profiles.
  const items=p.historical58?comparisonLedger(w,p.id).accolades
    .filter(a=>a.calendarYear||a.year!=null&&a.year<2003).map(a=>({...a,key:a.award})):playerHonors62(w,p.id);
  return items.sort((a,b)=>honorOrder62(a)-honorOrder62(b)||b.year-a.year||(b.date??'').localeCompare(a.date??''));
}
export function openCabinet62(w,id,en,esc,focusYear){
  const p=directoryPlayer(w.players,id);
  if(!p)return;
  const t=(a,b)=>en?b:a,items=collection62(w,p),years=[...new Set(items.map(h=>h.year).filter(Number.isFinite))].sort((a,b)=>b-a);
  const el=document.createElement('dialog');
  el.className='cabinet62';el.dataset.raw='';el.setAttribute('aria-labelledby','case-title62');
  const title=t('奖项柜','Trophy case'),open=t('点击柜门开启','Open the doors');
  const origin=p.historical58?t('现实档案 · 截至 2002–03','Historical record through 2002–03'):t('本宇宙','This timeline');
  const doors=['left','right'].map(side=>'<span class="door62 '+side+'"><i></i><b></b></span>').join('');
  const groups=[['major',t('MVP、FMVP 与总冠军','MVPs & championships')],['other',t('赛季荣誉','Season honors')],['week',t('周最佳','Weekly awards')]];
  el.innerHTML=metals62(items)+'<div class="case-head62"><div><small>'+origin+' · '+title+'</small><h2 id="case-title62">'+esc(p.name)+'</h2></div>'+
    '<strong>'+items.length+' '+t('项','awards')+'</strong><button type="button" class="exit62" aria-label="'+t('关闭','Close')+'">×</button></div>'+
    '<div class="case62"><div class="room62" inert><div class="filter62">'+
    '<select aria-label="'+t('赛季','Season')+'"><option value="">'+t('全部赛季','All seasons')+'</option>'+
    (items.some(h=>h.calendarYear)?'<option value="induction">'+t('名人堂与球衣退役','Inductions & retired numbers')+'</option>':'')+
    years.map(y=>'<option value="'+y+'" '+(String(y)===focusYear?'selected':'')+'>'+yearLabel62(y)+'</option>').join('')+'</select>'+
    '<select aria-label="'+t('奖项分类','Collection')+'"><option value="">'+t('全部荣誉','All honors')+'</option>'+
    groups.filter(([k])=>items.some(h=>size(h)===k)).map(([k,label])=>'<option value="'+k+'">'+label+'</option>').join('')+'</select>'+
    '<span role="status"></span><button class="shut62">'+t('合上柜门','Shut doors')+'</button></div>'+
    '<div class="shelves62" tabindex="0"></div></div>'+
    '<button type="button" class="doors62" aria-label="'+open+'">'+doors+
    '<span class="plate62"><svg viewBox="0 0 80 56" aria-hidden="true"><path d="M12 42L2 20L20 30L28 12L40 27L52 12L60 30L78 20L68 42ZM14 48H66" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="40" cy="10" r="5"/></svg>'+
    '<b>'+esc(p.name)+'</b><small>'+open+'</small></span></button><div class="exhibit62" hidden></div></div>';
  const [year,group]=el.querySelectorAll('select'),room=el.querySelector('.room62'),door=el.querySelector('.doors62');
  const shelf=el.querySelector('.shelves62'),display=el.querySelector('.exhibit62');
  const count=el.querySelector('[role=status]');
  const render=()=>{
    const filtered=items.map((h,i)=>({h,i})).filter(({h})=>(!year.value||(year.value==='induction'?h.calendarYear:h.year===Number(year.value)))&&(!group.value||size(h)===group.value));
    count.textContent=filtered.length+' / '+items.length;
    shelf.innerHTML=groups.map(([k,label])=>{
      const section=filtered.filter(({h})=>size(h)===k);
      if(!section.length)return '';
      const boxes=section.map(({h,i})=>'<button class="relic62" data-exhibit="'+i+'" data-key="'+esc(h.key)+'" data-season="'+(h.year??'induction')+'">'+
        miniature62(h)+'<span>'+esc(honorLabel62(h,en))+'</span><small>'+esc(stamp(h))+'</small></button>').join('');
      return '<section class="collection62 '+k+'"><h3>'+label+'<span>'+section.length+'</span></h3><div>'+boxes+'</div></section>';
    }).join('')||'<p class="void62">'+(items.length?t('该赛季没有这一类奖项。','No matching awards this season.'):t('还没有获奖记录','No recorded honors yet'))+'</p>';
    shelf.scrollTop=0;
  };
  const flip=opened=>{
    el.classList.toggle('opened62',opened);
    door.inert=opened;room.inert=!opened;
    if(opened){render();year.focus({preventScroll:true});}
    else door.focus({preventScroll:true});
  };
  let focus;
  const closeView=()=>{display.hidden=true;room.inert=false;focus?.focus({preventScroll:true});};
  const close=()=>{if(!display.hidden)closeView();else el.close();};
  el.addEventListener('change',render);
  el.addEventListener('cancel',e=>{e.preventDefault();close()});
  el.addEventListener('click',e=>{
    const btn=e.target.closest('button');
    if(btn===door)return flip(true);
    if(btn?.matches('.shut62'))return flip(false);
    if(btn?.matches('.exit62,.return62')||e.target===el)return close();
    if(!btn?.matches('[data-exhibit]'))return;
    focus=btn;
    const h=items[+btn.dataset.exhibit];
    const info=[h.calendarYear??yearLabel62(h.year),h.team,h.number!=null?'#'+h.number:null,h.date,
      h.value!=null?h.value.toFixed(2)+t(' / 场',' per game'):'',h.gp?h.gp+t(' 场',' games'):''].filter(Boolean);
    display.innerHTML=miniature62(h)+'<h3>'+esc(honorLabel62(h,en))+'</h3><p>'+esc(info.join(' · '))+'</p><button class="return62">'+t('返回奖项柜','Back to case')+'</button>';
    room.inert=true;display.hidden=false;display.querySelector('button').focus({preventScroll:true});
  });
  el.addEventListener('close',()=>el.remove(),{once:true});
  document.body.append(el);el.showModal();flip(!!focusYear);
}