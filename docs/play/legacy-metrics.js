import {historicalSeasons} from './legacy-data.js?v=0.9.18.88';
import {opening56} from './compare-history56.js?v=0.9.18.88';

import {realHonors63,realMilestones63} from './record-book63.js?v=0.9.18.88';
import {historicalPlayer,statArchive63} from './player-search.js?v=0.9.18.88';
import {sumFields} from './stat-lines.js?v=0.9.18.88';
const keys=[...sumFields,'reb'];
const numbers=(line={})=>({gp:line.gp??0,pts:line.pts??0,reb:line.reb??((line.orb??0)+(line.drb??0)),
  ...Object.fromEntries(sumFields.map(k=>[k,line[k]??0]))});
const total=lines=>lines.reduce((sum,line)=>{
  for(const key of keys)sum[key]+=line[key];
  return sum;
},numbers());
const gameFields=w=>({year:w.year??2003,season:w.season,post:w.post});
// The historical year denotes the start of the season. Keep this display-only
// baseline separate from simulated rankings, awards, GOAT scoring and saves.
// Distinguish an untracked column from a recorded zero. Preserve direct
// rebounds for years before offensive and defensive splits were reported.
const openingLine=(values,gaps=[])=>{
  if(!values)return {gp:0};
  const line=Object.fromEntries(sumFields.map((key,i)=>[key,values[i]]));
  line.reb=values.length>sumFields.length?values.at(-1):
    Number.isFinite(line.orb)&&Number.isFinite(line.drb)?line.orb+line.drb:null;
  for(const index of gaps)line[keys[index]]=null;
  if(line.fga!=null&&line.fgm>line.fga)line.fga=null;
  if(line.fta!=null&&line.ftm>line.fta)line.fta=null;
  return line;
};
const comparisonTotal=lines=>{
  const played=lines.filter(row=>row?.gp>0);
  if(!played.length)return {gp:0};
  return Object.fromEntries(keys.map(k=>[k,played.every(row=>Number.isFinite(row[k]))?
    played.reduce((n,row)=>n+row[k],0):null]));
};
export function comparisonLedger(w,id,finalRows=[]){
  const years=new Map();
  const accolades=[];
  const opening=Object.hasOwn(opening56,id)?opening56[id]:historicalPlayer(id)?.rows??[];
  for(const [year,teams,season,post,honors,postTeam] of opening){
    if(year>=2003)continue;
    years.set(year,{year,historical:true,teams,postTeam,season:openingLine(season),post:openingLine(post,statArchive63?.postGaps63[id]?.[year]),
      finals:openingLine(statArchive63?.finals63[id]?.[year]),advanced:statArchive63?.advanced63[id]?.[year]});
    for(const name of honors){
      const tier=/^(allNBA|allDefense|allRookie)([123])$/.exec(name);
      const title=name==='champion'||name==='fmvp';
      accolades.push({year,award:tier?.[1]??name,tier:tier?+tier[2]:undefined,team:title?postTeam:teams.join(' / ')});
    }
  }
  for(const [year,award,team,date] of realHonors63[id]??[]){
    if(years.has(year))accolades.push({year,award,team,date});
  }
  if(opening.length)for(const [award,calendarYear,team,number] of realMilestones63[id]??[]){
    accolades.push({year:null,award,calendarYear,team,number});
  }
  const observed=line=>{
    if(!line?.gp)return {gp:0};
    const reb=line.reb??(Number.isFinite(line.orb)&&Number.isFinite(line.drb)?line.orb+line.drb:null);
    return {...line,reb};
  };
  const current=gameFields(w);
  const archive=w.history??[];
  const simulated=w.phase==='leagueVote'||archive.some(h=>h.year===current.year)?archive:[...archive,current];
  for(const source of simulated){
    const year=source.year;
    if(year<2003||years.has(year))continue;
    const season=observed(source.season?.[id]),post=observed(source.post?.[id]);
    if(season.gp||post.gp)years.set(year,{year,season,post,current:source===current&&w.phase!=='complete',
      ...(source.history79?{historical:true,teams:Object.keys(source.appearances?.[id]?.teams??{}),
        postTeam:source.postTeams79?.[id],finals:observed(source.finals79?.[id])}:{})});
  }
  // Finals also count toward postseason totals. Never add them to the playoffs a second time.
  for(const r of finalRows){
    if(r.year>=2003&&!r.stint&&r.stats?.gp&&years.has(r.year))years.get(r.year).finals=observed(r.stats);
  }
  const rows=[...years.values()];
  return {rows,totals:{season:comparisonTotal(rows.map(r=>r.season)),post:comparisonTotal(rows.map(r=>r.post)),
    finals:comparisonTotal(rows.map(r=>r.finals))},
    accolades:[...accolades,...(w.career?.accolades?.[id]??[]).filter(a=>a.year==null||a.year>=2003)]};
}
export function careerLedger(w,id,summaryOnly=false){
  const history=w.history??[];
  const current=gameFields(w);
  const archived=w.phase==='leagueVote'||history.some(h=>h.year===current.year);
  const seasons=archived?history:[...history,{...current,current:w.phase!=='complete'}];
  const rows=seasons.filter(s=>s.season?.[id]?.gp||s.post?.[id]?.gp).map(s=>({
    year:s.year,current:!!s.current,season:numbers(s.season?.[id]),post:numbers(s.post?.[id])
  }));
  const totals={season:total(rows.map(r=>r.season)),post:total(rows.map(r=>r.post))};
  if(summaryOnly)return {rows,totals,accolades:w.career?.accolades?.[id]??[]};
  const completed=new Map(seasons.filter(row=>!row.current).map(row=>[row.year,numbers(row.season?.[id])]));
  const comparison=historicalSeasons.filter(h=>completed.has(h.year)).map(h=>({actual:h,sim:completed.get(h.year)}));
  const ids=Object.keys(w.career?.season??{});
  const players=new Set([...ids,...Object.keys(w.season??{})]);
  players.delete(id);
  const records={};
  for(const key of ['pts','reb','ast']){
    const best=rows.filter(r=>r.season.gp&&r.season[key]>0).sort((a,b)=>b.season[key]-a.season[key]||a.year-b.year)[0];
    const place=totals.season.gp?1+[...players].filter(pid=>{
      const previous=numbers(w.career?.season[pid]);
      const now=archived?numbers():numbers(w.season?.[pid]);
      return previous[key]+now[key]>totals.season[key];
    }).length:null;
    records[key]={season:best?.season?.[key]??null,year:best?.year??null,rank:place};
  }
  const accolades=w.career?.accolades?.[id]??[];
  return {rows,totals,records,accolades,comparison,
    comparisonTotals:{actual:total(comparison.map(x=>numbers(x.actual))),sim:total(comparison.map(x=>x.sim))}};
}

