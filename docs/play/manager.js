// The manager's desk is a local view. No RNG, world writes, roster edits or secret bonuses.
import {btn,esc,clubDisplay,clubMark,dashboard} from './views.js?v=0.9.18.87';
import {badgeMarkup,hasBadge,fitBadge,paintBadge,updateBadge} from './team-brand.js?v=0.9.18.87';
import {hiddenCount57,hiddenShelf57} from './badges57.js?v=0.9.18.87';

// One device-local challenge per timeline. Only the schedule and official box scores count.
const regular=(w,g)=>(g.home===w.club||g.away===w.club)&&!g.playIn&&!g.series;
const plus=n=>(n>0?'+':'')+n;
// Profiles are used only while choosing. The accepted numeric thresholds travel with
// the run and its badge. A .43 run without rules44 keeps the original requirements.
function playerProfile44(w,p){
  const s=p.skills;
  if(!s)return null;
  const plan=w.teams?.[w.club]?.plan,roles=plan?.duties?.[p.id]??p.responsibilities;
  const off=roles?.off??[],def=roles?.def??[],ovr=Math.round(p.currentOverall??0);
  const totals=w.season?.[p.id],avg=key=>totals?.gp>=8?(totals[key]??0)/totals.gp:0;
  const apg=avg('ast'),rpg=avg('orb')+avg('drb'),ppg=avg('pts');
  const passing=((s.pass??0)+(s.vision??s.pass??0))/2;
  const guard=['PG','SG'].includes(p.pos),big=['PF','C'].includes(p.pos);
  const lead=off.includes('playmaker')||p.pos==='PG'||apg>=5;
  const creator=lead||passing>=76||apg>=3.5||off.some(r=>['highPost','secondary','organizer'].includes(r));
  const rebounder=big||s.board>=70||rpg>=6||(!guard&&def.includes('rebounder')&&s.board>=63);
  const scorer=off.includes('scorer')||plan?.focus===p.id||ppg>=19||s.usage>=76;
  const shooter=s.three>=68||avg('threes')>=1||s.three>=60&&off.some(r=>['spotUp','threeAndD'].includes(r));
  const defender=Math.max(s.perimeter??0,s.rim??0);
  const star=ovr>=80&&(passing>=78||apg>=6)&&(s.board>=65||rpg>=6)&&(scorer||ppg>=18||s.inside>=79);
  const label=star?['全能核心','All-around star']:lead?['主组织','Lead playmaker']:
    scorer?['主攻手','Primary scorer']:rebounder?['篮板手','Rebounder']:shooter?['外线射手','Shooter']:
    creator?['策应点','Secondary creator']:['轮换球员','Role player'];
  const goals={
    score:{target:3,minimum:ppg>=26||scorer&&ovr>=82?28:scorer||ovr>=77?22:ovr>=70?16:12},
    disrupt:{target:defender>=83?9:defender>=74?7:5}
  };
  if(creator||guard)goals.assist={target:apg>=8||lead&&passing>=88?40:apg>=6.5||lead&&passing>=83?35:lead||passing>=80?30:creator?25:15};
  if(rebounder)goals.glass={target:s.board>=78||rpg>=9?3:2,minimum:s.board>=83||rpg>=11?12:s.board>=72||rpg>=8?10:8};
  if(shooter)goals.deep={target:s.three>=83||avg('threes')>=2.5?15:s.three>=76?12:8};
  if(rebounder||creator||star)goals.double={target:1};
  if(star)goals.triple={target:5};
  const first=star?'triple':lead?'assist':scorer?'score':rebounder?'glass':shooter?'deep':creator?'assist':'disrupt';
  return {goals:{[first]:goals[first],...goals},label,ovr};
}
const doubleCount=l=>[l.pts,l.orb+l.drb,l.ast,l.blk,l.stl].filter(v=>v>=10).length;
const challenges={
  six:{games:10,target:6,title:['十场之约','Winning Ways'],rule:['赢下 6 场','Win 6 games'],measure:r=>r.margin>0?1:0},
  margin:{games:10,target:40,title:['压倒优势','Run Up the Margin'],rule:['累计净胜 40 分','Finish with a +40 point differential'],measure:r=>r.margin},
  streak:{games:5,target:3,title:['势不可挡','On a Roll'],rule:['取得 3 连胜','Win 3 straight'],measure:r=>r.margin>0?1:0},
  stops:{games:5,target:3,title:['铜墙铁壁','Lockdown'],rule:['3 场让对手得分低于 100','Hold opponents under 100 in 3 games'],measure:r=>r.allowed<100?1:0},
  road:{games:3,target:2,title:['客场消音器','Road Warriors'],rule:['接下来 3 个客场赢下 2 场','Win 2 of your next 3 road games'],measure:r=>r.margin>0?1:0},
  win:{games:1,target:1,title:['旗开得胜','Win the Night'],rule:['拿下下一场','Win your next game'],measure:r=>r.margin>0?1:0},
  score:{player:true,games:5,target:3,title:['稳定火力','Go-To Scorer'],rule:['3 场得分达到 20 分','Score 20+ in 3 games'],measure:(_,l,r)=>l.pts>=(r?.minimum??20)?1:0},
  glass:{player:true,games:5,target:2,title:['篮板守护者','Clean the Glass'],rule:['2 场篮板达到 10 个','Grab 10+ boards in 2 games'],measure:(_,l,r)=>l.orb+l.drb>=(r?.minimum??10)?1:0},
  assist:{player:true,games:5,target:25,title:['穿针引线','Floor General'],rule:['累计送出 25 次助攻','Dish out 25 assists'],measure:(_,l)=>l.ast},
  deep:{player:true,games:5,target:10,title:['外线狙击手','Sharpshooter'],rule:['累计命中 10 记三分','Make 10 threes'],measure:(_,l)=>l.threes},
  disrupt:{player:true,games:3,target:6,title:['防守尖兵','Disruptor'],rule:['抢断和盖帽合计 6 次','Combine for 6 steals and blocks'],measure:(_,l)=>l.stl+l.blk},
  double:{player:true,games:1,target:1,title:['双线开花','Double Duty'],rule:['下一场拿下两双','Record a double-double next game'],measure:(_,l)=>doubleCount(l)>=2?1:0},
  triple:{player:true,games:5,target:5,title:['全能连击','Triple-Double Streak'],rule:['连续 5 场拿下三双','Record a triple-double in 5 straight games'],measure:(_,l)=>doubleCount(l)>=3?1:0}
};
const definition=goal=>Object.hasOwn(challenges,goal)?challenges[goal]:null;
function availableGames(w,goal){
  const def=definition(goal);
  if(!def||w.phase!=='regular'||w.live)return [];
  return w.schedule.filter(g=>regular(w,g)&&!g.score&&(goal!=='road'||g.away===w.club)).slice(0,def.games);
}
export function startRun(w,goal,person){
  const def=definition(goal),ids=availableGames(w,goal).map(g=>g.id);
  if(!def||ids.length!==def.games)return null;
  const run={year:w.year,club:w.club,goal,ids};
  if(def.player){
    const p=w.players[person];
    if(!p||p.team!==w.club||p.status!=='active')return null;
    const profile=playerProfile44(w,p);
    if(profile?!Object.hasOwn(profile.goals,goal):goal==='triple')return null;
    if(profile)run.rules44=profile.goals[goal];
    Object.assign(run,{player:p.id,name:p.name,lines:{}});
  }
  return run;
}
export function scoreRun(w,run){
  const def=definition(run?.goal);
  if(!def||run.year!==w.year||run.club!==w.club||!!def.player!==!!run.player||
     !Array.isArray(run.ids)||run.ids.length!==def.games||new Set(run.ids).size!==def.games)return null;
  const games=w.schedule.filter(g=>regular(w,g)&&run.ids.includes(g.id));
  if(games.length!==def.games||games.some((g,i)=>g.id!==run.ids[i]||(run.goal==='road'&&g.away!==w.club)))return null;
  let current=0,value=0;
  const pending=[];
  const results=games.filter(g=>g.score).map(g=>{
    const home=g.home===w.club;
    const result={id:g.id,rival:home?g.away:g.home,date:g.date,margin:(home?1:-1)*(g.score[0]-g.score[1]),allowed:g.score[home?1:0]};
    const line=run.lines?.[g.id];
    if(def.player&&line===undefined)pending.push(g.id);
    const credit=def.player&&!line?0:def.measure(result,line,run.rules44);
    if(run.goal==='streak'||run.goal==='triple'){
      current=credit?current+1:0;
      value=Math.max(value,current);
    }else value+=credit;
    return {...result,credit};
  });
  const wins=results.filter(r=>r.margin>0).length,margin=results.reduce((n,r)=>n+r.margin,0);
  const done=results.length===def.games&&!pending.length;
  return {results,wins,margin,done,success:done&&value>=targetFor(run),value,pending};
}
// Cache one line per completed game so a reload or a season jump cannot count a game twice.
// A missing archive stays pending. An official DNP is a known zero (null).
export async function advanceChallenges(w,book,read){
  const run=book.current;
  if(!run)return book;
  const season=run.year===w.year?w:w.history?.find(h=>h.year===run.year);
  const scope=season?.schedule?{year:run.year,club:w.club,schedule:season.schedule}:null;
  let next=run,tally=scope&&scoreRun(scope,run);
  if(!tally)return {...book,current:null};
  if(tally.pending.length){
    const fresh=await read(run.player,tally.pending,run.year);
    next={...run,lines:{...run.lines,...fresh}};
    tally=scoreRun(scope,next);
  }
  if(!tally.done)return next===run?book:{...book,current:next};
  const record={...next,value:tally.value,success:tally.success,results:tally.results};
  return {current:null,records:[record,...book.records]};
}
const goalTitle=(key,en)=>challenges[key].title[en?1:0];
const targetFor=run=>Number(run.rules44?.target??challenges[run.goal].target);
function goalText({goal,rules44},en){
  if(rules44){
    const {target:n,minimum:m}=rules44;
    switch(goal){
      case 'score':return en?'Score '+m+'+ in '+n+' games':n+' 场得分达到 '+m+' 分';
      case 'glass':return en?'Grab '+m+'+ rebounds in '+n+' games':n+' 场篮板达到 '+m+' 个';
      case 'assist':return en?'Dish out '+n+' assists':'累计送出 '+n+' 次助攻';
      case 'deep':return en?'Make '+n+' threes':'累计命中 '+n+' 记三分';
      case 'disrupt':return en?'Combine for '+n+' steals and blocks':'抢断和盖帽合计 '+n+' 次';
    }
  }
  return challenges[goal].rule[en?1:0];
}
const progress=(run,value)=>value+' / '+targetFor(run);
function gameStat(goal,line,en){
  if(line===null)return en?'DNP':'未出场';
  if(line===undefined)return '…';
  const {pts,orb,drb,ast,threes,stl,blk}=line;
  switch(goal){
    case 'score':return pts+(en?' PTS':' 分');
    case 'glass':return (orb+drb)+(en?' REB':' 板');
    case 'assist':return ast+(en?' AST':' 助');
    case 'deep':return threes+(en?' 3PM':' 三分');
    case 'disrupt':return stl+(en?' STL ':' 断 ')+blk+(en?' BLK':' 帽');
    case 'triple':return pts+'/'+(orb+drb)+'/'+ast+(stl>=10||blk>=10?'/'+stl+'/'+blk:'');
    case 'double':return [pts+(en?' PTS':' 分'),(orb+drb)+(en?' REB':' 板'),ast+(en?' AST':' 助'),stl+(en?' STL':' 断'),blk+(en?' BLK':' 帽')].join(' · ');
    default:return '';
  }
}
function resultStrip(run,results,en){
  return '<div class="streak">'+run.ids.map((id,i)=>{
    const r=results[i];
    if(!r)return '<span>'+(i+1)+'</span>';
    const gain=run.player?' · '+gameStat(run.goal,run.lines?.[id],en):'';
    return btn(r.rival+' '+plus(r.margin)+gain,'box',id,r.margin>0?'win':'loss');
  }).join('')+'</div>';
}
export function challenge(w,run,en,records=[]){
  const t=(zh,eng)=>en?eng:zh;
  const tally=scoreRun(w,run),last=records[0];
  const available=!!availableGames(w,'win').length;
  const [hidden,hiddenTotal]=hiddenCount57(w);
  const badgeCount=new Set(records.filter(r=>r.success).map(r=>r.goal)).size;
  const info=tally?goalTitle(run.goal,en)+' · '+(run.player?run.name+' · ':'')+goalText(run,en):
    last?goalTitle(last.goal,en)+' · '+(last.success?t('已解锁','Unlocked'):t('未达成','Missed'))+' · '+goalText(last,en):
    t('球队与球员挑战','Team & Player Challenges');
  const status=tally?tally.results.length+' / '+run.ids.length+t(' 场',' games')+' · '+(tally.pending.length?t('等待技术统计','Awaiting box scores'):t('目标进度 ','Progress ')+progress(run,tally.value)):
    last?last.results.at(-1).date+' · '+(last.name??last.club)+' · '+t('实际 ','Result ')+last.value:
    t('隐藏成就自动记录，常规赛还可选择挑战。','Hidden badges unlock automatically. Choose extra challenges during the regular season.');
  return '<section class="card sprint sprint43" data-whole38><div class="challengeBar43"><div><h2>'+esc(info)+'</h2><small>'+esc(status)+'</small></div><div class="controls">'+
    (tally?btn(t('查看进度','View progress'),'challenge43','progress'):available?btn(t('选择挑战','Choose challenge'),'challenge43','choose','btn'):'')+
    btn(t('成就 ','Badges ')+(badgeCount+hidden)+' / '+(Object.keys(challenges).length+hiddenTotal),'challenge43','records')+
    '</div></div>'+(tally?resultStrip(run,tally.results,en):'')+'</section>';
}
function choice44(w,goal,en,rules44,earned=false){
  const def=definition(goal),ready=availableGames(w,goal).length===def.games;
  const duration=def.games+(en?(def.games===1?' game':' games'):' 场');
  return '<button class="choice43" data-action="goal" data-value="'+goal+'"'+(ready?'':' disabled')+'><span><strong>'+
    (earned?'★ ':'')+esc(goalTitle(goal,en))+'</strong><small>'+esc(goalText({goal,rules44},en))+'</small></span><b>'+
    (ready?duration:en?'Unavailable':'场次不足')+'</b></button>';
}
export function playerChoices44(w,p,en,records=[]){
  if(!p)return '';
  const profile=playerProfile44(w,p);
  const labels=profile?[p.pos,profile.ovr?'OVR '+profile.ovr:'',profile.label[en?1:0]].filter(Boolean):[];
  const goals=profile?.goals??{score:null,glass:null,assist:null,deep:null,disrupt:null,double:null};
  return '<small class="goalProfile44">'+esc(labels.join(' · '))+'</small>'+
    Object.entries(goals).map(([key,rules])=>choice44(w,key,en,rules,records.some(r=>r.player===p.id&&r.goal===key&&r.success))).join('');
}
export function challengeSheet(w,book,mode,en){
  const t=(zh,eng)=>en?eng:zh;
  const wrap=content=>'<section class="challengeSheet43" data-raw>'+content+'</section>';
  if(mode==='hidden57')return wrap(hiddenShelf57(w,en));
  if(mode==='records'){
    const history=book.records.map(r=>{
      const start=r.results[0].date,end=r.results.at(-1).date;
      const recap=[r.club,start===end?start:start+' – '+end,r.name,goalText(r,en),t('实际 ','Result ')+r.value].filter(Boolean).join(' · ');
      const wins=r.results.filter(g=>g.margin>0).length;
      const summary=wins+'–'+(r.results.length-wins)+' · '+t('净胜分 ','Point differential ')+plus(r.results.reduce((sum,g)=>sum+g.margin,0));
      const report=r.results.map(g=>g.rival+' '+plus(g.margin)+(r.player?' ('+gameStat(r.goal,r.lines[g.id],en)+')':'')).join('  ');
      return '<details class="record43" data-achieved="'+r.success+'"><summary><strong>'+esc(goalTitle(r.goal,en))+'</strong> · '+
        t(r.success?'已解锁':'未达成',r.success?'Unlocked':'Missed')+'<small>'+esc(recap)+'</small></summary>'+resultStrip(r,r.results,en)+
        '<label class="field">'+t('可复制战报','Copyable recap')+'<textarea readonly rows="2">'+esc('Hardwood Chronicles · '+recap+' · '+summary+' · '+report)+'</textarea></label></details>';
    }).join('');
    return wrap('<h2>'+t('成就与挑战记录','Badges & Challenge History')+'</h2>'+
      btn(t('隐藏成就 ','Hidden badges ')+hiddenCount57(w).join(' / ')+' ›','challenge43','hidden57','btn')+
      btn(t('GOAT 入榜成就 ›','GOAT milestones ›'),'goatHonors58')+
      '<p>'+t('隐藏成就随存档保存。下方挑战记录仅保存在本设备的当前时间线。','Hidden badges travel with this save. Challenges below are local to this device and timeline.')+'</p>'+
      (history||'<p>'+t('还没有完成的挑战。','No completed challenges yet.')+'</p>')+
      (!book.current&&availableGames(w,'win').length?btn(t('选择挑战','Choose challenge'),'challenge43','choose'):''));
  }
  const run=book.current,tally=scoreRun(w,run);
  if(tally){
    const rows=tally.results.map(r=>{
      const line=run.lines?.[r.id];
      const details=run.player?(line===undefined?t('等待归档','Pending'):line===null?t('未代表本队出场','Did not play for your team'):
        [line.pts+t(' 分',' PTS'),(line.orb+line.drb)+t(' 板',' REB'),line.ast+t(' 助',' AST'),line.threes+t(' 三分',' 3PM'),line.stl+t(' 断',' STL'),line.blk+t(' 帽',' BLK')].join(' · ')):
        t('失分 ','Allowed ')+r.allowed;
      return '<div class="game43">'+btn(r.date+' · '+r.rival+' '+plus(r.margin),'box',r.id,'name')+'<span>'+esc(details)+'</span></div>';
    }).join('');
    return wrap('<h2>'+esc(goalTitle(run.goal,en)+(run.name?' · '+run.name:''))+'</h2><p>'+esc(goalText(run,en))+' · '+progress(run,tally.value)+'</p>'+
      '<progress value="'+Math.max(0,tally.value)+'" max="'+targetFor(run)+'"></progress><p>'+t('已赛 ','Played ')+tally.results.length+' / '+run.ids.length+t(' 场，全部完赛后结算。',' games. Awards are settled after the final game.')+'</p>'+rows+
      (tally.pending.length?btn(t('重新读取技术统计','Retry box scores'),'challenge43','retry'):'')+btn(t('成就与挑战记录','Badges & History'),'challenge43','records'));
  }
  const players=Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active').sort((a,b)=>b.currentOverall-a.currentOverall);
  const games=w.schedule.filter(g=>regular(w,g)&&!g.score);
  const left=games.length+t(' 场待赛',' remaining')+' · '+games.filter(g=>g.away===w.club).length+t(' 个客场',' away');
  return wrap('<h2>'+t('选择挑战','Choose a Challenge')+'</h2><p>'+t('个人目标按位置、职责、能力和本季表现推荐。选择后锁定要求及接下来的常规赛，全部完赛后结算。★ 表示已达成。','Player goals reflect position, role, ratings and form. Choosing a goal locks its target and upcoming regular-season games. Badges are awarded after the set. ★ means earned.')+'</p>'+
    '<div class="choices43"><section><h3>'+t('球队挑战','Team Challenges')+'</h3><small class="goalProfile44">'+esc(w.club+' · '+left)+'</small>'+Object.keys(challenges).filter(key=>!challenges[key].player).map(key=>choice44(w,key,en,null,book.records.some(r=>r.goal===key&&r.success))).join('')+'</section><section><h3><label for="challengePlayer43">'+t('个人挑战','Player Challenges')+'</label>'+
    '<select id="challengePlayer43">'+players.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select></h3><div id="playerChoices44" aria-live="polite">'+playerChoices44(w,players[0],en,book.records)+'</div></section></div>'+
    '<small>'+t('个人挑战仅计该球员为本队取得的数据，缺阵仍占场次。记录保存在本机当前时间线，不改变比赛或能力值。','Only stats for your team count. Missed games still use a slot. Challenges stay on this device and timeline and have no effect on ratings or results.')+'</small>');
}
// Both values of the former view preference resolve to the same navigation.
// Keep the old helpers' call signatures for older integrations.
export function simpleLink(id,page,historyArchives=false){
  return page===id||Object.hasOwn(sectionTitles,id)&&id!=='milestone-leaders'&&(id!=='archive'||historyArchives);
}
function badgeSettings(w,en){
  const t=(zh,eng)=>en?eng:zh;
  const current=clubDisplay(w).code;
  const teams=Object.keys(w.teams??{}).map(id=>clubDisplay(w,id)).filter(v=>hasBadge(v.code));
  if(!teams.length)return '';
  return '<button type="button" id="markToggle" class="link" aria-controls="markPanel" aria-expanded="false">'+t('个人队标','Custom logos')+'</button>'+
    '<div id="markPanel" lang="'+(en?'en':'zh')+'" hidden><div id="markPreview" aria-hidden="true">'+clubMark(w)+'</div><div>'+
    '<div class="controls"><label>'+t('球队','Team')+'<select id="markTeam">'+teams.map(v=>'<option value="'+v.code+'"'+(v.code===current?' selected':'')+'>'+v.code+' · '+esc(en?v.name:v.nickname)+'</option>').join('')+'</select></label>'+
    '<label>'+t('选择本地图片','Choose a local image')+'<input type="file" id="markFile" accept="image/png,image/jpeg,image/webp"></label>'+
    '<button type="button" id="markSave" disabled>'+t('应用队标','Apply logo')+'</button><button type="button" class="link" id="markReset">'+t('恢复默认','Restore default')+'</button></div>'+
    '<small>'+t('PNG、JPEG 或 WebP，最大 4 MB、单边 4096 像素、1200 万像素。缩略图仅保存在当前浏览器，按队标代码跨时间线共用。','PNG, JPEG or WebP up to 4 MB, 4096 px per side and 12 MP. The thumbnail stays in this browser, shared by team code across timelines.')+'</small>'+
    '<div role="status" id="markStatus"></div></div></div>';
}

