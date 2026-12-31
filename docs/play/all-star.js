import {btn,table,esc,player,boxView} from './views.js?v=0.9.18.61';
import {isEnglish} from './locale.js?v=0.9.18.61';

const t=(zh,en)=>isEnglish()?en:zh;
const title=()=>t('全明星赛','All-Star Game');
const jump=()=>btn(t('跳入全明星赛 · Jump In','Jump In · All-Star Game'),'advance','jumpAllStar','btn');
const period=n=>n>4?'OT'+(n-4):'Q'+n;
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
export const conference=side=>side===0?t('东部','East'):t('西部','West');

export function starArchive(year,replay){
  return (replay?btn(t('逐回合回放','Replay game'),'starReplay',year)+' ':'')+
    btn(t('全明星技术统计','All-Star box score'),'starBox',year);
}

export function starEntry(w){
  if(!w.starGame||w.live?.warmup55||w.warmupView55?.jump)return '';
  let controls;
  if(w.live?.exhibition)controls=btn(t('返回全明星现场','Resume All-Star Game'),'nav','game','btn');
  else if(w.starFinal)controls=t('已完赛','Final')+' '+starArchive(w.year,w.starReplay);
  else if(w.canJumpAllStar)controls=jump();
  else if(w.phase!=='regular'||w.date>w.starGame)return '';
  else if(w.league?.paused?.length)controls=t('请先处理暂停事件。','Resolve the pending alert first.');
  else if(w.live)controls=t('本场结束后可跳入。','Finish the current game first.');
  else return '';
  return '<div class="star-entry"><strong>★ '+title()+' · '+esc(w.starGame)+'</strong><div class="controls">'+controls+'</div></div>';
}

// Simulating to a calendar date can otherwise play the exhibition before the user sees it.
export function starPrompt(w,alternative=''){
  return '<h2>★ '+title()+' · '+esc(w.starGame)+'</h2><p>'+
    t('跳入会模拟并保存此前的赛程，停在全明星开球前。途中有人受伤会先暂停，处理后选「继续模拟」，可从原回合继续。',
      'Jump In simulates and saves earlier games, then stops at tipoff. If an injury stops play, resolve it and select Resume simulation to pick up where you left off.')+
    '</p><p class="sub">'+t('直接推进越过比赛日会自动打完全明星赛。完赛后只能查看已归档的赛况。',
      'Advancing past game day plays the exhibition automatically. After the final buzzer only the archived game is available.')+
    '</p><div class="controls">'+btn(t('确认跳入','Confirm Jump In'),'fast','jumpAllStar','btn')+alternative+'</div>';
}

function scoreboard(score,q,seconds,label){
  const side=i=>'<div>'+conference(i)+'<strong>'+score[i]+'</strong></div>';
  return '<div class="score">'+side(0)+'<div>'+period(q)+' · '+clock(seconds)+'<small>'+label+'</small></div>'+side(1)+'</div>';
}
function replayLineups(w,five){
  if(!five?.length)return '';
  return '<div class="twocol">'+five.map((ids,i)=>'<div><h3>'+conference(i)+'</h3>'+
    ids.map(id=>'<div>'+esc(w.players[id]?.name??id)+'</div>').join('')+'</div>').join('')+'</div>';
}

// Keep the ten current lines on court. Build the full report only when requested.
export function liveStars(w){
  const g=w.live, sides=[g.home,g.away];
  const five=sides.map((code,i)=>g.five[i].length?g.five[i]:(g.plans?.[code]?.rotation??g.rosters?.[code]??[]).slice(0,5));
  const row=cells=>'<tr>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>';
  const team=i=>'<div class="live-side39">'+conference(i)+'<strong>'+g.score[i]+'</strong></div>';
  const score='<div class="score" data-raw>'+team(0)+'<div class="live-clock39"><b>'+period(g.period)+'</b><span>'+clock(g.clock)+'</span><small>'+
    (g.steps?conference(g.ball)+t('球权',' ball'):t('等待开球','Tipoff'))+'</small></div>'+team(1)+'</div>';
  const quarters=table([t('球队','Team'),...g.periods.map((_,i)=>period(i+1)),'TOT'],sides.map((_,i)=>
    row([conference(i),...g.periods.map(q=>q[i]),'<b>'+g.score[i]+'</b>'])));
  const unit=(ids,i)=>'<section><h3>'+conference(i)+' · '+t('场上球员','On court')+'</h3>'+
    table([t('球员','Player'),'PTS','REB','AST','STL','BLK'],ids.map(id=>{
      const z=g.box[id]??{};
      return row([w.players[id]?player(w.players[id]):esc(id),z.pts??0,(z.orb??0)+(z.drb??0),z.ast??0,z.stl??0,z.blk??0]);
    }))+'</section>';
  const controls='<div class="controls">'+btn(t('推进一回合','Next possession'),'advance','possession','btn')+
    btn(t('模拟本节','Sim quarter'),'advance','quarter')+btn(t('模拟全场','Sim to final'),'advance','game')+'</div>';
  const feed=g.log.slice().reverse().map(e=>'<li><div><time>'+period(e.period)+' · '+clock(e.clock)+'</time><b>'+
    conference(e.team===g.home?0:1)+t('进攻',' offense')+'</b><strong>'+e.score[0]+' – '+e.score[1]+'</strong></div><p>'+esc(e.text)+'</p></li>').join('');
  return '<div class="live39 star-live"><section class="card court39"><div class="panelhead"><h2>★ '+title()+' · '+esc(g.date)+'</h2>'+
    '<div class="live-links39">'+btn(t('全员实时技术统计','Full live box score'),'matchStats39')+'</div></div>'+
    score+'<div class="live-units39" data-local39>'+quarters+'<div class="onfloor39 twocol">'+five.map(unit).join('')+'</div></div>'+controls+
    '</section><section class="card events39"><div class="panelhead"><h2>'+t('回合记录','Play-by-play')+'</h2><small>'+conference(0)+' – '+conference(1)+'</small></div>'+
    '<ol tabindex="0" data-local39>'+(feed||'<li>'+t('推进一回合开始比赛。','Select Next possession to tip off.')+'</li>')+'</ol></section></div>';
}

