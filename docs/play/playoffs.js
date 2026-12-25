import {esc,btn,card,table,player,team,seasonLabel} from './views.js?v=0.9.18.18';
import {statColumns,statCells} from './stat-lines.js?v=0.9.18.18';

const roundNames=['附加赛','首轮','分区半决赛','分区决赛','NBA 总决赛'];
const row=values=>'<tr>'+values.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
const person=(w,id)=>w.players[id]?player(w.players[id]):esc(id);
const wins=s=>s.wins.join('–');
const name=(w,code)=>esc(w.teams[code]?.name??team(code));
const label={ready:'赛前准备',seriesStart:'新系列赛准备',review:'赛后复盘',regularEnd:'常规赛结束',seriesReview:'系列赛复盘',migration:'继续季后赛',eliminated:'本队已出局'};
const action=(text,mode,cls)=>btn(text,'postseason',mode,cls);
const showGame=g=>g.score?btn(g.score.join('–'),'box',g.id,'name'):'待赛';
const pending=cal=>cal&&Object.keys(cal.schedule).some(k=>!Object.hasOwn(cal.published,k));
const summary=(w,g)=>name(w,g.away)+' @ '+name(w,g.home);
const availability={pressure:'外线施压',paint:'保护禁区',balanced:'均衡',inside:'攻击篮下',outside:'外线投射',
  slow:'控制节奏',fast:'提速',motion:'传切',isolation:'单打','opponent-perimeter':'应对对手外线火力',
  'opponent-interior':'收缩保护禁区','ball-movement':'增加传切组织',spacing:'改善进攻空间',interior:'改打内线',
  fatigue:'降低比赛节奏以管理疲劳',matchup:'调整主要对位'};

