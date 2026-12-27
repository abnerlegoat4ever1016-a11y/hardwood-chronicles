// The tactics board and both teams on the floor use the same personnel model.
export const sets=['auto','freelance','driveKick','highPnR','postOut','screens'];
export const shells=['auto','man','zone23','zone32'];
const avg=(rows,key)=>rows.reduce((s,p)=>s+p.skills[key],0)/rows.length;
export function recommend(players,ids,plan={},choose=null){
  const five=ids.map(id=>players[id]).filter(p=>p?.skills);
  if(!five.length)return {set:'freelance',shell:'man',target:null};
  const candidates=[];
  for(const p of five){
    const s=p.skills, others=five.filter(q=>q!==p);
    const support=Math.max(40,...others.map(q=>q.skills.inside));
    const shooters=others.map(q=>q.skills.three).sort((a,b)=>b-a);
    const spacing=((shooters[0]??50)+(shooters[1]??50))/2;
    const feed=Math.max(40,...others.map(q=>q.skills.pass));
    const fit={
      driveKick:s.handle*.27+s.inside*.28+s.vision*.16+s.pass*.13+spacing*.16,
      highPnR:s.handle*.25+s.pass*.23+s.vision*.19+s.mid*.13+support*.20,
      postOut:s.inside*.52+s.board*.15+s.pass*.10+spacing*.13+feed*.10,
      screens:s.three*.51+s.mid*.24+feed*.25
    };
    for(const [set,rating] of Object.entries(fit)){
      const score=rating*.80+s.usage*.20+(p.id===plan.focus?5:0)+
        (set==='screens'&&plan.attack==='outside'||set==='postOut'&&plan.attack==='inside'?2:0);
      candidates.push({set,target:p.id,score});
    }
  }
  const selected=plan.feature&&ids.includes(plan.feature)?plan.feature:null;
  const pool=candidates.filter(c=>(!selected||c.target===selected)&&
    (!plan.set||plan.set==='auto'||plan.set==='freelance'||c.set===plan.set));
  const best=choose?choose(pool):pool.reduce((a,b)=>b.score>a.score?b:a);
  const rim=Math.max(...five.map(p=>p.skills.rim)),help=avg(five,'help');
  const wing=avg([...five].sort((a,b)=>b.skills.perimeter-a.skills.perimeter).slice(0,3),'perimeter');
  const shell=plan.shell&&plan.shell!=='auto'?plan.shell:
    help>=64&&rim>wing+7?'zone23':help>=64&&wing>rim+4?'zone32':'man';
  return {...best,shell,...(plan.set==='freelance'?{set:'freelance',target:null}:{})};
}
