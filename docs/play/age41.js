// Display evidence only. These facts do not change saved ages, simulation inputs or ratings.
// Dates come from player biographies. Other ages are as of the original draft class,
// not its eventual simulated selection year (a player may defer entry).
const birthdays={
  austima01:'1982-02-26',
  badiama01:'1984-01-01',
  becirsa01:'1981-05-19',
  carroma01:'1980-08-28',
  daniema01:'1981-01-07',
  morlepa01:'1981-04-19',
  rickeri01:'1983-02-11',
  schorso01:'1985-06-22',
  sinanne01:'1983-01-29',
  smithto03:'1980-12-04',
  szewcsz01:'1982-12-21',
  vandera01:'1982-05-23',
  yuyanxu01:'1982-10-04',
  sanchri01:'1987-07-06'
};
const entryAge=new Map();
for(const [year,ages] of Object.entries({
  2003:{gardnja01:22},
  2004:{douthma01:24,drejech01:21,karause01:22,lishcse01:22,minarri01:21,miralal01:22,pauldri01:21,picketi02:23,sanikvi01:18,satoro01:23,steppbl01:22,wrighra01:22,youngda02:22},
  2005:{akyolce01:18,herveax01:22,lorbeer01:21,vazqufr01:22},
  2006:{bavcied01:22,brownde05:23,eliyali01:20,halpeyo01:22,mavrolo01:21,pinnojr01:22,ugboaej01:21,veremvl01:21},
  2007:{baracst01:20,halusad02:23,hillhe02:22,jordaja01:22,koponpe01:19,mejiasa01:24,newlebr01:22,printgi01:22,rakovmi01:22,seibure01:21,terryre01:23},
  2008:{dragita01:22,fostesh01:21,gistja01:21,hardide01:21,hendrri02:21,leunema01:22,plaistr01:21,tomican01:21,washide02:22},
  2009:{doziero01:23,elonuch01:22,gladyse01:20,llullse01:21,mcclija01:24,nivinah01:22,norelhe01:21,preldem01:21,sutongo01:23,vadenro01:24},
  2010:{butleda03:22,collidw01:22,galloti01:19,prestpa01:22,richary01:19,robinst01:21,rollema01:24,whitete01:20,willila01:21},
  2011:{diebljo01:23,hangaad01:22,macvami01:21,maduach01:20,majokat01:23},
  2012:{denmoma01:22,karamil01:22,turkyiz01:22,zubcito01:22},
  2013:{dubljbo01:21,iversco01:23,jeancli01:19,kazemar01:23,oriakal01:23,osbyro01:23,thomade01:21,timmaja01:20,todorma01:21},
  2014:{brownal01:21,dangune01:21,daniede01:22,gential01:21,labeylo01:22,thamexa01:23},
  2015:{agravdi01:20,diezda01:22,eriksma01:21,gudaiar01:22,hanlaol01:22,harvety01:21,lalanca01:23,milutni01:20,mitrolu01:22,pointsi01:23,radicni01:21,singhsa01:19,thornma02:22,tokotjp01:21,vauleju01:19,whiteaa01:22},
  2016:{cordiis01:19,cousiis01:22,michida01:22,sheliwa01:22,zagorra01:20},
  2017:{jaramog01:21,kabaal01:21,lessoma01:21},
  2018:{carrto01:20,jacksju02:21,sanonis01:18},
  2019:{handsja01:20,marinva01:22},
  2020:{jessuju01:22,madarya01:19},
  2021:{begarju01:18,jokubro01:20,kopriba01:21,zegarma01:22},
  2022:{bessohu01:21,diopkh01:20,kamagis01:21,nzosaya01:18,prociga01:20,spagnma01:19},
  2023:{biberta01:22,kingmo01:21,nnajija01:18},
  2024:{ajincme01:20,djurini01:20,nunezju01:20},
  2025:{niangsa01:21,sorbeth01:19,tooheal01:21}
})) for(const [id,age] of Object.entries(ages))entryAge.set(id,{year:Number(year),age});

const datedAge=(date,birth)=>Number(date.slice(0,4))-Number(birth.slice(0,4))-Number(date.slice(5)<birth.slice(5));
const estimate=(low,high)=>({age:null,ageEstimated:true,ageRange:[low,high]});

// Return a projection for the copy in view(). Records with an existing age pass through.
export function missingAge(p,year,date){
  const season=year??Number(date?.slice(0,4)??2003);
  if(Object.hasOwn(birthdays,p.id)){
    const birthday=birthdays[p.id];
    return {age:datedAge(date??(season+'-06-25'),birthday),ageSource:'birthday'};
  }
  const entry=entryAge.get(p.id);
  if(entry)return {age:entry.age+season-entry.year,ageSource:'draft'};
  if(p.id==='ngombta01'){
    // Sources disagree on the year (1984 or 1989), but agree on July 18.
    const asOf=date??(season+'-06-25');
    return estimate(datedAge(asOf,'1989-07-18'),datedAge(asOf,'1984-07-18'));
  }
  // Future imports can omit age. Use elapsed seasons since first intake when available.
  const years=Math.max(0,season-(p.intakeYear??p.draftYear??season),p.service??0);
  return estimate(18+years,24+years);
}

export function ageText(p,en=false,withUnit=false){
  const unit=withUnit?(en?' yrs':' 岁'):'';
  if(p?.ageRange)return (en?'Est. ':'估计 ')+p.ageRange.join('–')+unit;
  if(!Number.isInteger(p?.age))return '—';
  return String(p.age)+unit+(p.ageSource==='draft'?(en?' (season)':'（赛季）'):'');
}
