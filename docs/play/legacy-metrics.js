import {historicalSeasons} from './legacy-data.js?v=0.9.18.27';

import {sumFields} from './stat-lines.js?v=0.9.18.27';
const keys=[...sumFields,'reb'];
const numbers=(line={})=>({gp:line.gp??0,pts:line.pts??0,reb:line.reb??((line.orb??0)+(line.drb??0)),
  ...Object.fromEntries(sumFields.map(k=>[k,line[k]??0]))});
const total=lines=>lines.reduce((sum,line)=>{
  for(const key of keys)sum[key]+=line[key];
  return sum;
},numbers());
const gameFields=w=>({year:w.year??2003,season:w.season,post:w.post});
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

