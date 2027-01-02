// The engine remains the clock. No calendar result is inferred from time spent waiting.
const periods={day:1,week:7,month:30};
export function resumeTarget(w,a){
  if(!['advance','postseason'].includes(a.type))return null;
  if(a.type==='advance'&&periods[a.mode]){
    const date=new Date(Date.parse(w.date)+periods[a.mode]*86400000).toISOString().slice(0,10);
    return {type:a.type,mode:'date',date};
  }
  return a.mode==='jumpAllStar'?{type:'advance',mode:'jumpAllStar'}:{...a};
}
// Accept only a simulation command from tab storage. Never replay a saved request body.
export function restoreGoal(goal){
  if(goal?.type==='postseason'&&['game','series','all','next','follow'].includes(goal.mode))
    return {type:'postseason',mode:goal.mode};
  if(goal?.type!=='advance')return null;
  if(goal.mode==='date'){
    const ms=Date.parse(goal.date);
    return Number.isFinite(ms)&&new Date(ms).toISOString().slice(0,10)===goal.date?
      {type:'advance',mode:'date',date:goal.date}:null;
  }
  return ['game','quarter','possession','season','playoffs','nextClub','jumpAllStar'].includes(goal.mode)?
    {type:'advance',mode:goal.mode}:null;
}
export function targetName(a,en){
  if(a.mode==='date')return (en?'Through ':'至 ')+a.date;
  const labels={season:['至常规赛结束','End of regular season'],playoffs:['至季后赛','Start of playoffs'],
    game:['本场终场','Final buzzer'],possession:['下一回合','Next possession'],quarter:['本节结束','End of quarter'],
    nextClub:['下场本队比赛','Next team game'],next:['赛前准备','Pregame'],series:['本轮系列赛结束','End of series'],
    jumpAllStar:['全明星开球前','All-Star tipoff'],all:['季后赛结束','End of playoffs']};
  return (labels[a.mode]??['原定目标','Original target'])[Number(en)];
}
export function injuryStop(w){
  const e=w.league?.paused?.[0];
  return e?.kind==='injury'&&w.live?.medical?.out?.[e.key]?e:null;
}
export function injuryTicket(u,goal){
  const w=u.w,hit=injuryStop(w);
  return hit?{universe:u.id,year:w.year,game:w.live.id,player:hit.key,goal}:null;
}
export function matchesInjury(ticket,u){
  const hit=injuryStop(u.w);
  return !!hit&&ticket?.universe===u.id&&ticket.year===u.w.year&&ticket.game===u.w.live.id&&ticket.player===hit.key;
}
export function resolvedInjury(ticket,u){
  return !!ticket&&ticket.universe===u.id&&ticket.year===u.w.year&&ticket.game===u.w.live?.id&&
    !u.w.league?.paused?.length&&!!u.w.live&&!u.w.live.done;
}
// Construct a fresh, validated action for this specific pause. A second
// injury gets a new ticket, not the preceding player's clearance.
export function resumeAction(ticket,u){
  if(!ticket||ticket.revision!==u.revision||!resolvedInjury(ticket,u))return null;
  const goal=restoreGoal(ticket.goal);
  if(goal?.mode!=='jumpAllStar')return goal;
  if(typeof ticket.player!=='string'||!ticket.player)return null;
  return {...goal,resumeInjury:{game:ticket.game,player:ticket.player}};
}
export function resumePrompt(w,ticket,en,esc,btn){
  const t=(zh,us)=>en?us:zh;
  const game=w.live;
  const label=targetName(ticket.goal,en);
  return '<section class="resume64" data-raw><small>'+esc(game.date)+'　'+esc(game.away)+' @ '+esc(game.home)+'</small>'+
    '<h2>'+t('伤病已处理，继续模拟吗？','Injury handled. Resume simulation?')+'</h2>'+
    '<p>'+esc(w.players[ticket.player]?.name??'')+' · '+t('本场轮换已保存','Rotation saved')+'</p>'+
    '<p>'+t('原定目标','Original target')+'　<strong>'+esc(label)+'</strong></p><div class="controls">'+
    btn(t('先暂停','Stay paused'),'hold64','','alt')+btn(t('继续模拟','Resume simulation'),'resume64','','btn')+'</div></section>';
}