if(typeof document!=='undefined'&&document.addEventListener){
  let pending;
  async function editMark({target}){
    if(!['markToggle','markReset','markSave','markTeam','markFile'].includes(target.id))return;
    const box=target.closest('.desk-mode'),get=id=>box.querySelector('#mark'+id);
    const panel=get('Panel'),code=get('Team').value;
    const t=(zh,en)=>panel.lang==='en'?en:zh,status=msg=>get('Status').textContent=msg;
    if(target.id==='markToggle'){
      panel.hidden=!panel.hidden;
      target.setAttribute('aria-expanded',String(!panel.hidden));
      return;
    }
    const clear=()=>{
      pending=null;
      get('Preview').innerHTML=badgeMarkup(code);
      get('File').value='';
      get('Save').disabled=true;
      status('');
    };
    if(target.id==='markTeam'){clear();return;}
    if(target.id==='markFile'){
      const file=target.files[0];
      clear();
      if(!file)return;
      const request=pending={panel,code};
      status(t('正在读取图片…','Reading image…'));
      try{
        const pixels=await fitBadge(file);
        if(request!==pending||!panel.isConnected)return;
        get('Preview').replaceChildren(paintBadge(pixels));
        request.pixels=pixels;
        get('Save').disabled=false;
        status(code+t(' · 预览，尚未保存',' · Preview, not saved'));
      }catch{
        if(request===pending)status(t('无法读取图片，请检查格式、大小和尺寸。','Cannot read image. Check the file format, size and dimensions.'));
      }
      return;
    }
    const reset=target.id==='markReset';
    if(!reset&&(pending?.panel!==panel||pending.code!==code||!pending.pixels))return;
    try{
      updateBadge(code,reset?null:pending.pixels);
      clear();
      status(code+(reset?t(' · 已恢复默认队标',' · Default restored'):t(' · 已在本机应用',' · Saved locally')));
    }catch{status(t('本地存储不可用或空间不足。请检查浏览器设置。','Local storage is unavailable or full. Check browser settings.'));}
  }
  document.addEventListener('click',e=>{if(e.target.tagName==='BUTTON')editMark(e);});
  document.addEventListener('change',editMark);
}

