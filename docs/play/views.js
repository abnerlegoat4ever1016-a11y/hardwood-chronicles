import {physicalUnit} from './units80.js?v=0.9.18.88';
import {revenuePanel63} from './gate63.js?v=0.9.18.88';
import {portraits,eraPortraits63} from './portrait-credits.js?v=0.9.18.88';
import {coachLabel59,coachNotice59} from './coach-honor59.js?v=0.9.18.88';
import {ageText} from './age41.js?v=0.9.18.88';
import {courtFit} from './position-fit53.js?v=0.9.18.88';
import {prepareHints} from './help37.js?v=0.9.18.88';
import {starEntry,liveStars,conference} from './all-star.js?v=0.9.18.88';
import {isEnglish,translate} from './locale.js?v=0.9.18.88';
import {detailedScouting,profileFold,seasonEndRatings} from './detailed-scouting.js?v=0.9.18.88';
import {shotChart,shotOrigins} from './shot-chart.js?v=0.9.18.88';
import {statColumns,statCells,careerLines,leaderFields,leaderValue,milestoneColumns,playerSeasonRows,inCompetition} from './stat-lines.js?v=0.9.18.88';
import {careerPage62,careerTabs81,honorTimeline62,trophyButton62} from './career62.js?v=0.9.18.88';
import {playerHonors62} from './honors62.js?v=0.9.18.88';
import {realCoaches63} from './record-book63.js?v=0.9.18.88';
import {careerLedger,comparisonLedger} from './legacy-metrics.js?v=0.9.18.88';
import {findDirectoryPlayers,eligibleForComparison,directoryPool,directoryPlayer,historicalClub79} from './player-search.js?v=0.9.18.88';
import {offseasonPlan,offseasonTrail,openingRoster,practiceMandate78} from './offseason41.js?v=0.9.18.88';
import {trainingGuide,workloadGuide,roleGuide} from './training-guide.js?v=0.9.18.88';

export const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const phases={draft:'选秀前夜',contracts:'新秀签约',regular:'常规赛',playoffs:'季后赛',complete:'赛季归档',offseason:'休赛期',leagueVote:'联盟表决'};
import {team,clubDisplay,clubMark} from './team-brand.js?v=0.9.18.88';
export {team,clubDisplay,clubMark};
function teamBadge(w,id){
  return '<span class="team-label">'+clubMark(w,id)+esc(clubDisplay(w,id).nickname)+'</span>';
}
export const money=n=>n==null?'待核验':'$'+n.toLocaleString('en-US');
export const phase=w=>w.phase==='draft' && w.draft.length?'选秀进行中':phases[w.phase];
export const btn=(label,action,value='',cls='alt')=>'<button class="'+cls+'" data-action="'+action+'" data-value="'+esc(value)+'">'+esc(label)+'</button>';
export const player=p=>btn(p.name,'player',p.id,'name');
const tag=x=>'<span class="pill">'+esc(x)+'</span>';
const small=x=>'<small>'+esc(x)+'</small>';
const empty=x=>'<div class="empty">'+esc(x)+'</div>';
const head=(name,sub,rules=false)=>'<div class="page-head"><h1 class="page-title">'+name+'</h1><div class="sub"'+(rules?' data-hint':'')+'>'+sub+'</div></div>';
export const card=(title,body,link='')=>'<section class="card"><div class="panelhead"><h2>'+title+'</h2>'+link+'</div>'+body+'</section>';
export const table=(cols,rows,kind='')=>'<div class="tablewrap'+(kind?' '+kind:'')+'"><table><thead><tr>'+cols.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
const tr=(cells,cls='')=>'<tr class="'+cls+'">'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>';
const list=(stamp,title,sub)=>'<div class="listrow"><span class="stamp">'+esc(stamp)+'</span><div><strong>'+esc(title)+'</strong>'+small(sub)+'</div></div>';
const go=(label,page)=>btn(label,'nav',page,'link');
const roster=(w,id=w.club)=>Object.values(w.players).filter(p=>p.team===id && p.status==='active');
const board=w=>Object.values(w.players).filter(p=>p.status==='prospect').sort((a,b)=>b.grade-a.grade||a.name.localeCompare(b.name));
const options=(list,value)=>list.map(([id,text])=>'<option value="'+esc(id)+'" '+(value===id?'selected':'')+'>'+esc(text)+'</option>').join('');
const metric=(label,value,sub)=>'<div class="metric"><label>'+label+'</label><strong>'+esc(value)+'</strong>'+small(sub)+'</div>';