// A single calendar view tracks the current request. The existing sheet and
// any selected date remain intact if the transaction fails.
export function trackCalendar(main,w,goal,en,views){
  const initial=main.querySelector('.season-grid');
  const slot=initial??main.querySelector('.live39 .events39,.desk40 .matchup40');
  if(!slot)return null;
  const host=document.createElement('div');
  host.className=initial?'run64':'run64 compact64 card';
  host.dataset.raw='';
  slot.replaceWith(host);
  const own=g=>g.away===w.club||g.home===w.club;
  const uniform={...w,schedule:w.schedule.filter(own).map(g=>({...g}))};
  const pending=uniform.schedule.filter(g=>!g.score);
  const games=new Map(pending.map(g=>[g.id,g]));
  const t=(zh,us)=>en?us:zh,until=targetName(goal,en);
  const target=goal.mode==='date'?goal.date:goal.mode==='jumpAllStar'?w.starGame:goal.mode==='game'?w.next?.date:null;
  const today=new Map(uniform.schedule.map(g=>[g.date,g]));
  const court=main.querySelector('.live39 .court39');
  const board=court??main.querySelector('.game-now38 .score')?.closest('.card');
  const heading=board&&main.querySelector('.route-head .sub');
  const history=!court&&board?.nextElementSibling?.matches('.card')?board.nextElementSibling:null;
  const originals=[board,heading,history].filter(Boolean).map(el=>[el,[...el.childNodes]]);
  let shown,lastCount=-1;
  function sync(date){
    const fixture=goal.mode==='game'&&w.next&&!own(w.next)?w.next:today.get(date);
    if(!fixture||!board||(shown===fixture&&lastCount===total))return;
    const view=views.calendarMatch64(uniform,fixture);
    if(heading)heading.textContent=date+' · '+view.title;
    board.innerHTML=view.score+(court?view.recent:'');
    if(history&&total!==lastCount)history.innerHTML=view.recent;
    shown=fixture;lastCount=total;
  }
  let grid,header,banner,current,total=0,latest='',saved=false,disposed=false;
  function draw(date){
    if(disposed||!host.isConnected)return;
    const month=date.slice(0,7);
    if(grid?.dataset.month!==month){
      host.innerHTML=views.monthGrid({...uniform,date},month,true,date,false);
      grid=host.querySelector('.season-grid');
      header=grid.querySelector('.controls');
      banner=grid.querySelector('.cal-detail');
      banner.setAttribute('role','status');
      grid.querySelectorAll('button').forEach(el=>{el.disabled=true;el.tabIndex=-1});
    }
    if(current!==date){
      grid.querySelectorAll('[aria-current],[aria-pressed=true]').forEach(el=>{
        el.removeAttribute('aria-current');el.setAttribute('aria-pressed','false');
      });
      const cell=grid.querySelector('[data-value="'+date+'"]');
      cell?.setAttribute('aria-current','date');cell?.setAttribute('aria-pressed','true');
      grid.dataset.day=current=date;
    }
    sync(date);
    header.textContent=date+'　·　'+until;
    banner.textContent=[saved? t('正在保存','Saving'):t('模拟中','Simulating'),latest||t('本队已完赛 ','Team games completed ')+total].join('　');
  }
  const focus=()=>pending[total]?.date;
  function viewDate(fallback){
    const next=focus();
    if(goal.mode==='game')return target??fallback;
    return next&&(!target||next<=target)?next:target??fallback;
  }
  draw(viewDate(w.date));
  if(initial&&host.getBoundingClientRect().bottom>innerHeight)host.scrollIntoView({block:'nearest'});
  // A slow poll may cover multiple games. Play each received result in order
  // without slowing the engine, and collapse catch-up time on a background tab.
  let cursor=0,timer=null,finished=false,frames=[],position=0,saveDate;
  function animate(){
    timer=null;
    if(disposed)return;
    const g=frames[position++];
    if(!g)return;
    draw(g.date);
    const f=games.get(g.id);
    if(f)f.score=g.score;
    const cell=grid?.querySelector('[data-value="'+g.date+'"]');
    const dot=cell?.querySelector('.fixture:not([data-league])');
    if(dot)dot.classList.replace('fixture','final');
    const home=g.home===w.club,scored=g.score[home?0:1],allowed=g.score[home?1:0];
    latest=(scored>allowed?t('胜 ','W '):t('负 ','L '))+scored+'–'+allowed+' · '+(home?'vs ':'@ ')+(home?g.away:g.home);
    if(cell){
      cell.title=cell.ariaLabel=g.date+' · '+latest;
      cell.classList.add('settled64');
      if(f&&scored!==allowed)cell.dataset.outcome85=scored>allowed?'win':'loss';
    }
    total++;draw(g.date);
    if(finished)return;
    const delay=frames.length-position>1?48:175;
    timer=setTimeout(()=>{
      timer=null;
      if(position<frames.length)animate();
      else if(!finished)draw(saveDate||viewDate(g.date));
    },delay);
  }
  function progress(status){
    if(disposed)return;
    if(status.stage==='warmup'){
      const label=status.kind==='summer'?t('夏季联赛','Summer League'):t('季前赛','Preseason');
      draw(status.date);
      banner.textContent=label+' · '+t('全联盟热身赛已完成 ','Exhibition games completed: ')+status.warmups;
      return;
    }
    if(status.finals?.length>cursor){
      frames.push(...status.finals.slice(cursor));
      cursor=status.finals.length;
      if(timer===null)animate();
    }
    if(status.stage==='saving'||status.stage==='complete'){
      saved=true;saveDate=status.date;
      if(!timer)draw(saveDate||current);
    }
  }
  return {
    progress,
    async finish(){
      finished=true;
      clearTimeout(timer);
      const remaining=frames.length-position;
      const delay=Math.min(60,240/Math.max(1,remaining));
      while(position<frames.length){
        if(!document.hidden)await new Promise(resolve=>setTimeout(resolve,delay));
        animate();
      }
      saved=true;draw(saveDate||current);
    },
    close(){
      disposed=true;clearTimeout(timer);host.replaceWith(slot);
      for(const [el,children] of originals)if(el.isConnected)el.replaceChildren(...children);
    }
  };
}
