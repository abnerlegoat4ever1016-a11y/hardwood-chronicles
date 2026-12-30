// Presentation order, independent of award voting, GOAT points and trade prices.
const priority=[
  'mvp','fmvp','champion','allNBA1','dpoy','hall','pts','allNBA2','allNBA3',
  'allDefense1','roy','allDefense2','ast','reb','blk','stl','sixth','mip',
  'allStarMvp','allStar','allRookie1','allRookie2','jersey','monthly','rookieMonthly','weekly'
];
const names={
  mvp:['MVP','MVP'],fmvp:['FMVP','Finals MVP'],champion:['总冠军','NBA Champion'],
  dpoy:['最佳防守球员','Defensive Player of the Year'],roy:['最佳新秀','Rookie of the Year'],
  sixth:['最佳第六人','Sixth Man of the Year'],mip:['进步最快球员','Most Improved Player'],
  allNBA:['最佳阵容','All-NBA'],allDefense:['最佳防守阵容','All-Defensive'],allRookie:['最佳新秀阵容','All-Rookie'],
  pts:['得分王','Scoring Leader'],reb:['篮板王','Rebounds Leader'],ast:['助攻王','Assists Leader'],
  blk:['盖帽王','Blocks Leader'],stl:['抢断王','Steals Leader'],
  allStarMvp:['全明星 MVP','All-Star MVP'],allStar:['全明星','All-Star'],weekly:['周最佳球员','Player of the Week'],
  monthly:['月最佳球员','Player of the Month'],rookieMonthly:['月最佳新秀','Rookie of the Month'],
  hall:['名人堂','Hall of Fame'],jersey:['球衣退役','Jersey Retirement']
};
const tiered=new Set(['allNBA','allDefense','allRookie']);
const leaders=new Set(['pts','ast','reb','stl','blk']);
const recurring=new Set(['weekly','monthly','rookieMonthly']);
export const inJournal64=h=>h.key==='roy'||recurring.has(h.key);

export function honorOrder62({key,tier}){
  const slot=priority.indexOf(tiered.has(key)?key+(tier??1):key);
  return slot<0?priority.length:slot;
}
export function honorLabel62({key,tier},en=false){
  if(!Object.hasOwn(names,key))return key;
  const name=names[key][en?1:0];
  if(!tiered.has(key)||![1,2,3].includes(tier))return name;
  return en?name+' '+['','First','Second','Third'][tier]+' Team':
    name.replace('阵容','')+'一二三'[tier-1]+'阵';
}

// Read the awards that were actually announced in this timeline. Do not infer
// titles from minutes or today's roster, or import medals from the real NBA.
export function playerHonors62(w,id){
  if(!id)return [];
  const records=new Map(),last=w.year??Infinity;
  function add(year,key,source,tier){
    if(!Number.isInteger(year)||year<2003||year>last||!Object.hasOwn(names,key))return;
    const item={year,key};
    if(source.team)item.team=source.team;
    if(tiered.has(key)&&tier)item.tier=tier;
    if((recurring.has(key)||key==='jersey'||key==='hall'||key==='roy')&&source.date)item.date=source.date;
    if(key==='jersey'&&source.number!=null)item.number=source.number;
    if(leaders.has(key)){
      if(Number.isFinite(source.value))item.value=source.value;
      if(Number.isFinite(source.gp))item.gp=source.gp;
    }
    // Preserve every undated legacy entry. Never infer month awards from
    // weekly winners or season totals.
    const occurrence=recurring.has(key)?item.date??records.size:key==='jersey'?item.team:'';
    const slot=year+'|'+key+'|'+occurrence;
    const prior=records.get(slot);
    if(!prior)records.set(slot,item);
    else if(!prior.tier&&item.tier)prior.tier=item.tier;
  }
  for(const a of w.career?.accolades?.[id]??[])add(a.year,a.award,a,a.tier);
  for(const h of w.retirement?.honors??[])if(h.id===id)add(h.year,h.kind,h);

  // The same finished season can appear both in history and at the top level.
  // Older seasons may have a published awards table but no career index.
  for(const season of [...(w.history??[]),w]){
    const cal=season.awardCalendar;
    const year=cal?.year??season.year;
    const published=cal?.published??season.awards??{};
    for(const [key,levels] of Object.entries(published)){
      if(!Object.hasOwn(names,key)||!Array.isArray(levels))continue;
      const groups=Array.isArray(levels[0])?levels:[levels];
      for(const [i,rows] of groups.entries()){
        const row=rows.find(p=>p.id===id);
        if(row)add(year,key,row,row.tier??i+1);
      }
    }
    // Statistical titles are frozen after the regular season. In-progress
    // leaderboards and the hidden calendar.selected ballot are never used.
    for(const row of cal?.leaders??[]){
      if(row.id!==id||!leaders.has(row.stat))continue;
      const clubs=season.appearances?.[id]?.teams??season.lifecycle?.season?.appearances?.[id]?.teams;
      const teams=Object.keys(clubs??{}).filter(t=>clubs[t]>0);
      add(year,row.stat,{...row,team:row.team??(teams.length===1?teams[0]:undefined)});
    }
  }
  return [...records.values()].sort((a,b)=>b.year-a.year||honorOrder62(a)-honorOrder62(b)||
    (b.date??'').localeCompare(a.date??'')||(a.team??'').localeCompare(b.team??''));
}
