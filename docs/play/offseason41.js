export const supportsMarketRound=w=>['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine);

// Standard slots and eligible players are separate checks at opening night.
// Two-way contracts can dress without occupying a standard roster slot.
export function openingRoster(w,en=false){
  const open=w.schedule?.[0]?.date??w.calendar?.open;
  if(!w.market||w.phase!=='regular'||w.cursor||w.live||!open)return null;
  const t=(cn,us)=>en?us:cn,team=Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active');
  const count=team.filter(p=>p.contract?.mode55!=='twoWay').length,min=w.year>=2017?14:12;
  const ready=team.filter(p=>{
    const injury=p.health?.injury;
    const cleared=w.medicalRotationRules&&injury?.grade==='minor'&&['continue','limited'].includes(injury.decision);
    return !p.unavailable&&!(injury?.returnOn>open&&!cleared)&&!(p.absence44?.returnOn>open||p.suspension44?.remaining>0);
  }).length;
  const missing=Math.max(0,min-count),unavailable=Math.max(0,8-ready);
  const sheets=Object.values(w.market.offers??{}),match=sheets.some(o=>o.rival===w.club);
  const reserved=sheets.filter(o=>o.team===w.club).length;
  const round=!!w.market.marketYears?.includes(w.year);
  const short=!!(missing||unavailable);
  const deficit=[
    missing?t('还缺 '+missing+' 人',missing+' short'):'',
    unavailable?t('可出赛球员还缺 '+unavailable+' 人','Need '+unavailable+' more available'):''
  ].filter(Boolean).join(' · ');
  const label=deficit||t('名单达标','Roster ready');
  const numbers=t('在册 '+count+' 人（至少 '+min+' 人） · 可出赛 '+ready+' 人（至少 8 人）',
    'Roster '+count+' (min. '+min+') · Available '+ready+' (min. 8)');
  const next=match?t('请处理待匹配报价单','Review pending offer sheets'):
    short?t('前往自由市场','Go to free agency'):t('准备揭幕战','Prepare for opener');
  const picks=new Set((w.draft??[]).map(d=>d.id));
  const signed=w.market.moves?new Set(w.market.moves.filter(m=>m.type==='contract'&&m.team===w.club&&picks.has(m.id)).map(m=>m.id)).size:
    team.filter(p=>p.contract&&picks.has(p.id)).length;
  const summary=(signed?t('已签下 '+signed+' 名新秀','Rookies signed · '+signed)+' · ':'')+label;
  const canDelegate=short&&!match&&count+reserved<15&&!!w.teams?.[w.club]?.office?.delegation&&!!w.agency&&supportsMarketRound(w);
  return {count,min,ready,missing,short,match,round,label,numbers,summary,next,canDelegate};
}

export function practiceMandate78(w){
  const item=w.autoPractice78;
  const task=item?.team===w.club&&item?.year===w.year&&w.phase==='regular'&&item?.through>=w.date?item:null;
  const full=!!w.teams?.[w.club]?.office?.delegation?.coach&&w.simulationRules>=13&&w.phase==='regular';
  return {task,full,active:!!task||full};
}
// The timeline is derived from the current save. Viewing or following a step never advances the clock.
export function summerTraining70(w){
  const open=w.schedule?.[0]?.date??w.calendar?.open;
  if(!w.camp55||!open||w.phase!=='regular'||w.cursor||w.live)return null;
  const roster=Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active');
  const queued=w.practice55?.year===w.year?w.practice55.queue.filter(x=>x.date<open&&roster.some(p=>p.id===x.id)):[];
  const done=roster.filter(p=>p.practice?.year===w.year?p.practice.log?.some(x=>x.date<open&&(!x.team||x.team===w.club)):p.practiceState?.used>0);
  return {open,automatic:practiceMandate78(w).active,count:new Set([...done.map(p=>p.id),...queued.map(x=>x.id)]).size,queued:queued.length,done:done.length};
}
export function offseasonPlan(w,en=false){
  const t=(cn,us)=>en?us:cn,phase=w.phase;
  if(!w.year||!w.market||w.live||phase==='complete'&&!w.canContinue)return null;
  const summer=phase==='complete'?w.year+1:w.year;
  const club=w.club,roster=Object.values(w.players),camp=openingRoster(w,en);
  const preseason=!!camp;
  if(!preseason&&!['complete','leagueVote','offseason','draft','contracts'].includes(phase))return null;
  const first=summer===2003;
  const awards=w.awardCalendar,unread=awards&&Object.keys(awards.schedule??{}).some(k=>!Object.hasOwn(awards.published??{},k));
  const rights=roster.filter(p=>p.team===club&&p.status==='rights').length;
  const {short,match,round}=camp??{};
  const training=summerTraining70(w);
  const pending=training&&!training.count&&!training.automatic;
  const current=preseason?short||match?'agency':pending?'training':!round&&!training?'agency':'opener':phase==='leagueVote'?'offseason':phase;
  const actual=phase==='leagueVote'?t('联盟表决','League vote'):t('球队选项','Team options');
  const steps=[
    ['complete',t('赛季结算','Season wrap-up'),unread?t('查看还未公布的奖项，再进入休赛期。','Reveal the remaining awards before moving on.'):t('回顾赛季与奖项，进入下一季。','Review the season and move on to next year.'),unread?'playoffs':'draft'],
    ['offseason',actual,phase==='leagueVote'?t('表决后再处理球队选项。','Cast your vote before reviewing team options.'):
      w.options?.length?t('还有 '+w.options.length+' 份球队选项待决定。','Team options to decide · '+w.options.length):
      phase==='offseason'?t('没有待决定的球队选项，可以进入选秀前管理。','No team options pending. Enter the draft room.'):
      t('如有联盟议案先投票，再决定是否执行球队选项。','Vote on any proposals and review team options.'),phase==='leagueVote'?'vote':'draft'],
    ['draft',t('选秀大会','Draft'),w.draftStage==='live'?t('当前为第 '+w.nextPick+' 顺位，查看可选球员或推进选秀。','Pick No. '+w.nextPick+' is on the clock. Make a pick or advance the draft.'):
      t('比较新秀、洽谈交易，亲自选人或委托总经理。','Scout prospects and trade picks. Draft in person or delegate to your GM.'),'draft'],
    ['contracts',t('新秀签约','Rookie deals'),phase==='contracts'?t('还需处理 '+rights+' 份签约权。签下球员或保留权利。','Review '+rights+' pending rookie rights. Sign or retain each pick.'):
      t('决定签约或保留权利。没有待办时自动进入市场。','Sign rookies or retain their rights. Skip ahead if no decisions are pending.'),'rookies'],
    ['agency',t('自由市场','Free agency'),preseason&&(match||short)?camp.label+' · '+camp.numbers+' · '+camp.next:
      t('按需开启报价轮次或签约。名单齐整可直接准备揭幕战。','Open the bidding round or sign free agents as needed. A full roster can go straight to opening night.'),'agents'],
    ...(w.camp55?[['training',t('训练营','Training camp'),training?.automatic?
      t('教练会在推进时按体能安排加练，已练 '+training.done+' 人。','Coach-led workouts as you advance. Players trained so far · '+training.done):
      training?.count?
      t('已训练 '+training.done+' 人，另有 '+training.queued+' 次预约。','Trained '+training.done+' · '+training.queued+' scheduled sessions.'):
      t('可手动预约个人加练，或在推进至揭幕战时采用教练推荐。','Schedule workouts yourself or use the coach’s recommended plan as you advance to opening night.'),'training']]:[]),
    ['opener',t('揭幕准备','Opening night'),t('检查首发与轮换，在比赛中心推进揭幕战。','Check starters and minutes, then head to Game Center.'),'game']
  ].slice(first?2:0);
  const index=steps.findIndex(s=>s[0]===current);
  if(index<0)return null;
  const paused=!!w.league?.paused?.length,optional=preseason&&!short&&!match&&(pending||!round&&!training);
  return {summer,index,steps,paused,optional,camp,training,
    title:t(summer+' 休赛期',summer+' offseason'),
    target:paused?'alert':steps[index][3],
    action:paused?t('处理提醒','Review alert'):current==='training'?t('安排训练营','Schedule workouts'):optional?t('前往自由市场','Go to free agency'):camp?camp.next:t('前往当前步骤','Go to current step'),
    note:paused?t('模拟已暂停，请先处理球队提醒。','Resolve the team alert to continue.'):steps[index][2]};
}

export function offseasonTrail(plan,en=false,expanded=false){
  if(!plan)return '';
  const {steps,index,title,optional,note,action}=plan;
  const t=(cn,us)=>en?us:cn;
  const items=steps.map(([key,label,info],i)=>{
    const state=i<index?'done':i===index?'now':'later';
    const status=key==='training'&&plan.training?.automatic?t('自动训练','Automatic'):key==='training'&&plan.training?.count?t(plan.training.count+' 人已安排',plan.training.count+' planned'):i<index?t('已完成','Complete'):i>index?t('未开始','Upcoming'):optional?t('可选','Optional'):t('进行中','Current');
    const body='<i aria-hidden="true">'+(i<index?'✓':i+1)+'</i><span><b>'+label+'</b><small>'+status+'</small></span>';
    const content=key==='training'&&plan.training&&!plan.paused?'<button type="button" data-action="nav" data-value="training">'+body+'</button>':i===index&&!expanded?'<button type="button" data-action="summerGo">'+body+'</button>':'<div>'+body+'</div>';
    return '<li data-stage="'+key+'" data-status="'+state+'"'+(i===index?' aria-current="step"':'')+'>'+content+
      (expanded?'<p>'+(i===index?note:info)+'</p>':'')+'</li>';
  }).join('');
  const more='<button type="button" class="link" data-action="summerInfo">'+t('查看流程','View steps')+' ›</button>';
  return '<section class="summer41'+(expanded?' expanded':'')+'" data-whole38 data-raw>'+
    '<div class="summer-head41"><strong>'+title+'</strong><span>'+(index+1)+' / '+steps.length+'</span>'+(expanded?'':more)+'</div>'+
    '<ol aria-label="'+title+'">'+items+'</ol>'+
    (expanded?'<footer><button type="button" class="btn" data-action="summerGo">'+action+'</button>'+
      (plan.camp?.canDelegate&&!plan.paused?'<button type="button" class="alt" data-action="fillRoster60">'+t('委托补员','Delegate signings')+'</button>':'')+
      (optional&&!plan.paused?'<button type="button" class="alt" data-action="nav" data-value="game">'+t('准备揭幕战','Prepare for opener')+'</button>':'')+'</footer>':'')+'</section>';
}