function clubControls(w){
  const p=w.postseason,s=p.status,stop=p.stop,playoffs=w.phase==='playoffs';
  if(!s)return '';
  const inactive=['eliminated','playInEliminated','missed'].includes(s.kind);
  const explicit=s.kind==='eliminated'?'<p>'+name(w,w.club)+' 在'+roundNames[s.round]+'以 '+s.wins+'–'+s.losses+' 负于 '+name(w,s.rival)+'。本赛季没有本队剩余比赛。</p>':
    inactive?'<p>'+ (s.kind==='playInEliminated'?'本队在附加赛出局。':'本队未进入季后赛。')+'</p>':
    s.kind==='champion'?'<p>'+name(w,w.club)+' 赢得 NBA 总冠军。</p>':'';
  const game=stop?.game?w.schedule.find(g=>g.id===stop.game):null;
  const fixture=game?'<p>'+game.date+' · '+summary(w,game)+(game.score?' · '+showGame(game):'')+'</p>':'';
  const series=w.series.find(x=>x.id===(p.active??stop?.series));
  const links=(series?btn('对手球探与系列赛数据','seriesReview',w.year+':'+series.id):'')+
    (p.active?btn('设置本轮战术','playoffTactics',p.active):'')+btn('与主教练讨论','talk','coach');
  let controls='';
  if(playoffs){
    const hasLive=w.live&&(w.live.home===w.club||w.live.away===w.club);
    if(inactive)controls=action('跟进下一场联盟比赛','follow','btn')+action('快进剩余季后赛','all');
    else if(hasLive)controls=btn('返回比赛现场','nav','game','btn')+action('完成当前比赛','game');
    else if(['ready','seriesStart'].includes(stop?.kind))controls=action('开始本场比赛','next','btn')+action('快进这场比赛','game');
    else controls=action(stop?.kind==='review'?'完成复盘并准备下一场':'前往本队赛前准备','next','btn');
    if(!inactive)controls+=(p.active?action('快进本轮系列赛','series'):'')+action('快进整个季后赛','all');
  }else if(w.phase==='complete'){
    controls=pending(w.awardCalendar)?action('查看待公布奖项','ceremony','btn'):w.canContinue?btn('进入下一季休赛期','nextSeason','','btn'):'';
  }
  return card(label[stop?.kind]??'球队季后赛状态',explicit+fixture+'<div class="controls">'+controls+'</div>'+
    '<div class="controls">'+links+'</div>');
}
function match(w,display,s){
  const games=display.schedule.filter(g=>g.series===s.id&&!g.playIn);
  const last=games.findLast(g=>g.score),next=games.find(g=>!g.score),winner=s.wins.indexOf(4);
  const completion=winner>=0?'<small>'+name(w,s.teams[winner])+(s.round===4?' 夺冠':' 晋级')+' · '+name(w,s.teams[1-winner])+
    ' 出局 · 第 '+games.filter(g=>g.score).length+' 场终结系列赛</small>':'';
  return '<div class="playoff-match">'+s.teams.map((code,i)=>'<div class="playoff-team '+(winner===i?'won':'')+'"><span>'+
    (s.seeds?.[i]?'<small>'+s.seeds[i]+'</small> ':'')+name(w,code)+'</span><strong>'+s.wins[i]+'</strong></div>').join('')+
    '<small>主场优势 · '+name(w,s.homeCourt??s.teams[0])+'</small>'+completion+
    (next?'<small>'+next.date+' · '+summary(w,next)+(Math.max(...s.wins)===3?' · 赛点':'')+'</small>':'')+
    '<div class="controls">'+btn('系列赛详情','seriesReview',display.year+':'+s.id)+(last?btn('最近战报','box',last.id):'')+'</div></div>';
}
export function bracket(w,selected){
  const archives=(w.history??[]).filter(s=>s.year!==w.year||!w.series.length);
  const past=archives.find(s=>String(s.year)===selected),season=past??w;
  const conf=code=>past?.teams.find(t=>t.id===code)?.conf??w.teams[code]?.conf;
  const rounds=c=>'<div class="bracket-columns">'+[1,2,3].map((n,i)=>{
    const series=season.series.filter(s=>s.round===n&&conf(s.teams[0])===c);
    return '<div class="bracket-column"><h3>'+roundNames[n]+'</h3><div class="bracket-round">'+
      (series.length?series.map(s=>match(w,season,s)).join(''):Array.from({length:4>>i},()=>'<div class="playoff-match bracket-placeholder">待确定</div>').join(''))+'</div></div>';
  }).join('')+'</div>';
  const final=season.series.find(s=>s.round===4);
  const selectors=archives.length?'<label>赛季<select id="bracketYear"><option value="">当前赛季</option>'+archives.map(a=>
    '<option value="'+a.year+'" '+(String(a.year)===selected?'selected':'')+'>'+seasonLabel(a)+'</option>').join('')+'</select></label>':'';
  const playIn=season.schedule.filter(g=>g.playIn);
  const canRun=!past&&w.postseason;
  return '<div class="page-head"><h1 class="page-title">季后赛</h1><p class="sub">'+seasonLabel(season)+'</p>'+selectors+'</div>'+
    (canRun?clubControls(w):'')+(playIn.length?card('附加赛',table(['日期','对阵','比分'],playIn.map(g=>row([g.date,summary(w,g),showGame(g)])))):'')+
    '<div class="section">'+card('东部季后赛',rounds('E'))+'</div>'+
    '<div class="section">'+card('西部季后赛',rounds('W'))+'</div>'+
    '<div class="section">'+card('NBA 总决赛',final?match(w,season,final):'<p>东西部分区冠军确定后生成对阵。</p>')+'</div>'+
    (canRun?card('季后赛暂停设置','<form id="playoffPauses"><div class="controls">'+
      Object.entries({series:'新系列赛前',pre:'本队赛前',post:'本队赛后'}).map(([k,text])=>
        '<label><input type="checkbox" name="'+k+'" '+(w.postseason.pauses[k]?'checked':'')+'> '+text+'</label>').join('')+
        '<button class="btn">保存暂停设置</button></div></form>'):'')+
    awardPanel(w,past?past.awardCalendar:w.awardCalendar,past?.awards);
}
export function awardPanel(w,cal,archived){
  if(!cal&&!archived)return '';
  const labels=cal?.names??{mvp:'最有价值球员',roy:'最佳新秀',dpoy:'最佳防守球员',mip:'进步最快球员',sixth:'最佳第六人',
    coach:'年度最佳教练',allNBA:'最佳阵容',allDefense:'最佳防守阵容',allRookie:'最佳新秀阵容',fmvp:'总决赛 MVP'};
  const results=cal?.published??archived;
  const criteria=cal?.criteria??{};
  const rows=Object.entries(labels).map(([key,text])=>{
    const r=results[key];
    const cell=r?'<div>'+ (Array.isArray(r[0])?r:[r]).filter(v=>v.length).map((level,i)=>
      (Array.isArray(r[0])?'第 '+(i+1)+' 阵 · ':'')+level.map(x=>(key==='coach'?name(w,x.team)+' · 第 '+x.coachGeneration+' 任模拟教练':person(w,x.id))+
        (x.score==null?'':' <small>模型分 '+x.score.toFixed(2)+'</small>')).join(' ')).join('<br>')+'</div>':
      cal?'待公布':'无档案';
    return row([esc(text),esc(cal?.announced[key]??cal?.schedule[key]??(key==='fmvp'?'冠军产生后':'—')),
      r&&!r.flat().length?'样本不足':cell,esc(criteria[key]??'—')]);
  });
  return card('赛季奖项日历',(cal?'<p class="sub">常规赛证据已于 '+cal.frozen+' 冻结。'+
    '早期赛季主要奖项使用模拟出勤门槛。2023–24 起，适用主要奖项采用 65 场合格出场门槛。</p>':'')+
    (cal?.leaders.length?'<div class="controls">'+cal.leaders.map(p=>'<span>'+esc(p.label)+' · '+person(w,p.id)+' '+p.value.toFixed(1)+'</span>').join('')+'</div>':'')+
    table(['奖项','公布日期','结果','评分与资格'],rows));
}
export function detail(w,data){
  const {series:s,results,teams}=data;
  const completed=Math.max(...s.wins)>=4;
  const scheduled=table(['场次','日期','客队','主队','结果'],data.venues.map((home,i)=>{
    const g=results[i];
    return row([i+1,g?.date??(completed?'无需进行':'日期待定'),name(w,s.teams.find(t=>t!==home)),name(w,home),g?showGame(g):completed?'—':'如有需要']);
  }));
  const averages=data.averages.length?teams.map(t=>'<h3>'+name(w,t.code)+'</h3>'+table(['球员','场次',...statColumns],
    data.averages.filter(p=>p.club===t.code).sort((a,b)=>b.line.pts/ b.line.gp-a.line.pts/a.line.gp)
      .map(p=>row([person(w,p.id),p.line.gp,...statCells(p.line,true)])))).join(''):'<p>暂无已归档的系列赛比赛。</p>';
  return '<h2>'+roundNames[s.round]+' · '+s.teams.map(code=>name(w,code)).join(' / ')+' · '+wins(s)+'</h2>'+
    '<p>主场优势 · '+name(w,s.homeCourt??s.teams[0])+'</p>'+scheduled+
    (data.preparing&&w.postseason?.active===s.id?'<div class="controls">'+btn('设置本轮战术','playoffTactics',s.id)+btn('与主教练讨论','talk','coach')+'</div>':'')+
    '<h3>常规赛交锋</h3>'+(data.opponents.length?table(['日期','对阵','比分'],data.opponents.map(g=>row([g.date,summary(w,g),showGame(g)]))):'<p>没有可用的交锋记录。</p>')+
    (data.matchups.length?'<h3>预计首发对位</h3>'+table(['位置',...s.teams.map(code=>name(w,code))],
      data.matchups.map(m=>row([m.slot,...m.players.map(id=>person(w,id))]))):'')+
    (data.suggestions.length?'<h3>备战建议</h3>'+data.suggestions.map(x=>'<p><strong>'+esc(x.title)+'</strong> · '+esc(x.evidence)+'</p>').join(''):'')+
    teams.map(t=>{
      const plan=t.plan??t.played;
      const coaching=t.plan?.coaching;
      return '<h3>'+name(w,t.code)+' · 轮换与表现</h3><p>常规赛最后 '+t.results.length+' 场 '+t.wins+' 胜'+
        (plan?' · '+[plan.tempo,plan.creation,plan.attack,plan.defense].map(v=>esc(availability[v]??v)).join(' / '):'')+'</p>'+
        (plan?.adjustments?.length?'<p>教练调整 · '+plan.adjustments.map(k=>esc(availability[k]??k)).join(' / ')+'</p>':'')+
        (coaching?'<p class="sub">'+(coaching.manual?'手动战术优先':'教练获授权调整')+' · 伤病、犯规与收官轮换由比赛情境处理。</p>'+
          (coaching.advice.length?'<p>球探建议 · '+coaching.advice.map(k=>esc(availability[k]??k)).join(' / ')+' · '+coaching.sample+' 场系列赛证据</p>':'')+
          (t.code===w.club&&coaching.advice.length&&w.postseason?.active===s.id?
            btn('在战术板审阅建议','scoutTactics',JSON.stringify({series:s.id,suggested:coaching.suggested})):''):'')+
        (plan?.assignment?'<p>指定对位 '+person(w,plan.assignment.defender)+' → '+person(w,plan.assignment.target)+'</p>':'')+
        (t.roster.length?table(['球员','位置','目标分钟','强项','相对弱项','健康与累计负荷'],t.roster.map(p=>row([
          person(w,p.id),esc(p.position),p.minutes??'—',esc(p.strengths.join('、')),esc(p.weakness),
          p.injury?'预计 '+esc(p.injury.returnOn)+' 回归':Math.round(100*p.load)+'%'
        ]))):'')+
        '<p class="sub">'+(t.lineups.source==='series'?'系列赛':'最近常规赛')+'阵容样本 · '+t.lineups.sample+' 场有回合记录。</p>'+
        (t.lineups.rows.length?table(['五人阵容','分钟','进攻效率','防守效率','净效率'],t.lineups.rows.map(([ids,x])=>row([
          ids.split(',').map(id=>person(w,id)).join(' '),(x.seconds/60).toFixed(1),x.ortg?.toFixed(1)??'—',x.drtg?.toFixed(1)??'—',x.net?.toFixed(1)??'—'
        ]))):'<p>没有达到最低回合样本的阵容。</p>')+
        (t.stats?'<p>系列赛每百回合得分 '+t.stats.ortg?.toFixed(1)+' · 失分 '+t.stats.drtg?.toFixed(1)+'</p>':'');
    }).join('')+'<h3>系列赛场均技术统计</h3>'+averages;
}