export function modeBar(w,_oldMode,en){
  const t=(zh,eng)=>en?eng:zh;
  const rules=w.simulationRules>=9?'R'+w.simulationRules:w.pendingSimulation?t('旧版 · 终场切换','Legacy · switch at final buzzer'):w.simulationRules>=2?'R'+w.simulationRules+' → R9':t('旧版','Legacy');
  return '<section data-raw class="desk-mode"><details class="desk-settings"><summary aria-label="'+t('个人队标与模拟规则','Custom logos and simulation rules')+'" title="'+t('个人队标与模拟规则','Custom logos and simulation rules')+'">'+
    '<svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="2.8"/><circle cx="15" cy="17" r="2.8"/></svg></summary>'+
    '<div class="desk-menu">'+badgeSettings(w,en)+btn(t('模拟规则 · ','Rules · ')+rules,'rules','','link')+'</div></details></section>';
}
export function ruleSheet(w,en){
  const t=(zh,eng)=>en?eng:zh;
  const since=w.simulationSince,tag=w.simulationRules?'R'+w.simulationRules:t('旧版','Legacy');
  const when=since&&w.simulationRules>=9?t('启用日 ','Active since ')+esc(since.date)+t('，当季已完赛 ',' · games played that season ')+since.completed:
    w.engine!=='0.9.17'?t('此引擎保留原规则，请在平行宇宙查看可用升级。','This engine retains its rules. Check Universes for upgrade options.'):
    w.live?t('当前比赛保留旧规则。终场后或后续两场之间的操作才会切换。','The game in progress keeps its rules. Changes take effect at the final buzzer or on a later action between games.'):
    t('下一次符合条件的管理或比赛操作会切换规则。','Rules update on the next eligible action between games.');
  return '<section data-raw><h2>'+t('这条时间线的规则','Timeline rules')+'</h2><p>'+esc(w.engine)+' · '+tag+' · '+when+'</p><p>'+
    t('成长','Development')+' '+(w.progressionRules??0)+(w.pendingProgression?t('（终场更新）',' (pending)'):'')+' · '+t('自律','Discipline')+' '+(w.disciplineRules??0)+'</p><p>'+
    t('R11 根据选秀前表现和身体条件估计新秀起点。真实轮换机会、教练水平、信任和训练影响成长。评奖看本季贡献，转位置结合两季实际站位。R10 用赛季出手与效率调整防守，给高负荷球员更多轮换休息。根据连续两个赛季的站位和技术特点调整主位置。高负荷终结、持球与争抢篮板都会消耗体力。调整了球探区间、自律、教练加练和老将招募。R9 评选 MVP 与最佳阵容时，助攻越多，每次新增助攻带来的额外票分越少。R8 让有控传能力的队友分担进攻发起，只有在无人可换时才允许六犯留场并加罚技术犯规。根据轮换价值和未来薪资空间评估续约年限，季中招募计入位置缺口和近期表现。R7 加强无球防守，调整老将招募、专项训练和奖项评估。R6 在休赛期清理已失效的受限自由球员限制，保留当季匹配权。R5 恢复非玩家球队的自主经营，委托教练会在评估期内寻找休息日安排训练。R4 按可用轮换与联盟水平评估打法，根据实战传导和防守轮转计算空位。防守评奖加入投篮干扰估算。R3 按实际战术场次和阵容适配调整风格学习，并区分半场组织时间。R2 调整了触球归属、包夹后的选择、自由市场报价、激励判断与奖项评选。存量比赛和已锁定奖项保留原结果。旧比赛缺少标记时按旧版显示。','R11 uses pre-draft production and measurements to estimate rookie readiness. Coaching, trust, training and playing time shape growth. Awards reflect this season’s impact. Position changes require sustained minutes. R10 adapts coverage to season-long volume and efficiency and builds in rest during demanding shifts. It uses two seasons of playing time by position and skill fit to reassess primary roles. High shot volume, ball handling and rebounding take a toll on stamina. Scouting ranges, work habits, team workouts and veteran recruitment have been revised. R9 gives extra assists diminishing weight in MVP and All-NBA voting. R8 shares playmaking duties and handles last-five technical fouls. The front office weighs future payroll and rotation value when offering longer contracts. In-season pickups reflect positional needs and recent minutes. R7 updates off-ball coverage, veteran recruitment, workouts and awards. R6 clears expired free agent restrictions in the offseason while protecting current matching rights. R5 restores AI control when you leave a team and lets delegated coaches schedule workouts on days off. R4 evaluates rotation fit against the league, models ball movement and closeouts, and adds estimated shot defense to award voting. R3 accounts for roster fit, observed tactics and half-court setup time. R2 updates possession attribution, reads against double teams, free agency, incentives and awards. Archived games and frozen awards keep their results. Untagged games are marked legacy.')+'</p><p>'+
    t('切换管理视图只改变界面。总经理授权会改变决策，请在战术与轮换查看。','Switching views changes presentation only. Delegating decisions affects team management. See Coaching.')+'</p></section>';
}
export function confirmDraft(w,en,summer=''){
  const t=(zh,eng)=>en?eng:zh;
  return '<section data-raw><h2>'+t('委托总经理完成选秀？','Delegate the draft?')+'</h2><p>'+esc(clubDisplay(w).name)+' · '+t('按现有经营目标完成余下选秀并处理新秀合同。已完成的顺位保留。总经理将继续负责签约和交易，直到你在管理层授权中收回。教练权限保持原样。','The GM will finish this draft and handle rookie contracts under your current plan. Existing picks stand. The GM keeps authority over deals and signings until you revoke it. Coaching authority stays unchanged.')+'</p><p>'+t('每一步都会保存。想试另一条路线，先保存节点。','Each step autosaves. Save a checkpoint first to try both paths.')+'</p>'+summer+'<div class="controls">'+btn(t('确认委托','Delegate to GM'),'delegateNow','','btn')+btn(t('我自己选','Make my picks'),'nav','draft')+'</div></section>';
}
export function desk(w,run,en,_oldMode,receipt=null,records=[]){
  return dashboard(w,{en,receipt,sprint:challenge(w,run,en,records)});
}
// Compare actual registrations on either side of a delegated advance. No
// assumptions about which free agents the GM will sign or how many.
export function openingReceipt(before,after){
  if(!before.market||before.cursor||before.live||before.phase!=='regular'||!before.teams[before.club].office?.delegation?.gm||
    before.club!==after.club||before.year!==after.year)return null;
  const squad=w=>Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active');
  const old=squad(before),now=squad(after);
  if(now.length<=old.length)return null;
  const arrivals=now.filter(p=>!old.some(q=>p.id===q.id));
  const signings=new Set((after.market.moves??[]).slice(before.market.moves?.length??0).filter(e=>e.team===before.club&&e.type==='contract').map(e=>e.id));
  const ids=arrivals.filter(p=>signings.has(p.id)).map(p=>p.id);
  if(!ids.length)return null;
  return {year:before.year,club:before.club,from:old.length,to:now.length,ids};
}

