import {careerLedger} from './legacy-metrics.js?v=0.9.18.60';
import {statCells} from './stat-lines.js?v=0.9.18.60';
import {honorLabel62,playerHonors62} from './honors62.js?v=0.9.18.60';

export const yearLabel62=year=>year+'–'+(year+1);
export function trophyButton62(id,en,esc,year=''){
  return '<button type="button" data-raw class="alt cabinet-launch62" data-action="cabinet62" data-value="'+esc(id)+'"'+(year?' data-year="'+year+'"':'')+'>'+
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v5c0 5-3 8-6 8s-6-3-6-8zM6 5H2c0 6 3 7 5 7M18 5h4c0 6-3 7-5 7M12 16v5M7 21h10"/></svg>'+(en?'Trophy case':'奖项柜')+'</button>';
}
const range=(label,action,key,active)=>'<button type="button" data-action="'+action+'" data-value="'+key+'" aria-pressed="'+(key===active)+'">'+label+'</button>';
export function honorTimeline62(items,en,esc,id){
  const years=new Map();
  for(const item of items){
    if(!years.has(item.year))years.set(item.year,new Map());
    const group=years.get(item.year),title=honorLabel62(item,en);
    const prev=group.get(title);
    if(prev)prev.count++;
    else group.set(title,{item,count:1});
  }
  if(!years.size)return '<p data-raw class="empty">'+(en?'No honors recorded in this timeline yet.':'这条时间线还没有获奖记录。')+'</p>';
  return '<ol class="honor-years62" data-raw>'+[...years].map(([y,g])=>{
    const badges=[...g].map(([title,{item,count}])=>'<li data-key="'+item.key+'">'+esc(title)+(count>1?' × '+count:'')+'</li>').join('');
    const stamp=yearLabel62(y);
    const link=id?'<button type="button" class="name" data-action="cabinet62" data-value="'+esc(id)+'" data-year="'+y+'" title="'+(en?'See season awards':'查看该赛季奖项')+'">'+stamp+' <span aria-hidden="true">›</span></button>':'<strong>'+stamp+'</strong>';
    return '<li data-season="'+y+'">'+link+'<ul>'+badges+'</ul></li>';
  }).join('')+'</ol>';
}
function stats(track,phase,en){
  const rows=track.rows.filter(r=>r[phase].gp).sort((a,b)=>a.year-b.year);
  const sum=track.totals[phase];
  if(!rows.length)return '<p class="empty">'+(en?'No appearances in this competition yet.':'这项赛事还没有出场记录。')+'</p>';
  const headers=en?['Season','GP','MIN','PTS','REB','AST','STL','BLK','FG%','3P%','FT%','TS%','TOV','PF','ORB','DRB','2P%','eFG%','FGM/A','2PM/A','3PM/A','FTM/A']:
    ['赛季','场次','分钟','得分','篮板','助攻','抢断','盖帽','投篮%','三分%','罚球%','真实命中率','失误','犯规','前场板','后场板','两分%','有效命中率','投篮中/投','两分中/投','三分中/投','罚球中/投'];
  const render=(name,s,average,kind='')=>{
    const line=statCells(s,average);
    const cells=[s.gp,...[0,1,4,5,6,7,11,15,17,19,8,9,2,3,13,18,10,12,14,16].map(i=>line[i])];
    return '<tr class="'+kind+'"><th scope="row">'+name+'</th>'+cells.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
  };
  return '<table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(r=>render(yearLabel62(r.year),r[phase],true,r.current?'in-season':'')).join('')+
    '</tbody><tfoot>'+render(en?'Career AVG':'生涯场均',sum,true,'mean')+render(en?'Career TOT':'生涯累计',sum,false,'total')+'</tfoot></table>';
}
export function careerPage62(w,{tab='stats',phase='season',archives=false}={},en,esc,avatar,credit=()=>''){
  const p=w.players.jamesle01;
  if(!p)return '<p class="empty">'+(en?'No player here.':'此宇宙暂无该球员。')+'</p>';
  const t=(zh,english)=>en?english:zh;
  const honors=tab==='honors',track=careerLedger(w,p.id,true),items=honors?playerHonors62(w,p.id):null;
  const tabbar='<div class="switch62" role="group" aria-label="'+t('生涯视图','Career view')+'">'+
    range(t('数据','Stats'),'careerTab62','stats',tab)+range(t('荣誉','Honors'),'careerTab62','honors',tab)+'</div>';
  const filters='<div class="switch62" role="group" aria-label="'+t('赛事','Competition')+'">'+range(t('常规赛','Regular season'),'careerPhase62','season',phase)+range(t('季后赛','Playoffs'),'careerPhase62','post',phase)+'</div>';
  const count=honors?items.length+t(' 项荣誉',' honors'):track.rows.filter(x=>x[phase].gp).length+t(' 季 · 逐季场均',' seasons · per game');
  const archive=archives?'<button class="alt" data-action="careerArchive" data-value="'+esc(p.id)+'">'+t('生涯档案','Career archive')+'</button>':'';
  return '<div class="page-head" data-raw><h1 class="page-title">'+t('LeBron 生涯','LeBron’s Career')+'</h1>'+tabbar+'</div>'+
    '<section class="career62" data-raw><div class="career-head62">'+avatar(p)+'<div><h2>'+esc(p.name)+'</h2><small>'+count+'</small>'+credit(p)+'</div>'+
      '<div class="career-tools62">'+(honors?'':filters)+archive+trophyButton62(p.id,en,esc)+'</div></div>'+
      '<div class="career-scroll62" tabindex="0" data-local39 aria-label="'+t('逐季记录','Season records')+'">'+
      (honors?honorTimeline62(items,en,esc,p.id):stats(track,phase,en))+'</div></section>';
}