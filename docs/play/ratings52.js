import {esc,player,clubDisplay,playerPositions,skillNames} from './views.js?v=0.9.18.88';
import {playerNameMatches,playerSearchKey} from './player-search.js?v=0.9.18.88';

const labels={
  overall:'Overall',inside:'Finishing',mid:'Mid-range',three:'3PT',free:'Free throw',
  pass:'Passing',handle:'Ball handling',vision:'Court vision',offenseIQ:'Offensive IQ',
  composure:'Composure',usage:'Scoring threat',perimeter:'Perimeter D',rim:'Rim protection',
  help:'Help defense',defenseIQ:'Defensive IQ',concentration:'Defensive focus',
  board:'Rebounding',stamina:'Stamina'
};
const positions=['PG','SG','SF','PF','C'];
const metricOf=key=>Object.hasOwn(labels,key)?key:'overall';
function rating(p,key){
  if(key==='overall')return Number.isFinite(p.overallBasis?.exact)?p.overallBasis.exact:p.currentOverall;
  return p.mental?.[key]??p.skills?.[key];
}

// Only rank published current ratings. A draft projection or scout estimate
// is never a substitute for a missing rating, even in free-agent searches.
export function rankedPlayers(w,{team='',position='',query='',metric='overall',asc=false}={}){
  const name=playerSearchKey(query),key=metricOf(metric);
  const rows=Object.values(w.players).filter(p=>{
    if(!Number.isFinite(p.currentOverall))return false;
    if(team==='FA'){
      if(p.status!=='free'||p.team)return false;
    }else if(p.status!=='active'||!p.team||(team&&p.team!==team))return false;
    if(position&&p.pos!==position&&!p.secondaryPositions?.includes(position))return false;
    return !name||playerNameMatches(p,name);
  });
  return rows.sort((a,b)=>{
    const x=rating(a,key),y=rating(b,key);
    const available=Number(Number.isFinite(y))-Number(Number.isFinite(x));
    if(available)return available;
    if(Number.isFinite(x)&&x!==y)return asc?x-y:y-x;
    return rating(b,'overall')-rating(a,'overall')||a.name.localeCompare(b.name)||a.id.localeCompare(b.id);
  });
}

