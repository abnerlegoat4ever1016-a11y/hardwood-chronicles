// The timeline is derived from the current save. Viewing or following a step never advances the clock.
export function offseasonPlan(w,en=false){
  const t=(cn,us)=>en?us:cn,phase=w.phase;
  if(!w.year||!w.market||w.live||phase==='complete'&&!w.canContinue)return null;
  const summer=phase==='complete'?w.year+1:w.year;
  const club=w.club,roster=Object.values(w.players),open=w.calendar?.open??w.schedule?.[0]?.date;
  const preseason=phase==='regular'&&!w.cursor&&open;
  if(!preseason&&!['complete','leagueVote','offseason','draft','contracts'].includes(phase))return null;
  const first=summer===2003;
  const awards=w.awardCalendar,unread=awards&&Object.keys(awards.schedule??{}).some(k=>!Object.hasOwn(awards.published??{},k));
  const rights=roster.filter(p=>p.team===club&&p.status==='rights').length;
  const active=roster.filter(p=>p.team===club&&p.status==='active');
  const min=summer>=2017?14:12;
  const ready=active.filter(p=>!p.unavailable&&!(p.health?.injury?.returnOn>open)).length;
  const short=active.length<min||ready<8;
  const match=Object.values(w.market.offers??{}).some(o=>o.rival===club);
  const round=w.market.marketYears?.includes(summer);
  const current=preseason?short||match||!round?'agency':'opener':phase==='leagueVote'?'offseason':phase;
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
    ['agency',t('自由市场','Free agency'),preseason&&match?t('核对待匹配报价单与到期日。','Review outstanding offer sheets and deadlines.'):
      preseason&&short?t('在册 '+active.length+' / '+min+'，可出赛 '+ready+' / 8。签约补员或委托总经理。','Roster '+active.length+' / '+min+' · Available '+ready+' / 8. Sign players or delegate to your GM.'):
      t('按需开启报价轮次或签约。名单齐整可直接准备揭幕战。','Open the bidding round or sign free agents as needed. A full roster can go straight to opening night.'),'agents'],
    ['opener',t('揭幕准备','Opening night'),t('检查首发与轮换，在比赛中心推进揭幕战。','Check starters and minutes, then head to Game Center.'),'game']
  ].slice(first?2:0);
  const index=steps.findIndex(s=>s[0]===current);
  if(index<0)return null;
  const paused=!!w.league?.paused?.length,optional=preseason&&!short&&!match&&!round;
  return {summer,index,steps,paused,optional,
    title:t(summer+' 休赛期',summer+' offseason'),
    target:paused?'alert':steps[index][3],
    action:paused?t('处理提醒','Review alert'):t('前往当前步骤','Go to current step'),
    note:paused?t('模拟已暂停，请先处理球队提醒。','Resolve the team alert to continue.'):steps[index][2]};
}

export function offseasonTrail(plan,en=false,expanded=false){
  if(!plan)return '';
  const {steps,index,title,optional,note,action}=plan;
  const t=(cn,us)=>en?us:cn;
  const items=steps.map(([key,label,info],i)=>{
    const state=i<index?'done':i===index?'now':'later';
    const status=i<index?t('已完成','Complete'):i>index?t('未开始','Upcoming'):optional?t('可选','Optional'):t('进行中','Current');
    const body='<i aria-hidden="true">'+(i<index?'✓':i+1)+'</i><span><b>'+label+'</b><small>'+status+'</small></span>';
    const content=i===index&&!expanded?'<button type="button" data-action="summerGo">'+body+'</button>':'<div>'+body+'</div>';
    return '<li data-stage="'+key+'" data-status="'+state+'"'+(i===index?' aria-current="step"':'')+'>'+content+
      (expanded?'<p>'+(i===index?note:info)+'</p>':'')+'</li>';
  }).join('');
  const more='<button type="button" class="link" data-action="summerInfo">'+t('查看流程','View steps')+' ›</button>';
  return '<section class="summer41'+(expanded?' expanded':'')+'" data-whole38 data-raw>'+
    '<div class="summer-head41"><strong>'+title+'</strong><span>'+(index+1)+' / '+steps.length+'</span>'+(expanded?'':more)+'</div>'+
    '<ol aria-label="'+title+'">'+items+'</ol>'+
    (expanded?'<footer><button type="button" class="btn" data-action="summerGo">'+action+'</button>'+
      (optional?'<button type="button" class="alt" data-action="nav" data-value="game">'+t('准备揭幕战','Prepare for opener')+'</button>':'')+'</footer>':'')+'</section>';
}
