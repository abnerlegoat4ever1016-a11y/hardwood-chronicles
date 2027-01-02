import {comparisonLedger} from './legacy-metrics.js?v=0.9.18.88';
import {statCells} from './stat-lines.js?v=0.9.18.88';
import {honorLabel62,honorOrder62,playerHonors62} from './honors62.js?v=0.9.18.88';

export const yearLabel62=year=>year+'–'+(year+1);
export function trophyButton62(id,en,esc,year=''){
  return '<button type="button" data-raw class="alt cabinet-launch62" data-action="cabinet62" data-value="'+esc(id)+'"'+(year?' data-year="'+year+'"':'')+'>'+
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v5c0 5-3 8-6 8s-6-3-6-8zM6 5H2c0 6 3 7 5 7M18 5h4c0 6-3 7-5 7M12 16v5M7 21h10"/></svg>'+(en?'Trophy case':'奖项柜')+'</button>';
}
const range=(label,action,key,active)=>'<button type="button" data-action="'+action+'" data-value="'+key+'" aria-pressed="'+(key===active)+'">'+label+'</button>';
export function careerTabs81(tab,en){
  return '<div class="switch62" data-raw role="group" aria-label="'+(en?'Player views':'球员视图')+'">'+
    range(en?'Stats & shots':'场均与热图','careerTab62','overview',tab)+
    range(en?'Career stats':'生涯数据','careerTab62','stats',tab)+
    range(en?'Honors':'荣誉','careerTab62','honors',tab)+'</div>';
}
// The directory and the cabinet present the same awards. A player retired
// before a later draft can have records on both sides of the 2003 boundary.
export function careerHonors81(w,p){
  const current=p.historical58&&!p.history79?[]:playerHonors62(w,p.id);
  if(!p.historical58)return current;
  const past=comparisonLedger(w,p.id).accolades.filter(a=>a.calendarYear||a.year!=null&&a.year<2003)
    .map(a=>({...a,key:a.award}));
  return [...current,...past].sort((a,b)=>(b.year??b.calendarYear)-(a.year??a.calendarYear)||honorOrder62(a)-honorOrder62(b));
}
export function honorTimeline62(items,en,esc,id){
  const years=new Map();
  for(const item of items){
    const key=item.calendarYear?String(item.calendarYear):item.year;
    if(!years.has(key))years.set(key,new Map());
    const group=years.get(key),title=honorLabel62(item,en);
    const prev=group.get(title);
    if(prev)prev.count++;
    else group.set(title,{item,count:1});
  }
  if(!years.size)return '<p data-raw class="empty">'+(en?'No honors recorded in this timeline yet.':'这条时间线还没有获奖记录。')+'</p>';
  return '<ol class="honor-years62" data-raw>'+[...years].map(([y,g])=>{
    const badges=[...g].map(([title,{item,count}])=>'<li data-key="'+item.key+'">'+esc(title)+(count>1?' × '+count:'')+'</li>').join('');
    const dated=typeof y==='string',stamp=dated?esc(y):yearLabel62(y);
    const link=id?'<button type="button" class="name" data-action="cabinet62" data-value="'+esc(id)+'" data-year="'+(dated?'induction':y)+'" title="'+(en?'See awards':'查看奖项')+'">'+stamp+' <span aria-hidden="true">›</span></button>':'<strong>'+stamp+'</strong>';
    return '<li data-season="'+y+'">'+link+'<ul>'+badges+'</ul></li>';
  }).join('')+'</ol>';
}
function stats(track,phase,en){
  const rows=track.rows.filter(r=>r[phase]?.gp).sort((a,b)=>a.year-b.year);
  const sum=track.totals[phase];
  if(!rows.length)return '<p class="empty">'+(en?'No appearances in this competition yet.':'这项赛事还没有出场记录。')+'</p>';
  const headers=en?['Season','GP','MIN','PTS','REB','AST','STL','BLK','FG%','3P%','FT%','TS%','TOV','PF','ORB','DRB','2P%','eFG%','FGM/A','2PM/A','3PM/A','FTM/A']:
    ['赛季','场次','分钟','得分','篮板','助攻','抢断','盖帽','投篮%','三分%','罚球%','真实命中率','失误','犯规','前场板','后场板','两分%','有效命中率','投篮中/投','两分中/投','三分中/投','罚球中/投'];
  const render=(name,s,average,kind='')=>{
    const line=statCells(s,average,{preserveMissing:true});
    // The standard table formats makes/attempts as totals, even in per-game
    // mode. This table needs per-game pairs and must preserve missing fields.
    if(average)for(const i of [10,12,14,16])line[i]=line[i].split('/').map(n=>n==='—'?n:(Number(n)/s.gp).toFixed(1)).join('/');
    const cells=[s.gp,...[0,1,4,5,6,7,11,15,17,19,8,9,2,3,13,18,10,12,14,16].map(i=>line[i])];
    return '<tr class="'+kind+'"><th scope="row">'+name+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
  };
  return '<table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>render(yearLabel62(r.year),r[phase],true,r.current?'in-season':'')).join('')+
    '</tbody><tfoot>'+render(en?'Career AVG':'生涯场均',sum,true,'mean')+render(en?'Career TOT':'生涯累计',sum,false,'total')+'</tfoot></table>';
}
export function careerPage62(w,{player,tab='stats',phase='season',finals=[],waiting=false,error=false}={},en,esc){
  const p=player??w.players.jamesle01;
  if(!p)return '<p class="empty">'+(en?'No player here.':'此宇宙暂无该球员。')+'</p>';
  const t=(zh,english)=>en?english:zh;
  const honors=tab==='honors',items=honors?careerHonors81(w,p):null;
  const pending=!honors&&phase==='finals'&&(waiting||error);
  const track=honors||pending?null:comparisonLedger(w,p.id,finals);
  const filters='<div class="switch62" role="group" aria-label="'+t('赛事','Competition')+'">'+range(t('常规赛','Regular season'),'careerPhase62','season',phase)+range(t('季后赛','Playoffs'),'careerPhase62','post',phase)+range(t('总决赛','Finals'),'careerPhase62','finals',phase)+'</div>';
  const count=honors?items.length+t(' 项荣誉',' honors'):pending?'':track.rows.filter(x=>x[phase]?.gp).length+t(' 季 · 逐季场均',' seasons · per game');
  const message=error?'<button class="alt" data-action="retryDirectoryArchive">'+t('重试读取总决赛','Retry Finals records')+'</button>':t('正在读取总决赛记录…','Loading Finals games…');
  return '<section class="career62" data-raw><div class="career-head62">'+(honors?'':filters)+'<small>'+count+'</small></div>'+
    '<div class="career-scroll62" role="region" tabindex="0" data-local39 aria-label="'+t('逐季记录','Season records')+'">'+
    (honors?honorTimeline62(items,en,esc,p.id):pending?'<p class="empty">'+message+'</p>':stats(track,phase,en))+'</div></section>';
}