// Archive playback never sends an action. Its only state is the slider in the open dialog.
export function showStarArchive(show,w,g,year,replay){
  const report=g.playByPlay,actions=report?.actions??[];
  const heading='<h2>★ '+title()+' · '+esc(g.date)+'</h2>';
  const complete=g.done&&g.steps>0&&g.steps===actions.length;
  if(!replay||!complete){
    const prompt=complete?btn(t('逐回合回放','Replay game'),'starReplay',year):
      '<p class="sub">'+t('此场未保存完整回合，仅显示已有记录。','Full play-by-play was not saved for this game.')+'</p>';
    show(heading+scoreboard(g.score,g.period,g.clock,t('终场','Final'))+'<div class="controls">'+prompt+'</div>'+boxView(w,g),'game');return;
  }
  const step=(delta,label)=>'<button type="button" class="alt" data-step="'+delta+'">'+label+'</button>';
  const periods=[...new Set(actions.map(a=>a.period))].map(q=>'<button class="alt" type="button" data-seek="'+
    (actions.findIndex(a=>a.period===q)+1)+'">'+period(q)+'</button>').join('');
  const label=t('逐回合回放','Replay game');
  show(heading+'<div id="starReplay"><p class="sub">'+t('已完赛 · 回放只读，不改变赛果和进度。','Final · Replays do not change results or progress.')+'</p>'+
    '<section aria-live="polite"></section><div class="controls">'+step(-1,t('上一回合','Previous play'))+step(1,t('下一回合','Next play'))+periods+
    btn(t('技术统计','Box score'),'starBox',year)+'</div><input aria-label="'+label+'" type="range" min="0" max="'+actions.length+'" value="0"><div class="replay-lineups"></div></div>','game');
  const panel=document.getElementById('starReplay'),slider=panel.querySelector('input');
  const name=id=>esc(w.players[id]?.name??id);
  function update(){
    const index=slider.valueAsNumber,a=actions[index-1],final=index===actions.length;
    const result={made:t('命中','Made'),missed:t('未中','Missed'),turnover:t('失误','Turnover'),foul:t('犯规','Foul'),clock:t('时间耗尽','Clock expired')};
    const zone={paint:t('篮下','Paint'),mid:t('中投','Mid-range'),three:t('三分','Three')};
    const shot=a?[conference(a.side),name(a.finisher??a.turnover??a.target??a.initiator),zone[a.zone],a.outcome==='foul'&&a.foul?name(a.foul)+' '+result.foul:result[a.outcome],a.points?'+'+a.points:null,
      a.assist?t('助攻 ','AST ')+name(a.assist):'',a.defender?t('对位 ','Defender ')+name(a.defender):'',
      a.steal?t('抢断 ','STL ')+name(a.steal):'',a.block?t('盖帽 ','BLK ')+name(a.block):'',
      a.rebound?t('篮板 ','REB ')+name(a.rebound):''].filter(Boolean).join(' · '):t('等待开球','Tipoff');
    panel.querySelector('section').innerHTML=scoreboard(a?.score??[0,0],a?.period??1,a?.clock??720,
      (final?t('终场','Final'):label)+' · '+index+' / '+actions.length)+'<p><strong>'+shot+'</strong></p>';
    panel.querySelector('.replay-lineups').innerHTML=replayLineups(w,report.lineups?.[a?.lineup??0]);
    panel.querySelector('[data-step="-1"]').disabled=!index;
    panel.querySelector('[data-step="1"]').disabled=final;
  }
  slider.addEventListener('input',update);
  panel.addEventListener('click',event=>{
    const target=event.target.closest('[data-step],[data-seek]');
    if(!target)return;
    slider.value=target.dataset.seek??(slider.valueAsNumber+Number(target.dataset.step));update();
  });
  update();
}