// Keep hash routes stable. The main menu uses task groups, not a second router.
const sections51=[
  ['我的球队','My Team','M3 11l9-8 9 8v10h-6v-7H9v7H3z',[
    ['dashboard','球队总览','Team Dashboard','首页 总览 home'],
    ['roster','球队阵容','Roster','名单 队员 lineup'],
    ['coaching','战术与轮换','Game Plan & Rotation','比赛策略 教练 防守 对位 分钟 tactics coaching minutes'],
    ['training','训练场','Practice Facility','训练营 培养 training camp'],
    ['injuries','伤病中心','Injury Report','缺席 injuries']
  ]],
  ['阵容运作','Front Office','M3 7h18l-4-4M21 17H3l4 4',[
    ['trade','交易中心','Trade Center','报价 选秀权 签位 picks deals'],
    ['market','自由市场','Free Agency','自由球员 签约 agents'],
    ['draft','选秀与球探','Draft & Scouting','新秀 prospects'],
    ['finance','合同及财政','Contracts & Salary Cap','工资帽 奢侈税 续约 finance payroll'],
    ['briefing','管理简报','Briefing','简报 待办 事件 briefing updates']
  ]],
  ['比赛与排名','Games & Standings','M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-12 5h3m3 0h2',[
    ['game','比赛中心','Game Center','赛程 日历 模拟 实况 全明星 calendar schedule sim'],
    ['playoffs','季后赛','Playoffs','对阵图 bracket'],
    ['standings','联盟排名','Standings','战绩 分区 rankings'],
    ['forecast','战力预测榜','Power Rankings','争冠 战力 预测 战绩 教练自由市场 教练考核 预期 goals power rankings coach market']
  ]],
  ['球员与数据','Players & Stats','M4 20V10h3v10zm7 0V4h3v16zm7 0V7h3v13z',[
    ['players','球员专栏','Player Directory','球员数据 热图 热区图 查找 搜索 生涯数据 荣誉 奖项柜 profiles shot chart career stats honors trophy case'],
    ['compare','球员对比','Player Comparison','交锋 比较 compare matchup'],
    ['ratings','能力值排名','Player Ratings','总评 能力值排行榜 ratings ranking overall ovr'],
    ['stats','深度数据','League Leaders','统计 排行 stats'],
    ['analytics','进阶数据','Advanced Stats','高阶 analytics'],
    ['milestone-leaders','全联盟表现里程碑','Milestone Leaders','成就']
  ]],
  ['联盟动态','League & News','M4 4h16v16H4zM8 8h8M8 12h3m3 0h2M8 16h8',[
    ['inbox','联盟消息','League Inbox','通知 事件 提醒 邮件 alerts events'],
    ['ecosystem','联盟生态','League Trends','新闻 投票 全明星 news voting'],
    ['history','赛季档案','Season Archive','赛季归档 过往赛季'],
    ['archive','联盟历史','League History','记录 records']
  ]],
  ['生涯与存档','Careers & Saves','M5 4h14v5H5zM6 9v11h12V9m-8 4h4',[
    ['goat45','GOAT 追逐','GOAT Chase','历史排名 王朝 dynasty'],
    ['universes','平行宇宙','Universes','新开局 新建宇宙 选择球队 存档 时间线 分支 回收站 读档 saves new game branches timelines']
  ]]
];

