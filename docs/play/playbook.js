// The tactics board and both teams on the floor use the same personnel model.
export const sets=['auto','freelance','driveKick','highPnR','postOut','screens'];
export const shells=['auto','man','zone23','zone32'];
const avg=(rows,key)=>rows.reduce((s,p)=>s+p.skills[key],0)/rows.length;
// Reading the opponent's shell does not need to score 20 offensive plays.
export function defensiveShell(five,plan){
  if(plan.shell&&plan.shell!=='auto')return plan.shell;
  const rim=Math.max(...five.map(p=>p.skills.rim)),help=avg(five,'help');
  const wing=avg([...five].sort((a,b)=>b.skills.perimeter-a.skills.perimeter).slice(0,3),'perimeter');
  return help>=64&&rim>wing+7?'zone23':help>=64&&wing>rim+4?'zone32':'man';
}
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
  const shell=defensiveShell(five,plan);
  return {...best,shell,...(plan.set==='freelance'?{set:'freelance',target:null}:{})};
}

// Never preview a call for a player who is not one of the five shown.
// If that player owns a specific set, the other sets remain eligible.
export function lineupPreview(players,ids,plan){
  if(plan.set==='freelance'||!plan.feature||ids.includes(plan.feature))return recommend(players,ids,plan);
  return recommend(players,ids,{...plan,set:'auto',feature:null},pool=>
    pool.filter(c=>c.set!==plan.set).reduce((a,b)=>b.score>a.score?b:a));
}

export function playbookHint(dual){
  return '<small data-raw data-hint>'+dual(
    '指定战术是首选。教练会根据主副攻、在场球员和对方防守穿插其他战术。指定球员休息时暂停该组合。选“常规进攻”时不叫固定战术。关键回合优先执行终场指令。',
    'Your featured set gets priority. The coach mixes in counters based on your scoring options, lineup and the defense. Calls for a specific player stop when he sits. Freelance skips set plays. Late-game instructions take priority.')+'</small>';
}

export function attackReport(g,{club,esc,dual:t}){
  if(!g.done||g.exhibition||!g.attackReview)return {lead:'',panel:''};
  const plans={inside:t('攻击篮下','Attack the paint'),outside:t('外线投射','Perimeter'),balanced:t('均衡','Balanced')};
  const rates={threeAtt:t('三分出手','3PA'),paint:t('禁区出手','Paint FGA'),ast:t('助攻','Assists'),pts:t('得分','Points')};
  const shots={fg:t('实际命中率','Actual FG%'),expected:t('预期命中率','Expected FG%')};
  const fmt=(n,suffix='')=>Number.isFinite(n)?n.toFixed(1)+suffix:'—';
  const diff=(n,suffix='')=>Math.abs(n)<.05?'0.0'+suffix:(n>0?'+':'−')+fmt(Math.abs(n),suffix);
  const teams=[g.away,g.home].map(code=>{
    const {current,games,baseline}=g.attackReview[code];
    const plan=g.plans?.[code],attack=plan?.attack;
    const main=Object.hasOwn(plans,attack)?plans[attack]:t('未记录','Unrecorded');
    const other=Object.hasOwn(plans,plan?.secondaryAttack)?t(' · 副攻 ',' · Secondary ')+plans[plan.secondaryAttack]:'';
    const title=esc(code)+t(' · 终场主攻 ',' · Final focus ')+main+other;
    const focus=attack==='inside'?['paint']:attack==='outside'?['threeAtt']:['threeAtt','paint'];
    const change=k=>{
      const now=current?.[k],{n,mean}=baseline[k];
      if(!Number.isFinite(now))return rates[k]+' —';
      const delta=n?diff(now-mean):null;
      return rates[k]+' '+fmt(now)+(delta?t('（较此前 '+n+' 场 '+delta+'）',' ('+delta+' vs. prior '+n+')'):'');
    };
    const feedback=current?.poss?t('每百回合 ','Per 100 possessions ')+focus.map(change).join(' · '):t('回合记录不完整','Incomplete possession data');
    const lead='<div><b>'+title+'</b>　'+feedback+'</div>';
    const rows=labels=>Object.entries(labels).map(([k,label])=>{
      const now=current?.[k],{n,mean}=baseline[k],pct=Object.hasOwn(shots,k);
      const delta=n&&Number.isFinite(now)?diff(now-mean,pct?t(' 点',' pp'):''):'—';
      return '<tr data-rate="'+k+'"'+(focus.length===1&&focus.includes(k)?' class="attack-focus"':'')+'><th scope="row">'+label+
        '</th><td>'+fmt(now,pct?'%':'')+'</td><td>'+fmt(mean,pct?'%':'')+'</td><td>'+delta+'</td><td>'+(games?n+'/'+games:'—')+'</td></tr>';
    }).join('');
    const status=games===null?t('缺少赛程，无法对照。','Schedule unavailable.'):games===0?
      t('本赛季首场，没有此前场次。','Season opener. No prior games.'):!current?.poss?t('本场回合记录不完整。','Incomplete possession data for this game.'):'';
    const section='<article data-attack-team="'+esc(code)+'"><h4>'+title+'</h4>'+
      '<p>'+(current?.poss?current.poss+t(' 回合',' possessions')+' · ':'')+
      (status||t('此前 '+games+' 场','Previous games · '+games))+'</p>'+
      '<table><thead><tr>'+[t('每百回合','Per 100'),t('本场','Game'),t('此前均值','Prior avg.'),t('变化','Change'),t('有效场次','Valid GP')].map(x=>'<th scope="col">'+x+'</th>').join('')+
      '</tr></thead><tbody>'+rows(rates)+'</tbody><tbody>'+rows(shots)+'</tbody></table></article>';
    return {code,lead,section};
  });
  const lead=(teams.find(x=>x.code===club)?.lead??teams.map(x=>x.lead).join(''));
  const panel='<section class="attack-review" data-raw><h3>'+t('主攻执行复盘','Offensive focus review')+'</h3>'+
    '<div>'+teams.map(x=>x.section).join('')+'</div>'+
    '<p>'+t('主攻按终场方案显示，数据覆盖全场含加时。对照同队本赛季此前最多 10 场，含附加赛和季后赛。前四项逐场按进攻回合折算后平均。有效场次按各项记录单独计算，缺失显示 —。',
    'Focus reflects the final plan. Results include overtime. Each team is compared with its previous 10 games this season, including play-in and playoffs. The first four rows average per-game rates per 100 offensive possessions. Valid games vary by row. A dash means unavailable.')+'</p>'+
    '<p>'+t('实际命中率按投篮命中数计算，预期命中率是每次出手前命中概率的平均值。两者变化均以百分点计。单场差异还受对手和阵容影响。',
    'Actual FG% uses made shots. Expected FG% averages the probabilities before each attempt. Changes are in percentage points. Opponents and lineups also influence a single game.')+'</p></section>';
  return {lead,panel};
}