const teamOptions=w=>Object.values(w.teams).map(t=>{
  const display=clubDisplay({teams:w.teams,club:t.id});
  return [t.id,display.code+' · '+(isEnglish()?translate(display.short):display.short)];
});
export const seasonLabel=w=>w.year?w.year+'–'+String(w.year+1).slice(-2):'2003–04';
const status={active:'已登记',rights:'待签约',held:'保留签约权',offer:'待匹配报价单',free:'自由球员',waivers:'澄清期',prospect:'参选',unverified:'名单待核验',retired:'已退役'};
function decision(w) {
  if(w.live?.warmup55)return [warmLabel59(w.live.summer55?'summer':'pre'),warmMatch59(w,w.live),dual('返回现场','Resume game'),'game'];
  if(w.live?.exhibition)return ['全明星赛','东部对阵西部','返回全明星现场','game'];
  if(w.phase==='leagueVote')return ['联盟理事会待表决','审阅议案并选择本队的立场。','处理理事会议案','inbox'];
  if(w.phase==='offseason')return ['休赛期与球队选项','完成球队选项后开始新一届选秀。','处理休赛期','draft'];
  if(w.phase==='draft'){
    const owner=w.pickOwners[w.draft.length];
    return ['第 '+w.nextPick+' 顺位 · '+team(owner),owner===w.club&&!w.teams[w.club].office?.delegation.gm?
      '本队正在计时。对比球探区间，确认选秀决定。':'管理层将按当前签位与授权做出选择。','进入选秀室','draft'];
  }
  if(w.phase==='contracts') return ['处理新秀签约权','查看本队新秀的薪级与报价。你可以签下球员，也可以保留签约权。','审阅新秀合同','finance'];
  const opening=openingRoster(w,isEnglish());
  if(opening?.short||opening?.match)return [opening.label,opening.numbers,opening.next,'market'];
  if(w.phase==='complete') return [team(w.champion)+'赢得总冠军','本赛季比赛、球员统计与系列赛结果已归档。',w.canContinue?'进入休赛期':'查看赛季档案',w.canContinue?'draft':'history'];
  if(!w.next)return ['当前没有待赛场次','查看赛季档案或联盟消息。','查看赛季档案','history'];
  return ['下一场 · '+w.next.away+' @ '+w.next.home,'比赛日 '+w.next.date+'。可以逐回合执教，也可以推进至下一场本队比赛。','打开比赛中心','game'];
}
export function scoutBand(w,s,fallback='—'){
  if(!s)return fallback;
  const range=esc(s.low)+'–'+esc(s.high);
  return w.simulationRules>=10?'<span data-raw><b>'+esc(s.estimate)+'</b> <small class="sub">('+range+')</small></span>':range;
}
function prospectsTable(w,all) {
  const modern=['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine),watch=w.market?.watch??[],report=p=>w.office?.reports[p.id];
  const candidates=modern?board(w).sort((a,b)=>Number(watch.includes(b.id))-Number(watch.includes(a.id))||(report(b)?.estimate??0)-(report(a)?.estimate??0)):board(w);
  return table(['球员','位置','球探初评',all?'选秀决定':'来源'],candidates.slice(0,all?100:4).map(p=>tr([player(p),tag(p.pos),modern?scoutBand(w,report(p),p.grade):p.grade,all?btn('选择','pick',p.id)+(modern?btn(watch.includes(p.id)?'取消关注':'关注','watchProspect',p.id):''):esc(p.school??'学校未收录')])));
}
// Both management views use the same next action and opening-day requirements.
// Only the league, never this renderer, can complete the signings.
export function dashboard(w,{en=isEnglish(),sprint='',receipt=null}={}) {
  const t=(zh,eng)=>en?eng:zh,club=w.teams[w.club],brand=clubDisplay(w),team=roster(w);
  const delegation=club.office?.delegation,gm=!!delegation?.gm;
  const summer=offseasonPlan(w,en);
  const opener=w.schedule[0]?.date??w.calendar?.open;
  const camp=summer?.camp??openingRoster(w,en);
  const min=camp?.min??(w.year>=2017?14:12),short=camp?.missing??0;
  const registered=camp?.count??team.filter(p=>p.contract?.mode55!=='twoWay').length;
  const limited=(p,date)=>p.unavailable||p.health?.injury?.returnOn>date||w.live?.medical?.out?.[p.id]||p.absence44?.returnOn>date||p.suspension44?.remaining>0;
  const healthy=camp?.ready??team.filter(p=>!limited(p,opener)).length;
  const own=g=>g.home===w.club||g.away===w.club;
  const next=w.schedule.slice(w.cursor).find(g=>own(g)&&!g.score);
  const last=w.schedule.filter(g=>own(g)&&g.score).slice(-3).reverse();
  const nav=(label,to,cls)=>btn(label,'nav',to,cls);
  const jump=(label,to)=>btn(label,'deskLink',to,'desk-jump40');
  const authority=()=>btn(t('管理层授权','Delegation'),'deskAuthority');
  const center=nav(t('比赛中心','Game Center'),'game');
  const manual=nav(t('亲自签约','Sign players'),'market');
  const rotation=btn(t('调整轮换','Set rotation'),'deskRotation');
  const warm=w.warmupView55?.jump;
  const calendar=btn(t('完整日历','Calendar'),'deskCalendar',warm?.date??next?.date??w.date);
  const phaseTo=({regular:'game',draft:'draft',contracts:'finance',playoffs:'playoffs',offseason:'draft',leagueVote:'inbox',complete:'history'})[w.phase]??'game';
  const phaseLabel=({regular:camp?t('常规赛 · 揭幕前','Preseason'):t('常规赛','Regular season'),draft:w.draftStage==='management'?t('选秀前夜','Draft eve'):t('选秀进行中','Draft'),contracts:t('新秀签约','Rookie contracts'),playoffs:t('季后赛','Playoffs'),offseason:t('休赛期','Offseason'),leagueVote:t('联盟表决','League vote'),complete:t('赛季归档','Season complete')})[w.phase]??w.phase;
  const salaries=team.filter(p=>Number.isFinite(p.salary)&&p.salary>0);
  const cash=x=>x>0?'$'+(x/1e6).toFixed(2)+'M':'—';
  const salaryLabel=salaries.length===team.length?t('球员薪资','Player salaries'):t('已知薪资','Known salaries');
  const identity='<section data-whole38 class="club40"><div class="crest40" aria-hidden="true">'+clubMark(w)+'</div><div>'+
    '<div class="meta40">'+esc(brand.code)+'　/　'+esc(w.date)+'　·　'+jump(phaseLabel,phaseTo)+'</div>'+
    '<h2 title="'+esc(brand.name)+'">'+esc(en?brand.name:brand.short)+' '+jump(club.w+' – '+club.l,'standings')+'</h2>'+
    '<div class="ledger40">'+jump(t('在册 ','Roster · ')+registered+t(' 人',''),'roster')+
    jump(salaryLabel+' '+cash(salaries.reduce((s,p)=>s+p.salary,0)),'finance')+jump(t('工资帽 ','Salary cap ')+cash(w.cap),'cap')+
    (delegation?btn(gm?t('总经理已授权','GM delegated'):t('手动管理','Manual control'),'deskAuthority','','desk-jump40'):'')+'</div></div></section>';
  const panel=(overline,title,text,links,kind)=>'<section data-whole38 class="panel40 '+kind+'"><h3>'+esc(overline)+'</h3><strong>'+esc(title)+'</strong><p>'+esc(text)+'</p><div class="actions40">'+links+'</div></section>';
  let task;
  if(w.league?.paused?.length){
    task=[t('需要你决定','Your decision'),t('模拟已暂停','Simulation paused'),t('进度已保存。处理球队提醒后继续。','Your progress is saved. Review the alert to continue.'),btn(t('处理提醒','Review alert'),'deskAlert','','btn')];
  }else if(w.live?.warmup55){
    task=[w.live.date,warmLabel59(w.live.summer55?'summer':'pre'),warmMatch59(w,w.live),nav(t('返回现场','Resume game'),'game','btn')];
  }else if(w.live?.exhibition){
    task=[w.live.date,t('全明星赛','All-Star Game'),t('东部对阵西部','East vs. West'),nav(t('返回现场','Resume game'),'game','btn')];
  }else if(w.phase==='draft'){
    const onClock=w.draftStage==='live',pick=w.pickOwners?.[w.draft?.length??0],you=onClock&&pick===w.club&&!gm;
    task=[t('选秀日 · ','Draft day · ')+(w.calendar?.draft??w.date),you?t('轮到你选择','You’re on the clock'):onClock?t('当前顺位 #','On the clock · #')+w.nextPick:t('准备选秀','Prepare for the draft'),
      onClock?t('第 '+w.nextPick+' 顺位 · '+clubDisplay(w,pick).nickname,'No. '+w.nextPick+' · '+clubDisplay(w,pick).name):
      t('先对比新秀，再亲自选人或委托总经理处理选秀和新秀合同。','Compare prospects, make your picks or have the GM draft and sign your rookies.'),
      nav(you?t('选择新秀','Make pick'):t('进入选秀室','Draft room'),'draft','btn')+(w.draftStage&&club.office?btn(t('委托选秀与签约','Delegate draft & contracts'),'delegate'):'')];
  }else if(camp?.match){
    task=[camp.next,camp.label,camp.numbers,btn(t('前往自由市场','Go to free agency'),'summerGo','','btn')];
  }else if(camp?.short){
    const automatic=gm&&w.lifecycle&&next;
    task=[t('揭幕战前 · ','Before tipoff · ')+opener+'　/　'+(short?t('缺 '+short+' 人',short+' short'):t('出赛人数不足','Short-handed')),
      short?registered+' / '+min+t(' 人在册',' on roster'):healthy+t(' / 8 人可出赛',' / 8 available'),
      automatic?t('推进时总经理会尝试补齐名单。至少 8 人能出赛才可开赛。','The GM will try to fill open spots as you advance. At least eight players must be available.'):
      t('请在自由市场补员。开赛时至少需要 '+min+' 人在册、8 人能出赛。','Sign free agents before opening night. You need '+min+' on the roster and eight available.'),
      automatic?btn(t('由总经理补员并模拟揭幕战','Let GM fill roster & sim opener'),'teamGame','','btn')+manual:
        nav(t('签约补员','Sign free agents'),'market','btn')+(camp.canDelegate?btn(t('委托补员','Delegate signings'),'fillRoster60'):delegation?authority():'')];
  }else if(summer?.target==='training'){
    task=[summer.title,t('训练营尚未安排','Training camp pending'),summer.note,
      btn(summer.action,'summerGo','','btn')+nav(t('准备揭幕战','Prepare for opener'),'game')];
  }else if(summer&&['leagueVote','contracts','offseason','complete'].includes(w.phase)){
    const titles={leagueVote:t('审议联盟议案','Review league proposals'),contracts:t('决定新秀合同','Review rookie deals'),
      offseason:w.options?.length?t('决定球队选项','Review team options'):t('准备选秀','Prepare for the draft'),
      complete:summer.target==='playoffs'?t('查看待公布奖项','Review awards'):t('进入休赛期','Start the offseason')};
    const start=w.phase==='complete'&&summer.target==='draft';
    task=[summer.title,titles[w.phase],summer.note,start?
      btn(t('进入下一季','Advance to next season'),'nextSeason','','btn'):btn(t('前往处理','Review now'),'summerGo','','btn')];
  }else if(w.phase==='regular'&&next){
    const live=w.live&&own(w.live),first=last.length===0;
    task=[live?t('比赛进行中','In progress'):t('赛前准备 · ','Game plan · ')+next.date,
      live?t('继续本场比赛','Resume game'):first?t('迎接揭幕战','Opening night'):t('下一场比赛','Game day'),
      live?t('回到比赛中心逐回合指挥，或直接模拟至终场。','Coach possession by possession or simulate to the final buzzer.'):
        (delegation?.coach?t('教练已获授权，可调整轮换与打法。','Your coach can adjust tactics and minutes.'):t('轮换由你负责，赛前检查首发与 240 分钟分配。','You control the rotation. Check the starters and allocate 240 minutes.')),
      btn(w.live&&!live?t('前往本队比赛','Go to team game'):live?t('模拟至终场','Sim to final'):first?t('模拟本队揭幕战','Sim opener'):t('模拟本队全场','Sim team game'),'teamGame','','btn')+center+
        (!warm&&w.canJumpAllStar?btn(t('跳入全明星赛','Jump In · All-Star Game')+' · '+w.starGame,'advance','jumpAllStar'):'')];
  }else{
    const [title,why,to]=({
      leagueVote:[t('理事会表决','League vote'),t('审议议案，代表球队投票。','Review the proposals and cast your vote.'),'inbox'],
      offseason:[t('休赛期','Offseason'),t('决定是否执行球队选项，再进入选秀。','Review team options before drafting.'),'draft'],
      contracts:[t('新秀合同','Rookie contracts'),gm?t('总经理已获授权，可处理新秀合同。','The GM can sign your rookies.'):t('选择签下新秀或保留签约权。','Sign your picks or retain their rights.'),'finance'],
      playoffs:[t('季后赛','Playoffs'),t('查看对阵图，安排下一场比赛。','Review the bracket and prepare for the next game.'),'playoffs'],
      complete:w.canContinue?[t('赛季落幕','Season complete'),t('查看奖项与休赛期选项。','Review awards and offseason options.'),'draft']:[t('赛季归档','Season archive'),t('暂无下一季数据。','No further seasons available.'),'history']
    })[w.phase]??[t('联盟赛程','League schedule'),t('本队暂无待赛，请继续推进联盟赛程。','Your schedule is clear. Advance the league.'),'game'];
    task=[t('下一步','Up next'),title,why,nav(t('继续','Continue'),to,'btn')];
  }
  let preview;
  if(w.phase==='draft'||w.phase==='contracts'){
    const picks=(w.pickOwners??[]).flatMap((id,i)=>id===w.club&&i>=w.draft.length?['#'+(i+1)]:[]);
    preview=w.phase==='draft'?[t('本队剩余签位','Picks remaining'),picks.slice(0,4).join(' · ')+(picks.length>4?' …':'')||t('暂无签位','No picks'),t('新秀签约 · ','Rookie signings · ')+(w.calendar?.sign??'—'),nav(t('查看球探报告','Scouting reports'),'draft')+calendar]:
      [t('常规赛揭幕 · ','Opening night · ')+(w.calendar?.open??'—'),registered+' / '+min+t(' 人在册',' on roster'),t('正式签下新秀后才计入名单。','Draft rights count only after the player signs.'),nav(t('球队阵容','Roster'),'roster')+calendar];
  }else if(summer&&['offseason','complete','leagueVote'].includes(w.phase)){
    preview=[t('休赛安排','Offseason agenda'),w.phase==='complete'?t('赛季回顾','Season review'):t('选秀日','Draft day')+' · '+(w.calendar?.draft??w.date),
      w.phase==='complete'?t('查看冠军、奖项与本赛季表现。','See the champions, award winners and season results.'):
        t('查看分配给本队的选秀权和合同承诺。','Review draft assets and contract commitments.'),
      w.phase==='complete'?nav(t('联盟历史','League history'),'history'):nav(t('本队合同','Contracts'),'finance')];
  }else if(warm&&!w.live&&!w.league?.paused?.length){
    preview=[warmLabel59(warm.kind)+' · '+warm.date,warmMatch59(w,warm),
      t('可从开球开始逐回合观看，赛果单独记录。','Follow from tipoff. Results are tracked separately.'),
      jumpButton59(warm)+warmMenu59()+calendar];
  }else if(next){
    const home=next.home===w.club,rival=clubDisplay(w,home?next.away:next.home);
    preview=[(w.live&&own(w.live)?t('当前对阵 · ','Matchup · '):t('本队赛程 · ','Team schedule · '))+next.date,
      clubDisplay(w,next.away).code+' @ '+clubDisplay(w,next.home).code,
      showcase59(w,next)||(home?t('主场迎战','Hosting '):t('客场挑战','Visiting '))+(en?rival.name:rival.short),rotation+calendar];
  }else{
    preview=[t('球队日程','Team calendar'),seasonLabel(w),t('本队暂无待赛场次。','No upcoming games scheduled.'),calendar+center];
  }
  const absent=team.filter(p=>limited(p,w.date)).length;
  const office='<div data-whole38 class="office40"><b>'+t('老板办公室','Owner’s office')+'</b>'+ 
    (delegation&&!(camp?.short&&!camp.canDelegate&&!gm&&!camp.match)?authority():'')+(absent?nav(t('伤病与缺席','Availability')+' · '+absent,'injuries'):'')+
    nav(t('管理简报','Briefing'),'briefing')+nav(t('联盟消息','Inbox'),'inbox')+
    nav(t('新开局与存档','New game & saves'),'universes')+'</div>';
  const recent=last.length?'<div data-whole38 class="results40"><b>'+t('近期赛果','Recent results')+'</b>'+last.map(g=>btn(g.away+' '+g.score[1]+' – '+g.score[0]+' '+g.home,'box',g.id)).join('')+'</div>':'';
  const change=receipt?.year===w.year&&receipt.club===w.club&&receipt.to===team.length&&last.length<=1&&
    Array.isArray(receipt.ids)&&receipt.ids.every(id=>team.some(p=>p.id===id))?
    '<div data-whole38 class="signed40" role="status"><b>'+t('总经理补员','GM additions')+' · '+esc(receipt.from)+' → '+team.length+'</b> '+receipt.ids.map(id=>player(w.players[id])).join(' · ')+'</div>':'';
  return '<div class="desk40'+(summer?' with-summer41':'')+'" data-raw>'+identity+offseasonTrail(summer,en)+'<div class="split40">'+panel(...task,'task40')+panel(...preview,'matchup40')+'</div>'+change+recent+office+sprint+'</div>';
}
const scoutNames={inside:'篮下终结',mid:'中距离',three:'三分',free:'罚球',pass:'传球',vision:'视野',perimeter:'外线防守',rim:'护框',help:'协防',board:'篮板',stamina:'体力',handle:'控球',
   drive:'突破',post:'背打',roll:'顺下',steal:'抢断',block:'封盖',rebound:'冲抢',speed:'速度',strength:'力量',agility:'敏捷',jump:'弹跳',height:'身高 cm',weight:'体重 kg',span:'臂展 cm'};
const scoutingStages={followup:'夏季复查',summer:'夏季初评',opening:'赛季初段',winter:'赛季中段',tournament:'春季赛事',review:'赛季复盘',workouts:'选秀前试训'};
const close65=()=>'<small data-raw>'+dual('本届选秀前已无复查窗口','No further visits before the draft')+'</small>';
const waitForScout=date=>'<button class="alt" disabled>下次可观察日期 '+esc(date)+'</button>';
function observationLog(s){
  if(!s.observation)return '';
  return '<h3>分阶段观察</h3>'+table(['日期','观察阶段','球探','总评估计','选秀前比赛与体测资料'],[...(s.history??[]),s].map(r=>{
    const o=r.observation,l=o?.line;
    const stats=l?Object.entries({pts:'PTS',reb:'REB',ast:'AST',blk:'BLK'}).filter(([k])=>Number.isFinite(l[k])).map(([k,tag])=>l[k]+' '+tag).join(' · '):'';
    const info=l?esc(({college:'大学',school:'高中',professional:'职业联赛'})[l.source]??'赛前资料')+' · '+esc(l.date)+(l.games?' · '+l.games+' GP':'')+(stats?' · 场均 '+stats:''):'暂无公开比赛数据';
    return tr([esc(r.date),esc(scoutingStages[o?.stage==='summer'&&r.date>=(s.year-1)+'-08-01'?'followup':o?.stage]??'—'),esc(r.scout),r.overall.join('–'),info+(o?.combine?' · 已有体测资料':'')]);
  }));
}
export function fieldNotes(s,repeat=false){
  const grid=(label,data)=>'<h3>'+label+'</h3><div class="scout-grid">'+Object.entries(data).map(([k,v])=>'<div><span>'+scoutNames[k]+'</span><b>'+v.join('–')+'</b></div>').join('')+'</div>';
  return '<div class="field-notes"><div class="eyebrow">'+s.year+' 届 · '+esc(s.scout)+' · '+esc(s.date)+' · 观察 '+s.visits+'/3</div><h2>'+esc(s.name)+' · 总评估计 '+s.overall.join('–')+'</h2>'+
    (repeat&&s.visits<3?s.closed65?close65():s.locked?waitForScout(s.locked):btn('继续观察','observeNext',s.id,'btn'):'')+
    (s.body65?'<p class="sub" data-raw>'+dual('体型依据','Measurements')+' · '+
      (s.measured?dual('联合试训裸足身高','Combine height without shoes'):s.size.height?dual('公开名单身高','Listed height'):dual('身高待核实','Height unavailable'))+
      (s.source?' · '+esc(s.source)+' '+esc(s.through):'')+(s.limited?' · '+dual('缺项待核实','Unverified fields omitted'):'')+'</p>':'')+
    observationLog(s)+grid('能力',s.skills)+grid('动作倾向 · 0–100',s.tendencies)+grid('体型与运动能力',{...s.size,...s.movement})+
    '<p class="sub" data-hint>'+(s.body65?'':s.limited?'身高或体重资料不全，含位置估算。':'体型为球探估计。')+'未核实的臂展不列出。倾向为相对偏好，不能直接当作出手占比。选秀前仍可能成长、改打其他位置或延后参选。</p>'+
    '</div>';
}
const sourceLabels80={modern:['现代新秀','Modern prospects'],return:['退役球员重生','Returning class'],mix:['传奇混合届','Legends mix']};
export function futureDialog80(w,advance){
  const t=dual;
  const options=[
    ['modern',t('75 名原创球员。长臂侧翼、持球射手、换防内线等多种类型，成长受训练和机会影响。','75 new prospects, from long two-way wings to shooting guards and switchable bigs. Development depends on training and minutes.')],
    ['return',t('随机抽取 60 位已退役球员，以选秀年龄、原有体测和入行潜力重新参选。','60 randomly drawn retirees return at their original draft age, with their entry measurements and potential.')],
    ['mix',t('随机加入 1–10 位获得过个人荣誉的退役球员，其余由现代新秀补足至 75 人。','1–10 decorated retirees join a modern pool of 75 prospects.')]
  ];
  return '<section data-raw class="class80"><div class="eyebrow">'+w.future80.year+' · DRAFT</div><h2>'+t('选择新秀来源','Choose your draft class')+'</h2>'+
    '<p>'+t('选择只对本届生效，确认后名单锁定。下届可以重新选择。','Choose once per year. Confirming locks this class for scouting.')+'</p>'+
    options.map(([mode,desc],i)=>'<button class="alt" data-action="confirmClass80" data-value="'+(advance?'next-':'scout-')+mode+'"><b>'+String.fromCharCode(65+i)+'　'+t(...sourceLabels80[mode])+'</b><span>'+desc+'</span></button>').join('')+
    '<p class="sub">'+t('重生池限有年龄和身高、体重依据的已退役球员。新生涯独立计分。赛历及工资规则沿用 2026 届模拟设定。','Only retirees with documented entry age, height and weight qualify. New careers score separately. The 2026 calendar and salary rules are carried forward.')+'</p></section>';
}
export function confirmClass80(mode){
  return '<section data-raw><h2>'+dual(...sourceLabels80[mode])+'</h2><p>'+dual('确认后本届不能重抽，已归档的球员与荣誉不变。','This class cannot be redrawn. Previous players and honors stay in the archive.')+'</p><div class="controls">'+
    btn(dual('返回选择','Back'),'classBack80')+btn(dual('确认本届','Confirm class'),'lockClass80',mode,'btn')+'</div></section>';
}
export function scoutingDesk(w){
  const d=w.draftDesk;
  if(w.phase==='leagueVote'&&w.ballot)return card(dual('联盟表决','League vote'),
    '<p data-raw>'+dual('本届名单已确定，先完成表决，再处理球队选项和选秀。','The class is locked. Vote before reviewing team options and the draft.')+'</p>'+
    btn(dual('审议议案','Review proposal'),'summerGo','','btn'));
  if(!d)return '';
  if(w.future80?.pending&&!['regular','playoffs','complete'].includes(w.phase))return '';
  if(w.future80?.pending&&['regular','playoffs','complete'].includes(w.phase))return card(d.year+dual(' 届 · 提前球探',' · Early scouting'),
    '<p data-raw>'+dual('确定下一届新秀来源后即可安排球探。也可以等到赛季结束再选。','Choose a class to begin scouting now, or decide at season end.')+'</p>'+
    (w.live?'':btn(dual('选择新秀来源','Choose draft class'),'chooseClass80','','btn')));
  if(!d.rows.length)return card('提前球探',empty('下一届资料尚未载入。'));
  const inactive=d.status==='inactive';
  const staff='<p>'+(d.taxYear?seasonLabel({year:d.taxYear})+' · ':'')+'计税工资 '+(d.unknown?'待核验':money(d.payroll))+'　'+
    (inactive?'当季未触发奢侈税 · 工资帽 '+money(d.reference):d.unverified?'税制待核验':'奢侈税线 '+(d.threshold?money(d.threshold):'未设'))+
    (!d.unknown&&(d.threshold||inactive)?(inactive?'　超帽幅度 ':'　超税线 ')+(100*(d.ratio??d.excess/d.threshold)).toFixed(2)+'%':'')+'　球探预算 <b>'+money(d.budget)+'</b>　已支出 '+money(d.paid)+'</p>'+
    '<p class="sub" data-hint>'+(d.effectiveRatio!=null?dual('上座收入与球迷支持会调整老板投入，再与超税线（无税时为工资帽）的比例共同决定球探预算。本届调整后的压力为 '+(100*d.effectiveRatio).toFixed(1)+'%，3% 起停签首席，8% 起只可签普通。升级只补差价。','Owner backing reflects ticket sales and fan support. It adjusts the tax or cap overage for scouting. Current pressure is '+(100*d.effectiveRatio).toFixed(1)+'%. Lead scouts require under 3%, senior scouts under 8%. Upgrades cost the difference.'):inactive?'本季不收奢侈税。球探预算按球队工资帽管理，超帽 3% 起停签首席，8% 起只可签普通。升级只补差价，不占球员工资帽。':'每届签约一名球探，升级只补差价。超出税线 3% 起停签首席，8% 起只可签普通。球探经费独立核算，不占球员工资帽。')+'</p>'+
    '<div class="scout-grid hires">'+d.choices.map(s=>'<div><strong>'+s.name+'</strong><b>'+money(s.salary)+'</b><small>初访能力区间约 ±'+s.error+' 分</small>'+
      (s.reason?'<button class="alt" disabled>'+(s.incomeLimited63?dual('主场收入限制了球探预算','Limited by home receipts'):esc(s.reason))+'</button>':btn((d.paid?'升级 ':'签约 ')+money(s.cost),'hireScout',s.id,'btn'))+'</div>').join('')+'</div>';
  const cols=['球员','暂定位置','总评估计','观察','球探报告'];
  const rows=d.rows.map((p,i)=>tr(['<span data-pool65="'+esc(p.id)+'" class="rank38">'+(i+1)+'</span>'+esc(p.name),esc(p.pos),p.report?.overall.join('–')??'—',(p.report?.visits??0)+' / 3',
    p.report?btn('查看报告','fieldReport',p.id)+(p.report.visits<3&&p.closed65?close65():p.report.visits<3&&p.locked?'<small> 下次可观察日期 '+esc(p.locked)+'</small>':''):
      p.closed65?close65():p.locked?waitForScout(p.locked):d.hire&&!d.unavailable?btn('派球探','observeNext',p.id):'<button class="alt" disabled>'+esc(d.unavailable||'先签球探')+'</button>']));
  return card(d.year+' 届 · 提前球探','<p class="sub class-date65" data-raw>'+dual('仅观察下一届未参选球员','Next class only')+(d.deadline65?' · '+dual('预计选秀日 ','Draft date ')+esc(d.deadline65):'')+' · '+dual('复查至少间隔 28 天，夏季复查从 8 月起开放。','Visits are at least 28 days apart. Summer follow-ups open in August.')+'</p>'+staff)+card(d.year+' 届 · 潜在参选名单 · '+rows.length+' 人',
    '<div class="controls"><label>查找球员 <input id="findRookie" type="search" placeholder="输入球员姓名"></label><label><input type="checkbox" id="onlySeen"> 只看已观察</label></div><div data-raw hidden id="currentMatches65"></div>'+
    (d.stage?'<p class="sub">'+scoutingStages[d.stage]+'</p><p class="sub" data-hint>每名新秀最多观察三次。复查须间隔至少 28 天并进入下一阶段。仅使用观察日已公开的资料，缺少比赛或体测样本时区间仍会较宽。</p>':
      '<p class="sub" data-hint>含上届延后参选球员。名单仍有变化，每人可观察三次。复查会缩小区间，仍可能误判。</p>')+'<small class="rankNote38" data-raw data-hint>'+dual('模拟预测榜 · 参考年龄潜力、已公开的赛场表现和球探关注度','Projected board · Age, pre-draft production and scouting buzz')+'</small><div id="earlyPool">'+table(cols,rows)+'</div>');
}
export function draft(w,scouting=null) {
  const managed=w.draftStage!=null,pre=w.draftStage==='management',onClock=w.pickOwners[w.draft.length],ownGM=w.teams[w.club].office?.delegation.gm;
  const steps=(onClock!==w.club||ownGM)?btn('下一顺位','draftForward','one')+
    (onClock!==w.club||!managed?btn('推进到本队顺位','draftForward','fast'):''):'';
  const controls=['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&w.phase==='draft'?'<div class="controls">'+
    (managed?(pre?btn('开启现场选秀','openDraft','','btn'):steps+(ownGM?btn('委托总经理完成选秀','draftForward','all'):'')+
      btn(w.draftPause===false?'启用报价暂停':'取消报价暂停','draftPause',w.draftPause===false?'yes':'no'))+btn('征询选秀报价','draftOffers'):
      btn(w.draftPause?'取消逐签暂停':'启用逐签暂停','draftPause',w.draftPause?'no':'yes')+steps)+
    btn('交易报价与筛选','nav','trade')+'</div>'+card('选秀顺序',table(['顺位','球队','球员',...(managed?['交易']:[])],
      w.pickOwners.map((owner,i)=>tr([i+1,team(owner),w.draft[i]?player(w.players[w.draft[i].id]):'—',
        ...(managed?[w.draft[i]?'—':btn('洽谈签位','draftTrade',i+1,'link')]:[])])))):'';
  const optionsPanel=w.phase==='offseason'?card('球队选项',
    '<p class="sub">执行选项会登记标示赛季的合同承诺。放弃后，球员的合同与自由球员权利在休赛期按规则处理。</p>'+
    (w.options??[]).map(o=>'<div class="listrow">'+player(w.players[o.id])+small(seasonLabel({year:o.year})+' · '+money(o.salary))+
      btn('执行','exerciseOption',o.id)+btn('放弃','declineOption',o.id)+'</div>').join('')+
    (!(w.options??[]).length?btn(['0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?'进入选秀前管理':'开始选秀','startDraft','','btn'):'')
  ):w.phase==='complete'&&w.canContinue?card('休赛期',w.awardCalendar&&Object.keys(w.awardCalendar.schedule)
    .some(k=>!Object.hasOwn(w.awardCalendar.published,k))?btn('查看待公布奖项','nav','playoffs','btn'):btn('进入下一季','nextSeason','','btn')):'';
  const qualifying=w.qualifying?.length?card('资质报价与匹配权','<p class="sub">提交将保留匹配合规外部报价单的权利。撤回此决定会改变球员进入市场时的受限资格。</p>'+
    w.qualifying.map(id=>'<div class="listrow">'+player(w.players[id])+
    small(w.players[id].qualifyingTender?.offer?'已提交':'待决定')+
    btn(w.players[id].qualifyingTender?.offer?'撤回资质报价':'提交资质报价','tender',id)+'</div>').join('')):'';
  const canPick=onClock===w.club&&!pre;
  const candidates=scouting?scouting.filters+table(['球员','位置',w.simulationRules>=10?dual('即战力估计（区间）','Current OVR (range)'):'球探区间','观察次数','选秀决定'],
    scouting.rows.map(p=>{const s=w.office?.reports[p.id];return tr([player(p),p.pos,scoutBand(w,s,p.grade),(s?.visits??0)+' / 3',
      (canPick?btn('选择','pick',p.id):'')+btn(scouting.ids.includes(p.id)?'移除榜单':'加入榜单','boardToggle',p.id)+
      btn(w.market?.watch?.includes(p.id)?'取消关注':'关注','watchProspect',p.id)]);}), 'pinned-names')+
    (!scouting.rows.length?empty('没有符合筛选条件的候选人。'):''):prospectsTable(w,canPick);
  const origin=w.entryClass80;
  const source=origin&&['offseason','draft','contracts'].includes(w.phase)?'<p class="sub" data-raw>'+origin.year+' · '+dual(...sourceLabels80[origin.mode])+' · '+dual('重生 '+origin.returning+' 人，生成 '+origin.generated+' 人。生成球员的体测为模拟值。','Returning '+origin.returning+' · Generated '+origin.generated+'. Measurements for generated prospects are simulated.')+'</p>':'';
  return head('选秀与球探',w.phase!=='draft'?'提前评估新秀，已结束的选秀请查看联盟历史。':(w.year??2003)+' 年选秀大会 · 两轮 '+w.pickOwners.length+' 个顺位。球探初评是选秀前模型估计。',w.phase!=='draft')+source+optionsPanel+qualifying+
  (w.phase==='draft'?'<section class="card actioncard"><div class="bar"><div><div class="eyebrow">'+(pre?'选秀前管理':'当前顺位')+'</div><h2>'+team(onClock)+' · 第 '+w.nextPick+' 顺位</h2></div>'+
    tag(pre?'可先洽谈交易':canPick&&!ownGM?'等待老板决定':'管理层决定')+'</div>'+(managed?controls:'')+candidates+'</section>':'')+
  (w.phase==='draft'?(scouting?.room??''):'')+scoutingDesk(w)+(managed?'':controls)+(['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?card('休赛期日程',[
    [w.calendar?.draft,'乐透结果与选秀','draft'],[w.calendar?.sign,'报价与匹配','market'],
    [w.calendar?.sign,'合同决定与薪资审阅','finance'],[w.calendar?.open,'阵容确认与揭幕战','game']
  ].filter(([date])=>date).map(([date,label,page])=>'<div class="listrow">'+esc(date)+go(label,page)+'</div>').join('')):'');
}
export function trade(w,rival) {
  const picks=id=>w.pickOwners.flatMap((owner,i)=>owner===id && i>=29 && i>=w.draft.length?[i+1]:[]);
  const choose=(arr,side)=>arr.map(n=>'<label class="listrow"><input type="checkbox" name="'+side+'" value="'+n+'">2003 次轮 · 第 '+n+' 顺位</label>').join('')||empty('没有可交易的次轮签。');
  return head('选秀权交易','限本届尚未使用的次轮签。对方管理层将按顺位、偏好和竞争关系评估报价。',true)+(w.phase!=='draft'?card('交易窗口关闭',empty('本届选秀已经结束。')) :
    '<div class="controls"><label>交易对手<select id="tradeTeam">'+options(teamOptions(w).filter(([id])=>id!==w.club),rival)+'</select></label></div><div class="twocol">'+
    card('本队送出',choose(picks(w.club),'give'))+card(team(rival)+'送出',choose(picks(rival),'receive'))+'</div><div class="controls">'+btn('审阅报价','reviewTrade','','btn')+'</div>')+
    card('谈判记录',w.events.filter(e=>e.text.includes('回报不足')||e.text.startsWith('双方同意交易')).reverse().map(e=>list(e.date,e.text,'模拟谈判')).join('')||empty('尚无报价记录。'));
}
export function rosterPage(w,id,comparison={}) {
  const rows=roster(w,id);
  const {kind='skills',sort,ascending=false}=comparison;
  const en=isEnglish();
  const fields=[['overall',dual('能力值','Overall')],['age',dual('年龄','Age')],['salary',dual('合同','Contract')]];
  const [key,label]=fields.find(([k])=>k===sort)??fields[0];
  const value=p=>key==='age'?(p.ageRange?(p.ageRange[0]+p.ageRange[1])/2:p.age):
    key==='salary'?p.salary:(p.overallBasis?.exact??p.currentOverall);
  rows.sort((a,b)=>{
    const x=value(a),y=value(b);
    const missing=Number(Number.isFinite(y))-Number(Number.isFinite(x));
    return missing||(Number.isFinite(x)&&x!==y?(ascending?x-y:y-x):a.name.localeCompare(b.name));
  });
  const metric=p=>{
    const n=value(p);
    if(!Number.isFinite(n))return '—';
    const title=key==='salary'?money(n):key==='age'?ageText(p,en,true):n.toFixed(2);
    const text=key==='salary'?payout54(n,en):key==='age'?ageText(p,en):Math.round(n);
    return '<strong class="rank-value56" title="'+esc(title)+'">'+esc(text)+'</strong>';
  };
  const header=(key==='salary'?dual('本季年薪','Salary'):label)+(ascending?' ↑':' ↓');
  const controls='<div class="controls roster-filters"><label>球队<select id="rosterTeam">'+options(teamOptions(w),id)+'</select></label>'+
    '<label data-raw>'+dual('排序','Sort by')+'<select id="rosterSort">'+options(fields,key)+'</select></label>'+
    btn(ascending?'升序':'降序','rosterOrder')+
    (w.roleCatalog?'<label data-raw>'+dual('查看','Show')+'<select id="rosterKind">'+options([['skills',dual('能力细项','Ratings')],['behavior',dual('球员倾向','Tendencies')],['effective',dual('预计场上行为','Projected tendencies')]],kind)+'</select></label>':'')+'</div>';
  if(w.roleCatalog)return compareRoster(w,id,rows,kind,controls,header,metric);
  return head('球队阵容','名单随本时间线的交易、签约及裁员更新。点击球员姓名查看技术档案与历史依据。',true)+controls+
  card(teamBadge(w,id)+' · '+rows.length+' 名球员',table(['球员',header,'位置','终结','三分','传球','护框','篮板','登记状态'],rows.map(p=>tr([player(p),metric(p),tag(p.pos),p.skills.inside,p.skills.three,p.skills.pass,p.skills.rim,p.skills.board,(p.health?.injury?.returnOn>w.date?(unavailableUntil(w,p)?'伤停至 '+esc(p.health.injury.returnOn):'带伤可出场'):status[p.status])]))));
}
export const skillNames={inside:'篮下终结',mid:'中距离',three:'三分',free:'罚球',pass:'传球',handle:'持球',
  vision:'进攻视野',offenseIQ:'进攻智商',composure:'临场冷静',usage:'进攻威胁',perimeter:'外线防守',
  rim:'护框',help:'协防',defenseIQ:'防守智商',concentration:'防守专注',board:'篮板',stamina:'体能'};
const abilityRatings=p=>({...p.skills,...p.mental});
export function conditioningRows(p){
  if(!Number.isFinite(p.health?.durability))return [];
  return [['抗伤耐久（基准 1.00）',p.health.durability.toFixed(2)],
    ['赛后负荷恢复（每天）',(p.health.recovery*100).toFixed(1)+'%']];
}
export const roleNames={scorer:'第一得分点',secondScorer:'第二得分点',playmaker:'主组织',secondary:'第二组织点',
  spotUp:'定点射手',highPost:'高位策应',rimRunner:'顺下终结者',post:'低位得分手',organizer:'低失误组织者',
  cutter:'无球切入',threeAndD:'3&D',rimProtector:'护筐者',perimeterStopper:'外线领防',switcher:'换防者',rebounder:'篮板手'};
const tendencyNames={handle:'组织持球',pass:'传球',drive:'突破',mid:'中投',three:'三分',post:'背打',
  roll:'顺下',pickRoll:'发起挡拆',offBall:'无球移动',shoot:'出手意愿',rebound:'争抢篮板',
  steal:'抢断尝试',block:'封盖尝试',foul:'犯规倾向',aggression:'防守压迫',highPost:'高位策应',switch:'换防',organize:'稳健组织'};

// Group the existing columns by key. Keep both the source order and the original
// cells so changing groups cannot recalculate a rating or change the row order.
export function rosterGroups(kind,narrow){
  const classic=kind==='classic',skills=kind==='skills';
  const keys=classic?['pos','inside','three','pass','rim','board','status']:
    ['pos','off','def',...Object.keys(skills?skillNames:tendencyNames)];
  const base=narrow?[]:keys.slice(0,classic?1:3);
  const groups=[];
  function group(zh,en,...fields){
    const indices=[0,1,...[...base,...fields].map(k=>keys.indexOf(k)+2)];
    groups.push({title:dual(zh,en),indices});
  }
  if(narrow){
    group('位置','Positions','pos');
    if(!classic)group('职责','Roles','off','def');
  }
  if(classic){
    group('进攻','Offense','inside','three','pass');
    group('防守','Defense','rim','board');
    group('登记状态','Status','status');
  }else if(skills){
    if(narrow){
      group('得分','Scoring','inside','mid','usage');
      group('投射','Shooting','three','free');
      group('组织','Playmaking','pass','handle','vision');
      group('进攻意识','Offense IQ','offenseIQ','composure');
      group('防守','Defense','perimeter','rim','help');
      group('防守意识','Defense IQ','defenseIQ','concentration');
    }else{
      group('投射与得分','Scoring','inside','mid','three','free','usage');
      group('组织与决策','Playmaking','pass','handle','vision','offenseIQ','composure');
      group('防守','Defense','perimeter','rim','help','defenseIQ','concentration');
    }
    group('篮板与体能','Boards & stamina','board','stamina');
  }else if(narrow){
    group('组织','Playmaking','handle','pass','organize');
    group('投射','Shooting','mid','three','shoot');
    group('内线','Post play','drive','post','highPost');
    group('挡拆与无球','Off ball','roll','pickRoll','offBall');
    group('防守','Defense','aggression','switch','foul');
    group('篮板与抢断','Boards & steals','rebound','steal','block');
  }else{
    group('投射与突破','Scoring','drive','mid','three','shoot');
    group('组织与策应','Playmaking','handle','pass','organize','highPost');
    group('挡拆与无球','Off ball','post','roll','pickRoll','offBall');
    group('防守','Defense','aggression','switch','foul');
    group('篮板与抢断','Boards & steals','rebound','steal','block');
  }
  if(!narrow)groups.push({title:dual('完整表','All columns'),indices:null});
  return groups;
}

export function bindRosterGroups(main,state,narrow){
  const grid=main.querySelector('.tablewrap'),table=grid.querySelector('table');
  const kind=main.querySelector('#rosterKind')?.value??'classic';
  const groups=rosterGroups(kind,narrow);
  const key=(narrow?'narrow':'wide')+(kind==='effective'?'behavior':kind);
  const tools=document.createElement('div');
  tools.className='roster-groups';
  tools.setAttribute('role','group');
  tools.setAttribute('aria-label',dual('阵容分组阅读','Roster column groups'));
  tools.dataset.raw='';
  grid.dataset.local39='';
  grid.classList.add('roster-grid');
  grid.style.setProperty('--roster-rows',table.rows.length);
  grid.dataset.sort=state.sort;
  grid.tabIndex=0;
  grid.setAttribute('aria-label',dual('球队阵容','Roster'));
  if(narrow){
    const count=table.tBodies[0].rows.length;
    table.tHead.rows[0].cells[0].textContent=dual('球员 · '+count+' 人','Players · '+count);
  }
  // Only four-character stat labels may balance into two pairs in the full table.
  for(const cell of table.tHead.rows[0].cells){
    if(!isEnglish()&&cell.cellIndex>=5&&cell.textContent.length===4)cell.dataset.pair='';
  }
  grid.closest('.card').querySelector('.panelhead').append(tools);
  const step=(id,caption,label)=>'<button type="button" class="alt" data-step="'+id+'" aria-label="'+label+'">'+caption+'</button>';
  tools.innerHTML=narrow?
    step(-1,'←',dual('上一组数据列','Previous columns'))+
    '<select aria-label="'+dual('查看数据列','Show columns')+'">'+
      options(groups.map(({title},i)=>[i,(i+1)+'/'+groups.length+' · '+title]))+'</select>'+
    step(1,'→',dual('下一组数据列','Next columns')):
    groups.map(({title},i)=>'<button type="button" class="alt" data-group="'+i+'">'+title+'</button>').join('');
  const buttons=tools.querySelectorAll('button'),picker=tools.querySelector('select');
  function showGroup(index){
    const group=groups[index];
    if(!group)return;
    state[key]=index;
    grid.classList.toggle('roster-all',!group.indices);
    for(const row of table.rows){
      for(const cell of row.cells)cell.hidden=!!group.indices&&!group.indices.includes(cell.cellIndex);
    }
    grid.scrollLeft=0;
    if(narrow){
      picker.selectedIndex=index;
      buttons[0].disabled=index===0;
      buttons[1].disabled=index===groups.length-1;
    }else buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  }
  showGroup(state[key]??0);
  if(!narrow){
    buttons.forEach((b,i)=>b.addEventListener('click',()=>showGroup(i)));
    return;
  }
  picker.addEventListener('change',()=>showGroup(picker.selectedIndex));
  for(const b of buttons){
    const advance=()=>showGroup(state[key]+Number(b.dataset.step));
    b.addEventListener('click',advance);
    // After a swipe Chrome can omit the next synthesized click. Handle a tap
    // on release and suppress its compatibility click, leaving mouse/keys alone.
    b.addEventListener('touchend',e=>{
      const touch=e.changedTouches[0];
      if(!e.cancelable||e.touches.length||!touch||document.elementFromPoint(touch.clientX,touch.clientY)!==b)return;
      e.preventDefault();
      if(!b.disabled)advance();
    },{passive:false});
  }
  // Keep vertical scrolling and pinch zoom native. A horizontal swipe changes
  // exactly one group and must never open the player under the starting finger.
  let start=null,swiped=false;
  grid.addEventListener('pointerdown',e=>{
    swiped=false;
    start=e.isPrimary&&e.pointerType!=='mouse'?e:null;
  });
  grid.addEventListener('pointercancel',()=>{start=null;});
  grid.addEventListener('pointerup',e=>{
    if(!start||start.pointerId!==e.pointerId)return;
    const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY;
    start=null;
    if(Math.abs(dx)<35||Math.abs(dx)<Math.abs(dy)*1.5)return;
    swiped=true;
    showGroup(state[key]+(dx<0?1:-1));
  });
  grid.addEventListener('click',e=>{
    if(swiped&&e.detail){e.preventDefault();e.stopPropagation();}
    swiped=false;
  },true);
}

function compareRoster(w,id,rows,kind,controls,header,metric){
  const catalog=kind==='skills'?skillNames:tendencyNames;
  const cols=Object.entries(catalog);
  const roles=list=>(list??[]).map(r=>'<span class="roster-role">'+esc(roleNames[r]??r)+'</span>').join('');
  const source=p=>kind==='skills'?abilityRatings(p):kind==='effective'?p.gameBehavior?.effective:p.behavior;
  return head('球队阵容',dual('首位为登记位置。兼任位置参考球员档案、体型和技术特点，实际位置随战术和换人变化。倾向是相对权重。高位策应基于背打倾向，换防和稳健组织的初始权重分别为 10 和 12。','The primary position comes first. Other roles reflect documented experience, size and skills. Game assignments depend on the rotation. Tendencies are weights. High-post play is based on post usage. Switching and safe passing start at 10 and 12.'),true)+controls+card(teamBadge(w,id),
    table(['球员',header,dual('可打位置','Positions'),'进攻职责','防守职责',...cols.map(([,n])=>n)],rows.map(p=>tr([player(p),metric(p),esc([p.pos,...(p.secondaryPositions??[])].join('/')),
      roles(p.responsibilities?.off),roles(p.responsibilities?.def),
      ...cols.map(([k])=>source(p)?.[k]==null?'—':Math.round(source(p)[k]*(kind==='skills'?1:100)))]))));
}
// Position numbers describe live execution, not a new permanent overall.
const fitNotes53={
  PG:['持球组织','Ball handling and playmaking'],SG:['投射与无球跑动','Shooting and off-ball movement'],
  SF:['攻防衔接','Two-way versatility'],PF:['掩护、篮板与协防','Screening, rebounding and help'],
  C:['篮板与护框','Rebounding and rim protection']
};
const fitName53={handle:'Ball handling',pass:'Passing',shoot:'Shot attempts',three:'3PT',offBall:'Off-ball',pickRoll:'Pick-and-roll',roll:'Rolls',post:'Post-ups',rebound:'Rebounding',block:'Blocks',perimeter:'Perimeter D',rim:'Rim protection',board:'Rebounding',help:'Help D',mid:'Mid-range',inside:'Finishing',vision:'Vision',usage:'Scoring threat'};
const signed53=n=>(n>0?'+':'')+Number(n.toFixed(1));
function changes53(keys,actual,base,unit){
  const scale=unit==='behavior'?100:1;
  return keys.map(k=>[k,+((actual[k]-base[k])*scale).toFixed(1)])
    .filter(([,v])=>Number.isFinite(v)&&v!==0)
    .sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,3)
    .map(([k,v])=>dual((unit==='behavior'?tendencyNames:skillNames)[k]??k,fitName53[k]??k)+' '+signed53(v)).join(' · ')||dual('不变','Unchanged');
}
function fitPreview53(p,slot,behavior=p?.gameBehavior?.effective??p?.behavior){
  const fit=courtFit(p,slot,behavior);
  if(!fit)return null;
  const detail=fitNotes53[slot];
  const focus=slot==='PG'?['handle','pass','shoot']:slot==='SG'?['three','offBall','shoot']:Object.keys(fit.behavior);
  const movement=changes53(focus,fit.behavior,behavior,'behavior');
  const execution=changes53(Object.keys(fit.skills),fit.skills,p.skills,'skills');
  const delta=Number(fit.delta.toFixed(1));
  return {slot,delta,execution,movement,detail:dual(...detail)};
}
function rotationFit53(p,slot){
  const info=fitPreview53(p,slot);
  if(!info)return '';
  const {delta,detail,movement,execution}=info;
  const hint=p.name+' · '+p.pos+' → '+slot+' · '+detail+dual('。 ','. ')+dual('主要倾向（百分制）','Tendencies (0–100)')+' '+movement+
    ' / '+dual('临场能力','In-game skills')+' '+execution+dual('。 ','. ')+dual('按实际场上位置生效，不改变档案总评或潜力。','Applies only in this slot. Base OVR and potential stay unchanged.');
  return '<span class="fit53" data-raw><span data-hint-anchor="slotFit53" class="'+(delta<0?'cost':delta>0?'gain':'even')+'">'+
    (delta?signed53(delta):'±0')+'</span><span data-hint="slotFit53">'+esc(hint)+'</span></span>';
}
function fitMatrix53(p,behavior,slot){
  const rows=courtSlots.map(key=>fitPreview53(p,key,behavior)).filter(Boolean);
  if(!rows.length)return '';
  return '<details class="slot-matrix53" data-raw><summary>'+dual('五个位置的适配与倾向','Position fit and tendencies')+
    '</summary><p class="sub">'+dual('以登记位置为基准，修正只在对应位置生效。表中列出主要变化，倾向按百分制表示。','Compared with the registered position. Changes apply only while playing each slot. The table shows key shifts, with tendencies on a 0–100 scale.')+
    '</p>'+table([dual('场上位置','Position'),dual('位置修正','Fit'),dual('主要能力变化','Skill shifts'),dual('主要倾向变化','Tendency shifts')],rows.map(r=>tr([
      r.slot+(r.slot===slot?dual(' · 当前',' · Now'):''),r.slot===p.pos?dual('登记位置','Natural'):r.delta?signed53(r.delta):'±0',esc(r.execution),esc(r.movement)])))+'</details>';
}
function effectiveProfile(w,p){
  const g=w.live?.instructions?.[p.id]??p.gameBehavior;
  if(!g)return '';
  const changes=[...(p.tacticalProfile?.abilityChanges??[]),...(p.tacticalProfile?.changes??[])].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,12);
  const duties=p.responsibilities??{off:[],def:[]};
  const side=w.live?.five.findIndex(ids=>ids.includes(p.id))??-1;
  const slot=side<0?null:['PG','SG','SF','PF','C'][w.live.five[side].indexOf(p.id)];
  const liveFit=w.franchise53===1&&slot?courtFit(p,slot,g.effective):null;
  const source=p.estimate?.kind??(p.prior?'priorNBA':'role');
  return '<h3>'+dual('场上职责','On-court roles')+'</h3><p>登记 '+esc(p.pos)+' · 场上 '+esc(slot??'—')+' · '+esc([...duties.off,...duties.def].map(r=>roleNames[r]??r).join(' / '))+'</p>'+
    '<p class="sub" data-hint>'+dual('估计依据 ','Source · ')+esc(({priorNBA:dual('开档前 NBA 表现','NBA results before the first season'),
      amateur:dual('选秀前比赛','Pre-draft performance'),role:dual('位置与角色','Position and role')})[source]??source)+
    ' · '+(p.prior||p.estimate?.fields?.length?dual('有历史或试训样本','Includes game or workout data'):dual('主要参考同位置球员，估计不确定性较高','Based mainly on positional averages, with greater uncertainty'))+'</p>'+
    (w.franchise53===1?fitMatrix53(p,g.effective,slot):'')+
    table(['行为','基线','预计场上行为'],Object.entries(liveFit?.behavior??g.effective).map(([k,v])=>tr([tendencyNames[k]??esc(k),p.behavior[k]==null?'—':Math.round(p.behavior[k]*100),Math.round(v*100)])))+
    (g.instructions.length?table(['指令','配合意愿','磨合'],g.instructions.map(x=>tr([esc(x.goal),Math.round(x.willingness*100)+'%',Math.round(x.progress*100)+'%']))):'')+
    (changes.length?table(['日期','变化','原因'],changes.map(c=>tr([c.date,esc((tendencyNames[c.key]??skillNames[c.key]??c.key)+' '+c.delta),esc(c.reason)]))):'');
}
export {findDirectoryPlayers};
const courtSlots=['PG','SG','SF','PF','C'];
export const playerPositions=p=>[...new Set([p.pos,...(p.secondaryPositions??[])])].filter(pos=>courtSlots.includes(pos)).join(' / ');
// Archive metadata and active-player imagery share a stable historical ID.
function portrait63(p){
  return p.photo??(Object.hasOwn(eraPortraits63,p.id)?eraPortraits63[p.id]:
    Object.hasOwn(portraits,p.id)?portraits[p.id]:null);
}
function portraitCredit(p,detail=false){
  const item=portrait63(p);
  if(!item)return '';
  const link=(u,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+esc(title)+'</a>';
  const caption=item.card?dual('球员卡','Trading card'):dual('资料照','Photo');
  const author=item.credit==='Steve Lipofsky Basketballphoto.com'?link('https://www.basketballphoto.com/NBA_Basketball_Photographs.htm',item.credit):esc(item.credit);
  const source=item.source?.startsWith('https://commons.wikimedia.org/')?dual(' · 维基共享资源',' · Wikimedia Commons'):'';
  return '<small class="photo-credit">'+link(item.source,caption+source)+
    ' · '+author+' · '+(item.terms?link(item.terms,item.license):esc(item.license))+
    (detail?'':dual(' · 局部显示',' · cropped display'))+'</small>';
}
function playerAvatar(p,slot='',primary=false){
  const item=portrait63(p);
  const local=!item?.photo&&Object.hasOwn(portraits,p.id);
  const src=local?'./portraits/'+p.id+'.jpg':item?.photo?'./'+item.photo:p.portrait;
  const names=p.name.trim().replace(/\s+(?:jr\.?|sr\.?|ii|iii|iv|v)$/i,'').split(/\s+/)
    .map(word=>word.match(/\p{L}/u)?.[0]).filter(Boolean);
  const initials=(names.length>1?names[0]+names.at(-1):names[0]??'—').toUpperCase();
  const focus=local?'data-face="'+esc(p.id)+'" ':item?.photo?'data-era63="'+esc(p.id)+'" ':'';
  const body='<span class="avatar-initials">'+esc(initials)+'</span>'+
    (src?'<img '+focus+'src="'+esc(src)+'" alt="" '+(slot||primary?'loading="eager" fetchpriority="high"':'loading="lazy" fetchpriority="low"')+' decoding="async">':'');
  // Search results, contracts and lists already sit inside buttons.
  if(!slot||!src||!item)return '<span class="player-avatar" aria-hidden="true">'+body+'</span>';
  const target='portrait63-'+esc(slot);
  const label=dual('放大查看 ','Enlarge ')+esc(p.name);
  return '<button type="button" class="player-avatar" title="'+label+'" aria-label="'+label+'" popovertarget="'+target+'">'+body+'</button>'+
    '<figure class="portrait63" popover="auto" id="'+target+'" data-raw>'+
    '<img src="'+esc(src)+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">'+
    '<figcaption><b>'+esc(p.name)+'</b>'+portraitCredit(p,true)+'</figcaption>'+
    '<button type="button" popovertarget="'+target+'" popovertargetaction="hide" aria-label="'+dual('关闭','Close')+'">×</button></figure>';
}

function directoryScope(w,state,english){
  const tr=(en,zh)=>english?en:zh;
  const phases=[['regular',tr('Regular season','常规赛')],['playoffs',tr('Playoffs','季后赛')],['finals',tr('NBA Finals','总决赛')]];
  const person=directoryPlayer(w.players,state.player);
  const phase=phases.some(([key])=>key===state.phase)?state.phase:'regular';
  const retired=person?.status==='retired';
  const archive=retired||w.historyStart79?comparisonLedger(w,state.player).rows.filter(r=>r.historical):[];
  const archivedRows=person?.historical58?[]:state.data?.rows??[];
  const archiveYears=archive.filter(r=>r.season.gp||r.post.gp).map(r=>r.year);
  // A later opening contains league seasons from before the player debuted.
  // Offer real years only when this player has a recorded appearance.
  const simulated=person?.historical58?[]:[w.year??2003,...(w.history??[]).filter(h=>!h.history79).map(h=>h.year)];
  const years=[...new Set([...simulated,...archiveYears])].sort((a,b)=>b-a);
  const allYears=(state.year??'all')==='all';
  const selectedYear=state.year==='current'?(w.year??2003):Number(state.year);
  const summaries=filter=>{
    const regular=filter==='regular',key=regular?'season':filter==='finals'?'finals':'post';
    const early=archive.filter(r=>r[key]?.gp>0).map(r=>({
      year:r.year,teams:regular?r.teams:[r.postTeam],stats:r[key],coverage:'historical'
    }));
    const later=person?.historical58?[]:playerSeasonRows(w,state.player,filter,archivedRows).filter(row=>!row.stint&&!archiveYears.includes(row.year));
    return [...later,...early].sort((a,b)=>b.year-a.year);
  };
  return {tr,phases,phase,archivedRows,years,allYears,selectedYear,summaries,archiveYears};
}
export function directoryHeat(w,state,english=false,scope=directoryScope(w,state,english),totals=null){
  const {tr,phases,phase,archivedRows,years,allYears,selectedYear,summaries}=scope;
  const chartPhase=state.chartPhase??phase;
  const chartYear=state.chartYear??(allYears?'all':String(selectedYear));
  const includeYear=y=>chartYear==='all'||Number(chartYear)===y;
  const seasonName=chartYear==='all'?tr('Career','生涯'):seasonLabel({year:Number(chartYear)});
  const chartFilters='<div class="controls heat-filters">'+(scope.archiveYears?.length&&chartYear==='all'?'<small>'+tr('Save only','仅存档')+'</small>':'')+
    phases.map(([key,label])=>
      '<button type="button" data-action="heatPhase" aria-pressed="'+(chartPhase===key)+'" class="'+(chartPhase===key?'btn':'alt')+'" data-value="'+key+'">'+label+'</button>').join('')+
    '<label><select aria-label="'+tr('Shot chart season','热区年份')+'" id="heatYear">'+options([['all',tr('Career','生涯')],...years.map(y=>[String(y),seasonLabel({year:y})])],chartYear)+'</select></label></div>';
  if(chartYear!=='all'&&Number(chartYear)<(w.historyStart79??2003))return '<section class="card pd-heat" id="heatPanel">'+chartFilters+'<p class="empty">'+
    tr('Shot locations were not recorded for this historical season.','该历史赛季没有投篮落点记录。')+'</p></section>';
  const error=state.data?.error?'<p class="note">'+tr('Archive lookup unavailable. ','比赛档案读取失败。')+
    esc(state.data.error)+' '+btn(tr('Retry','重试'),'retryDirectoryArchive','')+'</p>':'';
  return state.data&&!state.data.error?shotChart(archivedRows.filter(r=>inCompetition(r,chartPhase)&&includeYear(r.year)),english,state.data.shotBenchmarks,
    seasonName+' · '+phases.find(([key])=>key===chartPhase)[1],
    (totals&&phase===chartPhase?totals:summaries(chartPhase)).filter(r=>r.coverage!=='historical'&&includeYear(r.year)).reduce((n,r)=>n+(r.stats.fga??0),0),chartFilters,true):
    '<section class="card pd-heat">'+(error||'<p class="sub" role="status">'+tr('Loading shot chart…','正在读取投篮热区…')+'</p>')+'</section>';
}

function fanLink70(w,p,en){
  const entry=w.fans70?.players?.[p.id];
  return entry?' <span data-raw>'+btn((en?'Fans · ':'球迷 · ')+entry.count.toLocaleString('en-US'),'fans70','voices:'+p.id,'link')+'</span>':'';
}
export function fanZone70(w,key='',en=false){
  const t=(cn,us)=>en?us:cn,number=n=>n.toLocaleString('en-US');
  const [mode='players',focus='',offset='0']=key.split(':');
  const {players,teams}=w.fans70;
  const active=Object.keys(players).filter(id=>w.players[id]?.status==='active')
    .sort((a,b)=>players[b].count-players[a].count||a.localeCompare(b));
  const id=players[focus]&&w.players[focus]?focus:active.find(i=>w.players[i].team===w.club)??active[0];
  const tabs=[['players',t('球员人气','Players')],['teams',t('球队人气','Teams')],['local',t('本地支持','Local support')],['voices',t('球迷看台','Fan mail')]];
  const tab=tabs.some(x=>x[0]===mode)?mode:'players';
  const nav=tabs.map(([k,label])=>btn(label,'fans70',k+':'+(id??''),tab===k?'btn':'alt')).join('');
  const title='<section class="fans70" data-raw><h2>'+t('人气专栏','Fan center')+'</h2><div class="controls">'+nav+'</div>';
  const note='<details><summary>'+t('人气与投票怎么算？','How do fans and votes work?')+'</summary><p>'+
    t('球迷数为本宇宙估算。历季出场、表现、打法、性格和荣誉积累人气，旧赛季影响逐年减弱。球迷可以支持多人，球队人气综合全队关注和本地支持。全明星首发按当季表现与累计人气计算，再计本地加成和玩家投票。替补由教练按表现选出。伤病只影响出赛。','Simulated following reflects playing time, production, style, personality and honors. Older seasons fade. Fans can follow multiple players. Team popularity blends roster reach with local support. All-Star starter votes use production, following, local support and your ballot. Coaches pick reserves on performance. Injuries affect availability only.')+'</p></details></section>';
  if(tab==='voices'&&id){
    const p=w.players[id],r=players[id],s=w.season?.[id],gp=s?.gp??0;
    const hurt=p.health?.injury?.returnOn>w.date;
    const cheer=hurt?t('小心养伤，等你健康归队！','Take your time. We want you back healthy!'):
      gp?t('第 '+gp+' 场了，接下来也要健康打完！','Through '+gp+' games. Stay healthy down the stretch!'):t('期待再看到你上场。','Hope to see you on court again.');
    const posts=[[t('祝福','Support'),cheer]];
    if(gp){
      const skills=[[s.pts,t('分',' PTS')],[s.ast*2.7,t('助攻',' AST'),s.ast],[(s.orb+s.drb)*1.95,t('篮板',' REB'),s.orb+s.drb],[s.blk*9,t('盖帽',' BLK'),s.blk],[s.stl*10,t('抢断',' STL'),s.stl]].sort((a,b)=>b[0]-a[0]);
      const best=skills[0],fact=((best[2]??best[0])/gp).toFixed(1)+best[1];
      if(best[0]>0)posts.push([t('夸赞','Praise'),t('场均 '+fact+'，这些贡献我们都看在眼里。',fact+' per game. We see the work you put in.')]);
      if(s.tov/gp>=2.5)posts.push([t('批评','Criticism'),t('场均 '+(s.tov/gp).toFixed(1)+' 次失误，关键传球再稳一点吧。',(s.tov/gp).toFixed(1)+' turnovers a game. Take better care of the ball.')]);
      else if(s.threeAtt>=30&&s.threes/s.threeAtt<.33)posts.push([t('批评','Criticism'),t('三分 '+s.threeAtt+' 投 '+s.threes+' 中，可以多等一拍找空位。',s.threes+' of '+s.threeAtt+' from deep. Wait for a better look.')]);
      else if(s.fta>=20&&s.ftm/s.fta<.7)posts.push([t('批评','Criticism'),t('罚丢 '+(s.fta-s.ftm)+' 球，罚球还得练。',(s.fta-s.ftm)+' missed free throws. Work on those foul shots.')]);
    }
    return title+'<header>'+playerAvatar(p)+'<div>'+btn(p.name,'directoryPlayer',id,'name')+'<b>'+number(r.count)+t(' 名球迷',' fans')+'</b><small>'+t('本季新增','New this season')+' +'+number(r.growth)+'</small></div></header>'+
      '<small>'+t('根据本季表现生成的模拟留言','Simulated reactions to this season')+'</small>'+
      posts.map(([tag,text])=>'<p class="voice70"><b>'+tag+'</b>'+esc(text)+'</p>').join('')+note;
  }
  const isPlayer=tab==='players',local=tab==='local',metric=local?'support':'index';
  const list=isPlayer?active:Object.keys(teams).sort((a,b)=>(teams[b][metric]??-1)-(teams[a][metric]??-1)||a.localeCompare(b));
  const total=Math.ceil(list.length/8)||1,page=Math.min(total-1,Math.max(0,Number(offset)||0));
  const rows=list.slice(page*8,page*8+8).map((k,i)=>{
    const p=w.players[k],r=isPlayer?players[k]:teams[k],name=isPlayer?
      playerAvatar(p)+btn(p.name,'fans70','voices:'+k,'name'):teamBadge(w,k);
    const value=isPlayer?number(r.count):r[metric]==null?'—':r[metric].toFixed(1);
    const sub=isPlayer?p.team:local?(r.local>=0?'+':'')+r.local.toFixed(1)+'%':t('本地 ','Local ')+(r.support?.toFixed(1)??'—');
    return '<div class="fanrow70'+((isPlayer?k===id:k===w.club)?' own70':'')+'"><small>'+(page*8+i+1)+'</small><span>'+name+'</span><small>'+esc(sub)+'</small><b>'+value+'</b></div>';
  }).join('');
  const turn=n=>btn(n<page?'‹':'›','fans70',tab+':'+(id??'')+':'+n);
  return title+'<p class="sub">'+(isPlayer?t('模拟球迷数 · 点击球员查看留言','Estimated fans · Select a player for reactions'):local?t('投票加成 / 本地支持度','Vote boost / Local support'):t('本地支持度 / 球队人气指数','Local support / Team popularity'))+'</p>'+rows+
    '<footer>'+(page?turn(page-1):'')+(page+1)+' / '+total+(page+1<total?turn(page+1):'')+'</footer>'+note;
}
export function playerDirectory(w,state,english=false,milestones='',archives=false){
  const tr=(en,zh)=>english?en:zh;
  const p=directoryPlayer(w.players,state.player);
  const found=p?[]:state.query?findDirectoryPlayers(w.players,state.query):Object.values(w.players).filter(row=>w.club&&row.team===w.club&&row.status==='active');
  const form='<form id="playerDirectoryForm" class="controls player-search">'+
    '<label><input aria-label="'+tr('Search players','搜索球员')+'" type="search" name="query" maxlength="100" value="'+esc(state.query)+'" placeholder="'+tr('Active or retired · name','搜现役或退役球员，如乔丹')+'" required></label>'+
    '<button class="btn">'+tr('Search','搜索')+'</button></form>';
  const resultList='<div class="player-results">'+found.slice(0,24).map(row=>
    '<button type="button" class="player-result" data-action="directoryPlayer" data-value="'+esc(row.id)+'">'+
    playerAvatar(row)+'<span><strong>'+esc(row.name)+'</strong><small>'+esc([playerPositions(row),row.history79?tr('Historical player','历史球员'):row.status==='retired'?tr('Retired','已退役'):row.team?w.teams[row.team]?.name??row.team:null].filter(Boolean).join(' · '))+'</small></span></button>').join('')+'</div>';
  const lead='<div class="page-head pd-title"><h1 class="page-title">'+tr('Player Directory','球员专栏')+'</h1>'+form+
    (w.fans70?btn(tr('Fan center','人气专栏'),'fans70','players:'+(p?.id??''),'alt'):'')+go(tr('League milestones','全联盟表现里程碑'),'milestone-leaders')+'</div>';
  if(!p)return lead+'<section class="card">'+(state.query?(found.length?resultList+(found.length>24?
    '<p class="sub">'+tr('Enter a longer name to narrow the results.','输入更完整的名字缩小范围。')+'</p>':''):
    '<p class="empty">'+tr('No matching players.','没有找到匹配的球员。')+'</p>'):
    '<h3>'+tr('Your roster','本队球员')+'</h3>'+resultList)+'</section>';
  const scope=directoryScope(w,state,english);
  const {phases,phase,years,allYears,selectedYear,summaries}=scope;
  const tab=state.careerTab62??'overview';
  const archive=archives&&w.players[p.id]?btn(tr('Career archive','生涯档案'),'careerArchive',p.id,'alt'):'';
  const tabs='<div class="directory-tabs81" data-raw>'+careerTabs81(tab,english)+archive+'</div>';
  const header='<div class="card pd-player">'+playerAvatar(p,"directory")+(p.status==='retired'?'<span class="retired58">'+(p.history79?tr('Historical player','历史球员'):tr('Retired','已退役'))+'</span>':gradeBadge(w,p))+'<div><h2>'+esc(p.name)+'</h2><p class="sub">'+
    esc([playerPositions(p),p.historical58?[...new Set(p.rows.flatMap(([y,ids])=>ids.map(id=>codeAt(id,y))))].join(' / '):p.team?findTeam(p.team,w.year):null].filter(Boolean).join(' · '))+fanLink70(w,p,english)+
    (p.drive80?' · '+tr('Desire to play ','继续出战意愿 ')+p.drive80.desire+'/100'+
       ({leaning:tr(' · Leaning toward retirement',' · 倾向赛季后退役'),considering:tr(' · Considering retirement',' · 考虑退役'),announced:tr(' · Retirement announced',' · 已宣布退役计划'),review:tr(' · Season-end review',' · 季末评估')}[p.drive80.status]??'')+
       (p.drive80.through&&p.drive80.status!=='playing'?tr(' · Contract through ',' · 合同含选项至 ')+p.drive80.through+'–'+String(p.drive80.through+1).slice(-2):''):'')+'</p>'+portraitCredit(p)+'</div>'+
    '<div class="toolbar">'+trophyButton62(p.id,english,esc)+(p.historical58?btn(tr('Compare','加入对比'),'comparePlayer',p.id):btn(tr('Player profile','球员资料'),'player',p.id)+
    btn(tr('Compare','加入对比'),'comparePlayer',p.id)+btn(tr('Game log','球员比赛日志'),'playerLog',p.id)+
    btn(milestones?tr('Back to player','返回球员专栏'):tr('Milestones','定制里程碑'),'directoryCustomize',p.id))+'</div></div>';
  if(milestones)return lead+header+milestones;
  const top=lead+'<div class="pd38 directory81">'+header+tabs;
  if(tab==='stats'||tab==='honors')return top+careerPage62(w,{
    player:p,tab,phase:state.careerPhase62,finals:state.careerPhase62==='finals'?summaries('finals'):[],
    waiting:!p.historical58&&!state.data,error:!p.historical58&&state.data?.error
  },english,esc)+'</div>';
  const totals=summaries(phase);
  const seasonRows=totals.filter(row=>allYears||row.year===selectedYear);
  function findTeam(code,year){
    const teams=w.history?.find(row=>row.year===year)?.teams;
    return (teams?Object.values(teams).find(row=>row.id===code)?.name:null)??w.teams[code]?.name??code;
  };
  const clubList=r=>r.teams.length?r.teams.map(code=>code?esc(findTeam(code,r.year)):'—').join(' / '):'—';
  function codeAt(code,year){return historicalClub79(w.history?.find(h=>h.year===year),code)?.code??code;}
  const columns=[0,1,4,5,6,7,8,9,11,15,17,18,19];
  const labels=['MIN','PTS','REB','AST','STL','BLK','TOV','PF','FG%','3P%','FT%','eFG%','TS%'];
  const cells=s=>{
    const line=statCells(s,true,{preserveMissing:true});
    return columns.map(i=>line[i]);
  };
  const seasons=seasonRows.map(row=>{
    const clubs=phase==='regular'?Object.keys(w.history?.find(h=>h.year===row.year)?.appearances?.[p.id]?.teams??
      (row.year===w.year?w.lifecycle?.season?.appearances?.[p.id]?.teams:null)??{}):[];
    const teams=row.coverage==='season'&&clubs.length?clubs:row.teams;
    const label=seasonLabel(row),scope=teams.map(id=>codeAt(id,row.year)).join(' / ')||'—';
    const coverage=row.coverage==='historical'?tr('Historical record','历史实录'):row.coverage==='season'?tr('Season ledger · team archive incomplete','赛季账本 · 球队档案不全'):'';
    return {title:label,scope,description:[clubList({...row,teams}),coverage].filter(Boolean).join(' · '),
      tone:row.coverage==='historical'?'historical':'',data:[row.stats.gp,...cells(row.stats)]};
  });
  if(allYears&&seasonRows.length>1){
    const sum=Object.fromEntries(Object.keys(seasonRows[0].stats).map(k=>[k,seasonRows.every(r=>Number.isFinite(r.stats[k]))?
      seasonRows.reduce((a,r)=>a+r.stats[k],0):null]));
    seasons.push({title:tr('Career','生涯'),scope:tr('Per game','场均'),tone:'all',description:tr('All recorded seasons','有记录的赛季'),data:[sum.gp,...cells(sum)]});
  }
  const prior=p.prior;
  const add=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)?a+b:null;
  const priorYear=p.priorYear79??Number.parseInt(p.priorSeason??'2002',10);
  if(allYears&&phase==='regular'&&prior?.g>0&&!seasonRows.some(row=>row.year===priorYear))seasons.push({
    title:esc(p.priorSeason??seasonLabel({year:priorYear})),scope:tr('NBA ref.','实录参考'),tone:'prior',
    description:tr('Real NBA season, excluded from the simulation.','真实 NBA 开局参考，不纳入模拟生涯。'),
    data:[prior.g,...cells({gp:prior.g,sec:Number.isFinite(prior.mp)?prior.mp*60:null,pts:prior.pts,
      reb:prior.trb,ast:prior.ast,stl:prior.stl,blk:prior.blk,tov:prior.tov,pf:prior.pf,
      fgm:add(prior.x2p,prior.x3p),fga:add(prior.x2pa,prior.x3pa),threes:prior.x3p,threeAtt:prior.x3pa,ftm:prior.ft,fta:prior.fta})]});
  const names=english?['Games played','Minutes','Points','Rebounds','Assists','Steals','Blocks','Turnovers','Personal fouls','Field goal %','Three-point %','Free throw %','Effective field goal %','True shooting %']:
    ['出场','分钟','得分','篮板','助攻','抢断','盖帽','失误','犯规','投篮命中率','三分命中率','罚球命中率','有效命中率','真实命中率'];
  const statsTable=seasons.length?'<div class="pd-sheet" tabindex="0" role="region" aria-label="'+tr('Season statistics','历季数据')+'"><table class="pd-years"><thead><tr><th scope="col">'+tr('Season','赛季')+
    '</th><th scope="col">'+tr('Team','球队')+'</th>'+['GP',...labels].map((s,i)=>'<th scope="col" title="'+names[i]+'">'+s+'</th>').join('')+
    '</tr></thead><tbody>'+seasons.map(row=>'<tr class="'+row.tone+'" title="'+esc(row.description)+'"><th scope="row">'+row.title+'</th><td>'+esc(row.scope)+'</td>'+
      row.data.map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':
    '<p class="empty">'+(phase==='finals'&&!p.historical58&&!state.data?tr('Loading Finals games…','正在读取总决赛记录…'):tr('No appearances on record for this selection.','所选时段暂无出场记录。'))+'</p>';
  const statsFilters='<div class="pd-tools"><h3>'+tr('Per game','场均数据')+'</h3><div class="controls"><select aria-label="'+tr('Competition','赛事')+'" id="playerDirectoryPhase">'+
    options(phases,phase)+'</select>'+
    '<select aria-label="'+tr('Season','赛季')+'" id="playerDirectoryYear">'+options([['all',tr('Career','生涯')],...(p.historical58?[]:[['current',tr('Current season','当前赛季')]]),
      ...years.map(year=>[String(year),seasonLabel({year})])],state.year??'all')+'</select></div></div>';
  if(p.historical58){
    const coverage=phase!=='regular'?tr(' Playoff and Finals records begin in 1949–50.','季后赛和总决赛仅统计 1949–50 起有记录的比赛。'):'';
    const note=p.history79?tr('Historical totals through the selected draft. No archived shot locations.','选秀前已完结赛季的真实统计。未收录真实投篮落点。'):tr('BAA / NBA records through 2002–03. No shot locations. Missing stats are shown as — and excluded from comparisons.',
      'BAA / NBA 实录截至 2002–03 赛季。无投篮落点记录。缺失数据以 — 表示，不参与比较。');
    return top+'<div class="pd-body archive58"><section class="card pd-stats">'+statsFilters+
      statsTable+'<p class="sub" data-raw>'+note+coverage+'</p></section></div></div>';
  }
  const chart=directoryHeat(w,state,english,scope,totals);
  return top+'<div class="pd-body"><section class="card pd-stats">'+statsFilters+
    statsTable+'</section>'+chart+'</div></div>';
}

function rating(name,value,help=false){
  return '<div class="rating"><span'+(help?' data-hint-anchor="touch"':'')+'>'+esc(name)+'</span><div class="track" aria-hidden="true"><i style="width:'+value+
    '%"></i></div><b>'+value+'</b></div>';
}

export const scoutingBreakdown=data=>detailedScouting(data,{esc,table,tr,t:(zh,en)=>isEnglish()?en:zh});
export function profilePositions(w,p,rows=[]){
  const phases={regular:{},playoffs:{}};
  for(const game of rows)if(game.year===w.year&&game.status==='played'&&Object.hasOwn(phases,game.phase)){
    const tally=phases[game.phase];
    for(const [slot,sec] of Object.entries(game.positions??{}))if(courtSlots.includes(slot)&&Number.isFinite(sec)&&sec>0)tally[slot]=(tally[slot]??0)+sec;
  }
  const recorded=w.lifecycle?.season?.positions?.[p.id];
  if(recorded&&Object.keys(recorded).length)phases.regular=recorded;
  return Object.entries(phases).map(([phase,positions])=>{
    const entries=Object.entries(positions).filter(([slot,sec])=>courtSlots.includes(slot)&&Number.isFinite(sec)&&sec>0).sort((a,b)=>b[1]-a[1]);
    const total=entries.reduce((sum,[,sec])=>sum+sec,0);
    if(!total)return '';
    const title=phase==='regular'?dual('本季常规赛','Regular season'):dual('本季季后赛','Playoffs');
    return '<div class="pd-positions" data-raw><b>'+title+dual(' · 实际位置占比',' · minutes by position')+'</b>'+
      entries.map(([slot,sec])=>'<span>'+slot+' <strong>'+(100*sec/total).toFixed(1)+'%</strong> · '+(sec/60).toFixed(1)+dual(' 分钟',' min')+'</span>').join('')+'</div>';
  }).join('');
}
function careerContext(w,p){
  const evidence=p.careerEvidence;
  if(!evidence||!w.careerRules)return '';
  const line=w.office?.reports?.[p.id]?.projection;
  const years=evidence.seasons;
  const sample=dual('开档前 '+years+' 季','Prior NBA seasons · '+years);
  const peak=evidence.peakYear;
  const draft=evidence.pick==null?dual('顺位未核实','Draft slot unavailable'):
    dual('第 '+evidence.pick+' 顺位','Pick No. '+evidence.pick);
  const parts=[draft,evidence.entryAge!=null?dual(evidence.entryAge+' 岁进入 NBA','NBA debut at '+evidence.entryAge):'',
    peak?dual('代表赛季 ','Standout season ')+(peak-1)+'–'+String(peak).slice(-2):''];
  const range=line?.potential;
  const outlook=range?dual('预计可达总评 ','Projected peak OVR ')+range[0]+'–'+range[1]:'';
  return '<section class="career48" data-raw><h4>'+
    [dual('成长档案','Development profile'),sample,outlook].filter(Boolean).map(esc).join(' · ')+'</h4>'+
    '<p>'+parts.filter(Boolean).map(esc).join('　')+'</p><p class="sub" data-hint>'+dual(
    '区间按当前总评和球探预估的剩余成长空间计算，不保证未来不会下滑。开档实力主要看近三季的实际表现和上场时间。选秀经历在职业样本较少时影响更大。此后的轮换机会、专项训练、教练和健康会改变发展方向，球探预估也会更新。',
    'The range adds projected development to current OVR. Ratings can still decline. Opening ratings weigh production and minutes over the last three seasons. Draft history carries more weight for players with limited NBA experience. Playing time, skill work, coaching and health shape development. Projections can change.')+
    '</p></section>';
}
function seasonDevelopment(w,p){
  const archived=p.seasonRatings??seasonEndRatings(w.history,p);
  const grades=new Map(archived.map(r=>[r.year,r]));
  const logs=new Map((p.identityDevelopment?.seasons??[]).map(c=>[c.year,c]));
  const updates=new Map();
  for(const month of p.rating83?.months??[]){
    if(!updates.has(month.year))updates.set(month.year,[]);
    updates.get(month.year).push(month);
  }
  const years=[...new Set([...grades.keys(),...logs.keys(),...updates.keys()])].sort((a,b)=>b-a);
  if(!years.length)return {summary:dual('发展与训练','Development and training'),body:
    p.status==='active'&&Number.isFinite(p.currentOverall)?'<p class="sub" data-raw>'+dual('暂无季末记录。赛季结束后可在这里查看总评变化。','No season-end ratings yet. Check back after the season closes.')+'</p>':''};
  const signed=n=>(n>0?'+':'')+n;
  const delta=year=>{
    const current=grades.get(year),prior=grades.get(year-1);
    if(!current||!prior)return '';
    const diff=Number((current.overall-prior.overall).toFixed(2));
    return (diff>0?'+':'')+diff.toFixed(2);
  };
  const latest=years.find(year=>grades.has(year));
  const current=updates.get(w.year)?.at(-1);
  const summary=current&&!grades.has(w.year)?dual('最近评估 ','Latest review ')+current.month+' · '+current.start+' → '+current.end:
    latest!=null?seasonLabel({year:latest})+dual(' · 季末总评 ',' · Final OVR ')+grades.get(latest).overall.toFixed(2)+
      (delta(latest)?' ('+delta(latest)+')':''):years.length+dual(' 季发展记录',' seasons logged');
  const plans={balanced:dual('均衡','Balanced'),skills:dual('技术','Skills'),conditioning:dual('体能','Conditioning'),recovery:dual('恢复','Recovery'),
    motion:dual('传切','Motion'),isolation:dual('单打','Isolation'),inside:dual('进攻篮下','Attack the paint'),outside:dual('外线投射','Perimeter shooting'),
    paint:dual('保护禁区','Protect the paint'),pressure:dual('压迫防守','Pressure defense')};
  const notes=c=>{
    if(!c)return '—';
    const changes=Object.entries(c.skills??{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
      .map(([key,n])=>(skillNames[key]??key)+' '+signed(n));
    const habits=Object.entries(c.tendencies??{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]))
      .map(([key,n])=>(tendencyNames[key]??key)+' '+signed(n));
    const placement=Object.entries(c.positions??{}).sort((a,b)=>b[1]-a[1])
      .map(([slot,seconds])=>slot+' '+Math.round(seconds/60)+dual(' 分钟',' min')).join(' / ');
    const l=c.shotLearning,pos=c.position;
    const details=[
      [c.date,c.team].filter(Boolean).join(' · '),
      [[dual('训练','Training'),c.training],[dual('组织','Creation'),c.coaching],[dual('进攻','Offense'),c.attack],[dual('防守','Defense'),c.defense]]
        .filter(([,value])=>value).map(([label,value])=>label+' '+(plans[value]??value)).join(' · '),
      placement,
      pos?pos.from+' → '+pos.to+' · '+pos.seasons+dual(' 季',' seasons')+' · '+pos.minutes+dual(' 分钟',' min'):'',
      changes.join(' · '),
      habits.length?dual('倾向','Tendencies')+' · '+habits.join(' · '):'',
      l?dual('每36分钟 ','Per 36 min · ')+l.shots36+' FGA / '+l.assists36+' AST · '+dual('稳定性经验 ','Consistency ')+signed(l.stabilityGain):''
    ].filter(Boolean);
    return '<details class="year-gains52"><summary><span class="offseason-label52" aria-hidden="true">'+dual('休赛期 · ','Offseason · ')+'</span>'+esc(changes.slice(0,2).join(' · ')||dual('训练与战术','Training and tactics'))+
      '</summary>'+details.map(item=>'<p>'+esc(item)+'</p>').join('')+'</details>';
  };
  const lines=years.map(year=>{
    const c=logs.get(year),grade=grades.get(year);
    // Use consecutive archive snapshots only. The following offseason's
    // development log is independent and may exist without either snapshot.
    const play=c?c.games+dual(' 场',' GP')+' · '+c.minutes+dual(' 分钟',' min')+' · '+dual('伤缺 '+c.missed+' 场','Missed '+c.missed):'—';
    const months=updates.get(year);
    const season=months?.length?'<details class="year-gains52" data-raw><summary>'+esc(dual('赛季中 · ','In season · ')+
      signed(Math.round(months.reduce((n,row)=>n+row.delta,0)*100)/100))+'</summary>'+
      months.slice().reverse().map(row=>{
        const sample=dual('样本 ','Sample ')+row.games+dual(' 场 · ',' GP · ')+row.minutes+dual(' 分钟 · ',' min · ')+row.ppg+dual(' 分 · TS ',' PPG · TS ')+row.ts+'%';
        const changes=Object.entries(row.skills).sort(([,a],[,b])=>Math.abs(b)-Math.abs(a))
          .map(([key,n])=>(isEnglish()?translate(skillNames[key]??key):skillNames[key]??key)+' '+signed(n)).join(' · ');
        return '<p><strong>'+esc(row.month+' · '+row.start+' → '+row.end)+'</strong> · '+esc(sample)+'<br>'+esc(changes)+'</p>';
      }).join('')+'</details>':'';
    return tr([seasonLabel({year}),grade?grade.overall.toFixed(2):'—',delta(year)||'—',grade?.discipline??'—',esc(play),season+(c?notes(c):season?'':'—')]);
  });
  const body='<h3>'+dual('赛季发展记录','Season-by-season development')+'</h3><p class="sub" data-hint data-raw>'+
    dual('季末总评按相邻两年比较。展开末列可查看最近的赛季中评估，以及休赛期训练和打法变化。',
      'Final OVR changes compare consecutive seasons. Expand the last column for recent in-season reviews and offseason development.')+
    '</p>'+table([dual('赛季','Season'),dual('季末总评','Final OVR'),dual('总评变化','OVR change'),dual('季末自律','Discipline'),dual('比赛经历','Playing time'),dual('变化明细','Rating changes')],lines,'development52');
  return {summary,body};
}
export function profileProgress(w,p){
  const recovered=p.practiceRecovery;
  const catchUp=recovered?'<h4>旧赛季训练补记</h4><p class="sub">'+esc(recovered.asOf)+' · '+
    recovered.years.map(y=>esc(y.year)+' 年 '+esc(y.minutes)+' 分钟').join(' / ')+' · 稳定性经验 +'+esc(recovered.stability)+
    Object.entries(recovered.deltas).map(([k,v])=>' · '+esc(skillNames[k]??k)+' +'+esc(v)).join('')+
    '。按已归档的比赛估算一次，保留原战绩。</p>':'';
  const workouts=w.simulationRules>=13&&p.practice?.year===w.year&&p.practice.log?.length?practiceLog(p):'';
  const history=seasonDevelopment(w,p);
  const progress=profileFold(esc,'progress',dual('赛季能力变化','Ratings history'),history.summary,
    history.body+workouts+careerContext(w,p)+catchUp);
  const roles={...roleNames,shooter:'无球射手',creator:'持球创造',post:'低位进攻',screen:'掩护与顺下',spacing:'空间投手'};
  const legacy=p.behavior&&!w.roleCatalog?'<h3>行为倾向</h3>'+
    (p.tacticalRole?'<p class="sub">当前战术角色 · '+esc(roles[p.tacticalRole]??p.tacticalRole)+'</p>':'')+
    table(['行为','权重（0–100）'],Object.entries(p.behavior).map(([key,n])=>tr([esc(tendencyNames[key]??key),Math.round(n*100)]))):'';
  const tendencies=w.roleCatalog?effectiveProfile(w,p):legacy;
  const tactics=profileFold(esc,'tactics',dual('战术指令与行为','Tactics and tendencies'),
    dual('打法倾向与场上职责','Playing style and roles'),tendencies+playerStyle(w,p));
  return progress+tactics;
}
export function profile(w,p,deferProgress=false) {
  const s=p.prior;
  const plan=w.retirement?.plans?.[p.id];
  const careerEnded=p.status==='retired'||plan?.status==='announced'&&
    (plan.endSeason<w.year||plan.endSeason===w.year&&w.phase==='complete');
  const ratings=abilityRatings(p);
  const honors=playerHonors62(w,p.id);
  const track=careerLedger(w,p.id,true);
  const physical=p.shooting?.tools?.basis;
  const evidence=physical?'<h4>运动能力依据</h4>'+Object.entries({speed:'速度',agility:'敏捷',strength:'力量',jump:'弹跳'}).map(([key,label])=>{
    const b=physical[key];
    const test={sprint:'3/4 场冲刺',agility:'禁区折返',bench:dual('83.9 kg 卧推','83.9 kg bench press'),vertical:'最大弹跳'};
    const desc=b.kind==='test'?test[b.field]+' '+(b.field==='vertical'?physicalUnit(b.value):b.value+(b.field==='bench'?' 次':' 秒')):
      b.kind==='report'?'同期评价推估 · '+({exceptional:'突出',quick:'优秀',notable:'较强'}[b.trait]):'按当前体型、年龄和技术估算';
    return '<p class="sub">'+label+' · '+esc(desc)+(b.source&&/^https:\/\//.test(b.source)?' · <a target="_blank" rel="noopener noreferrer" href="'+esc(b.source)+'">资料</a>':'')+'</p>';
  }).join(''):'';
  const current=profileFold(esc,'ratings',dual('当前能力与体型','Ratings and measurements'),
    dual('技术、身体与总评权重','Skills, physicals and OVR weights'),
    '<h3>'+(['0.9.15','0.9.16','0.9.17'].includes(w.engine)&&['prospect','rights','held','developing'].includes(p.status)?'当前能力 · 球探估计':['0.9.15','0.9.16','0.9.17'].includes(w.engine)?'当前模拟能力':'当前能力 · 模型估计')+'</h3>'+
  '<div class="profile-skills52">'+Object.entries(skillNames).map(([key,label])=>[label,ratings[key]])
    .filter(([,value])=>Number.isFinite(value)).map(([label,value])=>rating(label,value)).join('')+
  (p.shooting?rating('投篮创造',p.shooting.shotCreation)+rating('投篮稳定性',p.shooting.shotStability,true):'')+'</div>'+
  (p.shooting?
    (p.shooting.tools?'<p class="sub" data-hint="touch">创造影响持球摆脱和低位出手。稳定性影响单场手感波动和受压时的动作质量，疲劳与对位会改变效果。</p>'+
      '<h3>对抗与终结</h3><div class="profile-skills52">'+Object.entries({speed:'速度',agility:'敏捷',strength:'力量',jump:'弹跳',dribbleSpeed:'带球速度',layup:'突破上篮',drivingDunk:'突破扣篮',standingDunk:'原地扣篮',postControl:'低位控制',close:'近距离投篮',touch:'手感',drawFoul:'制造犯规',shotIQ:'投篮意识',insideDefense:'内线防守'})
      .map(([key,label])=>rating(label,p.shooting.tools[key])).join('')+
      '</div><p class="sub" data-hint>'+(p.shooting.tools.listed?'体型基于生涯登记资料和模拟变化。':p.shooting.tools.sizeKnown?'使用当前身高和体重。':'缺失的身高或体重按位置估计。')+'速度、敏捷、力量、弹跳有 '+p.shooting.tools.measured.length+' / 4 项参考体测，其余为估算。扣篮分项参与篮下判定，不代表扣篮统计。</p>'+evidence:
    '<p class="sub" data-hint="touch">投篮创造影响低位要球和自主出手受压时的质量。稳定性越高，每场手感对命中概率的波动越小。</p>'):'')+
  (p.simBody?'<p class="sub">本宇宙当前体型 · '+physicalUnit(p.simBody.height??p.simBody.listedHeight)+' / '+physicalUnit(p.simBody.weight,'weight')+'</p>':'')+
  (conditioningRows(p).length?table(['<span data-hint-anchor="conditioning">身体能力</span>','当前模拟值'],conditioningRows(p).map(row=>tr(row)))+
    '<p class="sub" data-hint="conditioning">体能决定场内疲劳的累积速度。抗伤耐久越高，相同暴露下越不容易受伤。恢复率是每天消退的剩余负荷比例，伤停仍按预计复出日执行。</p>':'')+gradeDetails(p));
  const work=p.offseasonWork;
  const discipline=profileFold(esc,'discipline',dual('自律与休赛期','Discipline and offseason'),
    dual('自律 ','Discipline ')+p.discipline+(work?.ratingAfter!=null?' · '+work.year+'　'+work.rating+' → '+work.ratingAfter:''),
    developmentCard(p));
  const resume=profileFold(esc,'career',dual('往季表现与荣誉','Career stats and honors'),
    track.rows.length+dual(' 季',' seasons')+' · '+honors.length+dual(' 项荣誉',' honors'),
    honorTimeline62(honors,isEnglish(),esc,p.id)+recordBook(track)+'<h3>历史依据</h3><p class="sub">'+
  (s?(p.priorSeason??'2002–03')+' 常规赛 · '+s.g+' 场 / '+s.pts+' 分 / '+s.ast+' 助攻 / '+s.trb+' 篮板。资料来源为 Sumitro Datta 赛季统计。':
    (p.draftYear??2003)+' 年真实球员 · '+esc(p.school??'学校未收录')+'。')+'</p>');
  return '<div class="directory-heading">'+playerAvatar(p,'',true)+gradeBadge(w,p)+'<div><div class="eyebrow">球员档案</div><h2>'+
    esc(p.name)+'</h2>'+tag(playerPositions(p))+' &nbsp; '+esc(team(p.team)??'未签约')+' · '+status[p.status]+fanLink70(w,p,isEnglish())+portraitCredit(p)+'</div></div><div data-player-positions>'+profilePositions(w,p)+'</div>'+
  '<p class="sub">年龄 '+esc(ageText(p,isEnglish()))+(p.health?' · 近期负荷 '+p.health.load+' / 145'+
    (!careerEnded&&p.health.injury?.returnOn>w.date?' · '+(unavailableUntil(w,p)?'预计复出 ':'带伤出场，预计恢复 ')+esc(p.health.injury.returnOn)+(p.health.injury.openingEstimate?'（开局伤情的模拟估计）':''):''):'')+'</p>'+
  (p.relationship?'<p class="sub">态度估计 · 信任 '+({low:'较低',steady:'平稳',high:'较高'}[p.relationship.trust])+
    ' · 满意度 '+({low:'较低',steady:'平稳',high:'较高'}[p.relationship.satisfaction])+
    (p.relationship.request==='trade'?' · 请求探索交易':p.relationship.request==='role'?' · 要求调整角色':'')+'</p>':'')+
  otherAbsenceNote44(w,p)+playerAverages(w,p)+current+discipline+
  '<div data-scouting-profile></div>'+(deferProgress?'':profileProgress(w,p))+resume;
}
const payout54=(n,en)=>n==null?'—':en?(n>=1e6?'$'+(n/1e6).toFixed(2)+'M':'$'+Math.round(n/1000)+'K'):
  (n/10000).toLocaleString('zh-CN',{maximumFractionDigits:1})+'万';
function source54(p,en){
  if(!p.contract)return p.salary==null?(en?'Unverified':'待核验'):(en?'Historical salary · Bender':'历史年薪 · Bender');
  const label=p.contract.kind;
  if(p.contract.mode55==='tenDay')return (en?'10-day':'十天合同')+' · '+p.contract.until55;
  if(p.contract.mode55==='twoWay')return en?'Two-way':'双向合同';
  if(!en)return label??'模拟签约';
  return ({'原队续约':'Re-signed','工资帽空间':'Cap space','中产特例':'Mid-level exception','开局合同':'Opening contract',
    '底薪特例':'Minimum exception','首轮新秀特例':'Rookie scale','次轮新秀特例':'Second-round exception','新秀底薪':'Rookie minimum'})[label]??'Signed';
}
function salaryCell54(cell,en){
  if(!cell)return '<td class="no-pay54">—</td>';
  const tag=cell.option==='team'?dual('球队选项','Team option'):cell.option==='player'?dual('球员选项','Player option'):
    cell.exercised?dual('已执行','Exercised'):cell.declined?dual('未执行','Declined'):'';
  const note=tag?'<small>'+tag+'</small>':'';
  if(cell.free)return '<td><span class="free54 '+cell.free+'">'+cell.free+'</span>'+note+'</td>';
  const amount=Number.isFinite(cell.amount)?money(cell.amount):dual('待核验','Unverified');
  const title=[amount,tag,cell.estimated?dual('估算','Estimated'):'',
    cell.guaranteed!=null?dual('保障 ','Guaranteed ')+money(cell.guaranteed):''].filter(Boolean).join(' · ');
  return '<td title="'+esc(title)+'" aria-label="'+esc(title)+'"><span>'+(cell.estimated?'≈':'')+
    (cell.amount!=null?payout54(cell.amount,en):dual('待核验','Unverified'))+'</span>'+note+'</td>';
}
function contractNext60(w){
  const plan=offseasonPlan(w,isEnglish()),camp=plan?.camp;
  if(!camp)return '';
  const market=dual('前往自由市场','Go to free agency');
  const buttons=plan.paused?btn(plan.action,'summerGo','','btn'):
    camp.short||camp.match?btn(camp.next,'summerGo','','btn')+
      (camp.canDelegate?btn(dual('委托补员','Delegate signings'),'fillRoster60'):''):
      plan.target==='training'?btn(plan.action,'summerGo','','btn')+btn(camp.next,'nav','game'):
      btn(camp.next,'nav','game','btn')+(plan.optional?btn(market,'summerGo'):'');
  return '<div class="opening60" data-whole38 data-raw><div><b>'+camp.summary+'</b><small>'+camp.numbers+'</small></div>'+
    buttons+'</div>';
}
function salaryMatrix54(w){
  const en=isEnglish(),first=w.year??2003,own=roster(w),grid=w.finance?.contracts54??{};
  const terms=p=>grid[p.id]??{[first]:{amount:p.salary}};
  const rate=p=>terms(p)[first]?.amount;
  const twCount=own.filter(p=>p.contract?.mode55==='twoWay').length;
  const committed=p=>p.contract?.mode55!=='twoWay'&&!terms(p)[first]?.option&&!terms(p)[first]?.free;
  const total=own.reduce((sum,p)=>sum+(committed(p)?rate(p)??0:0),0);
  const missing=own.filter(p=>committed(p)&&rate(p)==null).length;
  const last=Math.max(first+5,...own.flatMap(p=>Object.keys(terms(p)).map(Number)));
  const seasons=Array.from({length:last-first+1},(_,i)=>first+i);
  own.sort((a,b)=>(rate(b)??-1)-(rate(a)??-1)||a.name.localeCompare(b.name));
  const rows=Array.from({length:Math.max(15,own.length)},(_,i)=>{
    const p=own[i];
    if(!p)return '<tr class="vacant38" aria-hidden="true"><td></td><td></td><td colspan="'+seasons.length+'"></td></tr>';
    const age=ageText(p,en),source=source54(p,en);
    const numeric=p.ageRange?p.ageRange.join('–'):Number.isInteger(p.age)?p.age:'—';
    const contract=terms(p);
    return '<tr><td title="'+esc(age)+'">'+numeric+'</td><td><button type="button" class="name" data-action="player" data-value="'+esc(p.id)+'" title="'+esc(p.name+' · '+p.pos+' · '+source)+'">'+
      playerAvatar(p)+'<span class="contract-player54"><b>'+esc(p.name)+'</b><small>'+esc(p.pos)+' · '+esc(source)+'</small></span></button></td>'+
      seasons.map(y=>salaryCell54(contract[y],en)).join('')+'</tr>';
  }).join('');
  const club=esc(en?w.teams[w.club]?.name??w.club:team(w.club));
  return '<section class="contracts38" data-plan="contracts" data-tab-zh="本队合同" data-tab-en="Contracts" data-raw>'+contractNext60(w)+
    '<div class="summary38"><b data-hint-anchor="payroll54">'+club+' · '+seasonLabel(w)+'</b><span>'+dual('在册','Roster')+' '+(own.length-twCount)+' / 15'+(twCount?' + '+twCount+dual(' 双向',' two-way'):'')+'</span><span>'+
    dual('已知年薪合计','Known payroll')+' <b>'+money(total)+'</b></span>'+(missing?'<span>'+dual('待核验','Unverified')+' '+missing+'</span>':'')+
    '<span>'+dual('工资帽','Salary cap')+' '+money(w.finance?.ceiling??w.cap)+'</span></div>'+
    '<p data-hint="payroll54">'+dual('金额为美元，≈ 表示估算。悬停金额查看精确薪资与保障。合计不含待定选项或奖金。按未决选项全部执行、剩余赛季均出赛预计首次自由市场年份。RFA 仍取决于球队是否提出资质报价。','Salaries in USD. ≈ indicates an estimate. Hover for exact pay and guarantees. Payroll excludes pending options and incentives. Free agency assumes all pending options are exercised and the player logs a game each year. Restricted status requires a qualifying offer.')+'</p>'+
    '<div class="pay-key54"><span class="free54 UFA">UFA</span>'+dual('完全自由球员','Unrestricted')+
    '<span class="free54 RFA">RFA</span>'+dual('受限自由球员（预计）','Restricted (projected)')+'</div>'+
    '<div class="salary38" data-local39 tabindex="0" role="region" aria-label="'+dual('按赛季查看薪资','Salaries by season')+'">'+
    '<table style="--salary-years:'+seasons.length+'"><colgroup><col><col>'+seasons.map(()=>'<col>').join('')+'</colgroup><thead><tr>'+
    '<th scope="col">'+dual('年龄','Age')+'</th><th scope="col">'+dual('球员信息','Player')+'</th>'+
    seasons.map(y=>'<th scope="col">'+seasonLabel({year:y})+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div></section>';
}
export function finance(w) {
  const deals=Object.values(w.players).filter(p=>p.team===w.club && (p.status==='rights'||(w.market&&p.status==='held')));
  return head('合同及财政','')+salaryMatrix54(w)+revenuePanel63(w,isEnglish(),esc)+
    (deals.length?'<section data-plan="rookies" data-tab-zh="新秀签约 · '+deals.length+'" data-tab-en="Rookie deals · '+deals.length+'">'+
      contractNext60(w)+card('新秀签约决定',deals.map(p=>'<div class="listrow"><div>'+player(p)+small('第 '+p.pick+' 顺位 · '+money(w.contracts[p.id].years[0])+' 首年参考报价')+'</div>'+((w.phase==='contracts'||(w.market&&w.phase==='regular'&&!w.live))?btn('审阅','offer',p.id,'btn'):tag('等待签约窗口'))+'</div>').join(''))+'</section>':'');
}
const coverageChoices={
  pressure:['外线施压',['low','放低压力'],['high','提高压力']],denial:['接球限制',['low','收缩协防'],['high','拒绝轻松接球']],
  paint:['禁区防守',['protect','保护禁区']],physical:['身体对抗',['conservative','谨慎'],['physical','强硬']],
  help:['协防优先',['stay','留守对位'],['help','优先协防']],double:['包夹频率',['rare','较少'],['often','较多']],
  screen:['掩护防守',['drop','沉退'],['switch','换防']],closeout:['扑防强度',['contain','守住突破'],['hard','全力扑防']],
  avoid:['犯规规避',['protect','谨慎出手防守']]
};
// A match-up note describes threats for the coach. It never writes a role
// to the player's identity or changes the possession model.
function opponentTraits(p,s){
  const skill=p.skills??{},usage=p.behavior??{};
  const minutes=(s?.sec??0)/60;
  const rate=(count,benchmark)=>{
    if(!Number.isFinite(count)||!minutes)return 0;
    // Shrink small samples towards the skills-only estimate.
    return Math.min(1,count*36/(minutes*benchmark))*minutes/(minutes+360);
  };
  const grade=(key)=>skill[key]??50;
  const tendency=k=>usage[k]??.4;
  const board=grade('board')+9*tendency('rebound')+12*rate(s?.orb+s?.drb,11);
  const arc=grade('three')+10*tendency('three')+12*rate(s?.threeAtt,6);
  // Finishers who rarely drive can also earn free throws in the post.
  const drive=.45*grade('inside')+.55*grade('handle')+21*tendency('drive')-4+8*tendency('drive')*rate(s?.fta,8);
  const pass=.45*grade('pass')+.35*grade('vision')+.2*grade('handle')+10*tendency('pass')+13*rate(s?.ast,8);
  const middle=grade('mid')+12*tendency('mid');
  const post=.8*grade('inside')+.2*grade('board')+14*tendency('post');
  const paint=grade('rim')+8*tendency('block')+11*rate(s?.blk,2.5);
  const perimeter=grade('perimeter')+8*tendency('steal')+10*rate(s?.stl,2);
  const types=[
    [board,'篮板','Rebounding'],[arc,'三分','Threes'],[drive,'突破','Drives'],[pass,'组织','Playmaking'],
    [middle,'中投','Mid-range'],[post,'低位','Post play'],[paint,'护框','Rim defense'],[perimeter,'外防','On-ball D']
  ].sort((a,b)=>b[0]-a[0]);
  // Count independent facets rather than treating a finisher and a post
  // scorer (or two kinds of jump shot) as different dimensions.
  const facets=[board,pass,Math.max(arc,middle),Math.max(post,drive),Math.max(paint,perimeter)];
  if(facets.filter(v=>v>=84).length>=4)types.unshift([0,'全能','All-around']);
  return types.slice(0,2).map(([,zh,en])=>'<td data-raw class="trait39"><span>'+dual(zh,en)+'</span></td>').join('');
}
function matchupStats(line,kind){
  const cells=line?.gp?statCells(line,true,{preserveMissing:true}):[];
  return [1,4,5,6,7].map(i=>'<td class="match-line '+kind+'">'+(cells[i]??'—')+'</td>').join('');
}
function boardTable(cols,rows,kind){
  return '<div class="coach-list39 '+kind+'" style="--rows39:'+rows.length+'"><table><thead><tr>'+
    cols.map(x=>'<th scope="col">'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.join('')+'</tbody></table></div>';
}
function outsideRotation(w,slots){
  const active=new Set(slots);
  const reserves=roster(w).filter(p=>!active.has(p.id));
  return reserves.length?'<strong>'+dual('轮换外','Reserves')+'</strong>'+reserves.map(p=>player(p)).join(''):'';
}

export function playerAverages(w,p){
  if(!w.season?.[p.id]?.gp&&!w.post?.[p.id]?.gp)return '';
  const lines=[['season',dual('常规赛','Regular season')],['post',dual('季后赛','Playoffs')]];
  return '<section class="quick-line" data-raw><h3>'+seasonLabel(w)+' · '+dual('本季场均','Per game')+'</h3>'+
    table([dual('赛事','Competition'),'GP','MIN','PTS','REB','AST','STL','BLK','TOV','FG%','3P%','FT%','TS%'],lines.flatMap(([key,label])=>{
      const s=w[key]?.[p.id];
      if(!s?.gp)return [];
      const cells=statCells(s,true,{preserveMissing:true});
      return [tr([label,s.gp,...[0,1,4,5,6,7,8,11,15,17,19].map(i=>cells[i])])];
    }))+'</section>';
}

function tacticalDirectives(w,plan,available,rival,postseason){
  const teamRows=[['','自动'],...available.map(p=>[p.id,p.name+' · '+p.pos])];
  const fields=(name,label,items,value)=>'<label>'+label+'<select name="'+name+'">'+options(items,value??'')+'</select></label>';
  const clutch=plan.clutch??{};
  const targets=rival?Object.values(w.players).filter(p=>p.team===rival&&p.status==='active').sort((a,b)=>(w.season?.[b.id]?.sec??0)-(w.season?.[a.id]?.sec??0)||a.name.localeCompare(b.name)):[];
  const showPost=postseason&&targets.some(p=>w.post?.[p.id]?.gp);
  const statNames=['PTS','REB','AST','STL','BLK'];
  const heading=kind=>statNames.map(label=>'<span class="'+kind+'">'+label+'</span>');
  const filter=showPost?'<select name="linePhase" aria-label="'+dual('场均数据赛事','Per-game stats competition')+'">'+
    options([['regular',dual('常规赛场均','Regular season per game')],['post',dual('季后赛场均','Playoffs per game')]],'regular')+'</select>':
    '<span>'+dual('常规赛场均','Regular season per game')+'</span>';
  const matchOptions=[['',dual('自动','Auto')],...available.map(p=>[p.id,p.name+' · '+p.pos]),
    ...roster(w,w.club).filter(p=>p.unavailable&&plan.matchups?.some(m=>m.primary===p.id||m.secondary===p.id)).map(p=>[p.id,p.name+dual(' · 缺阵',' · Out')])];
  const assignment=targets.length?'<section data-plan="match" class="unit39"><div class="match-nav39"><h3>'+dual('防守对位','Matchups')+'</h3><p class="sub" data-hint>优先级 1 最高。首选缺阵或陷入犯规危机时启用备用。其余对位由教练按进攻职责、体型、体力和攻防负担统筹。</p>'+
    '<p data-hint>'+dual('主副特征综合技术、倾向与本季常规赛每 36 分钟表现。出场时间短时，比赛数据的权重更低。','Primary and secondary traits reflect skills, tendencies and regular-season production per 36 minutes. Small samples carry less weight.')+'</p>'+
    filter+btn('恢复自动对位','clearMatchups')+'</div>'+
    boardTable(['对手球员','位置',...heading('reg39'),...(showPost?heading('post39'):[]),dual('主特征','Primary trait'),dual('副特征','Secondary trait'),'首选防守人','备用防守人',dual('优先级','Priority')],targets.map(p=>{
      const row=plan.matchups?.find(m=>m.target===p.id)??(plan.assignment?.target===p.id?{primary:plan.assignment.defender}:null);
      const projected=plan.coachPairs80?.find(m=>m.target===p.id)?.primary;
      const primaryOptions=projected&&w.players[projected]?[['',dual('自动','Auto')+' · '+w.players[projected].name],...matchOptions.slice(1)]:matchOptions;
      const pick=(name,label,items,value)=>'<td><select name="'+name+'" aria-label="'+esc(p.name+' · '+label)+'">'+options(items,value??'')+'</select></td>';
      return '<tr data-match-target="'+esc(p.id)+'"><td>'+player(p)+otherAbsenceNote44(w,p)+(p.health?.injury?.returnOn>w.date?small((unavailableUntil(w,p)?'预计复出 ':'带伤出场，预计恢复 ')+p.health.injury.returnOn):'')+
        '</td><td>'+esc(p.pos)+'</td>'+matchupStats(w.season?.[p.id],'reg39')+(showPost?matchupStats(w.post?.[p.id],'post39'):'')+
        opponentTraits(p,w.season?.[p.id])+pick('matchPrimary',dual('首选防守人','Primary defender'),primaryOptions,row?.primary)+
        pick('matchSecondary',dual('备用防守人','Backup defender'),matchOptions,row?.secondary)+
        pick('matchPriority',dual('优先级','Priority'),[1,2,3,4,5].map(n=>[String(n),n]),String(row?.priority??3))+'</tr>';
    }),'match-table')+'</section>':'';
  const cover='<h3>防守指令</h3><div class="controls">'+Object.entries(coverageChoices).map(([key,[label,...choices]])=>
    fields('cover-'+key,label,[['auto','自动'],...choices],plan.coverage?.[key]??'auto')).join('')+'</div>';
  const plays=[['','自动'],['drive','突破'],['swing','转移球'],['pickRoll','挡拆'],['post','低位'],['pullUp','运球投篮'],['highPost','高位策应']];
  return assignment+'<section data-plan="defense">'+cover+'<h3>关键时段与收官阵容</h3><div class="controls">'+
    [['primary','首选得分手'],['secondary','次选得分手'],['playmaker','收官组织者']].map(([key,label])=>fields('clutch-'+key,label,teamRows,clutch[key])).join('')+
    fields('clutch-shot','出手偏好',[['adaptive','按比分调整'],['two','优先两分'],['three','优先三分']],clutch.shot??'adaptive')+'</div>'+
    '<div class="controls">'+Array.from({length:3},(_,i)=>fields('clutch-plays','优先战术 '+(i+1),plays,clutch.plays?.[i])).join('')+'</div>'+
    '<div class="controls">'+Array.from({length:5},(_,i)=>fields('clutch-lineup','收官球员 '+(i+1),teamRows,clutch.lineup?.[i])).join('')+'</div></section>';
}
export function coaching(w,seriesId,scope='regular',minutesReview={}) {
  const series=w.postseason?.active===seriesId?w.series.find(s=>s.id===seriesId):null;
  const integrity=['0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine);
  const rival=series?.teams.find(code=>code!==w.club)??(integrity&&scope.startsWith('opponent:')?scope.slice(9):null);
  const club=w.teams[w.club],available=roster(w,w.club).filter(x=>!x.unavailable);
  const preview=scope==='regular'&&!series?w.coachingPreview:null;
  const seriesCoach=series&&w.coachingPreview?.series80===series.id&&w.coachingPreview.opponent===rival?w.coachingPreview.plan:null;
  const suggested=preview&&!club.customPlan&&!preview.scoped;
  const injuryPause=w.rotationRules&&w.league?.paused[0]?.kind==='injury'&&w.live?.medical?.out[w.league.paused[0].key];
  const plan=(injuryPause?w.live.plans[w.club]:null)??(series?w.postseason.plans[series.id]:null)??(rival?club.matchPlans?.[rival]:null)??
    (series||scope==='playoffs'?club.playoffPlan:null)??seriesCoach??(suggested?preview.plan:club.plan);
  const p=rival&&w.players[plan.assignment?.target]?.team!==rival?{...plan,assignment:null}:plan;
  const tactical=w.market?'<label>进攻组织<select name="creation">'+options([['balanced','均衡'],['motion','传切'],['isolation','单打']],p.creation??'balanced')+'</select></label>'+
    (integrity?'':'<label>指定防守人<select name="defender">'+options([['','自动'],...available.map(x=>[x.id,x.name])],p.assignment?.defender??'')+'</select></label><label>对位目标<select name="target">'+options([['','自动'],...Object.values(w.players).filter(x=>x.team && x.team!==w.club && (!rival||x.team===rival) && x.status==='active' && !x.unavailable).map(x=>[x.id,team(x.team)+' · '+x.name])],p.assignment?.target??'')+'</select></label>'):'';
  const coached=['0.9.4','0.9.5','0.9.6','0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine),court=['PG','SG','SF','PF','C'];
  const roles=[['','自动'],...(['0.9.5','0.9.6','0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?[['scorer','第一得分点'],['playmaker','主组织'],['shooter','无球射手']]:[['creator','主组织'],['spacing','拉开空间']]),['secondary','第二组织点'],['screen','掩护顺下'],['post','低位'],['cutter','空切']];
  const ids=[...p.rotation,...available.map(x=>x.id).filter(id=>!p.rotation.includes(id))];
  const shortRoles={scorer:'Go-to scorer',secondScorer:'2nd scorer',playmaker:'Lead creator',secondary:'2nd creator',
    spotUp:'Spot-up',highPost:'Post hub',rimRunner:'Roll man',post:'Post scorer',organizer:'Safe passer',
    cutter:'Cutter',threeAndD:'3&D',rimProtector:'Rim protector',perimeterStopper:'On-ball D',switcher:'Switcher',rebounder:'Rebounder'};
  const duties=(id,i)=>w.roleCatalog?['off','def'].map(kind=>[0,1].map(n=>
    '<select name="duty'+kind+n+'" aria-label="'+(kind==='off'?'进攻职责':'防守职责')+' '+(n+1)+'">'+
    options([['','自动'],...w.roleCatalog[kind].map(x=>[x,(isEnglish()?shortRoles[x]:roleNames[x])??x])],i<p.rotation.length?(p.duties?.[id]??p.coachRoles80?.[id])?.[kind]?.[n]??'':'')+'</select>').join(' ')):[];
  const healthControls=w.agency?'<details class="board-info"><summary>'+dual('管理层与授权','Front office & delegation')+'</summary>'+governancePanel(w)+'</details>':'';
  const selector=w.postseason?.active!=null?'<div class="controls">'+btn('常规赛战术','playoffTactics','regular')+btn('本轮季后赛战术','playoffTactics',w.postseason.active)+btn('返回季后赛','nav','playoffs')+'</div>':'';
  const scopes=integrity&&!series?'<div class="controls"><label>战术范围<select id="coachScope">'+options(
    [['regular','常规战术'],['playoffs','默认季后赛战术'],...Object.values(w.teams).filter(t=>t.id!==w.club).map(t=>['opponent:'+t.id,t.name])],scope)+'</select></label></div>':'';
  const blocked=integrity&&w.live&&(![w.live.home,w.live.away].includes(w.club)||w.live.steps&&!w.live.subWindow&&
    w.live.clock!==(w.live.period<=4?720:300));
  const attackOptions=[['inside','攻击篮下'],['outside','外线投射']];
  const secondary=w.engine==='0.9.17'?'<label>副攻方向<select name="secondaryAttack">'+
    '<option value="">不指定</option>'+attackOptions.map(([id,label])=>'<option value="'+id+'"'+
      (p.attack==='balanced'||p.attack===id?' disabled':p.secondaryAttack===id?' selected':'')+'>'+label+'</option>').join('')+'</select></label>':'';
  const previewNote=preview?'<p class="note"><strong>'+(preview.tipOff?'本场首发':'预计首发')+'</strong> · '+esc(preview.date)+
    (preview.opponent?' · '+esc(team(preview.opponent)):'')+'<br>'+preview.starters.map((id,i)=>
      court[i]+' '+esc(w.players[id]?.name??id)).join(' · ')+'<br>'+
    (suggested?'下方已填入自动轮换。签约或伤停后会更新，应用后保存为手动方案。':preview.scoped?'比赛适用对手或季后赛方案。下方是常规方案。':
      '下方是已保存的手动方案。赛前负荷、复出保护和临场调整可能改变分钟。')+'</p>':'';
  const scopeLabel=injuryPause?'仅本场':series?'本轮系列赛 · '+team(rival):rival?'仅对 '+team(rival):scope==='playoffs'?'默认季后赛':'常规方案';
  const targetChanges=preview&&club.customPlan?club.plan.rotation.map((id,i)=>{
    const expected=preview.plan.minutes[preview.plan.rotation.indexOf(id)]??0;
    return expected!==club.plan.minutes[i]?tr([player(w.players[id]),club.plan.minutes[i],expected]):'';
  }).filter(Boolean):[];
  const activePlan=w.coachingPreview;
  const appliedMinutes=activePlan?.source?'<p class="note"><strong>'+ (activePlan.tipOff?'本场开球轮换':'下场预计轮换')+
    ' · '+esc(activePlan.source)+'</strong> '+
    '<span data-raw data-hint-anchor="minutes68">'+dual('分钟安排','Minutes')+'</span>'+
    '<span data-raw data-hint="minutes68">'+dual('目标按常规时间分配。焦点战、季后赛或末节追分时，教练会比较同位置替补和主力的实力，适当延长体力充足的主力与收官阵容的时间。犯规、伤后限时和明显分差可能让球员提前休息。追近后会在允许换人时重新评估。','Targets cover regulation. In marquee games, playoffs and late rallies, the coach weighs available backups and may extend fresh starters or closers. Fouls, recovery limits or a wide margin can shorten minutes. When the gap closes, the coach reassesses at the next substitution window.')+'</span><br>'+activePlan.plan.rotation.map((id,i)=>esc(w.players[id]?.name??id)+' '+activePlan.plan.minutes[i]+' 分钟').join(' · ')+'</p>':'';
  const minuteChanges=targetChanges.length?'<details><summary>下场目标与常规手动方案的差异</summary>'+table(['球员','战术板设定','下场目标'],targetChanges)+'</details>':'';
  const sharedRoles=['secondScorer','secondary'].map(role=>{
    const members=p.rotation.filter(id=>p.duties?.[id]?.off?.includes(role));
    return members.length>1?'<li>'+roleNames[role]+' · '+members.map(id=>esc(w.players[id]?.name??id)).join('、')+'</li>':'';
  }).join('');
  const overlap=w.roleCatalog?'<details><summary>查看职责重叠与教练授权的规则</summary><p>'+roleGuide+'</p>'+
    (sharedRoles?'<ul>'+sharedRoles+'</ul>':'')+'<p>保存教练授权时会切到自动轮换，教练也可在定期复盘中调整主攻、组织、防守和节奏。球员职责保留。赛中换人仍会考虑犯规、伤病、疲劳和比分。</p></details>':'';
  return head(series?'本轮季后赛战术':'战术与轮换',(series?'对手 '+esc(team(rival))+' · 配置仅用于本轮系列赛。':'')+
    (coached?'首发席位按场上位置排列。目标分钟合计 240，实际换人随比赛调整。':'前五个轮换席位担任首发。每场目标合计 240 分钟，比赛中可调整。'),true)+
   '<div class="board-scope">'+selector+scopes+'</div>'+card('教练战术板 · '+esc(scopeLabel),
   '<section data-plan="overview" class="board-tools">'+
     (seriesCoach&&p.coachRoles80?'<p class="sub">'+dual('教练已按本轮对手安排分钟和职责。自动对位随场上阵容调整。应用后仅本轮改为手动方案。','The coach has set minutes and roles for this series. Automatic matchups adapt on court. Apply to save a manual plan for this series.')+'</p>':'')+
     '<p class="sub" data-hint>主组织控制谁发起回合。进攻核心兼任第一得分点时，球队会为他增加终结战术。遇到包夹仍可分球。</p>'+
     '<details class="resume"><summary>'+dual('全队球员资料','Full roster')+'</summary><div class="controls">'+roster(w).map(p=>player(p)).join('')+'</div></details>'+
     (previewNote||appliedMinutes||minuteChanges?'<details><summary>'+dual('下场轮换','Next game rotation')+'</summary>'+previewNote+appliedMinutes+minuteChanges+'</details>':'')+
     (series?'':healthControls)+overlap+(!series&&w.lifecycle?'<div class="board-links">'+btn('前往训练场','nav','training')+'</div>':'')+'</section><form id="coachForm"'+(series?' data-series="'+series.id+'"':'')+
    (integrity&&rival?' data-opponent="'+esc(rival)+'"':'')+(integrity&&scope==='playoffs'&&!series?' data-scope="playoffs"':'')+'><section data-plan="overview"><div class="controls">'+
  [['tempo','比赛节奏',[['slow','控制节奏'],['balanced','均衡'],['fast','提速']]],
   ['attack',secondary?'主攻方向':'进攻侧重',[attackOptions[0],['balanced','均衡'],attackOptions[1]]],
   ['defense','防守策略',[['paint','保护禁区'],['balanced','均衡'],['pressure','外线施压']]],
   ['focus','进攻核心',[['','团队进攻'],...available.map(x=>[x.id,x.name])]]].map(([key,label,opts])=>'<label>'+label+'<select name="'+key+'">'+options(opts,p[key]??'')+'</select></label>').join('')+secondary+tactical+'</div>'+
   (secondary?'<p class="sub" data-hint>主攻优先，有副攻时会穿插使用。方向会影响出手选择，球员职责仍有效。</p>':'')+
   schemeBoard(w,p,available)+'</section><section data-plan="rotation" class="unit39">'+boardTable(['席位','球员',dual('目标分钟','MIN'),...(coached?[w.franchise53===1?dual('位置与适配','Position fit'):dual('替补位置偏好','Bench POS'),...(w.roleCatalog?['进攻职责','防守职责']:['进攻角色'])]:[])],ids.slice(0,12).map((id,i)=>tr([i<5?(coached?court[i]:'首发 '+(i+1)):'替补 '+(i-4),'<select aria-label="席位 '+(i+1)+' 球员" name="slot">'+options([['','不出场'],...available.map(x=>[x.id,x.name+(unavailableUntil(w,x)?' · 伤停至 '+unavailableUntil(w,x):'')+' · '+[x.pos,...(x.secondaryPositions??[])].join('/')])],i<p.rotation.length?id:'')+'</select> <button type="button" class="alt" data-action="slotProfile">'+dual('球员资料','Profile')+'</button>','<input aria-label="席位 '+(i+1)+' 分钟" type="number" name="minutes" min="0" max="48" value="'+(p.minutes[i]??0)+'">',...(coached?[
      (i<5?court[i]:'<select name="courtPosition" aria-label="替补位置">'+options([['','自动'],...court.map(x=>[x,x])],p.positions?.[id]??'')+'</select>')+
        (w.franchise53===1?'<span data-rotation-fit="'+i+'">'+(i<p.rotation.length?rotationFit53(w.players[id],i<5?court[i]:p.positions?.[id]):'')+'</span>':''),
      ...(w.roleCatalog?duties(id,i):['<select name="offensiveRole" aria-label="进攻角色">'+options(roles,p.roles?.[id]??'')+'</select>'])
    ]:[])])),'rotation39')+
   '<div class="reserves39">'+outsideRotation(w,p.rotation)+'</div>'+
   '</section>'+(integrity?tacticalDirectives(w,p,available,rival,!!series||scope==='playoffs'||w.phase==='playoffs'):'')+
   (blocked?'<p class="note">请在本队比赛的死球或节间调整战术</p>':'')+
   '<div class="controls"><button class="btn"'+(blocked?' disabled':'')+'>'+ (injuryPause?'仅本场应用轮换，并确认伤退':'应用轮换 · '+esc(scopeLabel))+'</button>'+(rival&&!w.live&&!injuryPause?'<button name="copyRegular" class="alt">仅复制到常规赛（不保存对位）</button>':'')+'<span data-plan-status data-raw class="sub">'+esc(isEnglish()?translate(scopeLabel):scopeLabel)+' · '+esc(({slow:dual('控制节奏','Slow'),balanced:dual('均衡','Balanced'),fast:dual('提速','Fast')})[p.tempo]??'')+'</span><span id="minuteTotal" class="sub">目标合计 240 分钟</span></div></form>')+
   (w.lifecycle&&available.length?'<div id="rotationMinutesPanel" data-plan="minutes">'+rotationMinutesPanel(w,minutesReview)+'</div>':'');
}
export function rotationMinutesPanel(w,{playerId,data}){
  const club=w.teams[w.club],players=roster(w,w.club).filter(p=>!p.unavailable);
  const labels={'minutes-fit':'按目标分钟换人','position-fit':'位置调整','recovery-limit':'医疗限时',injuredBeforeGame:'赛前伤停',unavailable:'无法出场','foul-out':'犯满',fouls:'犯规风险',score:'大比分','closing-offense':'收官进攻',
    'closing-defense':'收官防守','preferred-close':'优先收官阵容',closing:'收官换人',rotation:'常规换人',injury:'伤退'};
  const selected=w.players[playerId];
  const index=club.plan.rotation.indexOf(playerId),planned=club.customPlan&&index>=0?club.plan.minutes[index]:'自动';
  const line=w.season[playerId],played=line?.gp? (line.sec/60/line.gp).toFixed(1):'—';
  const readout=selected?'<p class="sub">当前常规战术板 '+planned+' · 本季场均 '+played+' 分钟。逐场目标取自开球时档案。</p>':'';
  const rows=Array.isArray(data)?data.map(game=>tr([esc(game.date),esc(team(game.opponent)),game.target??'—',
    game.missing?'—':(game.seconds/60).toFixed(1),game.missing?'缺比赛档案':game.reasons.map(key=>labels[key]??'').filter(Boolean).join(' · ')||'—'])):[];
  return card('上场时间核对','<div class="controls"><label>球员<select id="rotationMinutesPlayer">'+
    options([['','选择一名球员'],...players.map(p=>[p.id,p.name])],playerId??'')+'</select></label></div>'+readout+
    (data?.error?'<p role="status">'+esc(data.error)+'</p>':rows.length?table(['最近 10 场','对手','当场目标','实际分钟','记录的换人因素'],rows):
      selected?'<p role="status">'+(data?'暂无已结束的本队比赛。':'正在读取比赛档案…')+'</p>':''));
}
export function governancePanel(w){
  const o=w.teams[w.club].office;
  const roles={owner:'老板',gm:'总经理',coach:'主教练'};
  const styles={balanced:'均衡',spaced:'拉开空间',inside:'内线进攻',defense:'重视防守'};
  const rows=Object.keys(roles).map(key=>{
    const a=o[key];
    return tr([key==='coach'&&a.name?btn(a.name,'bench44',w.club,'name'):roles[key],styles[a.style],a.competence>.72?'强':a.competence>.56?'中':'发展中',
      a.trust<.4?'紧张':a.trust>.7?'稳固':'一般',a.security<.45?'不稳':'稳定',
      key==='owner'?'—':w.live?'比赛结束后可更换':w.phase==='complete'?'进入下一季可更换':w.phase==='leagueVote'?'完成联盟表决后可更换':btn('更换','fireRole',key)]);
  });
  return '<div class="section">'+card('球队治理 · 模拟管理层',
    '<p class="sub">联盟声誉 '+Math.round(o.reputation*100)+' / 100</p>'+
    table(['职位','偏好','能力估计','信任','任职状态',''],rows)+
    '<form id="governanceForm"><div class="controls"><label>经营目标<select name="goal">'+
    options([['balance','平衡'],['win','争冠'],['rebuild','重建']],o.owner.goal)+
    '</select></label><label><input name="gm" type="checkbox" '+(o.delegation.gm?'checked':'')+'> 授权总经理签约、交易与选秀</label><label><input name="coach" type="checkbox" '+
    (o.delegation.coach?'checked':'')+'> 授权教练调整战术</label><button class="btn">保存授权</button></div></form>'+
    '<details><summary>保存授权会改变什么</summary><p>经营目标改变管理层争冠、平衡或重建的倾向。总经理授权允许他在规则范围内处理签约、交易和选秀。勾选并保存教练授权会切回自动轮换，并允许教练定期调整战术。'+(w.simulationRules>=3?'教练可在常规赛为有恢复时间的球员安排专项训练。':'')+'「更换」是换掉该职位的人选。</p></details>')+'</div>';
}
function trainingPanel(w){
  const cle=w.teams[w.club];
  const injured=roster(w).filter(p=>p.health?.injury?.returnOn>w.date);
  const team=roster(w).filter(p=>p.practiceState).sort((a,b)=>b.practiceState.load-a.practiceState.load||a.name.localeCompare(b.name));
  const rows=team.map(p=>{
    const state=p.practiceState,injury=p.health?.injury;
    const status=injury?.returnOn>w.date?(unavailableUntil(w,p)?'预计复出 ':'带伤出场，预计恢复 ')+injury.returnOn:
      state.reason||dual('可加练','Available');
    return tr([player(p),state.load+' / 145',state.reserve+'%',state.used+' / 6',esc(status)]);
  });
  return card('训练与负荷','<form id="trainingForm"><div class="controls"><div><h3 data-hint-anchor="plan38">训练计划</h3><select aria-label="训练计划" name="training">'+
    options([['balanced','均衡'],['skills','技术'],['conditioning','体能'],['recovery','恢复']],cle.training??'balanced')+'</select></div>'+
    '<div><h3 data-hint-anchor="load38">负荷管理</h3><select aria-label="负荷管理" name="workload">'+options([['conservative','保守'],['balanced','均衡'],['aggressive','积极']],cle.workload??'balanced')+
    '</select></div><button class="btn">保存训练设置</button></div></form>'+
    Object.values(trainingGuide).map(([label,detail])=>'<p data-hint="plan38"><b>'+label+'</b> · <span>'+detail+'</span></p>').join('')+
    Object.values(workloadGuide).map(([label,detail])=>'<p data-hint="load38"><b>'+label+'</b> · <span>'+detail+'</span></p>').join('')+
    '<p class="sub" data-hint>训练通过长期成长、疲劳和伤停间接影响场均数据。复出保护独立生效。</p>'+
    (rows.length?table(['球员','近期负荷','体力储备','本季已练',dual('加练状态','Workout status')],rows):
    injured.map(p=>'<div class="listrow">'+player(p)+small((unavailableUntil(w,p)?'预计复出 ':'带伤出场，预计恢复 ')+p.health.injury.returnOn)+'</div>').join('')));
}
export function standings(w) {
  const r=w.rankings;
  if(!r)return head('联盟排名','等待联盟排名数据。');
  const rows=ids=>table(['排名','球队',dual('场次','GP'),'胜','负','胜率','净胜分'],ids.map((id,i)=>{
    const t=w.teams[id],margin=t.pf-t.pa;
    const badge='<span class="team-label" title="'+esc(t.name)+'">'+clubMark(w,id)+'<span>'+esc(isEnglish()?t.name:clubDisplay(w,id).nickname)+'</span><b>'+esc(clubDisplay(w,id).code)+'</b></span>';
    return tr([i+1,badge,t.w+t.l,t.w,t.l,t.w+t.l?(t.w/(t.w+t.l)).toFixed(3):'—',margin>0?'+'+margin:margin],id===w.club?'teamrow':'');
  }));
  const group=(id,zh,en,cards)=>'<section class="stand38 stand-'+id+'" data-count="'+cards.length+'" data-plan="'+id+'" data-tab-zh="'+zh+'" data-tab-en="'+en+'">'+cards.join('')+'</section>';
  return head('联盟排名',seasonLabel(w))+
    group('conference','东西部排名','Conferences',['E','W'].map(key=>card(key==='E'?'东部联盟':'西部联盟',rows(r.conference[key]??[]))))+
    group('divisions','赛区排名','Divisions',Object.entries(r.divisions).map(([key,ids])=>card((key[0]==='E'?dual('东部 · ','East · '):dual('西部 · ','West · '))+esc(isEnglish()?key.slice(2):({Southeast:'东南',Atlantic:'大西洋',Central:'中部',Southwest:'西南',Northwest:'西北',Midwest:'中西部',Pacific:'太平洋'}[key.slice(2)]??key.slice(2))),rows(ids))))+
    '<section class="card ranks67" data-plan="teamRanks" data-tab-zh="球队数据" data-tab-en="Team stats" data-raw data-whole38></section>';
}
function results(w,limit,club=w.club) {
  const games=w.schedule.filter(f=>f.score && (!club||f.home===club||f.away===club)).slice(-limit).reverse();
  return games.length?table(['日期','客队 @ 主队','客 : 主',''],games.map(f=>tr([f.date.slice(5),f.away+' @ '+f.home,f.score[1]+' : '+f.score[0],btn('技术统计','box',f.id,'link')]))):empty('暂无已完场比赛。');
}
const awardNames={allStar:'全明星入选',allStarMvp:'全明星赛 MVP',weekly:'周最佳球员',mvp:'最有价值球员',fmvp:'总决赛最有价值球员',dpoy:'最佳防守球员',roy:'最佳新秀',
  sixth:'最佳第六人',mip:'进步最快球员',coach:'年度最佳教练',allNBA:'最佳阵容',allDefense:'最佳防守阵容',allRookie:'最佳新秀阵容',champion:'总冠军'};
function awardsPanel(w,awards,year){
  if(!awards)return '';
  const rows=Object.entries(awards).flatMap(([key,entries])=>{
    const squads=Array.isArray(entries[0])?entries:[entries];
    return squads.filter(s=>s.length).map((s,i)=>tr([awardNames[key],squads.length>1?'第 '+(i+1)+' 阵':'—',s.map(x=>
      key==='coach'?esc(coachLabel59(w,year,x,isEnglish())+' · '+x.team):w.players[x.id]?player(w.players[x.id]):esc(w.names79?.[x.id]??x.id)).join(' · ')]));
  });
  if(!rows.length)return '';
  if(w.historyStart79>year)return '<div class="section">'+card('赛季奖项',table(['奖项','阵容',dual('获奖者','Recipients')],rows))+'</div>';
  return '<div class="section">'+card('赛季奖项',table(['奖项','阵容',dual('获奖者','Recipients')],rows),
    (awards.allNBA?btn(dual('最佳阵容评选明细','All-NBA ballot'),'allNBA65',year):'')+
    (awards.allDefense?btn(dual('防阵评选明细','All-Defense ballot'),'defense62',year):''))+'</div>';
}
export function history(w,club,year) {
  const selected=w.history?.find(h=>String(h.year)===year);
  const display=selected?{...w,...selected}:w;
  const seasons=w.history?.length?'<label>赛季<select id="historyYear">'+options([['','当前赛季'],...w.history.map(h=>[String(h.year),seasonLabel(h)])],year)+'</select></label>':'';
  const page=(id,cn,en,html)=>html?'<div data-plan="'+id+'" data-tab-zh="'+cn+'" data-tab-en="'+en+'">'+html+'</div>':'';
  const awards=awardsPanel(w,selected?(selected.awards??selected.awardCalendar?.published):
    w.awardCalendar?.published??(w.champion?w.history?.at(-1)?.awards:null),display.year);
  const champion=display.champion?'<strong>'+dual('总冠军','Champion')+' · '+esc(selected?.teams.find(t=>t.id===display.champion)?.name??w.teams[display.champion]?.name??display.champion)+'</strong>':'';
  if(selected?.history79){
    const clubName=id=>esc(selected.teams.find(t=>t.id===id)?.name??id);
    return head('赛季档案',dual('历史实录 · 选秀前已完结的赛季。','Historical results · completed before your draft.'),true)+
      '<div class="controls archive-strip38">'+seasons+champion+'</div>'+
      page('playoff','季后赛对阵','Playoff series',card('季后赛对阵',table(['轮次','对阵','系列赛'],selected.series.map(s=>tr([s.round,s.teams.map(clubName).join(' / '),s.wins.join(' – ')])))))+
      page('honors','赛季奖项','Awards',awards)+
      page('fixtures','常规赛战绩','Regular season',card('常规赛战绩',table(['球队','胜','负','净胜分'],selected.teams.map(t=>tr([esc(t.name),t.w,t.l,t.pf-t.pa])))));
  }
  return head('赛季档案','所有球队的比赛都保留逐人技术统计。选择球队或查看完整联盟记录。',true)+
  '<div class="controls archive-strip38">'+seasons+champion+'</div>'+
  page('fixtures','比赛记录','Games','<div class="controls"><label>比赛筛选<select id="historyClub">'+options([['','所有球队'],...teamOptions(w)],club)+'</select></label></div>'+card('已完场比赛',results(display,1500,club)))+
  page('honors','赛季奖项','Awards',awards)+
  page('playoff','季后赛对阵','Playoff series',display.series.length?card('季后赛对阵',table(['轮次','对阵','系列赛'],display.series.map(s=>tr([s.round,s.teams.join(' / '),s.wins.join(' – ')])))):'');
}
export function milestoneCount(value,id,query){
  return value==null?'—':btn(value,'milestoneGames',JSON.stringify({...query,player:id}),'link');
}
function boardMilestones({columns=[],data,query,formId}={}){
  const columnsToShow=milestoneColumns.filter(([key])=>columns.includes(key));
  const index=Object.fromEntries(columnsToShow.map(([key])=>[key,new Map((data?.metrics?.[key]?.rows??[]).map(row=>[row.id,row.count]))]));
  const value=(key,id)=>index[key]?.get(id)??null;
  const controls='<details><summary>选择里程碑列</summary><form id="'+formId+'" class="controls">'+milestoneColumns.map(([key,label])=>
    '<label><input type="checkbox" name="metric" value="'+key+'" '+(columns.includes(key)?'checked':'')+'>'+label+'</label>').join('')+
    '<button class="btn">应用里程碑列</button></form></details>';
  const note=columnsToShow.length?'<p class="sub">'+esc(data?.error??(!data?'正在读取归档技术统计…':'里程碑列显示累计达成场次。— 表示没有可判定的归档数据。'))+'</p>':'';
  return {options:columnsToShow,controls:controls+note,value,cells:id=>columnsToShow.map(([metric])=>milestoneCount(value(metric,id),id,{...query,metric}))};
}
export function teamStats(w,{club,scope,average,sort,descending,data},milestones){
  const board=boardMilestones({formId:'teamMilestoneColumns',...milestones});
  const advanced=[['efg','有效命中率'],['ts','真实命中率'],['astTo','助攻失误比'],['tovRate','进攻终结失误率'],['pts36','每36分钟得分']];
  const extra=advanced.slice(2);
  const order=[['gp','场次'],...Object.entries(leaderFields),...advanced,...board.options];
  const value=(line,key,id)=>{
    if(board.options.some(([metric])=>metric===key))return board.value(key,id);
    if(key==='gp')return line.gp;
    if(advanced.some(([id])=>id===key))return line[key];
    const n=leaderValue(line,key,average);return n<0?null:n;
  };
  const stat=(v,k)=>v==null?'—':['efg','ts','tovRate'].includes(k)?(v*100).toFixed(1)+'%':v.toFixed(2);
  const rows=Object.entries(data?.players??{}).sort(([ia,a],[ib,b])=>{
    const x=value(a,sort,ia),y=value(b,sort,ib);
    return x==null?y==null?ia.localeCompare(ib):1:y==null?-1:(descending?y-x:x-y)||ia.localeCompare(ib);
  });
  const controls='<div class="controls"><label>球队<select id="clubStatsTeam">'+options(Object.values(w.teams).map(t=>[t.id,t.name]),club)+'</select></label>'+
    '<label>比赛范围<select id="clubStatsScope">'+options([['regular','常规赛'],['last5','最近 5 场常规赛'],['last10','最近 10 场常规赛'],['playoffs','季后赛']],scope)+'</select></label>'+
    '<label>统计方式<select id="clubStatsAverage">'+options([['average','场均'],['total','累计']],average?'average':'total')+'</select></label>'+
    '<label>排序<select id="clubStatsSort">'+options(order,sort)+'</select></label>'+btn(descending?'降序':'升序','clubStatsDirection')+'</div>';
  const note=data?.error?'<p>'+esc(data.error)+'</p>':!data?'<p>正在读取球队技术统计…</p>':
    '<p class="sub">已归档 '+data.totals.gp+' 场'+(data.unassigned?' · 部分旧比赛缺少当时的球队归属':'')+'。</p><p class="sub" data-hint data-raw>'+dual('失误率分母为 FGA + 0.44 FTA + TOV。','Turnover rate uses FGA + 0.44 FTA + TOV as its denominator.')+'</p>';
  const attempts=rows.slice().sort(([,a],[,b])=>b.fga-a.fga);
  const distribution=attempts.length?'<details><summary>球队出手分布</summary>'+table(
    ['球员','场次','场均出手','每36分钟出手','全队出手占比','场均罚球出手'],attempts.map(([id,s])=>tr([
      w.players[id]?player(w.players[id]):esc(id),s.gp,s.gp?(s.fga/s.gp).toFixed(1):'—',s.sec?(2160*s.fga/s.sec).toFixed(1):'—',
      data.totals.fga?(100*s.fga/data.totals.fga).toFixed(1)+'%':'—',s.gp?(s.fta/s.gp).toFixed(1):'—'
    ])))+'</details>':'';
  return card('球队技术统计',controls+board.controls+note+distribution+(rows.length?table(['球员','场次',...statColumns,...extra.map(([,label])=>label),...board.options.map(([,label])=>label)],rows.map(([id,line])=>
    tr([w.players[id]?player(w.players[id]):esc(id),line.gp,...statCells(line,average),...extra.map(([key])=>stat(line[key],key)),...board.cells(id)]))):''));
}
export function stats(w,post=false,scope='current',key='pts',averages=true,descending=true,milestones) {
  const board=boardMilestones({formId:'leagueMilestoneColumns',...milestones});
  const phase=post?'post':'season',archived=w.history?.find(h=>String(h.year)===scope);
  const data=scope==='career'?careerLines(w,phase):archived?.[phase]??w[phase];
  const margin=(id,s)=>{
    const row=milestones?.pm?.[id];
    if(!s.gp||row?.gp!==s.gp||!Number.isFinite(row.total))return null;
    return row.total/(averages?s.gp:1);
  };
  const signed=x=>x==null?'—':(x>0?'+':'')+x.toFixed(averages?1:0);
  const value=([id,line])=>key==='plusMinus'?margin(id,line):board.options.some(([metric])=>metric===key)?board.value(key,id):leaderValue(line,key,averages);
  const players=Object.entries(data??{}).sort((a,b)=>{
    const x=value(a),y=value(b);
    return x==null?y==null?a[0].localeCompare(b[0]):1:y==null?-1:(descending?y-x:x-y)||a[0].localeCompare(b[0]);
  });
  const rows=(start,length)=>players.slice(start,start+length).map(([id,s],i)=>tr([
    start+i+1,w.players[id]?player(w.players[id]):esc(id),w.players[id]?.team??'—',s.gp,signed(margin(id,s)),...statCells(s,averages),...board.cells(id)
  ]));
  if(milestones?.pager)Object.assign(milestones.pager,{total:players.length,rows});
  return head('深度数据','常规赛与季后赛单独统计。命中率排行榜按已有出手排序。',true)+
    '<div class="controls"><select aria-label="统计阶段" id="statPhase">'+options([['reg','常规赛'],['post','季后赛']],post?'post':'reg')+
    '</select><select aria-label="统计范围" id="statScope">'+options([['current','当前赛季'],['career','生涯'],...(w.history??[]).map(h=>[String(h.year),seasonLabel(h)])],scope)+
    '</select><select aria-label="排名指标" id="statKey">'+options([...Object.entries(leaderFields),['plusMinus',dual('正负值','+/-')],...board.options],key)+'</select><select aria-label="统计方式" id="statAverage">'+options([['total','累计'],['average','场均']],averages?'average':'total')+'</select>'+btn(descending?'降序':'升序','leagueStatsDirection')+'</div>'+
    card('联盟球员排行榜','<p class="sub" data-hint data-raw>'+dual('正负值按在场比分差计算，缺少完整轮换记录时显示 —。','Plus/minus requires complete stint data.')+'</p>'+board.controls+(players.length?table(['名次','球员','当前球队','场次',dual('正负值','+/-'),...statColumns,...board.options.map(([,label])=>label)],rows(0,milestones?.pager?1:players.length),'league-ranking'):empty('完成第一场比赛后即可查看。')));
}
const interruptionNames={injury:'本队伤退时暂停',trade:'对手交易报价',request:'核心球员交易请求',contract:'重要合同或选项',
  staff:'管理层变动',league:'联盟球队变迁投票',allStar:'全明星投票与阵容',award:'奖项公布',careerMilestone:'本队球员生涯里程碑',playoffMilestone:'本队季后赛里程碑'};
function unavailableUntil(w,p){
  const injury=w.live?.medical?.injuries?.find(item=>item.id===p.id)??p.health?.injury;
  return injury?.returnOn>w.date&&!['limited','continue'].includes(injury.decision)?injury.returnOn:null;
}
function absenceLabel44(item,atTip=false){
  if(item.kind==='suspension'){
    const n=item.remaining;
    if(atTip)return dual('禁赛 · 开场时还剩 '+n+' 场','Suspended · '+n+(n===1?' game':' games')+' left at tipoff');
    return dual('禁赛 · 剩余 '+n+' 场','Suspended · '+n+(n===1?' game':' games')+' left');
  }
  return (item.kind==='cold'?dual('感冒','Cold'):dual('个人原因','Personal reasons'))+
    dual(' · 预计归队 ',' · Expected back ')+item.returnOn;
}
function callLabel44(w,event){
  const name=id=>w.players[id]?.name??id??'—';
  const type=event.kind==='technical'?dual('技术犯规','Technical foul'):
    event.kind==='flagrant1'?dual('一级恶意犯规','Flagrant 1'):dual('二级恶意犯规','Flagrant 2');
  const n=event.suspension;
  return [name(event.id),type,event.ejected&&dual('驱逐出场','Ejected'),
    n>0&&dual('追加禁赛 '+n+' 场',n+'-game suspension'),
    event.shooter&&name(event.shooter)+' '+dual('罚球 ','FT ')+event.made+'/'+event.attempts,
    event.kind!=='technical'&&dual('罚球队保留球权','Shooting team keeps possession')].filter(Boolean).join(' · ');
}
function disciplineText44(w,g,entry){
  const call=g.discipline44?.events?.[entry.discipline44];
  return call?callLabel44(w,call):entry.text;
}
function disciplineRow44(stamp,text){
  return '<div class="conductRow44"><time>'+esc(stamp)+'</time><span>'+esc(text)+'</span></div>';
}
function otherAbsence44(w,p,today){
  const live=w.live?.discipline44?.absences?.[p.id];
  const absence=live??(p.absence44?.returnOn>today?p.absence44:null);
  const suspension=p.suspension44?.remaining>0&&absence?.kind!=='suspension'?p.suspension44:null;
  return [absence,suspension].filter(Boolean).map(item=>absenceLabel44(item)).join(' · ');
}
function otherAbsenceNote44(w,p){
  const text=w.live?.discipline44?.ejected?.[p.id]?dual('本场已驱逐','Ejected from this game'):otherAbsence44(w,p,w.live?.date??w.date);
  return text?'<small data-raw class="disciplineCall44">'+esc(text)+'</small>':'';
}
function disciplineReport44(w,today){
  const active=Object.values(w.players).filter(p=>w.teams[p.team]&&p.status!=='retired').flatMap(p=>{
    const text=otherAbsence44(w,p,today);
    return text?[{p,text}]:[];
  }).sort((a,b)=>a.p.team.localeCompare(b.p.team)||a.p.name.localeCompare(b.p.name));
  const rows=items=>items.map(({p,text})=>'<div class="conductRow44"><b>'+esc(p.team)+'</b><span>'+player(p)+' · '+esc(text)+'</span></div>').join('');
  const own=active.filter(row=>row.p.team===w.club),others=active.filter(row=>row.p.team!==w.club);
  const recent=(w.discipline44?.history??[]).slice(-12).reverse();
  if(!active.length&&!recent.length)return '';
  return '<section class="card conduct44" data-raw><div class="panelhead"><h2>'+dual('其他缺席与纪律','Absences & Discipline')+'</h2></div>'+
    (own.length?rows(own):'<small>'+dual('本队没有其他缺席。','No other absences on your team.')+'</small>')+
    (others.length?'<details><summary>'+dual('其他球队缺席','Other teams')+' · '+others.length+'</summary>'+rows(others)+'</details>':'')+
    (recent.length?'<details><summary>'+dual('近期缺席与判罚','Recent absences and fouls')+' · '+recent.length+'</summary>'+
      recent.map(e=>disciplineRow44(e.date+' · '+e.team,e.returnOn?(w.players[e.id]?.name??e.id)+' · '+absenceLabel44(e):callLabel44(w,e))).join('')+'</details>':'')+'</section>';
}
function gameConduct44(w,g){
  const {events=[],absences={}}=g.discipline44??{};
  const out=Object.values(absences);
  if(!events.length&&!out.length)return '';
  const summary=[out.length&&dual('缺席 ','Out ')+out.length,events.length&&dual('判罚 ','Calls ')+events.length,
    events.some(e=>e.ejected)&&dual('驱逐 ','Ejected ')+events.filter(e=>e.ejected).length].filter(Boolean).join(' · ');
  return '<details data-raw class="gameConduct44"'+(g.done?' open':'')+'><summary>'+dual('缺席与纪律','Absences & Discipline')+' · '+summary+'</summary>'+
    out.map(e=>disciplineRow44(e.team,(w.players[e.id]?.name??e.id)+' · '+absenceLabel44(e,true))).join('')+
    events.map(e=>disciplineRow44(e.team+' · '+period40(e.period)+' '+clock40(e.clock),callLabel44(w,e))).join('')+'</details>';
}
function injuryContext55(injury,label){
  const x=injury.exposure55;
  if(!x)return esc(label);
  const play=x.context==='foul'?dual('犯规对抗','Foul contact'):x.context==='paint'?dual('篮下攻防','Paint contest'):dual('比赛中','Live play');
  const detail=play+' · '+dual('受伤时已打 ','Minutes at injury ')+clock40(x.sec)+' · '+
    dual('当场疲劳 ','In-game fatigue ')+x.fatigue+'% · '+dual('赛前负荷 ','Pre-game load ')+x.load+' / 145'+
    (x.returning?' · '+dual('带伤或复出期','Playing hurt or returning'):'')+
    (injury.rehabDays?' · '+dual('复出后逐步增加上场时间，运动能力可能无法完全恢复','Gradual return with possible lasting athletic decline'):'');
  return '<span data-hint-anchor="injury55">'+esc(label)+'</span><span data-raw data-hint="injury55">'+esc(detail)+'</span>';
}
export function injuryCenter(w,sort='grade'){
  const today=w.live?.date??w.date;
  const live=new Map((w.live?.medical?.injuries??[]).map(injury=>[injury.id,injury]));
  const names={contusion:'身体挫伤',jammedFinger:'手指挫伤',mildAnkleSprain:'脚踝轻度扭伤',ankleSprain:'脚踝扭伤',
    calfStrain:'小腿拉伤',wristSprain:'手腕扭伤',kneeSprain:'膝关节扭伤',highAnkleSprain:'高位踝扭伤',hamstringStrain:'大腿后侧拉伤',aclTear:'膝前交叉韧带撕裂',achillesRupture:'跟腱断裂',tibiaFracture:'小腿胫骨骨折'};
  const grades={minor:'轻度',moderate:'中度',major:'重度'};
  const rows=Object.values(w.players).filter(p=>w.teams[p.team]&&p.status!=='retired').map(p=>({p,injury:live.get(p.id)??p.health?.injury}))
     .filter(({injury})=>injury?.returnOn>today);
  const rank={major:3,moderate:2,minor:1};
  const severity=(a,b)=>(rank[b.injury.grade]??0)-(rank[a.injury.grade]??0)||b.injury.returnOn.localeCompare(a.injury.returnOn)||a.p.name.localeCompare(b.p.name);
  const own=rows.filter(({p})=>p.team===w.club).sort(severity);
  const others=rows.filter(({p})=>p.team!==w.club).sort((a,b)=>sort==='team'?a.p.team.localeCompare(b.p.team)||severity(a,b):severity(a,b));
  const groups=new Map();
  for(const row of others){
    const key=sort==='team'?row.p.team:row.injury.grade;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
  }
  const badge=g=>'<span class="inj-grade '+(rank[g]?g:'')+'">'+(grades[g]??'—')+'</span>';
  function report(items,isOwn=false){
    return table(['球员','球队','程度','伤情','受伤日','预计伤程（天）','剩余天数','预计恢复日',...(w.medicalRotationRules?['出场决定']:[])],items.map(({p,injury})=>{
      const remaining=Math.ceil((Date.parse(injury.returnOn)-Date.parse(today))/86400000);
      return tr([player(p),esc(team(p.team)),badge(injury.grade),injuryContext55(injury,names[injury.kind]??'伤处未记录'),esc(injury.date??'—'),
        esc(injury.days??'—'),'<b>'+remaining+'</b>',esc(injury.returnOn),
        ...(w.medicalRotationRules?[esc(({continue:'带伤出场',limited:'带伤限时',rest:'休战'})[injury.decision]??'休战')+
          (isOwn&&!w.live&&injury.grade==='minor'?' '+medicalChoices(p.id):'')]:[])]);
    }));
  }
  const switcher='<div class="inj-switch">'+[['grade','按严重程度'],['team','按球队']].map(([k,label])=>
    '<button class="alt" data-action="injurySort" data-value="'+k+'" aria-pressed="'+(sort===k)+'">'+label+'</button>').join('')+'</div>';
  const summary='<div class="inj-totals"><strong>全联盟 · '+rows.length+'</strong>'+Object.keys(rank).map(g=>'<span>'+badge(g)+' '+rows.filter(x=>x.injury.grade===g).length+'</span>').join('')+'</div>';
  const grouped=[...groups].map(([k,list],i)=>'<details class="inj-group"'+(i===0&&sort==='grade'?' open':'')+'><summary>'+
    (sort==='team'?'<b>'+esc(k)+' · '+esc(team(k))+'</b>':badge(k))+' <strong>'+list.length+'</strong>'+
    '<span>最晚预计复出 · '+esc(list.map(x=>x.injury.returnOn).sort().at(-1))+'</span></summary>'+report(list)+'</details>').join('');
  const recovery=Object.values(w.players).filter(p=>p.team===w.club).flatMap(p=>
    (p.health?.rehab68??[]).map(r=>[player(p),esc(names[r.kind]),esc(r.date),esc(r.returnOn),
     r.returnOn>today?dual('休战','Out'):dual('复出后 ','Since return ')+r.minutes+dual(' 分钟',' min'),
     r.returnOn<=today&&p.health.limit68&&p.health.rehab68.at(-1).date===r.date?p.health.limit68+dual(' 分钟',' min'):'—']));
  const rehab=recovery.length?card(dual('本队重大伤病与复出','Major injuries and returns'),
    table(['球员','伤情','受伤日','预计恢复日',dual('康复记录','Recovery'),dual('当前限时','Current limit')],recovery.map(row=>tr(row)))):'';
  return head('伤病中心',esc(today))+summary+rehab+card('我方伤病 · '+own.length,own.length?report(own,true):empty('当前没有伤停球员'))+
    disciplineReport44(w,today)+card('其他球队 · '+others.length,grouped||empty('当前没有伤停球员'),switcher);
}
export function medicalSummary(w){
  const rows=Object.values(w.players).filter(p=>p.team===w.club&&unavailableUntil(w,p));
  return rows.length?'<section class="medical-notice" aria-label="本队伤停"><strong>本队伤停 · '+rows.length+' 人</strong>　'+
    rows.map(p=>player(p)+'（预计 '+esc(unavailableUntil(w,p))+' 复出）').join('、')+'</section>':'';
}
function medicalChoices(id){
  return [['continue','继续打'],['limited','限时打'],['rest','休战']].map(([choice,label])=>btn(label,'injuryChoice',id+'|'+choice)).join(' ');
}
export function interruptBanner(w){
  const next=w.league?.paused[0];
  if(!next)return '';
  if(w.rotationRules&&next.kind==='injury'&&w.live?.medical?.out[next.key]){
    if(w.injuryPreview){
      const {key,before,after,limit}=w.injuryPreview,hit=w.live.medical.injuries.findLast(h=>h.id===key);
      const changes=after.map((id,i)=>before[i]===id?'':['PG','SG','SF','PF','C'][i]+'：'+esc(w.players[before[i]].name)+' → '+esc(w.players[id].name)).filter(Boolean);
      return '<section class="medical-notice" role="alert"><h2>本队球员受伤 · 模拟已暂停</h2><p>'+esc(w.players[key].name)+
        ' · '+esc(({minor:'轻伤',moderate:'中度伤病',major:'重伤'})[hit.grade])+' · 预计恢复日 '+esc(hit.returnOn)+'</p><p>休战时预计补位：'+changes.join('，')+'</p>'+
        (hit.grade==='minor'?'<p>带伤上场会增加消耗。选择限时打，本场累计 '+limit+' 分钟后在回合交界换下。可在两场之间到伤病中心调整。</p>'+medicalChoices(key):btn('休战并按预告补位','injuryChoice',key+'|rest'))+
        ' '+btn('自行调整本场轮换','nav','coaching','btn')+'</section>';
    }
    return '<section class="medical-notice" role="alert"><h2>本队球员伤退 · 模拟已暂停</h2><p>'+esc(next.detail)+
      ' 当前回合已结束。可自行替换伤员并仅对本场应用，或让教练临时补位。确认后由你继续模拟。</p>'+
      btn('保持暂停，调整轮换','nav','coaching','btn')+' '+btn('确认本场轮换，缺员自动补位','acknowledge')+'</section>';
  }
  return card('时间推进已暂停',list(next.date,coachNotice59(w,next.detail,next.date,isEnglish()),interruptionNames[next.kind])+
    '<div class="controls">'+btn('确认事件','acknowledge','','btn')+btn('查看设置','inboxSettings')+'</div>');
}
import {eventPanel} from './event-log.js?v=0.9.18.88';
export function inbox(w,filters={}) {
  const league=w.league;
  const form=league?card('时间中断条件','<form id="interruptForm"><div class="controls">'+
    Object.entries(interruptionNames).slice(0,w.postseason?10:6).map(([k,v])=>'<label><input type="checkbox" name="kind" value="'+k+'" '+(league.interrupts.includes(k)?'checked':'')+'> '+v+'</label>').join('')+
    '<button class="btn">保存中断条件</button></div></form>'):'';
  const franchises=league?.franchises.length?card('联盟理事会',table(['年份','事项','地点','结果'],league.franchises.slice().reverse().map(v=>tr([
    v.year,esc(v.kind==='expansion'?'扩军':(v.kind==='rebrand'?'更名':'迁址')+' · '+v.team),esc(v.name??v.city),(v.approved?'通过':'未通过')+' '+v.yes+' / '+v.needed
  ])))):'';
  return head('联盟消息','球队决策与赛季节点，按模拟日期归档。',true)+
    '<div data-plan="events" data-tab-zh="事件记录" data-tab-en="Event log">'+eventPanel(w,filters,isEnglish(),esc)+'</div>'+
    (form?'<div data-plan="interrupts" data-tab-zh="暂停设置" data-tab-en="Pause settings">'+form+'</div>':'')+
    (franchises?'<div data-plan="board" data-tab-zh="理事会" data-tab-en="Board of Governors">'+franchises+'</div>':'');
}
function gradeBadge(w,p){
  const grade=p.currentOverall??w.office?.reports?.[p.id]?.estimate??(p.status==='prospect'?p.grade:null);
  return '<span class="grade27"><small>'+(p.currentOverall!=null?'总评':grade!=null?'球探估计':'待观察')+'</small><b>'+esc(grade??'—')+'</b>'+
    (Number.isFinite(p.overallBasis?.exact)?'<small>'+p.overallBasis.exact.toFixed(2)+'</small>':'')+'</span>';
}
const dual=(zh,en)=>isEnglish()?en:zh;
function developmentCard(p){
  if(!Number.isFinite(p.discipline)||!p.overallBasis)return '';
  const work=p.offseasonWork,b=p.contract?.incentives;
  const labels={full:dual('完成计划','Full program'),partial:dual('部分缺训','Partial attendance'),missed:dual('缺训，状态下滑','Missed training')};
  return '<div class="discipline31" data-raw><b>'+dual('自律','Discipline')+' '+p.discipline+'</b> · '+
    dual('模拟属性，影响休赛期训练出勤。','Simulated trait affecting offseason attendance.')+
    (work?'<p>'+work.year+' '+dual('休赛期','Offseason')+' · '+labels[work.level]+' · '+dual('总评','OVR')+' '+work.start.toFixed(2)+' → '+work.end.toFixed(2)+
      ' · '+dual('模拟体重变化','Weight change')+' '+work.weightPct+'% · '+dual('体脂变化','Body fat change')+' '+work.fatPoints+' pp</p>':'')+
    (work?.ratingAfter!=null?'<p>'+dual('训练前后自律','Discipline before and after camp')+' '+work.rating+' → '+work.ratingAfter+
      ' · '+dual('连续完成','Full camps in a row')+' '+work.streak+' · '+dual('习惯变化','Habit change')+' '+(work.habitDelta>0?'+':'')+work.habitDelta+
      ' · '+dual('其中奖金激励','From incentives')+' +'+work.incentiveGain+' · '+dual('缺训风险','Risk of missing training')+' '+work.riskPct+'%</p>':'')+
    (b?'<p>'+dual('年度奖金 · 体型保持','Annual incentives · Conditioning')+' $'+b.fitness.toLocaleString('en-US')+' · 20 PPG $'+b.scoring.toLocaleString('en-US')+' · 40% 3PT $'+b.shooting.toLocaleString('en-US')+'</p>':'')+
    (p.incentiveHistory??[]).map(r=>'<p>'+r.year+' · '+esc(r.team)+' · '+dual('实发奖金','Bonus paid')+' $'+r.paid.toLocaleString('en-US')+' · '+[dual('体型','Conditioning'),'20 PPG','40% 3PT'].map((label,i)=>label+(r.hit[['fitness','scoring','shooting'][i]]?' ✓':' ×')).join(' · ')+'</p>').join('')+'</div>';
}
function practiceLog(p){
  const logs=p.practice?.log??[],totals={};
  if(!logs.length)return '';
  const rows=logs.map(entry=>{
    const changes=Object.keys(entry.gains).map(k=>{
      totals[k]=Math.round(((totals[k]??0)+entry.gains[k])*10)/10;
      return esc(exerciseName55(k))+' '+entry.before.values[k]+' → '+entry.after.values[k];
    });
    const source=(entry.team?esc(entry.team)+' · ':'')+(entry.planned?dual('预约','Scheduled'):entry.delegated?dual('教练安排','Coach'):dual('手动安排','Manual'));
    const delta=entry.after.overall-entry.before.overall;
    const gain=Math.abs(delta)>=.00005?' ('+(delta>0?'+':'')+Number(delta.toFixed(4))+')':'';
    return tr([esc(entry.date),source,esc(entry.title)+(entry.slots>1?' ×'+entry.slots:''),changes.join('　'),entry.before.overall.toFixed(2)+' → '+entry.after.overall.toFixed(2)+gain]);
  });
  return '<h3>'+dual('本季训练明细','Workout log')+'</h3>'+table([dual('日期','Date'),dual('安排','Scheduled by'),dual('项目','Workout'),dual('能力变化','Ratings'),dual('总评','OVR')],rows.reverse())+
    '<p>'+dual('已记录加练合计','Logged gains')+' · '+esc(gainText(totals))+'</p>';
}
function gradeDetails(p){
  if(!p.overallBasis)return '';
  const {position,weights,role82}=p.overallBasis;
  const title='<h3>'+esc(position)+' · 总评怎么算</h3>';
  const shares='<p>'+Object.entries(weights??{}).sort((a,b)=>b[1]-a[1]).map(([k,v])=>esc(skillNames[k]??k)+' '+v+'%').join(' · ')+'</p>';
  if(role82){
    const labels=[['creator','自主创造','Shot creation'],['hub','组织','Playmaking'],['anchor','内线防守','Interior defense'],['confidence','证据可信度','Evidence confidence']];
    const waiting=Number.isFinite(role82.confidence)&&Math.round(role82.confidence*100)===0;
    const roles=labels.filter(([key])=>Number.isFinite(role82[key])&&!(waiting&&key==='confidence')).map(([key,zh,en])=>dual(zh,en)+' '+Math.round(role82[key]*100)+'%');
    if(Number.isFinite(role82.context)&&(!waiting||role82.context!==0)){
      const points=Number(role82.context.toFixed(2));
      roles.push(dual('表现修正','Performance adjustment')+' '+(points>0?'+':'')+points+dual(' 分',' OVR'));
    }
    if(waiting)roles.push(dual('当前依据为技术特点，等待本季样本','Based on player skills until this season has enough game data'));
    return title+'<p data-raw class="sub" data-hint>'+dual(
      '按实际位置和场上职责调整技术权重。表现修正参考负荷、效率、季后赛表现、荣誉与球队战绩。本宇宙比赛越多，历史记录的影响越小。',
      'Skill weights reflect positions played and roles demonstrated. Workload, efficiency, playoff performance, honors and team results affect OVR. Older historical data carries less weight as games accumulate in this timeline.')+
      '</p><p data-raw class="role82">'+roles.join(' · ')+'</p>'+shares;
  }
  return title+'<p class="sub" data-hint>按登记位置分配比重，相近职责按个人强项小幅调整，每组最多转移 3 个百分点。按 2003 年开局同位置均分与全联盟均分之差校正 75%，该位置校正 '+(p.overallBasis.adjustment>0?'+':'')+p.overallBasis.adjustment+' 分。临时换位、荣誉和球权不加分。显示比重四舍五入。</p>'+shares;
}
function careerGrid(track,phase,average=false){
  const columns=['赛季','场次',...statColumns.slice(0,10),...['投篮','两分','三分','罚球'].flatMap(k=>[k+'命中',k+'出手',k+'%']),'有效命中率','真实命中率'];
  const line=(label,s,cls='',avg=false)=>tr([label,s.gp,...statCells(s,avg).flatMap(v=>typeof v==='string'?v.split('/'):[v])],cls);
  const rows=track.rows.filter(r=>r[phase].gp).sort((a,b)=>a.year-b.year);
  const sum=track.totals[phase];
  return '<h3>'+(phase==='season'?'常规赛':'季后赛')+'</h3>'+table(columns,[
    ...rows.map(r=>line(seasonLabel(r)+(r.current?' · 本季':''),r[phase],'',average)),
    ...(sum.gp?[line('生涯场均',sum,'mean',true)]:[]),line('生涯累计',sum,'total')
  ],'career-grid');
}
function recordBook(track,average=false){
  return careerGrid(track,'season',average)+careerGrid(track,'post',average);
}
export const trophyLaunch62=id=>trophyButton62(id,isEnglish(),esc);
const workoutLabels55={strength:['力量','Strength'],speed:['速度','Speed'],jump:['弹跳','Vertical'],hook:['低位勾手','Post hook'],
  inside:['篮下终结','Finishing'],pass:['传球','Passing'],vision:['进攻视野','Court vision'],handle:['持球','Handles'],
  perimeter:['外线防守','Perimeter D'],help:['协防','Help D'],rim:['护框','Rim protection'],board:['篮板','Rebounding'],
  mid:['中距离','Mid-range'],three:['三分','Threes'],free:['罚球','FT'],stamina:['体能','Stamina'],
  composure:['临场冷静','Composure'],concentration:['防守专注','Defensive focus']};
const exerciseName55=k=>workoutLabels55[k]?dual(...workoutLabels55[k]):skillNames[k]??k;
const workoutNames55={strength:['健身房','Gym'],shooting:['篮球馆','Shooting'],dream:['大梦训练营','Olajuwon'],point:['魔术师训练营','Magic Johnson'],
  endurance:['体能训练','Conditioning'],mind:['精神训练','Mental skills'],contain:['外线防守','Perimeter defense'],protect:['内线防守','Interior defense']};
const campName55=k=>dual(...workoutNames55[k]);
const workoutMessages55={'本队比赛日不能加练':'Team game day','训练额度已预约':'All remaining credits reserved','距离下次预约不足 7 天':'Next reservation in less than 7 days',
  '本季已参加或预约':'Used or reserved','剩余额度不足':'Insufficient credits','已离队或非现役':'No longer active with team','本队比赛日':'Team game day','专项已无提升空间':'No room for growth',
  '可分配空间已变化':'Available gains changed','近期负荷过高，先恢复':'High workload','伤停或不可用':'Injured or unavailable','感冒或个人原因缺席':'Illness or personal absence'};
const workoutReason55=s=>isEnglish()?(workoutMessages55[s]??s):s;
const nextDate55=(date,step=1)=>new Date(Date.parse(date)+step*86400000).toISOString().slice(0,10);
const gymKeys55=['strength','speed','jump'];
export function gymEditor55(p,gym,capacity={}){
  return '<div class="alloc55" data-raw>'+gymKeys55.map(k=>{
    const current=p.shooting?.tools?.[k],max=Math.min(1,capacity[k]??1);
    return '<label>'+exerciseName55(k)+(current!=null?' <small>'+current+'</small>':'')+
      '<input type="number" min="0" step="0.1" max="'+max+'" data-gym55="'+k+'" value="'+(gym?.[k]??0)+'"></label>';
  }).join('')+'<output>'+dual('合计','Total')+' 1 / 1</output></div>';
}
export function readGym55(el){
  const inputs=[...el.querySelectorAll('[data-gym55]')];
  if(!inputs.length)return;
  const gym=Object.fromEntries(inputs.map(i=>[i.dataset.gym55,i.valueAsNumber]));
  const total=Math.round(Object.values(gym).reduce((n,x)=>n+x,0)*100)/100;
  const out=el.querySelector('.alloc55 output');
  out.textContent=dual('合计','Total')+' '+(Number.isFinite(total)?total:'—')+' / 1';
  out.classList.toggle('invalid55',total!==1||inputs.some(i=>!i.validity.valid));
  return gym;
}
export function readPlan55(el){
  return [...el.querySelectorAll('.appointment55')].map(row=>{
    const kind=row.querySelector('select').value,date=row.querySelector('input[type=date]').value;
    return {date,kind,...(kind==='strength'?{gym:readGym55(row)}:{})};
  });
}
const busyDates55=w=>new Set([...(w.warmupView55?.dates??[]),...(w.warmupView55?.games??[]).map(g=>g.date),
  ...w.schedule.filter(g=>g.home===w.club||g.away===w.club).map(g=>g.date)]);
function planSlots55(p,items){
  return p.practiceState.used+items.reduce((n,x)=>n+(p.practiceState.sessions.find(s=>s.kind===x.kind)?.slots??1),0);
}
export function planIssue55(w,p,items){
  const {availableOn,last}=p.practiceState,busy=busyDates55(w);
  const masters=new Set(p.practice?.year===w.year?[p.practice.kind,...(p.practice.log??[]).map(x=>x.kind)]:[]);
  if(planSlots55(p,items)>6)return dual('本季训练额度不足。','Not enough credits left this season.');
  let prior;
  for(const {date,kind,gym} of items){
    if(!date||date<=w.date||date>last||date<availableOn)return dual('请在可训练的日期内预约。','Choose a date within the training window.');
    if(busy.has(date))return date+dual(' 是球队比赛日。',' is a game day.');
    if(prior&&date<nextDate55(prior,7))return dual('请按时间先后预约，至少间隔 7 天。','Allow 7 days between sessions in date order.');
    if(['dream','point'].includes(kind)&&masters.has(kind))return dual('每位名师每季只能参加 1 次。','Each mentor is available once per season.');
    if(gym&&(!Object.values(gym).every(v=>v>=0&&Number.isInteger(v*10))||Object.values(gym).reduce((n,x)=>n+x*10,0)!==10))
      return dual('健身房请按 0.1 分配，合计 1 点。','Allocate exactly 1 point in steps of 0.1.');
    masters.add(kind);
    prior=date;
  }
  return '';
}
export function addPractice55(w,p,items,all=false){
  const busy=busyDates55(w),{availableOn,last}=p.practiceState;
  while(planSlots55(p,items)<6){
    const prev=items.at(-1);
    if(prev&&!prev.date)break;
    let date=prev?nextDate55(prev.date,7):availableOn>w.date?availableOn:nextDate55(w.date);
    while(busy.has(date))date=nextDate55(date);
    if(date>last)break;
    const kind=prev&&!['dream','point'].includes(prev.kind)?prev.kind:'shooting';
    items.push({date,kind,...(kind==='strength'?{gym:prev.gym}:{})});
    if(!all)break;
  }
  return items;
}
const mentorNote56=()=>dual('大梦、魔术师每人每季各限 1 次，每营占 3 次额度。基础增益为单次的 3 倍，面板按个人上限显示实际可加点数。',
  'Each player can train with Olajuwon and Magic Johnson once each per season. Each camp uses 3 credits and triples the base gains. The panel shows gains after individual limits.');
export function practicePlan55(w,p,items=p.practiceState.pending){
  const state=p.practiceState,count=planSlots55(p,items),min=state.availableOn>w.date?state.availableOn:nextDate55(w.date);
  const results=w.practice55?.year===w.year?w.practice55.results.filter(x=>x.id===p.id):[];
  const canAdd=addPractice55(w,p,[...items]).length>items.length;
  const rows=items.map((item,i)=>{
    const s=state.sessions.find(x=>x.kind===item.kind);
    return '<div class="appointment55"><label>'+dual('训练日','Date')+' '+(i+1)+'<input type="date" value="'+esc(item.date)+'" min="'+min+'" max="'+state.last+'"></label>'+
      '<label>'+dual('项目 · 额度','Camp · credits')+'<select>'+options(state.sessions.map(x=>[x.kind,campName55(x.kind)+' · '+x.slots]),s.kind)+'</select></label>'+
      btn(dual('移除','Remove'),'planRemove55',i)+
      (s.kind==='strength'?gymEditor55(p,item.gym??(Object.keys(s.gains).length?s.gains:{strength:1})):'')+'</div>';
  });
  return '<article data-raw class="planner55" data-player="'+esc(p.id)+'"><h2>'+esc(p.name)+' · '+dual('训练日历','Training calendar')+'</h2>'+
    '<p>'+min+' — '+state.last+'　'+dual('每人每季 6 次额度，至少间隔 7 天。','6 credits per player per season, at least 7 days apart. ')+mentorNote56()+'</p>'+
    '<p class="sub">'+dual('避开比赛日。夏联晋级可能新增比赛。遇到伤停、离队、赛程冲突或已达上限会跳过，不扣额度。','Avoid game days. Summer League advancement may add games. Unavailable players, conflicts and capped workouts are skipped at no cost.')+'</p>'+
    '<div class="planRows55">'+(rows.join('')||'<p>'+dual('暂无预约。可一次排好余下训练。','No appointments. Set up the rest of the season here.')+'</p>')+'</div>'+
    '<div class="controls">'+btn(dual('＋ 添加','+ Add'),'planAdd55')+(canAdd?btn(dual('按周排满','Fill weekly'),'planFill55'):'')+
    '<b>'+dual('已练＋预约','Used + planned')+' '+count+' / 6</b></div><p class="invalid55" role="alert">'+planIssue55(w,p,items)+'</p>'+
    '<div class="rep-actions">'+btn(dual('返回','Back'),'cancelPractice')+btn(!items.length&&state.pending.length?dual('取消全部预约','Cancel all appointments'):dual('保存计划','Save schedule'),'planSave55','','btn')+'</div>'+
    (results.length?'<details><summary>'+dual('预约执行记录','Schedule history')+' · '+results.length+'</summary>'+results.slice().reverse().map(x=>'<p>'+esc(x.date)+' · '+
      campName55(x.kind)+' · '+(x.reason?dual('跳过 · ','Skipped · ')+esc(workoutReason55(x.reason)):dual('完成','Done'))+'</p>').join('')+'</details>':'')+'</article>';
}
const gainText=gains=>Object.entries(gains).map(([k,v])=>exerciseName55(k)+' +'+v).join(' · ');
function leagueWorkouts(w){
  if(!(w.simulationRules>=13))return '';
  const teams=new Map(Object.keys(w.teams).sort().map(id=>[id,[]]));
  let total=0,coached=0,legacy=0;
  for(const p of Object.values(w.players)){
    if(p.practice?.year!==w.year)continue;
    for(const entry of p.practice.log??[]){
      total++;
      if(entry.delegated)coached++;
      // Preserve the club at the time of the workout even after a trade.
      const records=teams.get(entry.team);
      if(records)records.push({entry,p});else legacy++;
    }
  }
  const rows=Array.from(teams,([id,list])=>{
    const latest=list.sort((a,b)=>b.entry.date.localeCompare(a.entry.date))[0];
    return tr([esc(w.teams[id].name??id),new Set(list.map(x=>x.p.id)).size,list.length,
      list.filter(x=>x.entry.delegated).length,list.filter(x=>x.entry.kind==='contain').length,
      list.filter(x=>x.entry.kind==='protect').length,
      latest?esc(latest.entry.date)+' · '+player(latest.p)+' · '+esc(latest.entry.title):'—']);
  });
  return '<details class="resume"><summary>'+dual('联盟专项训练','League workouts')+' · '+total+
    dual(' 人次，教练安排 ',' sessions, coach-led ')+coached+'</summary>'+
    '<p class="sub">'+dual('授权教练会在训练营和常规赛休息日，按轮换、负荷和下场赛程安排加练。每名球员与手动训练共用次数和恢复时间。',
      'Coaches schedule work in camp and on regular-season off days, based on minutes, fatigue and the next tip. Manual and coach-led sessions share the same limits and recovery time.')+'</p>'+
    (legacy?'<p class="sub">'+legacy+dual(' 次旧记录未注明训练球队，计入联盟总数，不列入分队统计。',' older sessions have no team on file and count toward the league total only.')+'</p>':'')+
    table([dual('球队','Team'),dual('参训球员','Players'),dual('加练人次','Sessions'),dual('教练安排','Coach-led'),
      dual('外线防守','Perimeter D'),dual('内线防守','Interior D'),dual('最近加练','Latest workout')],rows)+'</details>';
}
function practiceLimits(s,confirm=false){
  if(!s.limits?.length)return '';
  const labels={strength:'Strength',composure:'Composure',concentration:'Defensive Focus',inside:'Finishing',handle:'Ball Handling',pass:'Passing',
    vision:'Court Vision',mid:'Mid-Range',three:'Three-Point Shot',free:'Free Throw',stamina:'Stamina',perimeter:'Perimeter Defense',help:'Help Defense',rim:'Rim Protection',board:'Rebounding'};
  const lines=s.limits.map(({key,before,delta,reason})=>{
    const name=esc(workoutLabels55[key]?exerciseName55(key):dual(skillNames[key]??key,labels[key]??key));
    const cause=reason==='missing'?dual('暂无评分','No rating available'):
      reason==='fraction'?dual('剩余空间不足 0.1','Less than 0.1 left'):
      reason==='bonus'?dual('已用满 5 点加练额度','All 5 bonus points used'):
      reason==='rating'?dual('已达训练上限 98','Workout ceiling of 98 reached'):
      dual('已达当前个人训练上限','At current individual limit');
    const detail=delta>0?dual('仅余 +','Only +')+delta+dual(' 可练',' available'):cause;
    return '<span>'+name+(before!=null?' '+before:'')+' · '+detail+'</span>';
  });
  if(s.blocked)lines.push('<span>'+dual('本营暂停，不扣次数、负荷或体力。','Unavailable. No session, workload or energy cost.')+'</span>');
  else if(s.fullCost&&s.cost<s.fullCost)lines.push('<span>'+dual(
    '按可提升点数折算，负荷 +'+s.fullCost+' → +'+s.cost+'，体力消耗 '+s.fullFatigue+'% → '+s.fatigue+'%。计 '+(s.slots??1)+' 次。',
    'Adjusted to available gains. Load +'+s.fullCost+' → +'+s.cost+', energy cost '+s.fullFatigue+'% → '+s.fatigue+'%. Uses '+(s.slots??1)+' credit(s).')+'</span>');
  else if(confirm)lines.push('<span>'+dual('部分项目受限，本次仍按完整训练计费。','Limited gains. This session still uses the full workload and energy cost.')+'</span>');
  return '<div class="camp-limits" data-raw>'+lines.join('')+'</div>';
}
export function workoutCosts41(p){
  const rows=p.practiceState.sessions.map(s=>{
    const name=dual(s.title,({strength:'Strength',shooting:'Shooting',dream:'Low post',point:'Playmaking',endurance:'Conditioning',mind:'Mental skills',contain:'Perimeter defense',protect:'Interior defense'})[s.kind]);
    const gains=Object.values(s.gains).reduce((n,x)=>n+x,0);
    const current=gains?('+'+s.cost+' / −'+s.fatigue+'%'):dual('暂停','Unavailable');
    return tr([esc(name)+(s.slots>1?' ×'+s.slots:''), '+'+s.fullCost+' / −'+s.fullFatigue+'%',current,gains?'+'+gains.toFixed(1):'—']);
  });
  return '<section data-raw class="costs41"><h2>'+esc(p.name)+' · '+dual('训练成本','Workout costs')+'</h2><p>'+
    dual('每栏依次为新增负荷和体力消耗。可练项目减少时，按实际涨点比例向上取整，最低 3 点负荷和 2% 体力。',
      'Figures show workload and energy. Partial sessions scale with available gains, rounded up to at least 3 load and 2% energy. ')+(p.practiceState.sessions.some(s=>s.slots===3)?mentorNote56():'')+'</p>'+
    table([dual('专项','Workout'),dual('完整训练','Full'),dual('本次','Current'),dual('属性合计','Gains')],rows)+
    '<p>'+dual('外防、护框或勾手不能再涨 0.1 时，对应专项营暂停。属性合计是各分项增量之和。总评依位置加权，力量、冷静和专注不直接计入。','Perimeter, interior and post drills require at least 0.1 growth in the primary skill. Gains add up individual attributes. Overall is position-weighted and excludes strength, composure and focus.')+'</p></section>';
}
function campArtwork(w,s){
  const brand=clubDisplay(w);
  const court=s.kind==='shooting'?
    '<svg viewBox="0 0 960 540" preserveAspectRatio="none" class="camp-floor">'+
      '<path fill="var(--wine)" d="M0 339 L225 336 0 421 Z M960 339 L735 336 960 421 Z M373 336 H587 L670 366 H290 Z"/>'+
      '<path d="M0 397 L222 336 H738 L960 397 M0 462 H960 M290 366 H670 M46 336 Q480 493 914 336" fill="none" stroke="var(--navy)" stroke-width="4"/>'+
      '<ellipse cx="480" cy="462" rx="196" ry="70" fill="var(--wine)" stroke="var(--gold)" stroke-width="5"/>'+
      '<ellipse cx="480" cy="462" rx="179" ry="63" fill="#ffedcc" stroke="var(--navy)" stroke-width="4"/></svg>'+
    '<span class="camp-floor-mark">'+clubMark(w)+'</span>':'';
  return '<div class="camp-art" aria-hidden="true"><img src="./camps/'+esc(s.kind)+'.jpg" width="960" height="540" alt="" decoding="async">'+court+
    '<span class="camp-tab" data-raw>'+clubMark(w)+'<b>'+esc(brand.code)+'</b></span></div>';
}
function campCard(w,s,reason){
  const ready=Object.keys(s.gains).length>0;
  const title=s.slots===3?campName55(s.kind):isEnglish()?({point:'Magic Johnson Camp',dream:'Hakeem Olajuwon Camp',contain:'Perimeter Defense',protect:'Interior Defense'})[s.kind]??s.title:s.title;
  const primary=s.blocked==='primary'&&s.limits?.find(l=>l.key===s.primary);
  const mainName=s.primary==='hook'?exerciseName55('hook'):dual(skillNames[s.primary],({perimeter:'Perimeter D',rim:'Rim protection',inside:'Finishing'})[s.primary]);
  const status=s.lock?workoutReason55(s.lock):primary?mainName+(primary.before==null?'':' '+primary.before)+
    (primary.reason==='missing'?dual(' · 无评分',' · Unrated'):primary.reason==='fraction'?dual(' · 剩余不足 0.1',' · <0.1 left'):dual(' · 已达个人上限',' · At limit')):
    ready?s.capacity?dual('自由分配 1 点','Allocate 1 point'):gainText(s.gains):reason?dual('暂不可练','Unavailable'):dual('已达训练上限','At limit');
  const cost=s.blocked?dual('暂停 · 不扣体力或次数','No energy or session used'):
    (ready&&s.cost<s.fullCost?dual('折算后 · ','Adjusted · '):'')+dual('负荷','Load')+' +'+s.cost+' · '+dual('体力','Energy')+' −'+s.fatigue+'%';
  return '<section data-camp="'+esc(s.kind)+'">'+campArtwork(w,s)+
    '<div class="camp-body"><h3>'+esc(title)+(s.slots>1?' · '+dual('占 3 次','3 credits'):'')+'</h3><p data-hint>'+esc(s.capacity&&s.slots?dual(s.detail,'Strength, speed and vertical'):s.kind==='dream'&&s.slots?dual(s.detail,'Post hook and finishing'):s.detail)+'</p>'+
    '<strong'+(s.blocked?' class="limit41" data-raw':'')+'>'+esc(status)+'</strong>'+(s.limits?.length?'<div data-hint>'+practiceLimits(s)+'</div>':'')+
    '<footer><p class="sub" data-raw>'+esc(cost)+'</p>'+
    (ready?btn(dual('安排加练','Train'),'practice',s.kind,'btn'):'')+'</footer></div></section>';
}
function trainingSummary52(p){
  const info=developmentCard(p);
  if(!info)return '';
  const last=p.offseasonWork;
  const title=last?last.year+' '+dual('休赛期','Offseason')+' · '+dual('总评','OVR')+' '+last.start.toFixed(2)+' → '+last.end.toFixed(2):dual('训练与激励','Workouts & incentives');
  return '<details class="training-summary52" data-raw><summary>'+esc(title)+' · '+dual('自律','Discipline')+' '+p.discipline+'</summary>'+info+'</details>';
}
function recommendedGroup80(w){
  const advice=w.office?.campAdvice80;
  if(!advice)return '';
  if(!advice.rows.length)return '<p class="sub">'+dual('近期暂无合适的小组，教练会按剩余时间重新评估。','No group is ready yet. Your coach will check again as the calendar advances.')+'</p>';
  const drill={
    shooting:dual('中投与三分','Shooting'),point:dual('组织与传球','Playmaking'),
    strength:dual('力量与爆发力','Strength & burst'),dream:dual('低位终结','Post moves')
  };
  return '<h3>'+dual('预计首组','Projected first group')+' · '+esc(advice.date)+'</h3>'+
    table([dual('位置','Pos'),dual('球员','Player'),dual('建议专项','Focus'),dual('额度','Credits')],
      advice.rows.map(({id,kind})=>tr([esc(w.players[id].pos),esc(w.players[id].name),
        esc(drill[kind]??campName55(kind)),kind==='point'||kind==='dream'?3:1])));
}
export function campPrompt80(w){
  const canTrain=!!w.office?.campAdvice80;
  return '<article data-raw class="auto-camp78"><h2>'+dual('揭幕战前的训练营','Before opening night')+'</h2><p>'+
    (canTrain?dual('优先让每位可训练球员参加，再按位置、打法和阵容短板安排加练，遇到伤病或高负荷会调整。只委托训练，揭幕前自动结束。',
      'First sessions take priority for all eligible players. Your coach groups players by role, skills and team needs, adjusting for injuries and fatigue. This covers workouts only and ends before opening night.'):
      dual('自动训练窗口已结束，仍可检查今天能否手动加练。','The automatic training window has closed. Check for a manual workout today.'))+
    '</p>'+recommendedGroup80(w)+'<div class="controls">'+
    (canTrain?btn(dual('按推荐训练并继续','Use plan & continue'),'adoptCamp80','','btn'):'')+
    btn(dual('手动安排','Plan manually'),'nav','training',canTrain?'alt':'btn')+
    btn(dual('跳过训练','Skip workouts'),'skipCamp70','','link')+'</div></article>';
}
function autoPracticeButton78(w){
  if(w.camp55!==1||w.simulationRules<13||w.phase!=='regular'||w.live||!w.teams[w.club]?.office?.delegation)return '';
  const {active}=practiceMandate78(w);
  const opener=w.schedule?.[0]?.date??w.calendar?.open;
  const end=w.date<opener?nextDate55(opener,-1):w.calendar?.last;
  if(!active&&(!end||end<=w.date))return '';
  return '<span data-raw>'+btn(active?dual('自动训练 · 已开启','Auto training · On'):dual('全队自动训练','Auto train team'),
    active?'viewAutoPractice78':'startAutoPractice78','','alt')+'</span>';
}
export function autoPracticeReport78(w){
  const {task,full}=practiceMandate78(w);
  const note=task?dual('执行窗口 '+task.from+' 至 '+task.through+'，到期自动停止。',task.from+' – '+task.through+' · Ends automatically.'):'';
  const rows=[];
  for(const p of Object.values(w.players)){
    if(p.practice?.year!==w.year)continue;
    for(const e of p.practice.log??[])if(e.delegated&&e.team===w.club)
      rows.push({name:p.name,entry:e});
  }
  rows.sort((a,b)=>b.entry.date.localeCompare(a.entry.date));
  return '<article data-raw class="auto-camp78"><h2>'+dual('全队自动训练','Team auto training')+'</h2>'+
    (note?'<p><b>'+esc(note)+'</b></p>':'')+'<p>'+dual('揭幕前优先覆盖全队，教练按战术、位置和个人短板分组。避开比赛日、伤停、高负荷和已有预约。实际训练才占用每人每季 6 次额度，名师营各占 3 次。','During camp, first sessions take priority across the roster. The coach picks drills as you advance, skipping game days, heavy loads, injuries and booked players. Each player has six credits. Mentor camps cost three, others one. Only completed sessions count.')+'</p>'+
    '<p class="sub">'+(full?dual('你已授权教练管理战术和训练。专项委托结束后，原有教练授权仍然有效。','Your coach already has full authority. This stays in effect even when training-only delegation ends.'):
      dual('只负责专项加练，战术、轮换和已有预约不变。','Workouts only. Tactics, rotation and your bookings stay unchanged.'))+'</p>'+
    (task?.recommend80?recommendedGroup80(w):'')+
    '<h3>'+dual('本季教练加练','Coach-led sessions')+' · '+rows.length+(rows.length>4?dual('（最近 4 次）',' (last 4)'):'')+'</h3>'+
    (rows.length?table([dual('日期','Date'),dual('球员','Player'),dual('训练营','Camp'),dual('额度','Credits')],
      rows.slice(0,4).map(({name,entry:e})=>tr([esc(e.date.slice(5)),esc(name),esc(workoutNames55[e.kind]?campName55(e.kind):e.title),e.slots??1]))):
      '<p class="sub">'+dual('尚无完成记录。教练会等到合适的休息日再安排。','No completed sessions yet. The coach will wait for a suitable rest day.')+'</p>')+
    '<div class="rep-actions">'+(task?btn(dual('停止专项委托','Stop auto plan'),'stopAutoPractice78'):'')+
      btn(dual('知道了','Got it'),'cancelPractice','','btn')+'</div></article>';
}
export function trainingGround(w,id){
  const own=roster(w).sort((a,b)=>a.name.localeCompare(b.name));
  const p=own.find(x=>x.id===id)??own[0],state=p?.practiceState;
  const intro=head('训练场',dual('选择球员安排专项加练。全队计划在训练与负荷中设置。','Choose a player for individual workouts. Manage team practices on the Training & Workload tab.'),true);
  const teamPlan=w.lifecycle?trainingPanel(w):'';
  if(!state)return intro+empty('当前没有可加练的本队现役球员。')+teamPlan+leagueWorkouts(w);
  const last=p.practice;
  const tab=(key,zh,en,html)=>'<section class="workout-'+key+'" data-plan="'+key+'" data-tab-zh="'+zh+'" data-tab-en="'+en+'">'+html+'</section>';
  const choose=id=>'<label>选择球员<select id="'+id+'">'+options(own.map(x=>[x.id,x.name+' · '+x.pos]),p.id)+'</select></label>';
  const camps='<div class="workout-hero"><div class="controls">'+choose('trainee')+gradeBadge(w,p)+btn('球员资料','player',p.id)+
    (state.pending&&w.phase==='regular'&&!w.live?btn(dual('预约训练','Schedule')+(state.pending.length?' · '+state.pending.length:''),'practiceCalendar',p.id,'btn'):'')+autoPracticeButton78(w)+'</div>'+
    '<div class="workout-vitals">'+(state.sessions.some(s=>s.fullCost)?btn(dual('训练成本','Workout costs'),'campCost41','','link'):'')+'<span>近期负荷 <b>'+state.load+' / 145</b></span><span>体力储备 <b>'+state.reserve+'%</b></span><span data-raw>'+dual('已用额度','Used')+' <b>'+state.used+(state.reserved?' + '+state.reserved+dual(' 预约',' held'):'')+' / 6</b></span></div>'+
    (state.reason?'<span class="workout-status" role="status">'+esc(workoutReason55(state.reason))+'</span>':'')+'</div>'+
    '<div class="gym-grid">'+state.sessions.map(s=>campCard(w,s,state.reason)).join('')+'</div>';
  const history=card(dual('个人成长','Player development'),'<div class="controls">'+choose('practiceHistory')+gradeBadge(w,p)+'</div>'+
    '<p class="sub" data-hint>每人间隔 7 天。额外疲劳影响开场体力，3 天消退，近期负荷按个人恢复率下降。技术成长受个人潜力限制，力量、速度、弹跳、勾手、冷静与专注各最多加练 5 点。</p>'+
    trainingSummary52(p)+'<p class="sub" data-hint data-raw>'+dual('总评保留两位小数。技术与体能按位置权重计入，力量、冷静与专注影响比赛表现，不直接加总评。','OVR is shown to two decimals. Skills and stamina are weighted by position. Strength, composure and focus affect play without directly raising OVR.')+'</p>'+
    (last?.year===w.year?practiceLog(p):'')+
    (last?.year===w.year&&(!last.log||last.used>last.log.reduce((n,x)=>n+(x.slots??1),0))?'<p class="sub" data-raw>'+dual('旧记录只存最后一次增量，未计入新版明细。','Earlier workouts lack a full log and are excluded from totals.')+'</p>':'')+
    (last?.year===w.year&&!last.log?'<p class="practice-log">'+esc(last.date)+' · '+esc(last.title)+'　'+esc(gainText(last.gains))+'</p>':'')+
    (!last||last.year!==w.year?empty(dual('本季暂无专项训练记录。','No workouts logged this season.')):''));
  return intro+tab('sessions','专项加练','Workouts',camps)+
    (teamPlan?tab('load','训练与负荷','Training & Workload',teamPlan):'')+
    tab('history','训练记录','Training Log',history+leagueWorkouts(w));
}

function tacticalBox(w,g){
  if(!g.tacticalStats)return '';
  const labels={scorer:'第一得分点',playmaker:'主组织',secondary:'第二组织点',shooter:'无球射手',screen:'掩护顺下',post:'低位',cutter:'空切'};
  const fields=['initiated','passes','shots','assisted','threes','open','catchShoot','kicks'];
  const columns=['发起','传球','出手','助攻进球','三分出手','空位出手','接球投篮','突破分球'];
  const lines=(rows,name)=>Object.entries(rows).sort(([,a],[,b])=>b.initiated-a.initiated||b.shots-a.shots)
    .map(([id,line])=>tr([esc(name(id)),...fields.map(k=>line[k])]));
  const tracked=g.playmaking;
  const types={badPass:'传球',ballControl:'控球',charge:'进攻犯规',illegalScreen:'非法掩护'};
  const extra=tracked?'<p class="sub">持球时间为回合内模拟时间。每 36 分钟组织机会按新回合发起或产生潜在助攻的不同事件计算。</p>'+
    table(['球员','触球','持球时间','回合发起','传球尝试','完成传球','潜在助攻','转化率','组织机会 / 36 分钟','失误类型'],
      Object.entries(tracked).sort(([,a],[,b])=>b.opportunities-a.opportunities).map(([id,r])=>{
        const minutes=g.box[id]?.sec;
        return tr([esc(w.players[id]?.name??id),r.touches,Math.floor(r.seconds/60)+':'+String(r.seconds%60).padStart(2,'0'),
          r.initiations,r.attempted,r.completed,r.potential,r.potential?(100*r.assists/r.potential).toFixed(1)+'%':'—',
          minutes?(2160*r.opportunities/minutes).toFixed(1):'—',
          Object.entries(r.turnovers).map(([k,n])=>types[k]+' '+n).join(' · ')||'—']);
      })):
    '<p class="sub">触球、持球时间、完整传球及失误类型未在此历史比赛中记录。</p>';
  return '<details><summary>回合与角色诊断</summary>'+extra+[g.home,g.away].map(code=>{
    const t=g.tacticalStats[code];if(!t)return '';
    return '<h3>'+gameTeam(g,code)+'</h3>'+table(['角色',...columns],lines(t.roles,id=>labels[id]??id))+
      table(['球员',...columns],lines(t.players,id=>w.players[id]?.name??id));
  }).join('')+'</details>';
}
// Archives store [home, away]. Keep the game sheet and every replay score in the same order.
const period40=n=>n>4?'OT'+(n-4):'Q'+n;
const clock40=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const score40=(g,s)=>g.exhibition&&!g.warmup55?s.join('–'):esc(g.away)+' '+s[1]+'–'+s[0]+' '+esc(g.home);

function recap40(w,g,teamOf,justPlayed,attackLead){
  const order=[g.away,g.home],actions=g.playByPlay?.actions??[],clutch=g.playByPlay?.clutch;
  const code=id=>esc(id);
  const name=id=>esc(w.players[id]?.name??id);
  const format=g.playIn?dual('附加赛','Play-In'):g.series!=null?dual('季后赛','Playoffs'):dual('常规赛','Regular season');
  const mark=id=>'<span>'+clubMark(w,id)+code(id)+'</span>';
  const result='<div class="recap-result">'+mark(g.away)+'<b>'+g.score[1]+'</b><i>–</i><b>'+g.score[0]+'</b>'+mark(g.home)+'</div>';
  const splits='<div class="recap-splits"><div><b>'+dual('分节','Period')+'</b><span>'+code(g.away)+'</span><span>'+code(g.home)+'</span></div>'+
    g.periods.map((q,i)=>'<div><b>'+period40(i+1)+'</b><span>'+q[1]+'</span><span>'+q[0]+'</span></div>').join('')+'</div>';
  const gameTag='<div class="recap-date">'+esc(g.date)+'　·　'+format+'　·　'+dual('客队在前','Away first')+
    (g.simulationRules?'　/　R'+Number(g.simulationRules):'　/　'+dual('旧版','Legacy'))+'</div>';
  const banner='<div class="recap-banner">'+gameTag+'<div class="recap-line">'+result+splits+'</div></div>';

  const half=g.periods.slice(0,2).reduce((n,q)=>n+q[0]-q[1],0);
  const halfText=!half?dual('半场战平','Tied at the half'):code(half>0?g.home:g.away)+dual(' 半场领先 '+Math.abs(half)+' 分',' led by '+Math.abs(half)+' at halftime');
  const winner=code(g.score[0]>g.score[1]?g.home:g.away);
  const margin=Math.abs(g.score[0]-g.score[1]);
  const step=clutch?.winningShot??clutch?.decisive;
  const key=step==null?null:actions.find(a=>a.step===step&&a.points>0&&a.finisher);
  const shot=key&&key.step===clutch.winningShot&&key.outcome==='made';
  const buzzer=shot&&key.clock===0&&key.period===g.periods.length&&key===actions.at(-1);
  const headline=key?name(key.finisher)+' '+(buzzer?dual('压哨制胜','beats the buzzer for the win'):
    shot?dual('命中制胜球','hits the game-winner'):dual('取得最后一次领先','puts '+winner+' ahead for good')):
    winner+dual(' 以 '+margin+' 分取胜',' wins by '+margin);
  const stamp=key?period40(key.period)+'　'+clock40(key.clock)+'　/　'+score40(g,key.score):dual('分节走势','Game flow');
  const close=g.periods.at(-1);
  const context=halfText+' · '+(key?(key.assist?name(key.assist)+dual(' 助攻',' with the assist'):
    dual('本回合得到 '+key.points+' 分',key.points+'-point play')):
    period40(g.periods.length)+'　'+score40(g,close));
  const statLine=s=>{
    const reb=s.reb??s.trb??(s.orb!=null&&s.drb!=null?s.orb+s.drb:'—');
    return (s.pts??'—')+dual(' 分',' PTS')+'　'+reb+dual(' 篮板',' REB')+'　'+(s.ast??'—')+dual(' 助攻',' AST')+'　'+(s.sec/60).toFixed(1)+dual(' 分钟',' MIN');
  };
  const hero=key&&g.box[key.finisher];
  const lead='<article><div class="recap-kicker">'+stamp+'</div><h3>'+headline+'</h3><p>'+context+'</p>'+
    (hero?.sec?'<p>'+statLine(hero)+'</p>':'')+
    (key?'<div>'+btn(dual('查看关键回合','View key play')+'　›','recapTab','key','btn')+
      (w.players[key.finisher]?'　'+btn(dual('球员专栏','Player page'),'directoryPlayer',key.finisher,'link'):'')+'</div>':'')+'</article>';

  const leaders=order.map(id=>{
    const plan=g.plans?.[id];
    const top=Object.keys(g.box).filter(pid=>teamOf(pid)===id&&g.box[pid].sec>0)
      .sort((a,b)=>g.box[b].pts-g.box[a].pts)[0];
    if(!top)return '';
    const chosen=[plan?.feature,plan?.focus].find(pid=>pid&&teamOf(pid)===id&&g.box[pid]?.sec>0);
    const pid=chosen??top,s=g.box[pid];
    const link=id=>w.players[id]?btn(w.players[id].name,'directoryPlayer',id,'name'):name(id);
    const role=!chosen?dual('得分王','Top scorer'):chosen===plan.feature?dual('战术人选','Featured'):dual('主攻点','Go-to scorer');
    return '<div class="recap-player"><div><b>'+code(id)+'</b>'+link(pid)+'<span>'+role+'</span></div>'+
      '<p>'+statLine(s)+'</p>'+
      (pid!==top?'<small>'+dual('得分王','Top scorer')+' · '+link(top)+'　'+g.box[top].pts+dual(' 分',' PTS')+'</small>':'')+'</div>';
  }).join('');
  const feature='<div class="recap-focus">'+lead+(leaders?'<article>'+leaders+'</article>':'')+'</div>';

  // A coach can change the plan during a game. Describe recorded calls and the
  // final selection separately. Never fill missing reads from today's team plan.
  const names={driveKick:dual('突破分球','Drive and kick'),highPnR:dual('高位挡拆','High pick-and-roll'),
    postOut:dual('低位内外联动','Post and kick'),screens:dual('无球掩护','Off-ball screens'),freelance:dual('临场组织','Freelance')};
  const review=id=>{
    const counts=g.schemeCounts?.[id];
    if(!counts)return '';
    const plan=g.plans?.[id];
    const set=names[plan?.set]?plan.set:Object.keys(names).filter(k=>counts[k]>0&&k!=='freelance').sort((a,b)=>counts[b]-counts[a])[0]??'freelance';
    const called=Object.keys(names).reduce((n,k)=>n+(counts[k]??0),0),times=counts[set]??0;
    const calls=actions.filter(a=>a.side===(id===g.home?0:1)&&a.set);
    const target=plan?.feature;
    const group=calls.filter(a=>a.set===set),tagged=group.filter(a=>!target||a.setTarget===target);
    const heading=code(id)+' · '+(names[plan?.set]?dual('终场方案','Final plan'):dual('常用战术','Frequent set'));
    const reads=tagged.filter(a=>a.scouted).length;
    const note=set!=='freelance'&&group.length===times&&calls.length?
      (target?' · '+name(target)+dual(' 执行 '+tagged.length+' 次',' featured on '+tagged.length):'')+
      (tagged.length?dual(' · 对手预判 '+reads+' 次',' · Read by the defense '+reads+(reads===1?' time':' times')):''):'';
    return '<div><b>'+heading+'</b>　'+names[set]+'　'+times+' / '+called+dual(' 次',' calls')+note+'</div>';
  };
  const calls=attackLead+(order.includes(w.club)?[w.club]:order).map(review).join('');
  const next=justPlayed&&order.includes(w.club)&&w.schedule?.slice(w.cursor).find(f=>!f.score&&[f.away,f.home].includes(w.club));
  const reminder=next?btn(dual('本队下场','Up next')+' · '+next.date+'　'+next.away+' @ '+next.home+'　'+dual('比赛中心','Game Center')+' ›','nav','game','alt'):'';
  return '<div class="recap40" data-raw>'+banner+feature+(calls?'<div class="recap-calls">'+calls+'</div>':'')+reminder+'</div>';
}

function possessionReport(w,g){
  const report=g.playByPlay,name=id=>esc(w.players[id]?.name??g.guestNames55?.[id]??id??'—');
  const time=clock40;
  if(!report)return '<details><summary>归档回合记录</summary><p class="sub">完整回合与关键时段数据未归档。下方仅显示存档中保留的事件。</p>'+
    (g.log??[]).map(e=>list(period40(e.period)+' '+time(e.clock),disciplineText44(w,g,e),score40(g,e.score))).join('')+'</details>';
  const originLabels=Object.fromEntries(shotOrigins.map(([id,zh])=>[id,zh]));
  const playNames={putback:'补篮',drive:'突破',driveKick:'突破分球',swing:'转移球',pickRoll:'挡拆',post:'低位',pullUp:'运球投篮',highPost:'高位策应'};
  const intentNames={drain:'耗尽时间',protect:'保护球权',chaseThree:'追三分',quickTwo:'快速两分',lastShot:'保留最后一攻',create:'组织进攻'};
  const outcomes={made:'命中',missed:'未中',turnover:'失误',foul:'犯规',clock:'时间耗尽'};
  const matches={manualPrimary:'首选对位',manualSecondary:'备用对位',manualFallback:'自动补位',automatic:'自动对位',switch:'换防'};
  const priorities={primary:'首选得分手',secondary:'次选得分手',playmaker:'收官组织者'};
  const zones={paint:'篮下',mid:'中投',three:'三分'};
  const substitutions={unavailable:'无法出场','foul-out':'犯满',fouls:'犯规风险',score:'大比分','closing-offense':'收官进攻',
    'closing-defense':'收官防守','preferred-close':'首选收官阵容',closing:'收官',rotation:'常规轮换'};
  const teams=g.exhibition&&!g.warmup55?[conference(0),conference(1)]:[g.home,g.away],byStep=new Map(report.actions.map(a=>[a.step,a])),clutch=report.clutch;
  const spot=step=>{const a=byStep.get(step);return a?period40(a.period)+' '+time(a.clock)+' · '+name(a.finisher??a.turnover??a.initiator)+' · '+score40(g,a.score):'—';};
  const top=counts=>Object.entries(counts).sort(([,a],[,b])=>b-a).slice(0,3)
    .map(([id,n])=>name(id)+' '+n).join(' · ')||'—';
  const summary=clutch?'<h3>关键时段表现</h3><p class="sub" data-hint>第四节及加时赛最后 5 分钟，回合开始时分差不超过 5 分。</p>'+
    (clutch.totals.some(x=>x.actions)?table(['球队','进攻事件','得分','出手','助攻','失误','主要发起人','主要终结人'],
      (g.exhibition&&!g.warmup55?[0,1]:[1,0]).map(i=>{const x=clutch.totals[i];return tr([teams[i],x.actions,x.points,x.attempts,x.assists,x.turnovers,top(x.initiated),top(x.finished)])})):
      '<p class="sub">本场没有符合定义的关键时段回合。</p>')+
    (clutch.winningShot?'<p>制胜投篮 · '+spot(clutch.winningShot)+'</p>':clutch.decisive?'<p>最后一次取得领先 · '+spot(clutch.decisive)+'</p>':'')+
    (clutch.stop?'<p>关键防守回合 · '+spot(clutch.stop)+'</p>':'')+
    (clutch.runs.length?'<p>收官得分高潮 · '+clutch.runs.map(r=>teams[r.side]+' '+r.points+'–0').join(' · ')+'</p>':''):'';
  const periods=[...new Set(report.actions.map(a=>a.period))].reverse();
  const log=periods.map(period=>{
    const entries=report.actions.filter(a=>a.period===period);
    return '<details class="possession-period"><summary>'+(period<=4?'Q'+period:'OT'+(period-4))+' · '+entries.length+' 回合事件</summary>'+
      table(['计时','球队','发起 / 创造 / 终结','结果','对位 / 犯规','战术依据','在场阵容与换人'],
        entries.map(a=>{
          const factors=[originLabels[a.shotOrigin],a.backdownSeconds?'背打 '+a.backdownSeconds+' 秒':null,intentNames[a.intent],matches[a.matchupReason],priorities[a.priority],a.designatedScorer?'为第一得分点设计':null,
            {inside:'攻击篮下',outside:'外线投射'}[a.attackDirection],
            a.double?'遭遇包夹':null,a.edge>30?'可攻击对位':null,a.open?'空位':null,
            a.intentional?'战术犯规':null,a.offensiveFoul?'进攻犯规':null,
            a.contact!=null?'接触风险修正 '+(a.contact/10).toFixed(1)+'%':null,a.injury?'伤退 '+name(a.injury):null].filter(Boolean).join(' · ');
          const defenders=[a.defender?name(a.defender):'—',a.contester&&a.contester!==a.defender?name(a.contester):null].filter(Boolean).join(' / ');
          const foul=a.foul?'<small>犯规 '+name(a.foul)+' → '+name(a.target)+'</small>':'';
          const call=g.discipline44?.events?.[a.discipline44];
          const result=call?'<span data-raw class="disciplineCall44">'+esc(callLabel44(w,call))+'</span>':[playNames[a.play],zones[a.zone],outcomes[a.outcome],a.freeAttempts?a.points+'/'+a.freeAttempts+' FT':null].filter(Boolean).join(' · ');
          const lineup=report.lineups[a.lineup]??[];
          const changes=a.substitutions?g.substitutions.slice(...a.substitutions).map(s=>
            '<div>'+name(s.out)+' → '+name(s.in)+' · '+esc(substitutions[s.reason]??s.reason)+'</div>').join(''):'';
          return tr([time(a.start)+' → '+time(a.clock)+'<small>'+a.shotClock+'s</small>',teams[a.side],
            [a.initiator,a.creator,a.finisher].map(name).join(' / '),result+'<small>'+score40(g,a.score)+'</small>',defenders+foul,factors||'—',
            '<details><summary>在场与变动</summary>'+lineup.map((ids,side)=>'<div>'+teams[side]+' · '+ids.map(name).join(', ')+'</div>').join('')+changes+'</details>'],
          a.step===clutch?.winningShot||a.step===clutch?.decisive?'teamrow recap-key':a.step===clutch?.stop?'teamrow':'');
        }),'pinned-names')+'</details>';
  }).join('');
  const deviations=g.done&&g.startTargets?[g.home,g.away].flatMap(code=>Object.entries(g.startTargets[code]).flatMap(([id,target])=>{
    const minutes=(g.box[id]?.sec??0)/60;
    if(Math.abs(minutes-target)<5)return [];
    const reasons=[...new Set(g.substitutions.filter(row=>[row.in,row.out].includes(id)).map(row=>substitutions[row.reason]))];
    if(g.box[id]?.pf>=6)reasons.unshift('犯满');
    if(g.medical?.injuries?.some(row=>row.id===id))reasons.unshift('伤退');
    if(g.discipline44?.ejected?.[id])reasons.unshift(dual('驱逐出场','Ejected'));
    if(g.discipline44?.absences?.[id])reasons.unshift(esc(absenceLabel44(g.discipline44.absences[id],true)));
    return [tr([name(id),target,minutes.toFixed(1),reasons.filter(Boolean).join(' · ')||'—'])];
  })):[];
  return summary+(deviations.length?'<details><summary>目标分钟偏差</summary>'+table(['球员','目标分钟','实际分钟','记录的换人因素'],deviations)+'</details>':'')+
    '<h3>完整回合记录</h3>'+log;
}
function gameTeam(g,code){return g.exhibition&&!g.warmup55?conference(code===g.home?0:1):team(code);}
export function boxView(w,g,{justPlayed=false}={}) {
  const codes=[g.home,g.away],slots=['PG','SG','SF','PF','C'];
  const label=code=>gameTeam(g,code);
  const order=g.exhibition&&!g.warmup55?[0,1]:[1,0];
  const archivedName=id=>warmPlayer59(w,g,id);
  const opening=g.stints?.[0]?[g.stints[0].home,g.stints[0].away]:g.playByPlay?.lineups?.[0];
  const starters=order.map(side=>{
    const code=codes[side];
    const lineup=g.starters?.[code]??opening?.[side]??(g.exhibition&&!g.steps?g.plans?.[code]?.rotation.slice(0,5):null);
    return tr([esc(label(code)),...(lineup?.length===5?lineup.map((id,i)=>archivedName(id)+(opening?.[side]?.[i]===id?small(slots[i]):'')):Array(5).fill('—'))]);
  });
  const teamOf=id=>g.teamOf?.[id]??codes.find((code,side)=>g.rosters?.[code]?.includes(id)||g.starters?.[code]?.includes(id)||g.stints?.some(s=>s[side===0?'home':'away']?.includes(id)));
  const unassigned=Object.entries(g.box).filter(([id,line])=>line.sec&&!codes.includes(teamOf(id)));
  const stats=(entries,preserveMissing=true)=>table(['球员',...statColumns],entries.map(([id,s])=>tr([archivedName(id),
    ...statCells(s,false,{preserveMissing})])),'pinned-names box-score');
  const sorted=order.map(i=>codes[i]);
  const tactics=playBreakdown(g,{table,tr,gameTeam,dual,archivedName})+shotReview(g,sorted,teamOf,archivedName);
  // Before the first possession box and teamOf are empty. The exhibition roster
  // remains fixed, including reserves who have yet to play.
  if(g.exhibition&&!g.done){
    return sorted.map(code=>{
      const ids=g.rosters?.[code]??g.plans?.[code]?.rotation??Object.keys(g.box).filter(id=>teamOf(id)===code);
      const entries=ids.map(id=>[id,g.box[id]??{}]);
      return '<h3>'+label(code)+'</h3>'+stats(entries,false);
    }).join('')+tactics+tacticalBox(w,g)+possessionReport(w,g);
  }
  const conduct=gameConduct44(w,g);
  const box=conduct+'<h3>归档首发阵容</h3>'+table(['球队',...slots.map((_,i)=>i+1)],starters)+
    sorted.map(code=>'<h3>'+label(code)+'</h3>'+stats(Object.entries(g.box).filter(([id,s])=>teamOf(id)===code&&s.sec).sort((a,b)=>b[1].pts-a[1].pts))).join('')+
    (unassigned.length?'<h3>球队未核验</h3>'+stats(unassigned):'');
  const roles=tacticalBox(w,g),replay=possessionReport(w,g);
  if(g.done&&!g.exhibition){
    const attack=attackReport(g,{club:w.club,esc,dual});
    const panels=[['box',dual('全场数据','Box score'),box],['tactics',dual('战术分析','Tactics'),attack.panel+tactics+roles],
      ['replay',dual('逐回合记录','Play-by-play'),conduct+replay]].filter(([, ,html])=>html);
    return recap40(w,g,teamOf,justPlayed,attack.lead)+'<div class="recap-tabs" data-raw>'+
      panels.map(([key,title])=>'<button data-action="recapTab" data-value="'+key+'" aria-controls="recap-'+key+'" aria-pressed="false">'+title+'</button>').join('')+'</div>'+
      panels.map(([key,,html])=>'<section class="recap-panel" id="recap-'+key+'" hidden>'+html+'</section>').join('');
  }
  return '<div class="sub">Simulation · '+(g.simulationRules?'R'+Number(g.simulationRules):'Legacy / unversioned')+'</div>'+
  (g.exhibition&&!g.warmup55?'':'<div class="score"><div>'+clubMark(w,g.away)+esc(g.away)+'<strong>'+g.score[1]+'</strong></div><div>'+(g.done?'终场':'第 '+g.period+' 节')+small(g.date)+'</div><div>'+clubMark(w,g.home)+esc(g.home)+'<strong>'+g.score[0]+'</strong></div></div>')+
  table(['球队',...g.periods.map((_,i)=>i<4?'Q'+(i+1):'OT'+(i-3))],order.map(i=>tr([g.exhibition&&!g.warmup55?conference(i):codes[i],...g.periods.map(q=>q[i])])))+
  tactics+box+roles+replay;
}
function warmLabel59(kind){
  return kind==='summer'?dual('夏季联赛','Summer League'):dual('季前赛','Preseason');
}
const teamCode59=(w,id)=>clubDisplay(w,id).code;
function warmMatch59(w,f){
  return f.home&&f.away?teamCode59(w,f.away)+' @ '+teamCode59(w,f.home):dual('等待对阵确定','Matchup pending');
}
function warmPlayer59(w,g,id){
  return w.players[id]?player(w.players[id]):esc(g.guestNames55?.[id]??id);
}
function jumpButton59(f){
  return btn(dual('跳入'+warmLabel59(f.kind)+' · Jump In','Jump In · '+warmLabel59(f.kind)),'advance','jumpWarmup','btn');
}
function warmMenu59(){
  return btn(dual('夏联与季前赛','Summer & preseason'),'warmups55');
}
function warmCard59(w,jump,opener,controls){
  const side=code=>'<div>'+teamBadge(w,code)+'<strong>'+esc(teamCode59(w,code))+'</strong></div>';
  const matchup=jump.home&&jump.away?'<div class="score">'+side(jump.away)+'<div>@'+small(jump.date)+'</div>'+side(jump.home)+'</div>':
    '<p>'+esc(jump.date)+' · '+warmMatch59(w,jump)+'</p>';
  const own=w.schedule.find(g=>[g.home,g.away].includes(w.club))??opener;
  return card(warmLabel59(jump.kind),matchup+'<div class="warm-cta59" data-raw>'+jumpButton59(jump)+
    btn(dual('直接模拟','Sim to final'),'warmNext55')+
    '</div><details class="regular59"><summary>'+dual('本队揭幕战','Team opener')+' · '+own.date+' · '+esc(warmMatch59(w,own))+'</summary>'+
    (showcase59(w,own)?'<p>'+esc(showcase59(w,own))+'</p>':'')+controls+'</details>',btn(dual('考察安排与赛程','Squads & schedule'),'warmups55'));
}
function warmResults59(w,jump){
  const group=w.warmupView55.games.filter(f=>f.kind===jump.kind);
  const at=Math.max(0,group.findIndex(f=>f.date===jump.date));
  const start=Math.max(0,Math.min(at-2,group.length-5));
  const rows=group.slice(start,start+5).map(f=>{
    const ours=f.home===w.club?0:1;
    const result=f.score?[f.score[ours],f.score[1-ours]]:null;
    const line=result?(result[0]>result[1]?'W ':'L ')+result.join('–'):
      f.date===jump.date?dual('下一场','Next'):dual('待赛','Upcoming');
    const link=result?btn(dual('赛后数据','Box score'),'warmups55',f.date):'';
    return tr([esc(f.date.slice(5)),esc(warmMatch59(w,f)),line,link],f.date===jump.date?'warm-next59':'');
  });
  return card(warmLabel59(jump.kind)+dual('赛程',' schedule'),
    table([dual('日期','Date'),dual('客队 @ 主队','Away @ Home'),dual('本队比分','Team score'),''],rows,'warm-recent59'));
}
function gameSchedule38(w,next){
  return '<div class="schedule38">'+card('球队日程',monthGrid(w,undefined,false,'',false))+
    '<div class="stack">'+next+card('本队最近战报',results(w,6))+'<div class="star-box38">'+starEntry(w)+'</div></div></div>';
}
// Keep the score, substitutions and controls on the court. Detailed reports are built on demand.
function liveDesk39(w,g,controls){
  const order=[1,0],codes=[g.home,g.away];
  const time=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  const period=n=>n<=4?'Q'+n:'OT'+(n-4);
  const stop=w.league?.paused?.[0];
  const alert=stop?'<button class="alt timeout39" data-action="liveDecision39">'+esc(stop.detail||dual('待处理','Decision required'))+' ›</button>':'';
  const scoreTeam=i=>'<div class="live-side39">'+clubMark(w,codes[i])+'<span>'+esc(teamCode59(w,codes[i]))+'</span><strong>'+g.score[i]+'</strong></div>';
  const score='<div class="score" data-raw>'+scoreTeam(1)+'<div class="live-clock39"><b>'+period(g.period)+'</b><strong>'+time(g.clock)+'</strong><small>'+
    (alert?dual('暂停','Timeout'):dual('比赛中','Live'))+'</small></div>'+scoreTeam(0)+'</div>';
  const periods=table([dual('球队','Team'),...g.periods.map((q,i)=>period(i+1)),'TOT'],order.map(i=>tr([esc(teamCode59(w,codes[i])),...g.periods.map(q=>q[i]),'<b>'+g.score[i]+'</b>'])));
  const unit=i=>{
    const team=codes[i];
    const slots=['PG','SG','SF','PF','C'];
    const lineup=g.warmup55&&!g.steps&&!g.five?.[i]?.length?g.plans?.[team]?.rotation?.slice(0,5):g.five?.[i];
    const rows=(lineup??[]).map((id,k)=>{
      const z=g.box[id]??{},out=g.medical?.out?.[id];
      return tr([slots[k],warmPlayer59(w,g,id)+(out?'<em>'+(g.discipline44?.ejected?.[id]?dual('驱逐','Ejected'):dual('伤退','Out'))+'</em>':''),z.pts??0,(z.orb??0)+(z.drb??0),z.ast??0]);
    });
    return '<section><h3>'+teamBadge(w,team)+'</h3>'+table(['',dual('球员','Player'),'PTS','REB','AST'],rows)+'</section>';
  };
  const log=g.log?.length?g.log.slice(-24).reverse().map(e=>'<li><div><time>'+period(e.period)+' · '+time(e.clock)+'</time><b>'+esc(g.discipline44?.events?.[e.discipline44]?.team??e.team)+'</b><strong>'+e.score[1]+' – '+e.score[0]+'</strong></div><p'+(e.discipline44!=null?' data-raw class="disciplineCall44"':'')+'>'+esc(disciplineText44(w,g,e))+'</p></li>').join(''):'<li>'+dual('等待开球','Waiting for tipoff')+'</li>';
  const heading=g.warmup55?warmLabel59(g.summer55?'summer':'pre'):dual('比赛现场','Live game');
  const tools='<div class="live-links39">'+(w.phase==='playoffs'?btn(dual('返回季后赛','Playoffs'),'nav','playoffs'):'')+(g.warmup55?'':btn(dual('战报与日程','Schedule & results'),'gameExtras39'))+btn(dual('技术统计与复盘','Box score & analysis'),'matchStats39')+'</div>';
  return '<div class="live39"><section class="card court39"><div class="panelhead"><h2>'+heading+'</h2>'+tools+'</div>'+
    score+alert+'<div class="live-units39" data-local39>'+periods+gameConduct44(w,g)+'<div class="onfloor39">'+order.map(unit).join('')+'</div></div>'+
    controls+'</section><section class="card events39"><div class="panelhead"><h2>'+dual('回合记录','Play-by-play')+'</h2><small>'+esc(teamCode59(w,g.away))+' – '+esc(teamCode59(w,g.home))+'</small></div><ol tabindex="0" data-local39>'+log+'</ol></section></div>';
}
// Render only confirmed results. Buttons to open game archives return after commit.
export function calendarMatch64(w,g){
  const code=id=>esc(teamCode59(w,id));
  const side=(id,n)=>'<div><span class="team-label">'+clubMark(w,id)+
    esc(isEnglish()?id:clubDisplay(w,id).nickname)+'</span><strong>'+(g.score?g.score[n]:code(id))+'</strong></div>';
  const title=warmMatch59(w,g);
  const status=g.score?dual('完赛','Final'):dual('模拟中','Simulating');
  const panel=text=>'<div class="panelhead"><h2>'+text+'</h2></div>';
  const score=panel(dual('比赛现场','Live game'))+'<div class="score">'+side(g.away,1)+
    '<div>'+esc(g.date.slice(5))+small(status)+'</div>'+side(g.home,0)+'</div>';
  const games=w.schedule.filter(f=>f.score).slice(-5).reverse();
  const recent=panel(dual('本队最近战报','Recent results'))+(games.length?
    table([dual('日期','Date'),dual('客队 @ 主队','Away @ Home'),dual('客 : 主','Away : Home'),dual('赛果','Result')],
      games.map(f=>tr([esc(f.date.slice(5)),esc(warmMatch59(w,f)),f.score[1]+' : '+f.score[0],
        (f.score[0]>f.score[1])===(f.home===w.club)?dual('胜','W'):dual('负','L')]))):
    empty(dual('暂无已完场比赛。','No completed games.')));
  return {score,recent,title};
}
export function game(w,extras=false) {
  if(w.live?.warmup55){
    const g=w.live;
    return head(dual('比赛中心','Game Center'),g.date+' · '+esc(warmMatch59(w,g)))+
      liveDesk39(w,g,'<div class="controls" data-raw>'+
        btn(dual('推进一回合','Next play'),'advance','possession','btn')+btn(dual('模拟本节','Finish period'),'advance','quarter')+
        btn(dual('模拟全场','Finish game'),'advance','game')+
        (w.warmupView55?.beforeSigning59?btn(dual('快进至签约日','Sim to signings'),'advance','finishBeforeSigning'):'')+'</div>');
  }
  if(w.live?.exhibition)return liveStars(w);
  if(w.postseason&&w.phase==='playoffs'&&!w.live)
    return head('比赛中心','季后赛 · 本队决策')+gameSchedule38(w,card('季后赛备战',btn('查看对阵和下一步','nav','playoffs','btn')));
  if(!w.next) {
    const [title,copy,label,page]=decision(w);
    return head('比赛中心',seasonLabel(w)+' · 联盟比赛')+gameSchedule38(w,card(title,'<p class="sub">'+copy+'</p>'+btn(label,'nav',page,'btn')));
  }
  const f=w.next,g=w.live;
  const gameControls='<div class="controls">'+[['possession','推进一回合'],['quarter','模拟本节'],['game','模拟全场'],['nextClub','前往本队比赛']].map(([v,l],i)=>btn(l,'advance',v,i===0?'btn':'alt')).join('')+
    (['0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&[f.home,f.away].includes(w.club)?btn('审阅本场防守对位','coachMatchup'):'')+'</div>';
  const jump=!g&&!extras&&w.warmupView55?.jump;
  const heading=head('比赛中心',jump?seasonLabel(w)+' · '+warmLabel59(jump.kind):phase(w)+' · '+f.date+' · '+team(f.away)+'客场挑战'+team(f.home));
  if(g&&!extras)return heading+liveDesk39(w,g,gameControls);
  return (extras?'':heading)+
    '<div class="grid game-now38"><div class="stack">'+(extras?'':jump?warmCard59(w,jump,f,gameControls):card('比赛现场','<div class="score"><div>'+teamBadge(w,f.away)+'<strong>'+f.away+'</strong></div><div>@'+small('未开赛')+'</div><div>'+teamBadge(w,f.home)+'<strong>'+f.home+'</strong></div></div>'+gameControls,w.warmupView55&&!g?btn(dual('夏联与季前赛','Summer League & Preseason'),'warmups55','','btn') :''))+(jump?warmResults59(w,jump):card('本队最近战报',results(w,5)))+'<div class="star-box38">'+starEntry(w)+'</div></div><div class="stack">'+
    (w.postseason&&w.phase==='playoffs'?card('季后赛',btn('返回季后赛','nav','playoffs')):
    card('时间推进',monthGrid(w,(jump?.date??w.date).slice(0,7),false,jump?.date??(f.date.startsWith(w.date.slice(0,7))?f.date:w.date),false)+'<div class="controls">'+[['day','一天'],['week','一周'],['month','30 天'],['playoffs','至季后赛'],['season',w.postseason?'至常规赛结束':'至赛季结束']].map(([k,v])=>btn(v,'advance',k)).join('')+'</div><div class="controls"><input aria-label="目标日期" id="targetDate" type="date" min="'+w.date+'" max="'+(w.calendar?.end??'2004-06-30')+'" value="'+(jump?.date??f.date)+'">'+btn('至指定日期','advance','date')+'</div>'))+
    '</div></div>';
}
export function universes(w,u,all,otherSaveLibrary=null) {
  const upgradeStatus=u.installedRelease&&u.installedRelease!==u.release?
    '<p class="note" role="status">'+esc('已安装 '+u.installedRelease+'，本地服务正在运行 '+u.release+'。')+' <span>双击 start.cmd 更新本地服务，然后刷新此页。</span></p>':
    w.engine!==u.latestEngine&&w.live?'<p class="note" role="status">比赛尚未结束。赛后可以将进度升级为独立分支。</p>':'';
  const ownership=u.openingClubs?card('球队经营',
    '<p class="sub">选择 2003 至 2026 年的选秀前夜开新档，或在当前宇宙接管另一支球队。</p>'+
    '<div class="controls">'+btn('选年份与球队开局','new','','btn')+
    (!w.live?btn('换队并建立分支','takeover'):'<span class="sub">请在当前比赛结束后换队。</span>')+'</div>'):'';
  const tools='<div class="controls">'+btn('保存为新分支','fork','','btn')+(!ownership?btn('新建种子宇宙','new'):'')+
    (u.upgradable?btn('以新版开局建立分支','upgrade'):'')+(u.forwardUpgrade?btn('将进度升级为独立分支','upgrade-progress'):'')+
    btn('导出当前宇宙','export')+'<label class="alt">导入存档<input type="file" id="importFile" accept=".json" hidden></label>'+
    (u.branchTrash?btn('分支回收站','showBranchTrash'):'')+'</div>';
  const rows=all.map((x,i)=>{
    const open=x.id===u.id?tag('当前'):btn('进入','switch',x.id);
    const remove=u.branchTrash&&i!==0&&x.id!==u.id?btn('删除','trashBranch',x.id,'alt branch-delete'):'';
    return tr([esc(x.name),esc(x.club??'—'),esc(x.date),phases[x.phase],esc(x.engine??'—'),x.revision,
      '<div class="timeline-actions">'+open+remove+'</div>']);
  });
  return head('平行宇宙管理','每项决策自动存入 SQLite。保存节点会建立独立副本，原时间线可继续推进。',true)+
  upgradeStatus+
    (otherSaveLibrary?'<div class="controls">'+btn(otherSaveLibrary,'openSaveLibrary')+'</div>':'')+
  ownership+card('时间线',tools+table(['名称','经营球队','日期','阶段','引擎','修订','操作'],rows,'timeline-list')+
    (w.engine==='0.9.9'?'<p class="sub">导出包含角色会谈，只应与可信接收者分享。</p>':''))+
  '<div class="section">'+card('存档信息',list('RNG',String(w.seed),'开局种子')+list('VER',w.engine+' / '+w.dataset,'引擎 / 数据包')+
    list('APP',u.release,'应用版本')+(u.careerArchives&&w.engine===u.latestEngine&&!w.retirement&&!w.live?btn('建立退役系统分支','retirement'):'')+
    (w.retirement?small('退役系统已启用'):''))+'</div>'+
  (w.league?card('追加赛季资料', '<p>赛季覆盖至 '+w.league.available+'–'+String(w.league.available+1).slice(-2)+'。赛季包按年份追加到当前宇宙。</p><label class="alt">选择赛季包 JSON<input type="file" id="seasonPack" accept=".json" hidden></label>'):'');
}

export function branchTrash(branches,requested=0,selected=new Map()){
  const en=isEnglish();
  const size=Math.max(2,Math.floor(((globalThis.innerHeight||800)*.5-60)/68));
  const pages=Math.ceil(branches.length/size),page=Math.max(0,Math.min(pages-1,Math.floor(Number(requested)||0)));
  const pager=pages<=1?'':'<div class="controls" id="trashPager">'+
    (page?btn(en?'Previous':'上一页','showBranchTrash',String(page-1)):'')+
    '<span>'+(page+1)+' / '+pages+' · '+branches.length+(en?' timelines':' 条分支')+'</span>'+
    (page+1<pages?btn(en?'Next':'下一页','showBranchTrash',String(page+1)):'')+'</div>';
  const subset=branches.slice(page*size,(page+1)*size);
  const tools='<div class="controls trash-tools"><label><input id="trashPage38" type="checkbox" '+(subset.every(b=>selected.has(b.id))?'checked':'')+'>'+(en?'Select page':'全选本页')+'</label><span id="trashCount38">'+(en?'Selected ':'已选 ')+selected.size+'</span><button type="button" class="alt branch-delete" data-action="reviewBatch" data-value="'+page+'" '+(selected.size?'':'disabled')+'>'+(en?'Delete selected permanently':'彻底删除所选分支')+'</button></div>';
  return '<h2>'+(en?'Deleted Timelines':'分支回收站')+'</h2>'+pager+(branches.length?tools+table(en?['Select','Name','Team','Date','Actions']:['选择','名称','经营球队','日期','操作'],subset.map(b=>
    tr(['<input aria-label="'+esc((en?'Select ':'选择 ')+b.name)+'" type="checkbox" data-trash-id="'+esc(b.id)+'" data-revision="'+b.revision+'" '+(selected.has(b.id)?'checked':'')+'>','<span data-raw>'+esc(b.name)+'</span>',esc(b.club??'—'),esc(b.date),'<div class="timeline-actions">'+
      btn(en?'Restore':'恢复','restoreBranch',b.id)+btn(en?'Delete permanently':'彻底删除','reviewPurge',JSON.stringify({id:b.id,revision:b.revision,page}),'alt branch-delete')+
      '</div>'])),'timeline-list'):empty(en?'Trash is empty':'回收站是空的'));
}


// Career and season totals come from the ledger, not the subset of games with shot locations.
export function comparePlayers(w,state,readFinals){
  const pool=directoryPool(w.players).filter(eligibleForComparison);
  const title='<div class="page-head pd-title"><h1 class="page-title">'+dual('球员对比','Player Comparison')+'</h1>';
  if(pool.length<2)return title+'</div><p>'+dual('暂无足够的球员数据。','Not enough players to compare.')+'</p>';
  const players=['left','right'].map((side,i)=>pool.find(p=>p.id===state[side])??pool.find(p=>p.id===['jamesle01','paulch01'][i])??pool[i]);
  if(players[0]===players[1]&&!state.right)players[1]=pool.find(p=>p!==players[0]);
  const select=(k,label,choices,value)=>'<select aria-label="'+label+'" data-duel="'+k+'">'+options(choices,value)+'</select>';
  const picker=(side,letter)=>'<span class="duel-picker"><input type="search" role="combobox" autocomplete="off" aria-expanded="false" aria-autocomplete="list" '+
    'maxlength="100" spellcheck="false" data-duel-search="'+side+'" aria-controls="duel-list-'+side+'" aria-label="'+dual('搜索球员 ','Search player ')+letter+'" '+
    'placeholder="'+dual('球员名或 1995 公牛','Player or 1995 CHI')+'"><span hidden id="duel-list-'+side+'" role="listbox" aria-label="'+dual('匹配球员 ','Player matches ')+letter+'"></span></span>';
  const stats=[],honors=[],selected=[],advanced=[],realSeasons=[];
  const stages=new Map((w.history??[]).map(h=>[h.year,h]));
  const firstSimYear=w.historyStart79??2003;
  if(!stages.has(w.year))stages.set(w.year,w);
  const teamGames=(season,p)=>season?.appearances?.[p.id]?.teams??season?.lifecycle?.season?.appearances?.[p.id]?.teams??{};
  const cards=players.map((p,i)=>{
    const key=i?'yearB':'yearA';
    const historicalChoice=!!state[key]&&Number(state[key])<firstSimYear;
    const needLog=state.phase==='finals'&&!p.historical58&&!historicalChoice&&!!readFinals;
    const log=needLog?readFinals(p.id,i):null;
    const finals=log?.rows?playerSeasonRows(w,p.id,'finals',log.rows):[];
    const track=comparisonLedger(w,p.id,finals);
    const awards=[...track.accolades.map(a=>['pts','reb','ast','stl','blk'].includes(a.award)?{...a,award:'leader-'+a.award}:a),...(w.retirement?.honors??[]).filter(a=>a.id===p.id).map(a=>({...a,award:a.kind}))];
    for(const row of track.rows){
      const coach=realCoaches63[row.year];
      if(row.historical&&row.season.gp&&coach&&row.teams.includes(coach[0]))awards.push({year:row.year,award:'coach',team:coach.join(' · ')});
    }
    for(const season of stages.values()){
      const calendar=season.awardCalendar;
      for(const row of calendar?.leaders??[])if(row.id===p.id)awards.push({award:'leader-'+row.stat,year:season.year});
      // Coach of the Year belongs to a team. Only associate seasons with verified appearances for that club.
      for(const row of calendar?.published?.coach??season.awards?.coach??[]){
        if(teamGames(season,p)[row.team]>0)awards.push({award:'coach',year:season.year,team:row.team});
      }
    }
    const years=[...new Set([...track.rows,...awards].map(a=>a.year).filter(Number.isFinite))].sort((a,b)=>b-a);
    const year=years.find(y=>String(y)===state[key]);
    const row=track.rows.find(r=>r.year===year);
    selected.push(year);
    const real=track.rows.filter(r=>r.historical&&(!year||r.year===year));
    realSeasons.push(real);
    for(const r of real)if(r.advanced)advanced.push({name:p.name,year:r.year,line:r.advanced});
    const teams=row?.historical?(state.phase!=='season'&&row.postTeam?[row.postTeam]:row.teams)
      .map(id=>historicalClub79(stages.get(year),id)?.code??id):Object.keys(teamGames(stages.get(year),p));
    const missing=needLog&&(!log||log.error);
    const s=missing?{gp:0}:year?(row?.[state.phase]??{gp:0}):track.totals[state.phase];
    const games=missing?(log?.error?dual('档案缺失','Unavailable'):'…'):!s.gp&&(p.historical58||row?.historical)?'—':s.gp;
    stats.push(s);
    honors.push(awards.filter(a=>!year||a.year===year));
    const letter=i?'B':'A';
    return '<section class="duel-card">'+playerAvatar(p,letter)+'<div>'+btn(p.name,p.historical58?'directoryPlayer':'player',p.id,'link')+
      '<p>'+esc([playerPositions(p),p.history79?dual('历史球员','Historical player'):p.status==='retired'?dual('已退役','Retired'):null,teams.join(' / '),games+dual(' 场',' GP')].filter(Boolean).join(' · '))+'</p></div>'+
      picker(i?'right':'left',letter)+
      select(key,dual('赛季 ','Season ')+letter,[['all',dual('生涯','Career')],...years.map(y=>[String(y),seasonLabel({year:y})+(y<firstSimYear?dual(' · 现实',' · Actual'):'')])],year?String(year):'all')+'</section>';
  });
  const avg=state.mode==='avg';
  const ratio=(a,b)=>Number.isFinite(a)&&b>0?100*a/b:null;
  const fields={出场:s=>s.gp,分钟:s=>s.sec==null?null:s.sec/60,得分:'pts',篮板:'reb',助攻:'ast',抢断:'stl',盖帽:'blk',失误:'tov',犯规:'pf',
    '投篮%':s=>ratio(s.fgm,s.fga),投篮命中:'fgm',投篮出手:'fga','三分%':s=>ratio(s.threes,s.threeAtt),三分命中:'threes',三分出手:'threeAtt',
    '罚球%':s=>ratio(s.ftm,s.fta),罚球命中:'ftm',罚球出手:'fta',前场板:'orb',后场板:'drb',
    'eFG%':s=>s.fgm==null||s.threes==null?null:ratio(s.fgm+s.threes*.5,s.fga),'TS%':s=>s.fga==null||s.fta==null?null:ratio(s.pts,2*(s.fga+.44*s.fta))};
  const values=Object.entries(fields).map(([k,f])=>[k,...stats.map(s=>{
    const n=typeof f==='function'?f(s):s[f];
    if(!s.gp||n==null)return null;
    return n/(avg&&k!=='出场'&&!k.endsWith('%')?s.gp:1);
  })]);
  const wins=[0,0];
  const terms=['GP','MIN','PTS','REB','AST','STL','BLK','TOV','PF','FG%','FGM','FGA','3P%','3PM','3PA','FT%','FTM','FTA','OREB','DREB','eFG%','TS%'];
  function bars([name,a,b],index){
    const percent=name.endsWith('%'),digits=percent||avg&&name!=='出场'||name==='分钟'?1:0;
    const pair=[a,b].map(v=>Number.isFinite(v)?+v.toFixed(digits):null);
    const valid=!pair.includes(null),scale=valid?Math.max(...pair,1):1;
    let winner=-1;
    if(valid&&pair[0]!==pair[1]&&!['投篮出手','三分出手','罚球出手','分钟'].includes(name)){
      winner=(pair[0]>pair[1])!==['失误','犯规'].includes(name)?0:1;
      wins[winner]++;
    }
    const bar=i=>'<div class="d'+i+(i===winner?' lead':'')+'">'+(pair[i]==null?'—':pair[i]+(percent?'%':''))+'<i style="width:'+(valid?100*pair[i]/scale:0)+'%"></i></div>';
    return '<div class="duel-row">'+bar(0)+'<span>'+esc(dual(name,terms[index]))+'</span>'+bar(1)+'</div>';
  }
  const lines=values.map(bars);
  const axes=['得分','篮板','助攻','投篮%','抢断','盖帽'];
  const point=(i,r)=>[175+r*Math.sin(i*Math.PI/3),136-r*Math.cos(i*Math.PI/3)].map(n=>n.toFixed(1));
  const poly=rs=>'<polygon points="'+rs.map((r,i)=>point(i,r).join(',')).join(' ')+'"/>';
  const grid=[20,40,60,80,100].map(r=>poly(axes.map(()=>r))).join('');
  const axis=axes.map((k,i)=>{const [x,y]=point(i,123);return '<path d="M175 136L'+point(i,100).join(' ')+'"/><text x="'+x+'" y="'+y+'" dy=".35em">'+(isEnglish()?['PTS','REB','AST','FG%','STL','BLK'][i]:k)+'</text>';}).join('');
  const radar=stats.every(s=>s.fga&&['fgm','pts','ast','reb','stl','blk'].every(k=>Number.isFinite(s[k])))?'<svg viewBox="0 0 350 272" role="img" aria-label="'+dual('场均数据雷达图','Per-game radar chart')+'"><g fill="none" stroke="#d7dce1">'+grid+axis+'</g>'+
    stats.map((s,i)=>'<g stroke="'+(i?'#00847f':'#d76421')+'" stroke-width="2" fill="'+(i?'#00847f':'#ef732f')+'" fill-opacity=".18">'+
      poly([s.pts/40,s.reb/20,s.ast/15,s.fgm/s.fga/.8,s.stl/4,s.blk/5].map(v=>100*Math.min(1,v/s.gp)).map((v,j)=>j===3?100*Math.min(1,s.fgm/s.fga/.8):v))+'</g>').join('')+'</svg><p class="sub" data-hint="duelScale">'+dual('雷达图按场均展示，六轴外圈依次为 40 分、20 板、15 助、80%、4 断、5 帽。','Per game. Outer limits: 40 PTS, 20 REB, 15 AST, 80% FG, 4 STL and 5 BLK.')+'</p>':'<p>'+dual('所选时段缺少部分统计，暂不显示雷达图。','Incomplete records for this selection. Radar unavailable.')+'</p>';
  const labels={champion:'NBA Champion',mvp:'MVP',fmvp:'Finals MVP',dpoy:'Defensive Player',roy:'Rookie of the Year',
    mip:'Most Improved',sixth:'Sixth Man',allNBA:'All-NBA',allDefense:'All-Defensive',allRookie:'All-Rookie',
    allStar:'All-Star',allStarMvp:'All-Star MVP',weekly:'Player of the Week',hall:'Hall of Fame',jersey:'Jersey retired',
    'leader-pts':'Scoring leader','leader-reb':'Rebound leader','leader-ast':'Assist leader','leader-stl':'Steals leader','leader-blk':'Blocks leader',coach:'Team · Coach of Year'};
  const names={...awardNames,mvp:'常规赛 MVP',fmvp:'总决赛 MVP',hall:'名人堂',jersey:'球衣退役',coach:'所在队 · 最佳教练',
    'leader-pts':'得分王','leader-reb':'篮板王','leader-ast':'助攻王','leader-stl':'抢断王','leader-blk':'盖帽王'};
  const categories=[...new Set([...Object.keys(labels),...honors.flat().map(a=>a.award)])];
  const trophy=categories.map(key=>{
    const records=honors.map(rows=>rows.filter(a=>a.award===key));
    const count=i=>{
      const text=records[i].map(a=>[a.date??a.calendarYear??seasonLabel(a),a.team,a.number?'#'+a.number:'',
        ['allNBA','allDefense','allRookie'].includes(key)&&a.tier?dual('第 '+a.tier+' 阵','Team '+a.tier):''].filter(Boolean).join(' · ')).join(' / ');
      const since={mvp:1955,fmvp:1968,dpoy:1982,roy:1952,mip:1985,sixth:1982,allDefense:1968,allRookie:1962,allStar:1950,
        allStarMvp:1950,weekly:1979,'leader-reb':1950,'leader-stl':1973,'leader-blk':1973,coach:1962,jersey:Infinity,hall:Infinity};
      const realOnly=players[i].historical58||selected[i]<firstSimYear;
      const unavailable=realOnly&&!realSeasons[i].some(r=>r.year>=(since[key]??1946));
      const count=unavailable&&!records[i].length?'—':records[i].length;
      return '<b title="'+esc(text)+'" class="d'+i+(records[i].length?' earned':'')+'">'+count+'</b>';
    };
    return '<div class="pd-award" data-award="'+esc(key)+'">'+count(0)+'<span>'+esc(dual(names[key]??key,labels[key]??key))+'</span>'+count(1)+'</div>';
  }).join('');
  const group=(label,body,cls='')=>'<section class="pd-group '+cls+'"><h3>'+label+'</h3><div>'+body+'</div></section>';
  const historicalAdvanced=advanced.length?'<template id="advanced63"><section data-raw><h2>'+dual('史实高阶 · 常规赛','Historical advanced stats · Regular season')+'</h2>'+
    '<p class="sub">'+dual('按所选年份列出 2002–03 之前及当季的常规赛实录。缺失值以 — 表示。生涯视图逐季列出，不对比率直接求和或平均。','Regular seasons through 2002–03, filtered by each player’s season selection. Missing data show as —. Career view lists individual seasons.')+'</p>'+
    '<div style="overflow:auto;max-height:60vh" tabindex="0"><table style="white-space:nowrap"><thead><tr><th>'+dual('赛季','Season')+'</th><th>'+dual('球员','Player')+'</th>'+
    ['GS','PER','USG%','WS','WS/48','OBPM','DBPM','BPM','VORP'].map(k=>'<th>'+k+'</th>').join('')+'</tr></thead><tbody>'+
    advanced.sort((a,b)=>b.year-a.year).map(r=>'<tr><th>'+seasonLabel(r)+'</th><td>'+esc(r.name)+'</td>'+
      r.line.map((n,i)=>'<td>'+(Number.isFinite(n)?n+(i===2?'%':''):'—')+'</td>').join('')+'</tr>').join('')+
    '</tbody></table></div></section></template>':'';
  return title+'<div class="controls">'+select('phase',dual('赛事','Competition'),[['season',dual('常规赛','Regular season')],['post',dual('季后赛','Playoffs')],['finals',dual('总决赛','NBA Finals')]],state.phase)+
    select('mode',dual('统计','Stats'),[['avg',dual('场均','Per game')],['total',dual('累计','Totals')]],state.mode)+
    (historicalAdvanced?btn(dual('史实高阶','Historical stats'),'advanced63'):'')+btn(dual('雷达图','Radar chart'),'duelRadar')+'</div></div>'+
    '<div class="duel match38" data-raw><div class="duel-pair">'+cards.join('')+'</div>'+
    '<div class="duel-key" data-hint-anchor="duelScale"><b>'+esc(players[0].name)+' · '+wins[0]+dual(' 项领先',' ahead')+'</b><b>'+esc(players[1].name)+' · '+wins[1]+dual(' 项领先',' ahead')+'</b></div>'+
    '<p class="sub" data-hint="duelScale">'+dual('输入赛季起始年和队名或队码查找当年球员，例如 1995 公牛。多队效力时显示整个赛季合计。生涯合并截至 '+seasonLabel({year:firstSimYear-1})+' 的现实数据与 '+seasonLabel({year:firstSimYear})+' 起的存档数据，按实际出场计算场均。历史荣誉仅含有记录的奖项，名人堂和球衣退役按公历年仅列入生涯。历史季后赛和总决赛统计从 1949–50 起按可用记录汇总。数据条按两人较高值缩放。失误和犯规越少越好，分钟、出手数、同值和缺失项不计领先。荣誉按各自所选年份统计，不区分常规赛和季后赛。最佳教练仅统计有出场记录的球队。','Search a season and club (e.g. 1995 CHI) to select a player. Multi-team seasons include all clubs. Career totals combine real seasons through '+seasonLabel({year:firstSimYear-1})+' with this save from '+seasonLabel({year:firstSimYear})+'. Averages use games played. Historical honors include recorded awards only. Inductions and number retirements are dated by calendar year in career view. Playoffs and Finals use available records from 1949–50. Bars scale to the larger value. Fewer fouls and turnovers lead. Minutes, attempts, ties and missing values do not count. Honors follow each year selection regardless of competition. Coach awards count only clubs with recorded appearances.')+'</p>'+
    '<div class="pd-groups">'+group(dual('基础数据','Box score'),lines.slice(0,9).join('')+lines.slice(18,20).join(''))+
    group(dual('投篮效率','Shooting'),lines.slice(9,18).join('')+lines.slice(20).join(''))+group(dual('荣誉对比','Honors'),trophy,'pd-awards')+'</div>'+
    historicalAdvanced+'<template id="duelRadar"><div class="duel"><div class="duel-key"><b>'+esc(players[0].name)+'</b><b>'+esc(players[1].name)+'</b></div><div class="duel-body" style="display:block">'+radar+'</div></div></template></div>';
}

// Each tendency is an action preference, never a shooting percentage.
// When the engine only records a parent action, label the estimate or the parent explicitly.
export function playerStyle(w,p){
  const b=p.gameBehavior?.effective,t=p.shooting?.tools,s=p.skills,m=p.mental;
  if(!b||!t||!s||!m||p.currentOverall==null)return '';
  const q=p.shooting;
  const g=p.grades??{};
  const scale=v=>Math.round(1000*v)/10;
  const groups=[
    ['终结',[
      ['近距离投篮',t.close,'近筐接应',.55*b.roll+.45*b.offBall],
      ['突破上篮',t.layup,'持球突破',b.drive,true],
      ['突破扣篮',t.drivingDunk,'突破强起',b.drive*t.drivingDunk/100],
      ['原地扣篮',t.standingDunk,'顺下强起',b.roll*t.standingDunk/100],
      ['低位控制',t.postControl,'低位要球',b.post,true],
      ['低位勾手',g.hook,'背身近攻',b.post*(t.close+t.touch)/(t.close+t.touch+s.mid+t.shotIQ),false,true],
      ['低位后仰',g.fade,'背身跳投',b.post*(s.mid+t.shotIQ)/(t.close+t.touch+s.mid+t.shotIQ),false,true],
      ['制造犯规',t.drawFoul,'主动对抗',.55*b.aggression+.3*b.drive+.15*b.post],
      ['手感',t.touch,'柔和终结',(.6*b.drive+.4*b.post)*t.touch/100]
    ]],
    ['投篮',[
      ['中距离',s.mid,'中投',b.mid,true],['三分球',s.three,'三分',b.three,true],
      ['罚球',s.free,'罚球由判罚触发',null],
      ['投篮意识',t.shotIQ,'主动出手',b.shoot,true],
      ['进攻稳定性',q.shotStability,'投篮波动控制',null]
    ]],
    ['组织',[
      ['传球准确度',s.pass,'传球',b.pass,true],
      ['控球',s.handle,'持球发起',b.handle,true],
      ['带球速度',t.dribbleSpeed,'持球推进',.6*b.handle+.4*b.drive],
      ['传球意识',g.passIQ,'挡拆发起',b.pickRoll,true,true],
      ['传球视野',s.vision,'组织串联',.6*b.pass+.25*b.handle+.15*b.organize]
    ]],
    ['防守',[
      ['内线防守',t.insideDefense,'护筐干扰',.65*b.block+.35*b.aggression],
      ['外线防守',s.perimeter,'施压',b.aggression,true],
      ['抢断',g.steal,'出手抢断',b.steal,true,true],
      ['盖帽',g.block,'封盖',b.block,true,true],
      ['协防意识',s.help,'换防',b.switch,true],
      ['传球预判',g.anticipation,'抢传球线',.68*b.steal+.32*b.aggression,false,true],
      ['防守稳定性',g.defStability,'专注与判断',null,false,true]
    ]],
    ['篮板',[
      ['进攻篮板',g.orb,'冲抢前板',.7*b.rebound+.2*b.roll+.1*b.aggression,false,true],
      ['防守篮板',g.drb,'保护后板',.8*b.rebound+.2*b.block,false,true]
    ]]
  ];
  const hasPlan=w.teams[p.team]?.plan,labels={outside:'外线投射',inside:'内线进攻',balanced:'均衡'};
  const line=w.season?.[p.id],observed=line?.fga?' · 本季常规赛三分出手 '+line.threeAtt+' / '+line.fga+'（'+(100*line.threeAtt/line.fga).toFixed(1)+'%）':'';
  const bar=(n,type)=>!Number.isFinite(n)?'—':'<span class="style-meter '+type+'"><i><em style="width:'+n+'%"></em></i><b>'+n+'</b></span>';
  return '<section class="style-panel"><h3>能力与打法倾向</h3><p>'+
    (hasPlan?'球队常规方案 · '+esc(labels[hasPlan.attack]??'均衡')+(labels[hasPlan.secondaryAttack]?' 为主 / '+labels[hasPlan.secondaryAttack]+' 辅助':'')+'　':'')+
    '个人三分权重 · 基础 '+scale(p.behavior.three)+' → 当前 '+scale(b.three)+observed+'</p>'+
    '<p class="sub" data-hint>倾向按 0–100 展示，数值越高越主动。个人权重含习惯与有效指令，未计入球队战术和对手防守。实际出手比例在上方单列。≈ 表示按现有属性或相关动作推估，未独立追踪勾手、后仰等动作。— 表示没有独立选择。</p>'+
    '<div class="style-groups">'+groups.map(([name,rows])=>'<section><h4>'+name+'</h4><div class="style-row style-head"><span>分项</span><span>能力</span><span>行为</span><span>倾向</span></div>'+
      rows.map(([key,val,action,v,direct,estimate])=>'<div class="style-row"><span>'+key+'</span><span>'+(estimate?'≈':'')+bar(val,'skill')+'</span><span>'+action+'</span><span>'+(v==null?'—':(direct?'':'≈')+bar(scale(v),'habit'))+'</span></div>').join('')+'</section>').join('')+'</div></section>';
}

export function confirmTraining(w,p,session){
  const state=p.practiceState,brand=clubDisplay(w);
  const gains=Object.entries(session.gains).map(([k,v])=>{
    const current=k==='hook'?session.hookRating??p.grades?.hook:k==='strength'?p.shooting?.tools?.strength:p.mental?.[k]??p.skills[k];
    return '<div class="rep-gain"><b>'+esc(exerciseName55(k))+'</b><span>'+(Number.isFinite(current)?current+'　→　<strong>'+Math.round((current+v)*10)/10+'</strong>':'')+'</span><em>+'+v+'</em></div>';
  }).join('');
  return '<article class="rep"><header><div class="rep-mark">'+clubMark(w)+'</div><div><small>'+esc(brand.name)+'</small><h2 id="rep-title">确认专项加练</h2></div></header>'+
    '<div class="rep-body"><div class="rep-player">'+playerAvatar(p)+'<div><strong>'+esc(p.name)+'</strong><div>'+esc(session.slots?campName55(session.kind):session.title)+' · '+esc(session.capacity?dual('共分配 1 点，每格 0.1','Allocate 1 point in steps of 0.1'):session.slots===3?dual(session.detail,session.kind==='dream'?'Post hook and finishing':'Passing and playmaking'):session.detail)+'</div></div>'+gradeBadge(w,p)+'</div>'+
    (session.capacity?gymEditor55(p,session.gains,session.capacity):gains)+practiceLimits(session,true)+'<div class="rep-cost"><div>近期负荷<b>'+state.load+' → '+(state.load+session.cost)+' / 145</b></div><div>体力储备<b>'+state.reserve+'% → '+(state.reserve-session.fatigue)+'%</b></div></div>'+
    '<p class="sub" data-raw>'+dual('本次扣 '+(session.slots??1)+' 次，已用 ','Cost '+(session.slots??1)+' • used ')+state.used+' → '+(state.used+(session.slots??1))+' / 6'+' · '+
    (state.used+(session.slots??1)===6?dual('这是本季最后一次，训练疲劳在 3 天内消退。','Last workout of the season. Fatigue wears off within three days.'):
      dual('训练疲劳在 3 天内消退，7 天后可再次加练。','Fatigue wears off within three days. The next workout is available in seven days.'))+'</p>'+
    '<div class="rep-actions">'+btn('取消','cancelPractice')+btn('确认加练','commitPractice',JSON.stringify([p.id,session.kind]),'btn')+'</div></div></article>';
}

import {sets,shells,lineupPreview,playBreakdown,playbookHint,attackReport} from './playbook.js?v=0.9.18.88';
const schemeNames={auto:'按场上阵容自动选择',freelance:'常规进攻',driveKick:'持球突破分球',highPnR:'高位挡拆',screens:'无球掩护接投',postOut:'低位内外联动',man:'一对一盯人',zone23:'2–3 联防',zone32:'3–2 联防'};
const schemeNotes={
  freelance:'依照主副攻与个人职责分配机会。',
  driveKick:'由突破手发起，利用速度和终结威胁吸引协防，收缩时分给外围射手。',
  highPnR:'由持球人借掩护发起，结合传球、视野和中投能力，在自己出手与顺下间选择。',
  postOut:'优先给内线得分手低位触球，遇协防可向外传球，适合搭配射手。',
  screens:'为射手安排无球跑动与接球跳投，需要队友传球，接球点更偏外线。',
  man:'以个人对位为主，按既有换防和协防指令处理掩护。',
  zone23:'后线三人收缩，增加篮下协防。需要护框和协防能力，外围更容易漏人。',
  zone32:'前线三人压迫弧顶和两翼，依赖外线防守与轮转，底角和篮下更容易暴露。'
};
function styleSummary(w,p){
 const ids=p.rotation.slice(0,5).filter(Boolean);
 if(!ids.length)return '';
 const fit=lineupPreview(w.players,ids,p),name=w.players[fit.target]?.name;
 const ratings={driveKick:[['持球','handle'],['篮下终结','inside'],['进攻视野','vision']],highPnR:[['持球','handle'],['传球','pass'],['中距离','mid']],postOut:[['篮下终结','inside'],['传球','pass'],['篮板','board']],screens:[['三分','three'],['中距离','mid']]};
 const source=w.players[fit.target]?.skills;
 const show=(label,value)=>'<span>'+label+'</span> <b>'+Number(value).toFixed(1)+'</b>';
 const evidence=key=>{
   if(key==='freelance')return '';
   if(ratings[key])return ratings[key].map(([label,k])=>show(label,source[k])).join('　');
   const avg=k=>ids.reduce((n,id)=>n+w.players[id].skills[k],0)/ids.length;
   return show('外线防守',avg('perimeter'))+'　'+show('协防',avg('help'))+'　'+show('最高护框',Math.max(...ids.map(id=>w.players[id].skills.rim)));
 };
 const detail=(label,key,who)=>'<div><small>'+label+'</small><strong>'+schemeNames[key]+'</strong>'+
   (who?' <b>'+esc(who)+'</b>':'')+'<p>'+schemeNotes[key]+'</p><small>'+evidence(key)+'</small></div>';
 return detail('首发阵容 · 进攻',fit.set,name)+detail('首发阵容 · 防守',fit.shell);
}
function schemeBoard(w,p,available){
 if(w.engine!=='0.9.17'||w.live&&!w.schemeRules)return '';
 const menu=(field,label,values)=>'<label>'+label+'<select name="'+field+'">'+options(values.map(k=>[k,schemeNames[k]]),p[field]??'auto')+'</select></label>';
 return '<section class="playbook"><h3>攻防战术</h3><div class="controls">'+menu('set','专门战术',sets)+
  '<label>战术指定球员<select name="feature" '+(p.set==='freelance'?'disabled':'')+'>'+options([['','按场上阵容自动选择'],...available.map(x=>[x.id,x.name])],p.feature??'')+'</select></label>'+
  menu('shell','防守阵型',shells)+'</div><div class="set-fit" aria-live="polite">'+styleSummary(w,p)+'</div>'+
  playbookHint(dual)+'</section>';
}
export function refreshBoard(w,form,changed){
 if(w.franchise53===1&&(!changed||changed==='slot'||changed==='courtPosition')){
   form.querySelectorAll('[data-rotation-fit]').forEach(cell=>{
     const row=cell.closest('tr'),slot=courtSlots[Number(cell.dataset.rotationFit)]??row.querySelector('[name=courtPosition]')?.value;
     cell.innerHTML=rotationFit53(w.players[row.querySelector('[name=slot]').value],slot);
     prepareHints(cell);
   });
 }
 if(changed&&!['slot','feature','set','shell','focus','attack'].includes(changed))return;
 if(!changed||changed==='slot'||changed==='attack'){
   const reserves=form.querySelector('.reserves39');
   if(reserves)reserves.innerHTML=outsideRotation(w,[...form.querySelectorAll('[name=slot]')].map(s=>s.value));
 }
 const box=form.querySelector('.set-fit');if(!box)return;
 const f=new FormData(form),free=f.get('set')==='freelance';
 form.elements.feature.disabled=free;
 box.innerHTML=styleSummary(w,{rotation:f.getAll('slot'),set:f.get('set'),shell:f.get('shell'),feature:free?null:f.get('feature'),focus:f.get('focus'),attack:f.get('attack')});
}

function showcase59(w,f){
 const s=f.showcase59;
 if(!s)return '';
 const when=s.slot==='both'?dual('圣诞揭幕战','Christmas opener'):s.slot==='christmas'?dual('圣诞大战','Christmas Day'):dual('揭幕战','Opening night');
 const story=({
   game7:dual('抢七再会','Game 7 rematch'),finals:dual('总决赛重演','Finals rematch'),
   rematch:dual('季后赛再会','Playoff rematch'),contenders:dual('强队对决','Contenders'),stars:dual('球星对决','Star matchup')
 })[s.reason];
 return [when,story,s.wins?dual('上季系列赛 ','Last series ')+teamCode59(w,f.home)+' '+s.wins.join('–')+' '+teamCode59(w,f.away):''].filter(Boolean).join(' · ');
}

export function monthGrid(w,month=w.date.slice(0,7),own=false,selected='',includeStar=true){
 const [y,m]=month.split('-').map(Number);
 const first=new Date(Date.UTC(y,m-1,1)),n=new Date(Date.UTC(y,m,0)).getUTCDate();
 const games=new Map(),code=id=>teamCode59(w,id);
 for(const f of w.schedule)if(f.date.startsWith(month)&&(!own||[f.away,f.home].includes(w.club))){
   if(!games.has(f.date))games.set(f.date,[]);
   const final=Array.isArray(f.score)&&f.score.length===2&&f.score.every(Number.isFinite);
   games.get(f.date).push({final,score:f.score,story:showcase59(w,f),home:f.home===w.club,foe:f.home===w.club?'vs '+code(f.away):f.away===w.club?'@ '+code(f.home):'',label:warmMatch59(w,f)+(final?' · '+f.score[1]+'–'+f.score[0]:'')});
 }
 const warm=(w.warmupView55?.games??[]).filter(x=>x.date.startsWith(month)),training=new Map();
 for(const f of warm){
   if(!games.has(f.date))games.set(f.date,[]);
   const final=Array.isArray(f.score),phase=f.kind==='summer'?dual('夏联','Summer'):dual('季前赛','Preseason');
   games.get(f.date).push({final,score:f.score,id:f.id,kind:f.kind,home:f.home===w.club,foe:f.home===w.club?'vs '+code(f.away):'@ '+code(f.home),
     label:phase+' · '+warmMatch59(w,f)+(final?' · '+f.score[1]+'–'+f.score[0]:'')});
 }
 if(w.practice55&&w.practice55.year===w.year)for(const x of [...w.practice55.queue,...w.practice55.results]){
   if(!x.date.startsWith(month))continue;
   if(!training.has(x.date))training.set(x.date,[]);
   const state=x.reason?dual('跳过','Skipped')+' · '+workoutReason55(x.reason):x.reason===''?dual('已完成','Done'):dual('预约','Planned');
   training.get(x.date).push((w.players[x.id]?.name??x.id)+' · '+campName55(x.kind)+' · '+state);
 }
 const marker=(type,league=false)=>'<i class="cal-dot '+type+'"'+(league?' data-league':'')+' aria-hidden="true"></i>';
 const nav=(label,op,disabled=false)=>'<button type="button" class="alt" data-action="month" data-value="'+op+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
 const starDay=w.starGame,deadlineDay=w.calendar?.deadline;
 const starText=dual('全明星赛','All-Star Game'),deadlineText=dual('交易截止日','Trade deadline');
 const highlights=[...games].filter(([,list])=>list.some(g=>g.story));
 const description59=x=>[x.label,x.story].filter(Boolean).join(' · ');
 const rows=Array.from({length:n},(_,i)=>{
   const date=month+'-'+String(i+1).padStart(2,'0'),list=games.get(date)??[];
   const star=date===w.starGame,deadline=date===w.calendar?.deadline;
   const ownGame=list.find(g=>g.foe);
   const venue=ownGame?(ownGame.home?'home':'away'):'';
   const score85=ownGame?.score;
   const outcome=ownGame?.final&&score85?.length===2&&score85.every(Number.isFinite)&&score85[0]!==score85[1]?
     (score85[ownGame.home?0:1]>score85[ownGame.home?1:0]?'win':'loss'):'';
   const pending=list.some(g=>!g.final);
   const practice=training.has(date);
   const description=[date,venue?(ownGame.home?dual('主场','Home'):dual('客场','Away')):'',...list.map(description59),...(training.get(date)??[]),star?starText:'',deadline?deadlineText:''].filter(Boolean).join(' · ');
   const highlight=list.some(g=>g.story);
   const flags=(star?marker('allstar'):'')+(deadline?marker('deadline'):'');
   // Game state belongs to the club. The league view keeps the rest of the slate as a neutral line.
   const status=(pending?marker('fixture',!ownGame||ownGame.final):'')+
     (ownGame?.final||!ownGame&&!pending&&list.length?marker('final',!ownGame):'');
   return '<button type="button" data-action="calDate" data-value="'+date+'" aria-pressed="'+(date===selected)+'" '+
    (outcome?'data-outcome85="'+outcome+'" ':'')+(venue?'data-venue="'+venue+'" ':'')+(practice?'data-training ':'')+(highlight?'data-showcase ':'')+
    (date===w.date?'aria-current="date" ':'')+'title="'+esc(description)+'" aria-label="'+esc(description)+'">'+(i+1)+
    '<span>'+status+flags+'</span>'+(ownGame?'<em class="opponent38">'+esc(ownGame.foe)+'</em>':highlight?'<em class="opponent38">'+dual('焦点','Key')+'</em>':'')+'</button>';
 });
 const slate=[...(games.get(selected)??[])].sort((a,b)=>Number(!!b.foe)-Number(!!a.foe)||Number(!!b.story)-Number(!!a.story));
 const tags=[selected,selected&&selected===starDay?starText:'',selected&&selected===deadlineDay?deadlineText:'',...slate.map(description59),...(training.get(selected)??[])].filter(Boolean);
 const warmDay=slate.find(g=>g.kind);
 const jump=w.warmupView55?.jump;
 const access=!warmDay||w.live?'':jump?.date===selected?(includeStar?jumpButton59(jump):''):
   btn(warmDay.final?dual('赛后数据','Box score'):dual('考察安排','Squads'),'warmups55',selected);
 const key=(html,label)=>'<span>'+html+label+'</span>';
 const focus=highlights.map(([date])=>btn(dual('焦点 ','Key ')+date.slice(5),'calFocus59',date)).join('');
 return '<section class="season-grid calm59" data-month="'+month+'" data-club="'+Number(own)+'" data-day="'+selected+'">'+
  '<div class="controls">'+nav('‹','prev',month<=(w.year??y)+'-06')+'<b>'+month+'</b>'+nav('›','next',month>=(w.calendar?.end??w.date).slice(0,7))+nav(dual('今天','Today'),'today')+focus+nav(own?dual('查看全联盟','All games'):dual('只看本队','My team'),'club')+'</div>'+
  '<div class="cal-key" data-raw>'+(w.year===2019?'<span>'+dual('疫情缩短赛季 · 7 月复赛，8 月季后赛','Shortened season · July restart, August playoffs')+'</span>':'')+key(marker('fixture'),dual('本队待赛','Upcoming'))+key(marker('final'),dual('完赛','Final'))+
  key('<i class="home-key56" aria-hidden="true"></i>',dual('主场','Home'))+
  (!own?key('<i class="cal-dot league56" aria-hidden="true"></i>',dual('其他场次','League')):'')+
  (starDay?.startsWith(month)?key(marker('allstar'),starText):'')+(deadlineDay?.startsWith(month)?key(marker('deadline'),deadlineText):'')+
  (training.size?key('<i class="train59" aria-hidden="true"></i>',dual('训练','Training')):'')+'</div>'+
  '<div class="cal-days">'+['周日','周一','周二','周三','周四','周五','周六'].map((x,i)=>'<small>'+dual(x,['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][i])+'</small>').join('')+
   '<span></span>'.repeat(first.getUTCDay())+rows.join('')+'</div><div class="cal-detail" aria-live="polite" data-raw>'+
   tags.map(t=>'<span>'+esc(t)+'</span>').join(' ')+access+'</div>'+(includeStar?starEntry(w):'')+'</section>';
}

function shotReview(g,codes,teamOf,playerName){
 if(!g.schemeCounts||!g.shotZones)return '';
 const percent=(n,d)=>d?(100*n/d).toFixed(1)+'%':'—';
 const lines=codes.map(code=>{
   const rows=Object.entries(g.box).filter(([id,l])=>teamOf(id)===code&&l.fga)
      .sort((a,b)=>b[1].fga-a[1].fga).map(([id,l])=>{
        const zones=g.shotZones[id]??{},all=Object.values(zones);
        const total=key=>all.reduce((n,z)=>n+z[key],0);
        const expected=total('expected'),complete=total('attempts')===l.fga&&Number.isFinite(expected);
        const split=k=>zones[k]?.attempts?zones[k].made+'/'+zones[k].attempts:'—';
        return tr([playerName(id),l.fgm+'/'+l.fga,percent(l.fgm,l.fga),complete?percent(expected,l.fga):'—',
          complete?Number(l.fgm-expected).toFixed(1):'—',split('restricted'),split('paintOther'),split('mid'),
          l.threeAtt?l.threes+'/'+l.threeAtt:'—',complete?percent(total('self'),l.fga):'—']);
      });
   return '<h4>'+gameTeam(g,code)+'</h4>'+table(['球员','FGM/A','FG%','预期命中率','命中差','限制区','禁区其他','中距离','三分','自主出手占比'],rows);
 }).join('');
 return '<details class="resume"><summary>出手质量与实际命中</summary><p class="sub">预期命中率取每次出手判定前的命中概率均值。命中差为实际命中数减去预期命中数。分区显示命中数和出手数。</p>'+lines+'</details>';
}

// Exhibitions use their own competition ledger. The dialog remains accessible
// during the regular season even after the evaluation window closes.
export function warmupPane55(w,selected=''){
  const b=w.warmupView55;
  if(!b)return '';
  const label=k=>k==='summer'?dual('夏季联赛','Summer League'):dual('季前赛','Preseason');
  const rounds={pool:'',extra:dual('排位赛','Consolation'),r32:dual('首轮','Round 1'),r16:dual('16 强','Round of 16'),
    r8:dual('八强','Quarterfinal'),semi:dual('半决赛','Semifinal'),final:dual('决赛','Final')};
  const played=b.games.filter(g=>g.score),picked=played.find(g=>g.date===selected)??played.at(-1);
  const pick=k=>{
    if(!b.candidates[k])return '';
    const choices=b.candidates[k].map(id=>{
      const p=w.players[id],trial=p.status==='free';
      return [id,(trial?dual('试训','Trial'):dual('本队','Club'))+' · '+p.pos+' · '+p.name];
    });
    return '<div class="wu-plan"><label for="wu-'+k+'">'+label(k)+'</label><select id="wu-'+k+'">'+
      options([['',dual('教练安排','Coach decides')],...choices],b.focus[k]??'')+'</select>'+
      btn(dual('设为重点','Prioritize'),'warmPick55',k)+'</div>';
  };
  const games=k=>b.games.filter(g=>g.kind===k).map(g=>{
    const ours=g.home===w.club,opponent=teamCode59(w,ours?g.away:g.home);
    const score=g.score?[g.score[ours?0:1],g.score[ours?1:0]]:null;
    const line=esc(g.date.slice(5))+'<b>'+esc((ours?'vs ':'@ ')+opponent)+'</b><strong>'+
      (score?(score[0]>score[1]?'W ':'L ')+score.join('–'):'—')+'</strong>';
    const extra=rounds[g.round]?small(rounds[g.round]):'';
    return score?'<button class="wu-row" data-action="warmups55" data-value="'+g.date+'" aria-pressed="'+(picked===g)+'">'+line+extra+'</button>':
      '<div class="wu-row">'+line+extra+'</div>';
  }).join('');
  const dates=['summer','pre'].map(k=>{
    const rows=games(k);
    return rows?'<h3>'+label(k)+'</h3>'+rows:'';
  }).join('');
  const gains={inside:dual('篮下','Rim'),three:dual('三分','3PT'),pass:dual('传球','Pass'),board:dual('篮板','Reb'),rim:dual('护框','Block'),perimeter:dual('外防','Perimeter')};
  function box(team){
    const rows=picked.lines.filter(x=>x.team===team).sort((a,b)=>b.sec-a.sec);
    return table(isEnglish()?['Player','MIN','PTS','REB','AST','STL','BLK','TO','FG','Development']:
      ['球员','时间','分','板','助','断','帽','失','投篮','实战成长'],rows.map(x=>tr([
        (x.guest?esc(x.guest):w.players[x.id]?player(w.players[x.id]):esc(x.id))+(x.trial?tag(dual('试训','Trial')):''),
        Math.floor(x.sec/60)+':'+String(x.sec%60).padStart(2,'0'),x.pts,x.reb,x.ast,x.stl,x.blk,x.tov,x.fgm+'/'+x.fga,
        x.gain?gains[x.gain.skill]+' +'+x.gain.delta.toFixed(3):'—'])));
  }
  const preview=b.preview?.length?'<h3>'+dual('下场预计名单','Projected squad')+' · '+esc(b.next)+'</h3>'+
    table(isEnglish()?['Player','Role','Pos','Age','Finishing','3PT','Passing','Rebound']:
      ['球员','身份','位置','年龄','篮下','三分','组织','篮板'],b.preview.map(id=>{
      const p=w.players[id],s=p.skills;
      return tr([player(p),p.status==='free'?tag(dual('试训','Trial')):dual('本队','Club'),p.pos,p.age??'—',
        ...[s.inside,s.three,s.pass,s.board].map(v=>Number.isFinite(v)?Math.round(v):'—')]);
    })):''; 
  const other=picked?.home===w.club?picked?.away:picked?.home;
  const rule=b.format===5?dual('三场后进入淘汰赛','Three games, then knockout'):
    b.format?dual('四场后前 '+2**b.format+' 名晋级','Top '+2**b.format+' after four games'):dual('五场交流赛','Five exhibitions');
  const info=dates&&b.games.some(g=>g.kind==='summer')?dual('夏联每节 10 分钟，','10-minute Summer League quarters · ')+rule+' · ':'';
  const next=b.jump&&!w.live?'<div class="warm-cta59"><b>'+esc(b.jump.date+' · '+warmMatch59(w,b.jump))+'</b>'+jumpButton59(b.jump)+
    btn(dual('模拟至终场','Sim through game'),'warmNext55')+'</div>':b.next?btn(dual('推进至 ','Advance to ')+b.next,'warmNext55','','btn'):'';
  return '<section class="warm55" data-raw><h2>'+dual('夏联与季前赛','Summer League & Preseason')+'</h2>'+
    '<p class="sub">'+info+dual('季前赛每节 12 分钟。赛果单独记录，不计入常规赛。','12-minute preseason quarters. Results are separate from the regular season.')+'</p>'+
    (Object.keys(b.candidates).length?'<div class="wu-choose">'+pick('summer')+pick('pre')+
      small(dual('重点考察球员优先首发。自由球员仅试训，签约后可能离队。热身赛有体力消耗，年轻球员可通过实战提升技术。','Priority players start when available. Trialists remain free to sign elsewhere. Games add workload and young players can develop skills.'))+'</div>':'')+
    next+'<div class="wu-desk"><div class="wu-dates">'+dates+'</div><article>'+
    (b.champion?'<p class="note">'+dual('夏联冠军','Summer champion')+' · '+esc(b.champion)+'</p>':'')+
    (picked?'<h3>'+picked.date+' · '+label(picked.kind)+' '+esc(rounds[picked.round])+'</h3>'+
      '<div class="wu-score">'+esc(teamCode59(w,picked.away))+' '+picked.score[1]+' &nbsp;–&nbsp; '+picked.score[0]+' '+esc(teamCode59(w,picked.home))+'</div>'+
      (picked.id!=null?btn(dual('技术统计与逐回合回放','Box score & play-by-play'),'warmReplay59',picked.id):
        small(dual('这场旧赛果只保留了技术统计。','Only the box score was saved for this game.')))+'<h3>'+esc(w.club)+'</h3>'+box(w.club)+'<details><summary>'+dual('查看对手','Opponent')+' · '+esc(teamCode59(w,other))+'</summary>'+box(other)+'</details>':
      '<h3>'+dual('考察安排','Player evaluation')+'</h3><p>'+dual('选择要重点考察的球员并保存。推进到比赛日后，可在这里查看每场技术统计和成长。','Save a player to prioritize, then advance to a game date to see individual results and development.')+'</p>'+preview)+
    small(dual('旧档只安排后续比赛。INV 为临时陪练，无法签约。','Only upcoming dates are scheduled on upgrade. INV stand-ins cannot be signed.'))+
    '</article></div></section>';
}

export function bindTeamRanks67(main,w,load){
 const pane=main.querySelector('.ranks67');if(!pane)return;
 const fields=[
  ['pts','得分','PTS'],['against','失分','Opp PTS'],['diff','净胜分','+/-'],['reb','篮板','REB'],['ast','助攻','AST'],
  ['stl','抢断','STL'],['blk','盖帽','BLK'],['orb','前场篮板','OREB'],['drb','后场篮板','DREB'],
  ['tov','失误','TOV'],['pf','犯规','PF'],['fg','投篮命中率','FG%'],['fgm','投中','FGM'],['fga','出手','FGA'],
  ['two','两分命中率','2P%'],['tm','两分命中','2PM'],['ta','两分出手','2PA'],['three','三分命中率','3P%'],
  ['threes','三分命中','3PM'],['threeAtt','三分出手','3PA'],['ft','罚球命中率','FT%'],['ftm','罚中','FTM'],['fta','罚球出手','FTA'],
  ['efg','有效命中率','eFG%'],['ts','真实命中率','TS%'],['min','分钟','MIN'],['gp','场次','GP'],
  ['morale','当前士气','Morale'],['chem','当前化学反应','Chemistry']
 ];
 const ratio=(n,d)=>d>0?n*100/d:null;
 const rates=['fg','two','three','ft','efg','ts'];
 const text=([,zh,en])=>dual(zh,en);
 const options=fields.map(f=>'<option value="'+f[0]+'">'+text(f)+'</option>').join('');
 pane.innerHTML='<div class="tools67"><select aria-label="'+dual('赛段','Phase')+'" data-phase67><option value="regular">'+dual('常规赛','Regular season')+'</option><option value="playoffs">'+dual('季后赛','Playoffs')+'</option></select>'+
 '<select aria-label="'+dual('统计方式','Mode')+'" data-mode67><option value="avg">'+dual('场均','Per game')+'</option><option value="total">'+dual('累计','Totals')+'</option></select>'+
 '<select aria-label="'+dual('排序指标','Sort by')+'" data-metric67>'+options+'</select><button class="alt" data-order67></button><small></small></div><div class="scroll67" data-local39 tabindex="0"></div>';
 const get=s=>pane.querySelector(s),grid=get('.scroll67'),metric=get('[data-metric67]'),mode=get('[data-mode67]'),order=get('[data-order67]'),phase=get('[data-phase67]');
 let sign=-1,request=0,tableData;
 function render(){
  order.textContent=sign===-1?dual('↓ 降序','↓ Descending'):dual('↑ 升序','↑ Ascending');
  if(!tableData)return;
  const key=metric.value,avg=mode.value==='avg';
  const rows=Object.entries(tableData.teams).flatMap(([id,t])=>{
   const s=t.box67;if(!s?.gp)return [];
   const room=w.teams[id].room44;
   const a={...s,reb:s.orb+s.drb,min:s.sec/60,against:t.against67,diff:s.pts-t.against67,
     tm:s.fgm-s.threes,ta:s.fga-s.threeAtt,fg:ratio(s.fgm,s.fga),three:ratio(s.threes,s.threeAtt),
     ft:ratio(s.ftm,s.fta),efg:ratio(s.fgm+.5*s.threes,s.fga),ts:ratio(s.pts,2*(s.fga+.44*s.fta)),
     morale:room?.morale67??50,chem:room?.chemistry};
   a.two=ratio(a.tm,a.ta);
   if(avg)for(const [k] of fields)if(!rates.includes(k)&&!['gp','chem','morale'].includes(k))a[k]/=s.gp;
   return [{id,a}];
  });
  rows.sort((x,y)=>Number(!Number.isFinite(x.a[key]))-Number(!Number.isFinite(y.a[key]))||
    sign*(x.a[key]-y.a[key])||x.id.localeCompare(y.id));
  const n=tableData.coverage;
  get('small').textContent=(n.games-n.skipped)+dual(' 场 · 点击列名排序',' games · Sort by column')+(n.skipped?' · '+n.skipped+dual(' 场数据不全',' skipped'):'');
  if(!rows.length){grid.textContent=dual('暂无可用比赛数据','No games available');return;}
  const cols=fields.slice().sort((x,y)=>Number(y[0]===key)-Number(x[0]===key));
  const fmt=(x,k)=>!Number.isFinite(x)?'—':rates.includes(k)?x.toFixed(1)+'%':k==='gp'?x:x.toFixed(avg||['min','chem','morale'].includes(k)?1:0);
  grid.innerHTML='<table><thead><tr><th>'+dual('排名 · 球队','Rank · Team')+'</th>'+cols.map(f=>'<th><button data-field67="'+f[0]+'">'+text(f)+(key===f[0]?(sign===1?' ↑':' ↓'):'')+'</button></th>').join('')+
   '</tr></thead><tbody>'+rows.map(({id,a},i)=>'<tr data-team67="'+esc(id)+'" class="'+(id===w.club?'mine67':'')+'"><th><span><b>'+(i+1)+'</b>'+clubMark(w,id)+esc(isEnglish()?clubDisplay(w,id).code:clubDisplay(w,id).nickname)+'</span></th>'+
    cols.map(([k])=>'<td>'+fmt(a[k],k)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
  grid.scrollTop=grid.scrollLeft=0;
 }
 async function refresh(){
  const token=++request;tableData=null;get('small').textContent='';
  grid.textContent=dual('正在汇总已完赛数据…','Loading box scores…');
  try{
   const data=await load(phase.value);if(token!==request||!pane.isConnected)return;
   tableData=data;render();
  }catch{if(token===request)grid.innerHTML='<button data-retry67>'+dual('读取失败，点击重试','Retry')+'</button>';}
 }
 pane.addEventListener('click',e=>{
  const b=e.target.closest('[data-field67]');
  if(e.target.closest('[data-retry67]'))return refresh();
  if(b||e.target.closest('[data-order67]')){
   sign=b&&b.dataset.field67!==metric.value?-1:-sign;
   if(b)metric.value=b.dataset.field67;render();
  }
 });
 metric.onchange=mode.onchange=render;phase.onchange=refresh;
 render();
 if(!pane.hidden)refresh();
 else main.querySelector('[data-leaf-tab="teamRanks"]')?.addEventListener('click',refresh,{once:true});
}