export const sectionTitles=Object.fromEntries(sections51.flatMap(([, , ,routes])=>routes.map(([id,label])=>[id,label])));

export function navigation51(page,_oldMode,historyArchives,en){
  let current='',sections='';
  const choose=(zh,eng)=>en?eng:zh;
  for(const [zh,eng,icon,routes] of sections51){
    const items=routes.filter(([id])=>simpleLink(id,page,historyArchives)&&!(id==='history'&&historyArchives));
    if(!items.length)continue;
    const selectedPage=historyArchives&&page==='history'?'archive':page;
    const active=items.some(([id])=>id===selectedPage);
    const links=items.map(([id,label,name,aliases])=>{
      if(historyArchives&&id==='archive'){
        label='历史与档案';
        name='History & Archives';
        aliases+=' 赛季档案 联盟历史 赛季奖项 逐场历史 season archive league history awards';
      }
      const selected=id===selectedPage;
      if(selected)current=choose(label,name);
      return '<button type="button" class="nav'+(selected?' active':'')+'" data-action="nav" data-value="'+id+'"'+(selected?' aria-current="page"':'')+
        ' data-find="'+esc([zh,eng,label,name,aliases].join(' ').toLowerCase())+'">'+esc(choose(label,name))+'</button>';
    }).join('');
    sections+='<details name="section51"'+(active?' open':'')+'><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icon+'"/></svg>'+
      esc(choose(zh,eng))+'</summary><div>'+links+'</div></details>';
  }
  const find=choose('查找功能或球员','Find page or player');
  const empty=choose('未找到相关功能或球员','No matching pages or players');
  return '<button type="button" data-nav-toggle aria-controls="menu51" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16"/></svg>'+
    choose('菜单','Menu')+'<span>'+esc(current)+'</span></button>'+
    '<div id="menu51"><label class="find51"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg>'+
    '<input type="search" autocomplete="off" spellcheck="false" maxlength="100" enterkeyhint="search" aria-controls="matches78" aria-label="'+find+'" placeholder="'+find+'"></label>'+
    '<div class="sections51" id="matches78">'+sections+'<p role="status" hidden>'+empty+'</p></div></div>';
}