export function playBreakdown(g,{table,tr,gameTeam,dual,archivedName}){
  if(!g.schemeCounts)return '';
  const teams=g.exhibition?[g.home,g.away]:[g.away,g.home];
  const plays=g.playByPlay?.actions??[];
  const row=code=>g.schemeCounts[code]??{};
  const records=code=>plays.filter(a=>a.side===(code===g.home?0:1)&&a.play&&!a.intentional&&a.play!=='putback');
  const team=code=>gameTeam(g,code);
  const h=(zh,en)=>'<h3 data-raw>'+dual(zh,en)+'</h3>';
  const hint=(zh,en,fold=true)=>'<p class="sub" data-raw'+(fold?' data-hint':'')+'>'+dual(zh,en)+'</p>';
  const head=dual('球队','Team');
  const render=(columns,get)=>table([head,...columns],teams.map(code=>tr([team(code),...get(code)])));
  const counts=(list,key)=>list.filter(a=>a.play===key).length;
  const playsTitle=h('进攻方式','Offensive actions');
  const motion=plays.length?playsTitle+render([dual('总计','Total'),dual('突破','Drive'),dual('分球','Kick-out'),dual('挡拆','Pick-and-roll'),dual('低位','Post-up'),dual('转移球','Ball reversal'),dual('急停跳投','Pull-up'),dual('高位策应','High post')],code=>{
    const all=records(code);
    return [all.length,...['drive','driveKick','pickRoll','post','swing','pullUp','highPost'].map(k=>counts(all,k))];
  })+hint('按每次进攻展开后的动作分类。分球包含突破、低位和遭遇包夹后的分球。补篮、故意犯规和耗尽时间的回合不计。','Each action is counted once by how it developed. Kick-outs include passes out of drives, post-ups and traps. Putbacks, intentional fouls and clock runouts are excluded.'):'';
  const keys=['driveKick','highPnR','postOut','screens'];
  const setNames=[dual('突破分球','Drive and kick'),dual('高位挡拆','High pick-and-roll'),dual('低位内外联动','Post and kick'),dual('无球掩护','Off-ball screens')];
  const calls=h('战术使用次数','Play calls')+render([...setNames,dual('临场组织','Free-flowing offense')],code=>
    [...keys,'freelance'].map(k=>row(code)[k]??0));
  const note=hint('同一批进攻按战术安排重新分组，不能和上表相加。临场组织包含球员自行发起、临场改打和关键回合，不代表反复执行同一套战术。','These are the same actions grouped by set, not additional possessions. Free-flowing offense includes reads, broken plays and late-game decisions.');
  const details=teams.flatMap(code=>keys.flatMap((k,i)=>{
    const group=records(code).filter(a=>a.set===k);
    if(!group.length)return [];
    const targets=new Map();
    for(const a of group)targets.set(a.setTarget,(targets.get(a.setTarget)??0)+1);
    const individuals=Array.from(targets).sort((a,b)=>b[1]-a[1]).map(([id,n])=>archivedName(id)+' × '+n).join(' · ');
    return [tr([team(code),setNames[i],individuals,group.filter(a=>a.scouted).length])];
  }));
  const targets=details.length?'<details><summary>'+dual('查看战术人选与对手预判','Featured players and defensive reads')+'</summary>'+
    table([head,dual('战术','Set'),dual('发起人／主要接球人','Ball handler or featured receiver'),dual('被预判','Anticipated')],details)+
    hint('突破和挡拆列持球发起人，低位与无球掩护列主攻对象。被预判表示对手提前收缩或紧贴，进攻仍可能得分。','Drives and ball screens list the ball handler. Post-ups and off-ball screens list the intended receiver. A defensive read means early help or tighter coverage, not necessarily a stop.',false)+'</details>':'';
  const defense=h('防守阵型','Defensive coverages')+render([dual('盯人','Man-to-man'),dual('2–3 联防','2–3 zone'),dual('3–2 联防','3–2 zone')],code=>shells.slice(1).map(k=>row(code)[k]??0));
  return motion+calls+note+targets+defense;
}
