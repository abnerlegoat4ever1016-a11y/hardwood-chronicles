export const groups=[
  ['终结','Finishing','close layup drivingDunk standingDunk postControl hook fade drawFoul touch'],
  ['投篮','Shooting','mid three free shotIQ offStability'],
  ['组织','Playmaking','pass handle dribbleSpeed passIQ vision'],
  ['防守','Defense','insideDefense perimeter steal block help anticipation defStability'],
  ['篮板','Rebounding','orb drb'],
  ['身体','Physical','speed agility strength jump stamina motor'],
  ['心理','Mental','intangibles durability']
];
export const fields={
  close:['近距离投篮','Close shot'],layup:['突破上篮','Driving layup'],drivingDunk:['突破扣篮','Driving dunk'],
  standingDunk:['原地扣篮','Standing dunk'],postControl:['低位控制','Post control'],hook:['低位勾手','Post hook'],fade:['低位后仰','Post fade'],
  drawFoul:['制造犯规','Draw foul'],touch:['手感','Finishing touch'],mid:['中距离','Mid-range shot'],three:['三分球','Three-point shot'],
  free:['罚球','Free throw'],shotIQ:['投篮意识','Shot awareness'],offStability:['进攻稳定性','Offensive consistency'],
  pass:['传球准确度','Pass accuracy'],handle:['控球','Ball handle'],dribbleSpeed:['带球速度','Speed with ball'],passIQ:['传球意识','Passing decisions'],vision:['传球视野','Passing vision'],
  insideDefense:['内线防守','Interior defense'],perimeter:['外线防守','Perimeter defense'],steal:['抢断','Steal'],block:['盖帽','Block'],
  help:['协防意识','Help defense'],anticipation:['传球预判','Pass anticipation'],defStability:['防守稳定性','Defensive consistency'],
  orb:['进攻篮板','Offensive rebound'],drb:['防守篮板','Defensive rebound'],speed:['速度','Speed'],agility:['敏捷','Agility'],
  strength:['力量','Strength'],jump:['弹跳','Vertical'],stamina:['体力','Stamina'],motor:['拼劲','Motor'],intangibles:['无形价值','Intangibles'],durability:['耐用度','Durability']
};

// Native disclosures keep the profile usable with the keyboard and without
// extra event handlers. Both labels are plain text. Only the body is markup.
export function profileFold(esc,key,title,summary,body){
  if(!body)return '';
  return '<details class="profile-fold52" data-profile52="'+key+'"><summary data-raw><strong>'+esc(title)+'</strong>'+
    (summary?'<span>'+esc(summary)+'</span>':'')+'</summary><div class="profile-body52">'+body+'</div></details>';
}

// The archive is sealed before offseason development. Never infer a closing
// grade from current ratings, or expose the raw scouting data of a prospect.
export function seasonEndRatings(history,p){
  if(!Number.isFinite(p.currentOverall))return [];
  return (history??[]).flatMap(season=>{
    const row=season.ratings?.[p.id];
    if(!Number.isInteger(season.year)||!Number.isFinite(row?.currentOverall))return [];
    return [{year:season.year,overall:row.overallBasis?.exact??row.currentOverall,discipline:row.discipline??null}];
  });
}

export function detailedScouting(data,{esc,table,tr,t}){
  const reference=data.source?'<p class="sub"><a target="_blank" rel="noopener" href="'+esc(data.source)+'">'+
    t('历史数据来源','Historical data source')+'</a></p>':'';
  const context=data.context;
  const sample=context?'<p class="sub">'+t('开局参考','Opening evidence')+' · '+esc(context.season)+' · '+context.games+' '+
    t('场','games')+' · '+context.minutes+' '+t('分钟','minutes')+
    (context.team?' · '+esc(context.team)+' '+context.wins+' '+t('胜','wins'):'')+
    context.honors.map(h=>' · <a target="_blank" rel="noopener" href="'+esc(h.source)+'">'+esc(h.text)+'</a>').join('')+'</p>':'';
  const count=Object.values(data.values).filter(d=>Number.isFinite(d.value)).length;
  const heading=t('细项球探评分','Scouting attributes');
  const content='<h3>'+t('评分依据','Scouting evidence')+'</h3>'+sample+
    '<p class="sub" data-hint>'+t('能力刻度 25–99。区间表示模型不确定性，缺证据的细项显示 —。独立回合能力仍以「当前模拟能力」为准。','Scale: 25–99. Ranges indicate uncertainty. A dash means insufficient evidence. Existing simulation ratings govern gameplay.')+'</p>'+reference+
    groups.map(([zh,en,keys])=>'<section class="directory-reference"><h4>'+t(zh,en)+'</h4>'+
      table([t('能力','Attribute'),t('评分','Rating'),t('依据类别','Evidence type'),t('数据与口径','Data and method')],keys.split(' ').map(key=>{
        const d=data.values[key];
        const source=d.source?' <a target="_blank" rel="noopener" href="'+esc(d.source)+'">'+t('来源','Source')+'</a>':'';
        return tr([t(...fields[key]),d.value==null?'—':String(d.value)+(d.range?'（'+d.range.join('–')+'）':''),
          esc(d.label),esc(d.detail)+source]);
      }))+'</section>').join('');
  return profileFold(esc,'scout',heading,t(count+' 项有评分',count+' rated attributes'),content);
}
