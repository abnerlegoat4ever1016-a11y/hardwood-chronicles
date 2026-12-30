// Read only the published ballot for the requested season, never current ratings.
export function defensePanel62(w,year,en,esc){
  const t=(a,b)=>en?b:a;
  const history=w.history?.find(h=>h.year===year);
  const cal=w.awardCalendar?.year===year?w.awardCalendar:history?.awardCalendar;
  const groups=cal?.published?.allDefense??history?.awards?.allDefense;
  if(!groups?.length)return '<p data-raw>'+t('防阵尚未公布。','Results are not available.')+'</p>';
  const modern=year>=2023;
  const winners=new Map(groups.flatMap((g,i)=>g.map((x,j)=>[x.id,{tier:i+1,group:modern?'ALL':j<2?'G':j<4?'F':'C'}])));
  const full=Array.isArray(cal?.defense62);
  const ballot=full?cal.defense62:groups.flat().map(x=>({...x,group:winners.get(x.id).group}));
  const rule=modern?t('不分位置，每阵 5 人，采用 65 场合格出场门槛。','Positionless, five per team. A minimum of 65 qualifying appearances applies.'):
    (full?t('常规赛超过半数时间所在的位置组优先。无多数或记录不足时沿用登记位置。','The group accounting for over half of regular-season minutes is used. The listed position resolves missing data or no majority.'):
      t('本季按登记位置分组。','This season used listed positions.'))+
    t('每阵 2 后卫、2 前锋、1 中锋。82 场赛季须出战至少 48 场，场均至少 12 分钟。',' Each team has two guards, two forwards and a center. An 82-game season requires 48 games at 12 MPG or more.');
  const note=cal?.model>=4?t('抢断、盖帽和防守篮板加分，犯规扣分。封盖和防守篮板的额外收益递减。模型还考虑出勤、按出手区域调整的干扰效果，以及球员在场时每百回合失分相对联盟的改善。','Steals, blocks and defensive rebounds help. Fouls hurt. Blocks and rebounds have diminishing returns. Availability, shot contests by zone and on-court points allowed per 100 possessions relative to the league also count.'):cal?.criteria?.dpoy??'';
  const title=t('防阵评选','All-Defensive selection');
  const headers=[t('组内','Rank'),t('球员','Player'),t('球队','Club'),t('场次','GP'),t('防阵分','Score'),t('入选','Honor')];
  const field=modern?[['ALL',t('全联盟','League')]]:[['G',t('后卫','Guards')],['F',t('前锋','Forwards')],['C',t('中锋','Centers')]];
  const group=([key,label])=>{
    const rows=ballot.filter(x=>x.group===key).map((x,i)=>{
      const won=winners.get(x.id),name=w.players[x.id]?.name??x.id;
      const rank=won?.tier===1?t('一阵','1st'):won?.tier===2?t('二阵','2nd'):'—';
      const row=[i+1,name,x.team,x.gp??history?.season?.[x.id]?.gp??'—',Number.isFinite(x.score)?x.score.toFixed(full?3:2):'—',rank];
      return '<tr'+(won?' class="awarded62"':'')+(x.team===w.club?' data-own':'')+'>'+row.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>';
    });
    return '<details open><summary>'+label+' · '+rows.length+'</summary><div class="tablewrap"><table><thead><tr>'+
      headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div></details>';
  };
  return '<section class="ballot62" data-raw><h2>'+year+'–'+(year+1)+' · '+title+'</h2><p>'+rule+'</p><p>'+esc(note)+'</p><p class="sub">'+
    esc(cal?.frozen??'')+' '+t('常规赛结束时锁定。季后赛结果和球队净胜分不直接计分。','Frozen after the regular season. Playoff results and team margin do not enter this score directly.')+
    (!full?t(' 旧档仅保留入选名单。',' This archive only records the winners.'):'')+'</p>'+field.map(group).join('')+'</section>';
}
// Show exactly the announced teams. A newer engine must never replace a prior
// ballot with a projection made from today's player positions.
export function allNBAPanel65(w,year,en,esc){
  const t=(zh,us)=>en?us:zh;
  const archive=w.history?.find(h=>h.year===year);
  const cal=w.awardCalendar?.year===year?w.awardCalendar:archive?.awardCalendar;
  const teams=cal?.published?.allNBA??archive?.awards?.allNBA;
  if(!teams?.length)return '<p data-raw>'+t('最佳阵容尚未公布。','The All-NBA teams are not yet public.')+'</p>';
  const modern=year>=2023,full=Array.isArray(cal?.allNBA65);
  const fields=modern?{ALL:t('全联盟','League')}:{G:t('后卫','Guards'),F:t('前锋','Forwards'),C:t('中锋','Centers')};
  const tiers=[t('一阵','1st'),t('二阵','2nd'),t('三阵','3rd')];
  const winners=new Map(teams.flatMap((group,index)=>group.map(x=>[x.id,tiers[index]])));
  // Legacy ballots contain only the winners in slot order. Never guess a
  // missing slot for a short team or use today's listed position to fill it.
  const ballot=full?cal.allNBA65:teams.flatMap(team=>team.map((p,i)=>({...p,
    group:modern?'ALL':team.length!==5?'unknown':i<2?'G':i<4?'F':'C'})));
  if(ballot.some(p=>p.group==='unknown'))fields.unknown=t('旧档未记录分组','Unknown group');
  const archivedGroups=new Map((cal?.defense62??[]).map(p=>[p.id,p.group]));
  const groupLabel=key=>({G:t('后卫','G'),F:t('前锋','F'),C:t('中锋','C')})[key]??'—';
  function minutes(row){
    if(full)return row.groupSec&&row.sec?groupLabel(row.group)+' '+(row.groupSec/row.sec*100).toFixed(1)+'%':t('登记 ','Listed ')+(row.listed??'—');
    const times=w.year===year?w.lifecycle?.season?.positions?.[row.id]:null,sec=w.year===year?w.season?.[row.id]?.sec:null;
    if(times&&sec>0&&Object.entries(times).every(([slot,n])=>['PG','SG','SF','PF','C'].includes(slot)&&Number.isSafeInteger(n)&&n>=0)&&
      Object.values(times).reduce((total,n)=>total+n,0)===sec){
      const groups={G:(times.PG??0)+(times.SG??0),F:(times.SF??0)+(times.PF??0),C:times.C??0};
      const key=Object.keys(groups).find(k=>groups[k]>sec/2);
      return key?groupLabel(key)+' '+(groups[key]/sec*100).toFixed(1)+'%':t('未过半','No majority');
    }
    return archivedGroups.has(row.id)?t('防阵组别 ','Defense group ')+groupLabel(archivedGroups.get(row.id)):'—';
  }
  const rules=modern?t('不分位置，每阵 5 人。须满足 65 场合格出赛门槛。','Five players per team regardless of position. Requires 65 qualifying games.'):
    t('每阵 2 后卫、2 前锋、1 中锋。按同组阵容分排名，不跨组比较。','Two guards, two forwards and one center per team. Scores are compared within each group.')+
    (full?t(' 常规赛上场时间过半的组别优先，记录不完整或无多数时采用登记位置。',' The majority of regular-season minutes determines the group. Incomplete data or no majority uses the listed position.'):
      t(' 本季按登记位置评选。实战分组仅供对照，既有荣誉不变。',' This season used listed positions. Actual usage is shown for comparison only. Published honors are unchanged.'));
  const note=t('阵容分计入个人贡献、效率、出勤和战绩，不含 MVP 卫冕调整。','All-NBA scores reflect impact, efficiency, availability and record without MVP repeat adjustments.')+
    (full?t(' 按未舍入的分数排序。',' Sorted before rounding.'):t(' 旧档仅保留入选名单。',' This archive only records the selections.'));
  const sections=Object.entries(fields).map(([key,label])=>{
    const group=ballot.filter(p=>p.group===key);
    if(!group.length)return '';
    const headers=[t('组内','Rank'),t('球员','Player'),t('球队','Team'),t('场次','GP'),
      ...(!modern?[t('实战组别','Usage')]:[]),t('阵容分','Score'),t('入选','Honor')];
    const rows=group.map((p,i)=>{
      const won=winners.get(p.id);
      const cells=[key==='unknown'?'—':i+1,w.players[p.id]?.name??p.id,p.team??'—',
        p.gp??archive?.season?.[p.id]?.gp??(year===w.year?w.season?.[p.id]?.gp:null)??'—',
        ...(!modern?[minutes(p)]:[]),Number.isFinite(p.score)?p.score.toFixed(2):'—',won??'—'];
      return '<tr'+(won?' class="awarded62"':'')+(p.team===w.club?' data-own':'')+'>'+cells.map(v=>'<td>'+esc(v)+'</td>').join('')+'</tr>';
    });
    return '<details open><summary>'+label+' · '+rows.length+'</summary><div class="tablewrap"><table><thead><tr>'+
      headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div></details>';
  }).join('');
  return '<section class="ballot62 ballot65" data-raw><h2>'+esc(year)+'–'+esc(year+1)+' · '+t('最佳阵容评选','All-NBA ballot')+
    '</h2><p>'+rules+'</p><p class="sub">'+note+'</p>'+sections+'</section>';
}