export function ratingBoard(w,filters,english,pager){
  const t=(zh,en)=>english?en:zh;
  const label=k=>english?labels[k]:k==='overall'?'总评':skillNames[k];
  const key=metricOf(filters.metric),asc=filters.asc;
  const all=rankedPlayers(w,filters);
  const options=(items,value)=>items.map(([k,name])=>'<option value="'+esc(k)+'"'+(value===k?' selected':'')+'>'+esc(name)+'</option>').join('');
  const teams=Object.keys(w.teams).map(id=>{
    const c=clubDisplay(w,id);
    return [id,english?c.name:c.nickname];
  }).sort((a,b)=>a[1].localeCompare(b[1],english?'en':'zh-Hans'));
  const select=(field,title,items)=>'<select data-rating="'+field+'" aria-label="'+title+'">'+options(items,filters[field])+'</select>';
  const search=t('搜索球员','Search players');
  const controls='<div class="rating-filters" role="group" aria-label="'+t('能力值筛选','Filter ratings')+'">'+
    '<input type="search" data-rating="query" maxlength="80" placeholder="'+search+'" aria-label="'+search+'" value="'+esc(filters.query)+'">'+
    select('team',t('球队','Team'),[['',t('全部球队','All teams')],['FA',t('自由球员','Free agents')],...teams])+
    select('position',t('位置','Position'),[['',t('全部位置','All positions')],...positions.map(p=>[p,p])])+
    select('metric',t('排名指标','Rank by'),Object.keys(labels).map(k=>[k,label(k)]))+
    '<button type="button" class="alt" data-rating="order" data-asc="'+!!asc+'">'+(asc?t('升序 ↑','Ascending ↑'):t('降序 ↓','Descending ↓'))+'</button>'+
    '<button type="button" class="alt" data-rating="reset">'+t('重置','Reset')+'</button></div>';
  // The selected metric is always beside the player's name, even on phones.
  const secondary=['overall','inside','three','pass','perimeter','rim','board'].filter(k=>k!==key);
  const header=(k,cls)=>'<th scope="col" class="'+cls+'"'+(k===key?' aria-sort="'+(asc?'ascending':'descending')+'"':'')+'>'+
    '<button type="button" data-sort-rating="'+k+'">'+esc(label(k))+(k===key?(asc?' ↑':' ↓'):'')+'</button></th>';
  const metricCell=(p,k,cls)=>{
    const n=rating(p,k);
    return '<td class="'+cls+'">'+(Number.isFinite(n)?n.toFixed(k==='overall'?2:1):'—')+'</td>';
  };
  const rows=(start,count)=>all.slice(start,start+count).map((p,i)=>{
    const club=p.team?clubDisplay(w,p.team).code:'FA';
    return '<tr><td>'+(start+i+1)+'</td><td title="'+esc(p.name)+'">'+player(p)+'</td>'+metricCell(p,key,'rating-main')+
      '<td class="rating-team">'+esc(club)+'</td><td class="rating-pos">'+esc(playerPositions(p)||'—')+'</td>'+
      secondary.map((k,j)=>metricCell(p,k,'rating-side s'+j)).join('')+'</tr>';
  });
  if(pager)Object.assign(pager,{total:all.length,rows});
  const grid='<div class="tablewrap league-ranking"><table><thead><tr><th scope="col">#</th><th scope="col">'+t('球员','Player')+'</th>'+
    header(key,'rating-main')+'<th scope="col" class="rating-team">'+t('球队','Team')+'</th><th scope="col" class="rating-pos">'+t('位置','Pos')+'</th>'+
    secondary.map((k,j)=>header(k,'rating-side s'+j)).join('')+'</tr></thead><tbody>'+rows(0,pager?1:all.length).join('')+'</tbody></table></div>';
  const hint=t('默认按当前总评降序，显示两位小数。可筛选主副位置或自由球员，点击列标题排序。',
    'Ranked by current OVR, shown to two decimals. Filter by primary or secondary position or free agency. Select a rating header to sort.')+
    (all.some(p=>p.overallBasis?.role82)?t(' 点球员姓名，在「当前能力与体型」查看场上职责和表现修正。',
      ' Select a player and open Ratings and measurements to see roles and the performance adjustment.'):'');
  return '<div class="page-head" data-raw><h1 class="page-title">'+t('能力值排名','Player Ratings')+'</h1><div class="sub" data-hint>'+hint+'</div>'+
    '<span class="sub" aria-live="polite">'+all.length+t(' 人',' players')+'</span></div>'+
    '<section class="card" id="ratings52" data-raw>'+controls+(all.length?grid:'<div class="empty">'+t('没有符合条件的球员','No matching players')+'</div>')+'</section>';
}

export function bindRatingBoard(main,change){
  const board=main.querySelector('#ratings52');
  const update=(el,patch={})=>{
    const values=Object.fromEntries(Array.from(board.querySelectorAll('input,select'),c=>[c.dataset.rating,c.value]));
    const asc=board.querySelector('[data-rating="order"]').dataset.asc==='true';
    const field=el.dataset.rating;
    const caret=field==='query'?[el.selectionStart,el.selectionEnd]:null;
    change(field==='reset'?{}:{...values,asc,...patch});
    const next=main.querySelector(field?'#ratings52 [data-rating="'+field+'"]':'#ratings52 [data-sort-rating="'+el.dataset.sortRating+'"]');
    next?.focus({preventScroll:true});
    if(caret)next?.setSelectionRange(...caret);
  };
  board.addEventListener('input',e=>{
    if(e.target.dataset.rating==='query'&&!e.isComposing)update(e.target);
  });
  board.addEventListener('change',e=>{
    if(e.target.matches('select[data-rating]'))update(e.target,e.target.dataset.rating==='metric'?{asc:false}:{});
  });
  board.addEventListener('click',e=>{
    const b=e.target.closest('button[data-rating],button[data-sort-rating]');
    if(!b)return;
    if(b.dataset.sortRating)update(b,{metric:b.dataset.sortRating,asc:b.closest('th').ariaSort==='descending'});
    else update(b,{asc:b.dataset.asc!=='true'});
  });
}
