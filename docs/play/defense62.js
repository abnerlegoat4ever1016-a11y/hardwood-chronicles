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