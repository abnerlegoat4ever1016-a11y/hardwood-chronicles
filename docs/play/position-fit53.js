// A temporary change of assignment, shared by the rotation editor and the engine.
// Keep repeated, familiar duties unchanged, including at the registered position.
const slots=['PG','SG','SF','PF','C'];
const demands={
  PG:{handle:1,pass:1,shoot:-.55,three:-.20,offBall:-.6,pickRoll:.8,roll:-.4,post:-.35,rebound:-.4,block:-.3},
  SG:{handle:0,pass:-.1,shoot:.55,three:.8,offBall:.65,pickRoll:.05,roll:-.3,post:-.4,rebound:-.25,block:-.3},
  SF:{handle:-.1,pass:.1,shoot:.05,three:.25,offBall:.55,pickRoll:-.1,roll:.05,post:.05,rebound:.12,block:0},
  PF:{handle:-.6,pass:-.2,shoot:-.3,three:-.15,offBall:.2,pickRoll:-.4,roll:.8,post:.7,rebound:.75,block:.7},
  C:{handle:-.8,pass:-.25,shoot:-.35,three:-.55,offBall:.05,pickRoll:-.5,roll:1,post:1,rebound:1,block:1}
};
const tasks={
  PG:['pass','vision','handle','perimeter'],
  SG:['three','mid','handle','perimeter'],
  SF:['inside','pass','help','perimeter','board'],
  PF:['inside','help','rim','board'],
  C:['inside','help','rim','board']
};
const changes={handle:.045,pass:.050,shoot:.042,three:.028,offBall:.040,pickRoll:.045,roll:.050,post:.040,rebound:.040,block:.028};

// Compare the jobs the same player can do. Size is a modest proxy for contact;
// a shooter can thrive at SG without being able to run the point.
function tools(p){
  const s=p.skills,m=p.simBody??{};
  const body=65+10*Math.tanh(((m.weight??220)-220)/39)+7*Math.tanh(((m.height??m.listedHeight??79)-79)/4);
  const spacing=.56*s.three+.32*s.mid+.12*s.free;
  const playmaking=.39*s.handle+.34*s.pass+.27*(s.vision??s.pass);
  const finishing=.46*s.inside+.28*s.mid+.26*s.usage;
  const cover=.55*s.perimeter+.45*s.help;
  const interior=.35*s.board+.24*s.rim+.18*s.help+.13*body+.10*s.inside;
  const guardGap=Math.max(0,Math.max(finishing,spacing)-playmaking-5);
  const crowdedLane=Math.max(0,64-spacing);
  return {
    PG:.53*playmaking+.25*spacing+.12*s.perimeter+.10*finishing-.35*guardGap-.26*crowdedLane,
    SG:.50*spacing+.18*finishing+.13*s.handle+.19*s.perimeter,
    SF:.27*finishing+.19*playmaking+.10*spacing+.24*cover+.13*s.board+.07*body,
    PF:.63*interior+.17*finishing+.10*spacing+.10*playmaking,
    C:.62*interior+.14*s.inside+.21*s.rim+.03*s.pass
  };
}

export function courtFit(p,slot,base=p?.gameBehavior?.effective??p?.behavior){
  if(!p?.skills||!base||!slots.includes(p.pos)||!slots.includes(slot))return null;
  const s=p.skills;
  if(p.pos===slot)return {slot,delta:0,skills:s,behavior:base};
  const scores=tools(p);
  const gap=scores[slot]-scores[p.pos];
  if(!Number.isFinite(gap))return null;
  // Small differences are interchangeable. A bad mismatch costs more than
  // a good fit adds, and neither changes actual talent or potential.
  const delta=gap < -3 ? 5*Math.tanh((gap+3)/18) : gap > 1 ? 2.5*Math.tanh((gap-1)/11) : 0;
  const skills={...s},behavior={...base};
  const strain=Math.min(delta,0);
  for(const key of ['inside','mid','three','usage','handle','pass','vision','board','help','rim','perimeter']){
    if(!Number.isFinite(s[key]))continue;
    const effect=tasks[slot].includes(key)?delta:strain*.58;
    skills[key]+=effect>0?effect*Math.tanh((99-s[key])/6):effect;
  }
  const from=demands[p.pos],to=demands[slot];
  for(const [key,scale] of Object.entries(changes)){
    if(!Number.isFinite(base[key]))continue;
    // A change of assignment shifts the odds of trying a skill. Near the
    // extremes there is less room for a tendency to move in either direction.
    const x=base[key];
    behavior[key]=x+(to[key]-from[key])*scale*4*x*(1-x);
  }
  return {slot,delta,skills,behavior};
}
