import {isEnglish} from './locale.js?v=0.9.18.87';
import {coachLabel59} from './coach-honor59.js?v=0.9.18.87';
import {clubDisplay,clubMark,esc,btn,card,table,player,team,seasonLabel} from './views.js?v=0.9.18.87';
import {statColumns,statCells} from './stat-lines.js?v=0.9.18.87';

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

const tr=(zh,en)=>isEnglish()?en:zh;
const phaseName={
  ready:'Pregame',seriesStart:'Series preview',review:'Postgame',regularEnd:'Regular season complete',
  seriesReview:'Series recap',migration:'Playoffs',eliminated:'Eliminated'
};

function clubControls(w){
  const p=w.postseason,s=p.status,stop=p.stop;
  if(!s)return '';
  const inactive=['eliminated','playInEliminated','missed'].includes(s.kind);
  const abbr=id=>esc(clubDisplay(w,id).code);
  const game=stop?.game?w.schedule.find(g=>g.id===stop.game):null;
  const series=w.series.find(x=>x.id===(p.active??stop?.series));
  let status=tr(label[stop?.kind]??'球队季后赛状态',phaseName[stop?.kind]??'Playoffs');
  if(s.kind==='champion')status=abbr(w.club)+' · '+tr('总冠军','NBA champions');
  else if(s.kind==='eliminated')status=tr('出局','Eliminated')+' · '+abbr(w.club)+' '+s.wins+'–'+s.losses+' '+abbr(s.rival);
  else if(inactive)status=s.kind==='playInEliminated'?tr('附加赛出局','Out in the Play-In'):tr('未进季后赛','Missed playoffs');
  const fixture=game?esc(game.date.slice(5))+' · '+abbr(game.away)+' @ '+abbr(game.home):'';
  const links=(series?btn(tr('对手球探','Scouting'),'seriesReview',w.year+':'+series.id):'')+
    (p.active?btn(tr('本轮战术','Game plan'),'playoffTactics',p.active):'');
  let controls='';
  if(w.phase==='playoffs'){
    const hasLive=w.live&&(w.live.home===w.club||w.live.away===w.club);
    if(inactive)controls=action(tr('跟进下一场','Next game'),'follow','btn')+action(tr('快进剩余季后赛','Sim remaining games'),'all');
    else if(hasLive)controls=btn(tr('返回现场','Resume'),'nav','game','btn')+action(tr('完成本场','Finish game'),'game');
    else if(['ready','seriesStart'].includes(stop?.kind))controls=action(tr('开始本场比赛','Tip off'),'next','btn')+action(tr('快进本场','Sim game'),'game');
    else controls=action(stop?.kind==='review'?tr('准备下一场','Next game'):tr('赛前准备','Pregame'),'next','btn');
    if(!inactive)controls+=(p.active?action(tr('快进本轮','Sim series'),'series'):'')+action(tr('快进季后赛','Sim playoffs'),'all');
  }else if(w.phase==='complete'){
    controls=pending(w.awardCalendar)?action(tr('查看待公布奖项','Awards'),'ceremony','btn'):
      w.canContinue?btn(tr('进入休赛期','Offseason'),'nextSeason','','btn'):'';
  }
  return '<div class="po-commands" data-raw><div class="po-phase"><strong>'+status+'</strong>'+
    (fixture?'<span>'+fixture+'</span>'+(game.score?showGame(game):''):'')+'</div>'+
    '<div class="po-actions">'+controls+'</div><div class="po-actions po-links">'+links+'</div></div>';
}

// Round order follows the same pair sequence as nextRound in schedule.js.
// Home court may swap a matchup's team order. Keep each winner on the side
// of the series they came from, and carry their original wins and seed.
function pathRows(series,feeders){
  const slots=feeders.map(previous=>{
    const i=previous?.wins.indexOf(4)??-1;
    return i<0?null:{id:previous.teams[i],seed:previous.seeds?.[i]};
  });
  if(!series)return slots;
  const rows=series.teams.map((id,i)=>({id,seed:series.seeds?.[i],wins:series.wins[i]}));
  if(rows[1].id===slots[0]?.id||rows[0].id===slots[1]?.id)rows.reverse();
  return rows;
}

