// The manager's desk is a local view. No RNG, world writes, roster edits or secret bonuses.
import {btn,esc,clubDisplay,clubMark} from './views.js?v=0.9.18.38';
import {badgeMarkup,hasBadge,fitBadge,paintBadge,updateBadge} from './team-brand.js?v=0.9.18.38';

const own=(w,g)=>g.home===w.club||g.away===w.club;
const regular=(w,g)=>own(w,g)&&!g.playIn&&!g.series;
export function startRun(w,goal){
  if(w.phase!=='regular'||!['six','margin'].includes(goal)||w.live)return null;
  const ids=w.schedule.filter(g=>regular(w,g)&&!g.score).slice(0,10).map(g=>g.id);
  return ids.length===10?{year:w.year,club:w.club,goal,ids}:null;
}
export function scoreRun(w,run){
  if(!run||run.year!==w.year||run.club!==w.club||!['six','margin'].includes(run.goal)||
    !Array.isArray(run.ids)||run.ids.length!==10||new Set(run.ids).size!==10)return null;
  const games=w.schedule.filter(g=>regular(w,g)&&run.ids.includes(g.id));
  if(games.length!==10||games.some((g,i)=>g.id!==run.ids[i]))return null;
  const results=games.filter(g=>g.score).map(g=>{
    const home=g.home===w.club;
    return {id:g.id,rival:home?g.away:g.home,date:g.date,margin:(home?1:-1)*(g.score[0]-g.score[1])};
  });
  const wins=results.filter(r=>r.margin>0).length,margin=results.reduce((n,r)=>n+r.margin,0);
  return {results,wins,margin,done:results.length===10,success:results.length===10&&(run.goal==='six'?wins>=6:margin>=40)};
}
const plus=n=>(n>0?'+':'')+n;
export function challenge(w,run,en){
  const t=(zh,eng)=>en?eng:zh;
  const tally=scoreRun(w,run);
  const title=t('十场之约','Ten-game challenge');
  const six=t('拿下 6 胜','Win six'),margin=t('净胜 40 分','Finish +40');
  if(!tally){
    if(!startRun(w,'six'))return '';
    return '<section class="card sprint"><h2>'+title+'</h2><p>'+t('给接下来的十场常规赛定一个目标。选定后本轮锁定，可随时调整战术。只在本机这条时间线计分，无额外加成。','Set a goal for your next ten regular-season games. Adjust tactics anytime. The goal stays fixed on this device and timeline. No bonuses.')+'</p><div class="controls">'+btn(six,'goal','six')+btn(margin,'goal','margin')+'</div></section>';
  }
  const {results,wins,margin:diff,done,success}=tally,goal=run.goal==='six'?six:margin;
  const label=wins+'–'+(results.length-wins)+'  ·  '+t('净胜分 ','Margin ')+plus(diff);
  const status=done?(success?t('达成','Achieved'):t('未达成','Missed')):results.length+' / 10';
  const report=['Hardwood Chronicles',w.club,w.year+'–'+(w.year+1),results[0]?.date,results.at(-1)?.date,goal,label,status,results.map(r=>r.rival+' '+plus(r.margin)).join('  ')].join(' · ');
  return '<section class="card sprint"><div class="eyebrow">'+title+' &nbsp; / &nbsp; '+status+'</div><h2>'+goal+' &nbsp; · &nbsp; '+label+'</h2><div class="streak">'+
    run.ids.map((id,i)=>results[i]?btn(results[i].rival+' '+plus(results[i].margin),'box',id,results[i].margin>0?'win':'loss'):'<span>'+(i+1)+'</span>').join('')+
    '</div>'+(done?'<label class="field">'+t('可复制战报 · 本机生成','Copyable recap · generated locally')+'<textarea readonly rows="3">'+esc(report)+'</textarea></label>'+
    (startRun(w,'six')?btn(t('下一轮选目标','Choose a new goal'),'goal','reset'):''):'<small>'+t('点比分查看每场战报。换季前可复制完赛总结，目标不随导出或分支转移。','Select a result for its box score. Copy your recap before the offseason. Goals stay on this timeline and device.')+'</small>')+'</section>';
}
export function simpleLink(id,page){
  return page===id||['dashboard','roster','coaching','draft','game','standings','market','inbox','universes'].includes(id);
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

export function modeBar(w,simple,en){
  const t=(zh,eng)=>en?eng:zh;
  const rules=w.simulationRules>=9?'R'+w.simulationRules:w.pendingSimulation?t('旧版 · 终场切换','Legacy · switch at final buzzer'):w.simulationRules>=2?'R'+w.simulationRules+' → R9':t('旧版','Legacy');
  return '<section data-raw class="desk-mode"><div role="group" aria-label="'+t('管理视图','Management view')+'">'+
    [true,false].map(s=>'<button data-action="deskMode" data-value="'+(s?'simple':'full')+'" aria-pressed="'+(simple===s)+'">'+'<span>'+(s?t('轻松','Casual'):t('深度','Advanced'))+'</span><span class="mode-noun">'+t('管理',' Management')+'</span></button>').join('')+
    '</div><details class="desk-settings"><summary aria-label="'+t('个人队标与模拟规则','Custom logos and simulation rules')+'" title="'+t('个人队标与模拟规则','Custom logos and simulation rules')+'">'+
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
export function confirmDraft(w,en){
  const t=(zh,eng)=>en?eng:zh;
  return '<section data-raw><h2>'+t('委托总经理完成选秀？','Delegate the draft?')+'</h2><p>'+esc(clubDisplay(w).name)+' · '+t('按现有经营目标完成余下选秀并处理新秀合同。已完成的顺位保留。总经理将继续负责签约和交易，直到你在管理层授权中收回。教练权限保持原样。','The GM will finish this draft and handle rookie contracts under your current plan. Existing picks stand. The GM keeps authority over deals and signings until you revoke it. Coaching authority stays unchanged.')+'</p><p>'+t('每一步都会保存。想试另一条路线，先保存节点。','Each step autosaves. Save a checkpoint first to try both paths.')+'</p><div class="controls">'+btn(t('确认委托','Delegate to GM'),'delegateNow','','btn')+btn(t('我自己选','Make my picks'),'nav','draft')+'</div></section>';
}
export function desk(w,run,en){
  const t=(zh,eng)=>en?eng:zh;
  const club=w.teams[w.club],brand=clubDisplay(w);
  const team=Object.values(w.players).filter(p=>p.status==='active'&&p.team===w.club);
  const injured=team.filter(p=>p.unavailable||p.health?.injury?.returnOn>w.date||w.live?.medical?.out?.[p.id]);
  const next=w.schedule.slice(w.cursor).find(g=>own(w,g));
  const nav=(label,to,cls)=>btn(label,'nav',to,cls);
  const plan=nav(t('调整轮换和打法','Set rotation & tactics'),'coaching');
  const center=nav(t('比赛中心','Game center'),'game');
  let heading,why,links;
  if(w.league?.paused?.length){
    heading=t('推进已暂停','Action needed');why=t('请先处理上方中断事件。比赛进度已保留。','Review the alert above to resume. Your progress is saved.');links=center;
  }else if(w.live?.exhibition){
    heading=t('全明星赛','All-Star Game');why=w.live.date+' · '+t('东部对阵西部','East vs. West');
    links=nav(t('返回全明星现场','Resume All-Star Game'),'game','btn');
  }else if(w.phase==='draft'){
    heading=t('从选秀室开始','Start in the draft room');why=t('亲自挑选未来核心，或把选秀和合同交给总经理，直接进入布阵。','Choose a prospect yourself or hand the draft and contracts to the GM, then set your lineup.');
    links=(w.draftStage&&club.office?btn(t('委托选秀与签约','Delegate draft & contracts'),'delegate','','btn'):'')+nav(t('亲自选秀','Draft manually'),'draft');
  }else if(w.phase==='regular'&&next){
    const rival=w.teams[next.away===w.club?next.home:next.away];
    heading=(next.home===w.club?'vs. ':'@ ')+(rival?.name??next.away);
    why=next.date+' · '+(w.live?t('继续进行中的比赛。','Continue the game in progress.'):t('先分配 240 分钟。提速会增加回合，外线施压会给禁区留下空间。推进会先模拟此前的联盟赛程，遇待办暂停。','Allocate 240 minutes. Playing faster adds possessions. Pressuring the perimeter can expose the paint. Earlier games run first. Alerts pause play.'));
    links=btn(w.live&&!own(w,w.next??{})?t('前往本队比赛','Go to team game'):t('模拟本队全场','Sim team game'),'teamGame','','btn')+plan+center;
    if(w.canJumpAllStar)links+=btn(t('跳入全明星赛','Jump In · All-Star Game')+' · '+w.starGame,'advance','jumpAllStar');
  }else{
    const choices={
      leagueVote:[t('理事会表决','League vote'),t('审议可能改变联盟规则的提案。','Review proposed rule changes.'),'inbox'],
      offseason:[t('休赛期','Offseason'),t('决定是否执行球队选项，再进入选秀。','Review team options before drafting.'),'draft'],
      contracts:[t('新秀合同','Rookie contracts'),t('选择签下新秀或保留签约权。','Sign your picks or retain their rights.'),'finance'],
      playoffs:[t('季后赛','Playoffs'),t('查看系列赛进度和赛前决策。','Check the bracket and review series decisions.'),'playoffs'],
      complete:w.canContinue?[t('赛季落幕','Season complete'),t('核对奖项和休赛期选项。','Review awards and enter the offseason.'),'draft']:[t('查看历史','Review your season'),t('暂无下一季数据。','No further seasons available.'),'history']
    };
    let to;[heading,why,to]=choices[w.phase]??[t('联盟赛程','League schedule'),t('本队暂无待赛，请继续推进联盟赛程。','Your schedule is clear. Advance the league.'),'game'];links=nav(t('继续','Continue'),to,'btn');
  }
  const recent=w.schedule.filter(g=>g.score&&own(w,g)).slice(-3).reverse();
  return '<div data-raw class="desk"><section class="hero"><div class="court" aria-hidden="true"><i></i><b></b></div><div class="hero-team-mark" aria-hidden="true">'+clubMark(w)+'</div><div class="eyebrow">HARDWOOD &nbsp; / &nbsp; '+esc(w.date)+' &nbsp; · &nbsp; '+btn(club.w+'–'+club.l,'deskLink','standings','desk-record38')+'</div><h1>'+esc(brand.name)+'</h1><div class="controls">'+btn(t('新建宇宙 · 选择球队','New universe · Choose team'),'new')+nav(t('切换时间线','Switch timeline'),'universes')+'</div></section>'+
    '<div class="desk-split"><section class="card"><div class="eyebrow">'+t('下一步','Up next')+'</div><h2>'+esc(heading)+'</h2><p>'+esc(why)+'</p><div class="controls">'+links+'</div></section>'+
    '<section class="card"><div class="eyebrow">'+t('阵容速览','Team snapshot')+'</div><h2>'+btn(team.length+t(' 人在册',' on roster'),'deskLink','roster','name')+' · '+injured.length+t(' 人伤停或受限',' injured or limited')+'</h2><p>'+t('总经理','GM')+' · '+(club.office?.delegation.gm?t('已授权','Delegated'):t('手动','Manual'))+' &nbsp; / &nbsp; '+t('教练','Coach')+' · '+(club.office?.delegation.coach?t('已授权','Delegated'):t('手动','Manual'))+'</p><div class="controls">'+nav(t('管理层授权','Delegation'),'coaching')+nav(t('医疗报告','Injuries'),'injuries')+nav(t('自由市场','Free agency'),'market')+'</div></section></div>'+
    challenge(w,run,en)+(recent.length?'<section class="card"><h2>'+t('最近三场 · 客队在前','Recent results · visitors first')+'</h2><div class="controls">'+recent.map(g=>btn(g.away+' '+g.score[1]+' – '+g.score[0]+' '+g.home,'box',g.id)).join('')+'</div></section>':'')+
    '<small>'+t('切换深度管理可查看完整日历、财政、战术诊断及全部历史。两种视图使用相同模拟规则。','Switch to Advanced for the calendar, finances, diagnostics and archives. Both views use the same rules.')+'</small></div>';
}
