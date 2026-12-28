export const sumFields=['gp','sec','pts','orb','drb','ast','stl','blk','tov','pf','fgm','fga','threes','threeAtt','ftm','fta'];
export const statColumns=['分钟','得分','前场板','后场板','篮板','助攻','抢断','盖帽','失误','犯规','投篮','投篮%','两分','两分%','三分','三分%','罚球','罚球%','有效命中率','真实命中率'];
const percentage=(a,b)=>b?(100*a/b).toFixed(1)+'%':'—';
export function statCells(s,averages=false,{preserveMissing=false}={}){
  if(preserveMissing){
    const stat=k=>Number.isFinite(s[k])?s[k]:null;
    const pair=(a,b,fn)=>a==null||b==null?null:fn(a,b);
    const display=x=>x??'—';
    const gameValue=x=>averages?(x!=null&&s.gp>0?(x/s.gp).toFixed(1):'—'):display(x);
    const split=(a,b)=>[display(a)+'/'+display(b),a==null||b==null?'—':percentage(a,b)];
    const fg=stat('fgm'),fa=stat('fga'),three=stat('threes'),ta=stat('threeAtt'),ft=stat('ftm'),fta=stat('fta');
    const subtract=(a,b)=>a-b;
    return [stat('sec')==null||averages&&!s.gp?'—':(s.sec/60/(averages?s.gp:1)).toFixed(1),
      ...['pts','orb','drb'].map(k=>gameValue(stat(k))),
      gameValue(stat('reb')??stat('trb')??pair(stat('orb'),stat('drb'),(a,b)=>a+b)),
      ...['ast','stl','blk','tov','pf'].map(k=>gameValue(stat(k))),
      ...split(fg,fa),...split(pair(fg,three,subtract),pair(fa,ta,subtract)),...split(three,ta),...split(ft,fta),
      stat('efg')!=null?s.efg.toFixed(1)+'%':fg!=null&&three!=null&&fa!=null?percentage(fg+.5*three,fa):'—',
      stat('ts')!=null?s.ts.toFixed(1)+'%':stat('pts')!=null&&fa!=null&&fta!=null?percentage(s.pts,2*(fa+.44*fta)):'—'];
  }
  const n=k=>s[k]??0,d=averages?(s.gp||1):1;
  const display=x=>averages?(s.gp?(x/d).toFixed(1):'—'):x;
  const split=(a,b)=>[display(a)+'/'+display(b),percentage(a,b)];
  const fg=n('fgm'),fa=n('fga'),three=n('threes'),ta=n('threeAtt');
  return [averages&&!s.gp?'—':(n('sec')/60/d).toFixed(1),
    ...[n('pts'),n('orb'),n('drb'),s.reb??n('orb')+n('drb'),...['ast','stl','blk','tov','pf'].map(n)].map(display),
    ...split(fg,fa),...split(fg-three,fa-ta),...split(three,ta),...split(n('ftm'),n('fta')),
    percentage(fg+.5*three,fa),percentage(n('pts'),2*(fa+.44*n('fta')))];
}

// Finals are a subset of the postseason; never use all playoff totals for this split.
export const inCompetition=(row,phase)=>phase==='finals'?row.phase==='playoffs'&&row.finals===true:row.phase===phase;
export function playerSeasonRows(world,id,phase,gameRows){
  const totals=new Map();
  const seasonKey=phase==='playoffs'?'post':'season';
  if(phase!=='finals')for(const season of [world,...(world.history??[])]){
    const stats=season[seasonKey]?.[id];
    if(stats?.gp>0)totals.set(season.year??2003,stats);
  }
  const played=new Map();
  for(const game of gameRows){
    if(game.status!=='played'||!inCompetition(game,phase)||!game.line)continue;
    if(!played.has(game.year))played.set(game.year,new Map());
    const clubs=played.get(game.year);
    if(!clubs.has(game.team))clubs.set(game.team,[]);
    clubs.get(game.team).push(game.line);
  }
  const aggregate=lines=>({
    gp:lines.length,
    ...Object.fromEntries([...sumFields.filter(k=>k!=='gp'),'reb'].map(key=>[
      key,lines.every(line=>Number.isFinite(line[key]))?
        lines.reduce((sum,line)=>sum+line[key],0):null
    ]))
  });
  return [...new Set([...totals.keys(),...played.keys()])].sort((a,b)=>b-a).flatMap(year=>{
    const clubs=played.get(year)??new Map();
    const lines=[...clubs.values()].flat();
    const seasonTotal=totals.get(year);
    if(!lines.length||seasonTotal&&seasonTotal.gp!==lines.length){
      return [{year,teams:[...clubs.keys()],stats:seasonTotal,coverage:'season',archivedGames:lines.length}];
    }
    const total={year,teams:[...clubs.keys()],stats:aggregate(lines),coverage:'archive'};
    if(clubs.size<2)return [total];
    return [total,...[...clubs].map(([club,clubLines])=>({
      year,teams:[club],stats:aggregate(clubLines),coverage:'archive',stint:true
    }))];
  });
}
export const milestoneColumns=[['double','两双 ≥2'],['triple','三双 ≥3'],['quadruple','四双 ≥4'],['5x5','5×5'],
  ...Array.from({length:19},(_,i)=>{const points=10+i*5;return ['pts'+points,points+'+ PTS'];})];
export function careerLines(w,phase){
  const rows=Object.fromEntries(Object.entries(w.career?.[phase]??{}).map(([id,line])=>[id,{...line}]));
  if(w.phase==='leagueVote'||w.history?.some(h=>h.year===w.year))return rows;
  for(const [id,line] of Object.entries(w[phase]??{})){
    const row=rows[id]??={};
    for(const key of sumFields)row[key]=(row[key]??0)+(line[key]??0);
  }
  return rows;
}
export const leaderFields={pts:'得分',orb:'前场篮板',drb:'后场篮板',reb:'篮板',ast:'助攻',stl:'抢断',blk:'盖帽',tov:'失误',sec:'分钟',fg:'投篮%',two:'两分%',three:'三分%',ft:'罚球%'};
export function leaderValue(s,key,averages){
  const shoots={fg:[s.fgm,s.fga],two:[(s.fgm??0)-(s.threes??0),(s.fga??0)-(s.threeAtt??0)],three:[s.threes,s.threeAtt],ft:[s.ftm,s.fta]};
  if(Object.hasOwn(shoots,key)){const [m,a]=shoots[key];return a?(m??0)/a:-1;}
  const n=key==='reb'?(s.orb??0)+(s.drb??0):s[key]??0;
  return averages?n/(s.gp||1):n;
}