function matchup(ctx,series,feeders=[null,null]){
  const {season,identity,club,lastGame,nextGame}=ctx;
  const rows=pathRows(series,feeders);
  const abbr=id=>clubDisplay(identity,id).code;
  const winner=rows.find(r=>r?.wins===4);
  const score=rows.map(r=>r?abbr(r.id)+(r.wins==null?'':' '+r.wins):tr('待定','TBD')).join(' · ');
  const lines=rows.map(r=>{
    if(!r)return '<span class="po-line po-empty"><span></span><i></i><b>'+tr('待定','TBD')+'</b><strong>–</strong></span>';
    return '<span class="po-line'+(r===winner?' po-won':'')+(r.id===club?' po-mine':'')+'">'+
      '<span class="po-seed">'+esc(r.seed)+'</span>'+clubMark(identity,r.id)+
      '<b>'+esc(abbr(r.id))+'</b><strong>'+esc(r.wins??'–')+'</strong></span>';
  }).join('');
  if(!series)return '<div class="po-pair po-later">'+lines+'</div>';
  const last=lastGame.get(series.id),next=nextGame.get(series.id);
  const hint=tr('系列赛详情','Series details')+' · '+score+' · '+tr('主场优势 ','Home court ')+abbr(series.homeCourt??series.teams[0])+
    (winner?' · '+abbr(winner.id)+(series.round===4?tr(' 夺冠',' wins the title'):tr(' 晋级',' advances')):
      next?' · '+next.date+' '+abbr(next.away)+' @ '+abbr(next.home)+(Math.max(...series.wins)===3?tr(' · 赛点',' · Closeout game'):''):'');
  const review=btn(tr('最近战报','Box score'),'box',last?.id,'po-box');
  return '<div class="po-pair'+(rows.some(r=>r.id===club)?' po-club':'')+'">'+
    '<button type="button" class="po-review" data-action="seriesReview" data-value="'+esc(season.year+':'+series.id)+
    '" aria-label="'+esc(hint)+'" title="'+esc(hint)+'">'+lines+'</button>'+(last?review:'')+'</div>';
}

function conference(ctx,side){
  const east=side==='E';
  const byRound=n=>ctx.season.series.filter(s=>s.round===n&&ctx.identity.teams[s.teams[0]]?.conf===side).sort((a,b)=>a.id-b.id);
  const first=byRound(1),semis=byRound(2),final=byRound(3)[0];
  const opener='<div class="po-round po-openers"><div class="po-title">'+(east?tr('东部','East'):tr('西部','West'))+
    '<span>'+tr('首轮','Round 1')+'</span></div><div class="po-slots">'+
    [0,1,2,3].map(i=>matchup(ctx,first[i])).join('')+'</div></div>';
  const next='<div class="po-round po-inner"><div class="po-title">'+tr('分区半决赛','Semifinals')+'</div><div class="po-slots">'+
    matchup(ctx,semis[0],[first[0],first[1]])+
    '<div class="po-decider"><span class="po-tag">'+tr('分区决赛','Conf. finals')+'</span>'+
    matchup(ctx,final,[semis[0],semis[1]])+'</div>'+
    matchup(ctx,semis[1],[first[2],first[3]])+'</div></div>';
  return {final,html:'<div class="po-side '+(east?'po-east':'po-west')+'">'+opener+next+'</div>'};
}

const trophy='<svg class="po-trophy" viewBox="0 0 64 78" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true">'+
  '<circle cx="32" cy="22" r="18"/><path d="M14 22h36M32 4v36M19 10q15 12 0 24m26-24q-15 12 0 24M21 41l6 17h10l6-17M23 59h18v6H23zM18 65h28v8H18z"/>'+
  '<path d="M7 32q5 16 17 18m33-18q-5 16-17 18M7 25v-5m50 5v-5"/></svg>';

