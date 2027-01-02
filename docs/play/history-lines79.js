// Column order belongs to the versioned archive. Never turn missing historical
// columns (plus/minus, shot locations, etc.) into recorded zeros.
const fields=['gp','sec','pts','orb','drb','ast','stl','blk','tov','pf','fgm','fga','threes','threeAtt','ftm','fta'];
export function unpackLine79(a){
 const s={};
 for(let i=0;i<fields.length;i++)s[fields[i]]=a[i];
 return s;
}
function unpack(rows){
 const out={};
 for(const [id,a] of Object.entries(rows??{})){
   out[id]=unpackLine79(a);
 }
 return out;
}
export function unpackSeason79(lines){
 const appearances={};
 for(const [id,a] of Object.entries(lines.regular)){
   const teams={};
   for(let j=fields.length;j<a.length;j+=2)teams[a[j]]=a[j+1];
   appearances[id]={teams};
 }
 const postTeams79=Object.fromEntries(Object.entries(lines.post??{}).map(([id,a])=>[id,a.at(-1)]));
 return {season:unpack(lines.regular),post:unpack(lines.post),finals79:unpack(lines.finals),postTeams79,appearances};
}
const historical79=new WeakMap();
export function historyPool79(players){return historical79.get(players)??{}}
export function hydrateHistory79(w){
 if(!w?.historyStart79)return w;
 const pool={};
 for(const h of w.history??[]){
   if(!h.history79||!h.lines79||h.year>=w.historyStart79)continue;
   const data=h.lines79;
   Object.assign(h,unpackSeason79(data));
   delete h.lines79;
   for(const id of new Set([...Object.keys(h.season),...Object.keys(h.post)])){
     if(w.players[id]||!w.names79?.[id])continue;
     const p=pool[id]??={id,name:w.names79[id],historical58:true,history79:true,status:'retired',rows:[]};
     p.rows.push([h.year,Object.keys(h.appearances[id]?.teams??{})]);
   }
 }
 historical79.set(w.players,pool);
 return w;
}