function tree(w,season,past){
  const identity=past?{teams:Object.fromEntries(past.teams.map(t=>[t.id,t]))}:w;
  const ctx={identity,season,club:w.club,lastGame:new Map(),nextGame:new Map()};
  for(const g of season.schedule){
    if(!g.series||g.playIn)continue;
    if(g.score)ctx.lastGame.set(g.series,g);
    else if(!ctx.nextGame.has(g.series))ctx.nextGame.set(g.series,g);
  }
  const east=conference(ctx,'E'),west=conference(ctx,'W');
  const final=season.series.find(s=>s.round===4);
  const champion=final?.teams[final.wins.indexOf(4)];
  return '<div class="po-board" data-raw>'+east.html+
    '<div class="po-round po-finals"><div class="po-title">'+seasonLabel(season)+'</div><div class="po-slots">'+
    '<div class="po-trophy-wrap">'+trophy+'<span>'+tr('NBA 总决赛','NBA Finals')+'</span></div>'+
    matchup(ctx,final,[east.final,west.final])+
    (champion?'<div class="po-champ">'+tr('总冠军','Champions')+' · '+esc(clubDisplay(identity,champion).code)+'</div>':'')+
    '</div></div>'+west.html+'</div>';
}

export function bracket(w,selected){
  const archives=(w.history??[]).filter(s=>s.year!==w.year||!w.series.length);
  const past=archives.find(s=>String(s.year)===selected),season=past??w;
  const selectors=archives.length?'<label>赛季<select id="bracketYear"><option value="">当前赛季</option>'+archives.map(a=>
    '<option value="'+a.year+'" '+(String(a.year)===selected?'selected':'')+'>'+seasonLabel(a)+'</option>').join('')+'</select></label>':'';
  const playIn=season.schedule.filter(g=>g.playIn);
  const canRun=!past&&w.postseason;
  return '<div class="page-head po-heading"><h1 class="page-title" data-hint-anchor="季后赛">季后赛</h1>'+
    '<p class="sub">'+seasonLabel(season)+'</p>'+selectors+
    '<p data-hint="季后赛">'+tr('每轮七场四胜。数字从左到右是种子和系列赛胜场。点击对阵查看赛程、主场优势与数据。','The first team to four wins advances. Seed is on the left and series wins on the right. Select a matchup for the schedule, home court and stats.')+'</p></div>'+
    '<section class="po-stage">'+(canRun?clubControls(w):'')+tree(w,season,past)+'</section>'+
    (playIn.length?card('附加赛',table(['日期','对阵','比分'],playIn.map(g=>row([g.date,summary(w,g),showGame(g)])))):'')+
    (canRun?card('季后赛暂停设置','<form id="playoffPauses"><div class="controls">'+
      Object.entries({series:'新系列赛前',pre:'本队赛前',post:'本队赛后'}).map(([k,text])=>
        '<label><input type="checkbox" name="'+k+'" '+(w.postseason.pauses[k]?'checked':'')+'> '+text+'</label>').join('')+
        '<button class="btn">保存暂停设置</button></div></form>'):'')+
    awardPanel(w,past?past.awardCalendar:w.awardCalendar,past?.awards,past?.year);
}
export function showMvpBreakdown57(w,data){
  const header='<h2>'+esc(data.year)+'–'+String(data.year+1).slice(-2)+' · '+tr('MVP 评选明细','MVP ballot')+'</h2>';
  if(!data.rows.length)return header+'<p>'+tr('旧档证据不足，无法核对原始评分。已公布的结果保持不变。','Insufficient evidence to verify this archive. The published award stands.')+'</p>';
  const label=(zh,en)=>esc(tr(zh,en));
  const signed=n=>(n>0?'+':'')+n.toFixed(2);
  const winner=data.rows[0],defender=data.rows.find(p=>p.streak);
  const explanation='<p><b>'+person(w,winner.id)+' · '+label('获奖','Winner')+' '+winner.score.toFixed(2)+'</b>'+
    (defender?'　'+person(w,defender.id)+' · '+defender.raw.toFixed(2)+' '+signed(defender.adjustment)+' → '+defender.score.toFixed(2):'')+'</p>';
  const rows=data.rows.map(p=>row([p.rank,person(w,p.id),esc(p.team),p.gp,p.raw.toFixed(2),
    p.streak?signed(p.adjustment)+' · '+p.streak+label(' 连庄',' in a row'):'—','<strong>'+p.score.toFixed(2)+'</strong>']));
  return '<section data-raw class="mvp-ledger57">'+header+explanation+
    '<p>'+label('基础分已计入战绩、战绩变化与在场防守。卫冕者和最强挑战者越接近，连庄越久，卫冕调整越大。','Base scores include wins, team improvement and lineup defense. A close race and a longer title streak raise the bar for a repeat winner.')+'</p>'+
    table(['#',label('球员','Player'),label('球队','Team'),label('场次','GP'),label('基础分','Base'),label('卫冕调整','Repeat adjustment'),label('最终分','Final')],rows)+
    '<p class="sub">'+label('按未取整的最终分排序。最佳阵容独立评分，不含卫冕调整。','Ranked before rounding. All-NBA uses its own formula without a repeat adjustment.')+'</p>'+
    '<details><summary>'+label('卫冕调整怎么算？','How is the repeat adjustment calculated?')+'</summary><p>'+label('N 是连续获奖次数，D 是卫冕者基础分减去最强挑战者基础分。仅调整上届得主。','N is the title streak. D is the defending winner’s base score minus the strongest challenger’s. Only the reigning winner is adjusted.')+'</p><p>S = 0.58 × N<sup>1.30</sup>　　'+label('扣分','Deduction')+' = S × exp(−0.5 × (D / (1.5 + S))²)</p></details>'+
    '<details><summary>'+label('查看基础分中的球队因素','Team factors included in the base score')+'</summary>'+
    table([label('球员','Player'),label('胜率','Record'),label('战绩变化','Improvement'),label('在场防守','Lineup defense')],data.rows.map(p=>row([person(w,p.id),signed(p.wins),signed(p.turnaround),signed(p.lineup)])))+'</details></section>';
}
export function awardPanel(w,cal,archived,year=cal?.year??w.year){
  if(!cal&&!archived)return '';
  const labels=cal?.names??{mvp:'最有价值球员',roy:'最佳新秀',dpoy:'最佳防守球员',mip:'进步最快球员',sixth:'最佳第六人',
    coach:'年度最佳教练',allNBA:'最佳阵容',allDefense:'最佳防守阵容',allRookie:'最佳新秀阵容',fmvp:'总决赛 MVP'};
  const results=cal?.published??archived;
  const criteria=cal?.criteria??{};
  const split=p=>{
    if(!Number.isInteger(p.reserves))return '';
    const sample=p.benchSample<p.reserves?' ('+p.benchSample+' GP)':'';
    const parts=[p.gp+' GP',p.starts+(isEnglish()?' starts':' 场首发'),p.reserves+(isEnglish()?' off the bench':' 场替补')];
    if(p.benchSample)parts.push((isEnglish()?'Bench ':'替补场均 ')+Number(p.benchMPG).toFixed(1)+' MIN / '+Number(p.benchPPG).toFixed(1)+' PTS'+sample);
    return '<br><small data-raw>'+esc(parts.join(' · '))+'</small>';
  };
  const rows=Object.entries(labels).map(([key,text])=>{
    const r=results[key];
    const scoreName=key==='fmvp'?tr('系列赛累计分','Series score'):key==='mvp'?tr('MVP 最终分','MVP final'):key==='allNBA'?tr('阵容分','All-NBA score'):tr('模型分','Rating');
    const detail57=key==='fmvp'&&r?.length?' '+btn(tr('FMVP 评选明细','Finals MVP breakdown'),'finalsBallot64',year,'name'):key==='allNBA'&&r?.length?' '+btn(tr('最佳阵容评选明细','All-NBA ballot'),'allNBA65',year,'name'):
      key==='allDefense'&&r?.length?' '+btn(tr('防阵评选明细','All-Defense ballot'),'defense62',year,'name'):key==='mvp'&&cal?.model>=12&&r?.length?' '+btn(tr('评选明细','Ballot details'),'mvpBreakdown57',cal.year,'name'):'';
    const cell=r?'<div>'+ (Array.isArray(r[0])?r:[r]).filter(v=>v.length).map((level,i)=>
      (Array.isArray(r[0])?'第 '+(i+1)+' 阵 · ':'')+level.map(x=>(key==='coach'?esc(coachLabel59(w,year,x,isEnglish()))+' · '+esc(x.team):person(w,x.id))+
        (x.score==null?'':' <small data-raw>'+scoreName+' '+x.score.toFixed(2)+'</small>')+(key==='sixth'?split(x):'')).join(' ')).join('<br>')+'</div>':
      cal?'待公布':'无档案';
    const groups=key==='allNBA'&&year<2023?
      (cal?.allNBA65?tr('按常规赛实战组别。','Uses regular-season positions.'):r?tr('按登记位置。','Uses listed positions.'):'')+
        tr('每阵 2 后卫、2 前锋、1 中锋，分组排名。',' Each team has two guards, two forwards and a center, ranked within each group.'):
      null;
    return row([esc(text),esc(cal?.announced[key]??cal?.schedule[key]??(key==='fmvp'?'冠军产生后':'—')),
      r&&!r.flat().length?'样本不足':cell+detail57,esc(groups??(key==='sixth'&&isEnglish()&&criteria[key]?.includes('替补技术统计')?
        'More games off the bench than as a starter. Ranked by production and availability as a reserve. Prior games lacking bench splits use season averages. Incomplete starts are ineligible.':criteria[key]??'—'))]);
  });
  return card('<span data-hint-anchor="awards">赛季奖项日历</span>',(cal?'<p data-hint="awards" class="sub">常规赛证据已于 '+cal.frozen+' 冻结。'+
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
    (data.preparing&&w.postseason?.active===s.id?'<div class="controls">'+btn('设置本轮战术','playoffTactics',s.id)+'</div>':'')+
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
        (plan?.coachPairs80?.length?'<p>'+(isEnglish()?'Projected matchups':'预计自动对位')+' · '+
          plan.coachPairs80.slice(0,2).map(pair=>person(w,pair.primary)+' → '+person(w,pair.target)).join(' · ')+'</p>':'')+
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

export function showFinals64(w,data){
  const title='<h2>'+esc(data.year)+'–'+String(data.year+1).slice(-2)+' · '+tr('FMVP 评选明细','Finals MVP breakdown')+'</h2>';
  if(!data.rows.length)return title+'<p>'+tr('总决赛记录不足，无法复核原分。保留已公布的结果。','The archived Finals cannot be verified. The published result stands.')+'</p>';
  const [a,b]=data.rows, f=x=>x.toFixed(2), signed=x=>(x>0?'+':'')+f(x);
  const metrics=[['pts',tr('得分','Points'),1],['ast',tr('助攻','Assists'),.75],['orb',tr('前场篮板','Off. rebounds'),.64],
    ['drb',tr('后场篮板','Def. rebounds'),.47],['stl',tr('抢断','Steals'),1.25],['blk',tr('盖帽','Blocks'),1.19],
    ['tov',tr('失误','Turnovers'),-1.1],['eff',tr('效率奖励或扣分','Efficiency')]];
  const cell=(p,k)=>!p?'—':(k==='eff'?p.line.fga+' FGA · '+p.line.fta+' FTA':p.line[k])+'　<b>'+signed(p.parts[k])+'</b>';
  return '<section class="mvp-ledger57" data-raw>'+title+
   '<p><strong>'+person(w,a.id)+' · '+f(a.score)+'</strong>'+(b?'　'+person(w,b.id)+' · '+f(b.score)+'　'+tr('分差 ','Margin ')+f(a.score-b.score):'')+'</p>'+
   '<p>'+tr('只比较冠军队球员的总决赛累计贡献。按未取整总分排序，无连庄调整。','Finals totals for the champions only. Ranked before rounding, with no repeat penalty.')+'</p>'+
   table([tr('项目 × 权重','Stat × weight'),person(w,a.id),b?person(w,b.id):'—',tr('第一名分差','Edge')],
    metrics.map(([k,label,n])=>row([label+(n?' × '+n:''),cell(a,k),cell(b,k),b?signed(a.parts[k]-b.parts[k]):'—'])))+
   '<p class="sub">'+tr('效率分 = 0.44 × [得分 − 基准 × (出手 + 0.44 × 罚球出手)]。','Efficiency = 0.44 × [PTS − baseline × (FGA + 0.44 × FTA)]. ')+
   (data.model>=3?tr('常规赛全联盟每次折算出手得分','League regular-season baseline'):tr('历史固定基准','Legacy baseline'))+' ≈ '+data.base.toFixed(5)+'</p>'+
   '<details><summary>'+tr('冠军队全员得分明细','All Finals scores')+'</summary>'+
   table(['#',tr('球员','Player'),'GP','PTS','AST','ORB','DRB','STL','BLK','TOV',tr('效率分','Eff.'),tr('总分','Total')],
    data.rows.map(p=>row([p.rank,person(w,p.id),p.line.gp,...metrics.map(([k])=>f(p.parts[k])),f(p.score)])))+'</details></section>';
}
