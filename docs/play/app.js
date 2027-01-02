import {browserRequest} from './client.js?v=0.9.18.88';
import {resumeTarget,restoreGoal,injuryStop,injuryTicket,matchesInjury,resolvedInjury,resumeAction,resumePrompt,trackCalendar} from './advance64.js?v=0.9.18.88';
import {selectBook63} from './gate63.js?v=0.9.18.88';
import {hydrateHistory79} from './history-lines79.js?v=0.9.18.88';
import {playReel69,reelShell69,goatPage45,goatDetail45,filterGoat45,goatHonors58,goatCongrats58,retirementList58,retirementNews58,clubRetirements74,clubRetirementNotice74,retirementReferenceLine74,redrawGoat83} from './goat45.js?v=0.9.18.88';
const chase45={tab:'all',rating:3,query:''};
const requestGoat=()=>archiveQuery('goat45',{rating:chase45.rating},chase45);
let goatDetailTicket=null;
document.addEventListener('input',e=>{
  if(e.target.id!=='goatSearch45')return;
  chase45.query=e.target.value;
  if(chase45.rating>=2&&chase45.data?.top){
    document.getElementById('goatResults83')?.replaceWith(
      document.createRange().createContextualFragment(redrawGoat83(chase45.data,chase45.tab,isEnglish(),w.players,chase45.query))
    );
    prepareHints(main);
  }else filterGoat45(document,chase45.query);
});
document.addEventListener('error',e=>{
  if(e.target.matches?.('.g45face img'))e.target.remove();
},true);
import {benchButton44,benchPanel44,mindLine44} from './culture44.js?v=0.9.18.88';
import {setupLanguage,isEnglish} from './locale.js?v=0.9.18.88';
import {setupDeskGuide} from './desk-guide.js?v=0.9.18.88';
import {prologue} from './prologue.js?v=0.9.18.88';
import {setupPavilion} from './pavilion78.js?v=0.9.18.88';
import {installComparisonSearch,loadHistory58,directoryPlayer,statArchive63} from './player-search.js?v=0.9.18.88';
import {bindMenuSearch78} from './menu-search78.js?v=0.9.18.88';
import {eventPanel} from './event-log.js?v=0.9.18.88';
import {reviewPurge,commitPurge} from './purge.js?v=0.9.18.88';
import * as M from './manager.js?v=0.9.18.88';
import * as A from './analytics.js?v=0.9.18.88';
import {forecastPage,bindForecast} from './forecast53.js?v=0.9.18.88';
import {ratingBoard,bindRatingBoard} from './ratings52.js?v=0.9.18.88';
import {starPrompt,showStarArchive} from './all-star.js?v=0.9.18.88';
import * as F from './frontoffice.js?v=0.9.18.88';
import * as V from './views.js?v=0.9.18.88';
import * as I from './interaction.js?v=0.9.18.88';
import * as P from './playoffs.js?v=0.9.18.88';
import {offseasonPlan,offseasonTrail,summerTraining70} from './offseason41.js?v=0.9.18.88';
import {prepareHints,installHints} from './help37.js?v=0.9.18.88';
import {createPager} from './pagination.js?v=0.9.18.88';
import * as D from './draft-room.js?v=0.9.18.88';
let traineeId,injurySort='grade';
const duel={left:'',right:'',yearA:'all',yearB:'all',phase:'season',mode:'avg'};
installComparisonSearch(()=>w.players,(side,id,year)=>{
  if(page!=='compare'||!['left','right'].includes(side)||!directoryPlayer(w.players,id))return;
  duel[side]=id;
  duel[side==='left'?'yearA':'yearB']=year??'all';
  render();
},isEnglish,()=>w.history);
const titles=M.sectionTitles;
let navKey='',refreshMenu78;
function renderNavigation(){
  const nav=document.getElementById('nav');
  const en=isEnglish(),key=[u.id,page,u.historyArchives,en].join('/');
  if(navKey===key){refreshMenu78?.(u.revision);return;}
  navKey=key;
  nav.setAttribute('aria-label',en?'Main navigation':'主导航');
  nav.innerHTML=M.navigation51(page,false,u.historyArchives,en);
  const toggle=nav.querySelector('[data-nav-toggle]'),menu=nav.querySelector('#menu51');
  const input=menu.querySelector('input'),list=menu.querySelector('.sections51');
  const groups=[...list.querySelectorAll('details')],links=[...list.querySelectorAll('.nav')];
  const current=list.querySelector('[aria-current=page]');
  function reveal(link){
    if(!link||!list.clientHeight)return;
    const box=list.getBoundingClientRect(),item=link.getBoundingClientRect();
    if(item.top<box.top)list.scrollTop+=item.top-box.top-6;
    if(item.bottom>box.bottom)list.scrollTop+=item.bottom-box.bottom+6;
  }
  refreshMenu78=bindMenuSearch78({input,list,groups,links,current,reveal,en,revision:u.revision,world:()=>w});
  toggle.addEventListener('click',()=>{
    const opening=toggle.getAttribute('aria-expanded')!=='true';
    toggle.setAttribute('aria-expanded',String(opening));
    if(opening&&!input.value.trim())reveal(current);
  });
  // Preserve the open section and query across background data responses.
  for(const group of groups)group.addEventListener('toggle',()=>{
    if(group.open&&!input.value.trim())reveal(group.querySelector('.nav:last-child'));
  });
  reveal(current);
}
function closeNavigation(event){
  const open=document.querySelector('#nav [data-nav-toggle][aria-expanded=true]');
  if(!open||event.target.closest?.('#nav')&&event.type!=='keydown')return;
  open.setAttribute('aria-expanded','false');
  if(event.type==='keydown')open.focus();
}
document.addEventListener('click',closeNavigation);
document.addEventListener('focusin',closeNavigation);
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeNavigation(event);});
const $=s=>document.querySelector(s);
const careerPath=()=>location.hash.match(/^#archive\/career\/([a-z0-9_-]+)$/i)?.[1];
const supportedPage=to=>to==='dialogue'?'briefing':to==='legacy'?'players':to;
const initialPage=supportedPage(location.hash.slice(1));
let page=careerPath()?'archive':Object.hasOwn(titles,initialPage)?initialPage:'dashboard';
let all=[],u,w,rosterTeam='CLE',historyClub='CLE',historyYear='',tradeSeason38=null,tradeTeam='CHI',statPost=false,statScope='current',statKey='pts',statAverage=true,busy=false;
let finder=null;
let tradeLog58={};
// Keep the trade draft, its checked assets and scroll position intact.
function refreshTradeLog58(changes){
  const log=$('#transactionLog58');
  if(!log)return;
  tradeLog58={...tradeLog58,page:0,...changes};
  log.innerHTML=F.tradeHistory(w,tradeSeason38,tradeLog58);
  log.closest('[data-plan="transactions"]').scrollTop=0;
}
let timelinesReady=false, timelineRequest=null;
let draftTradeAsset=null;
let bracketYear='',tacticsSeries=null,coachScope='regular';
function preference(key,fallback){
  try{return JSON.parse(localStorage.getItem('hardwood.'+key+'.'+u.id))??fallback;}catch{return fallback;}
}
function remember(key,value){localStorage.setItem('hardwood.'+key+'.'+u.id,JSON.stringify(value));}
const draftBoardKey=()=> 'board.'+w.year;
const watchSummer59=()=>!!w.earlySummer59&&preference('summerTip.'+w.year,false);
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-watch-summer59]'))return;
  remember('summerTip.'+w.year,e.target.checked);
  for(const box of document.querySelectorAll('[data-watch-summer59]'))box.checked=e.target.checked;
});
let draftFocus40;
function drafting(){
  if(!w.office||!['draft','contracts'].includes(w.phase))return V.draft(w);
  const ids=preference(draftBoardKey(),[]),filters=preference('draftFilters',{});
  if(w.phase==='draft'&&w.draftStage)return D.liveRoom40(w,ids,filters,preference('mockDraft',false),isEnglish(),draftFocus40,watchSummer59());
  return V.draft(w,{ids,filters:D.draftFilters(filters),rows:D.rankProspects(w,filters),
    room:D.draftRoom(w,ids,preference('mockDraft',false))});
}
const freeFilters=()=>{
  try{return JSON.parse(localStorage.getItem('hardwood.free.'+u.id))??{};}catch{return {};}
};
function setFreeFilters(filters){
  localStorage.setItem('hardwood.free.'+u.id,JSON.stringify(filters));render();
}
let logPlayer=null,logFilters={};
const analytics={year:null,phase:'regular',team:'',mode:'players',sort:'per',dir:'desc',data:null,key:null};
const ecosystem={data:null,key:null};
function editBallot(e){
  const control=e.target.closest('#starBallot [data-ballot]');
  if(!control||busy||control.disabled||control.matches('select')!==(e.type==='change'))return;
  const key=control.dataset.ballot,value=control.dataset.value??control.value;
  const list=control.form.querySelector('.star-scroll');
  const {scrollLeft,scrollTop}=list;
  const inList=list.contains(control);
  const forward=key==='page'&&control!==control.form.querySelector('[data-ballot=page]');
  control.form.outerHTML=A.changeBallot(w,ecosystem.data,key,value);
  const form=$('#starBallot'),table=form.querySelector('.star-scroll');
  if(key==='pick')table.scrollTo(scrollLeft,scrollTop);
  const matches=[...form.querySelectorAll('[data-ballot="'+key+'"]')].filter(el=>
    !el.disabled&&(key==='page'||(el.dataset.value??el.value)===value));
  const next=key==='page'&&forward?matches.at(-1):matches.find(el=>table.contains(el)===inList)??matches[0];
  next?.focus({preventScroll:true});
}
document.addEventListener('click',editBallot);
document.addEventListener('change',editBallot);
let historyUI,historyModule;
const trashSelection=new Map();
document.addEventListener('change',event=>{
  const el=event.target;
  if(!el.matches('#trashPage38,[data-trash-id]'))return;
  const all=[...document.querySelectorAll('[data-trash-id]')];
  for(const row of all){
    if(el.id==='trashPage38')row.checked=el.checked;
    if(row.checked)trashSelection.set(row.dataset.trashId,Number(row.dataset.revision));
    else trashSelection.delete(row.dataset.trashId);
  }
  const master=document.getElementById('trashPage38');
  master.checked=all.every(v=>v.checked);
  master.indeterminate=!master.checked&&all.some(v=>v.checked);
  document.getElementById('trashCount38').textContent=(document.documentElement.lang==='en'?'Selected ':'已选 ')+trashSelection.size;
  document.querySelector('[data-action="reviewBatch"]').disabled=!trashSelection.size;
});
document.addEventListener('input',e=>{
  if(!e.target.matches('#historyForm [list=archivePlayers]')||!historyUI)return;
  const choices=historyUI.suggestions(w.players,e.target.value);
  document.getElementById('archivePlayers').replaceChildren(...choices.map(x=>{
    const option=document.createElement('option');option.value=x.value;option.dataset.player=x.id;return option;
  }));
});
const historyResults=new Map();
const archive={tab:'season',filters:{},data:null,key:null};
function historyFilters(){return {...({season:{year:w.history?.at(-1)?.year??w.year??2003},games:{},rivalry:{evidence:1,order:'asc'},records:{scope:'game',phase:'regular',metric:'pts'}}[archive.tab]),...archive.filters[archive.tab]};}
function selectCareer(id){
  archive.tab='career';archive.filters.career={player:id};archive.key=null;archive.data=null;
}
function openCareer(id){
  if(!u.careerArchives||!w.players[id])return;
  if(dialog.open)dialog.close();
  selectCareer(id);page='archive';location.hash='archive/career/'+id;render();window.scrollTo(0,0);
}
function renderHistory(){
  if(!u.historyArchives)return V.history(w,historyClub,historyYear);
  if(!historyModule){
    historyModule=import('./history.js?v=0.9.18.88').then(module=>{historyUI=module;}).catch(error=>{archive.data={error:error.message};}).then(()=>{if(page==='archive')render();});
  }
  if(!historyUI)return V.esc(archive.data?.error??'Loading archive…');
  const filters=historyFilters();
  if(archive.tab==='drafts')archive.data={};else if(archive.tab!=='rivalry'||filters.player&&filters.rival)archiveQuery('history/'+archive.tab,filters,archive,'archive');
  return historyUI.historyPage(w,u.id,archive.tab,filters,archive.data,isEnglish(),u.careerArchives);
}
const defaultMilestones={year:'current',phase:'regular',team:'',player:'',category:'triple',sort:'count',dir:'desc'};
const milestones={query:{...defaultMilestones},data:null,key:null};
const directoryCache=new Map();
const duelLogs63=[{},{}];
function finalsGames63(id,side){
  // Only read game-level data when the user selects the Finals split.
  const state=duelLogs63[side];
  archiveQuery('player-directory',{player:id},state,'compare');
  return state.data;
}
const playerDirectory={query:'',player:'',year:'all',phase:'regular',custom:false,data:null,key:null};
const directoryMilestones={query:{...defaultMilestones},data:null,key:null};
const minutesReview={playerId:'',data:null,key:null};
const teamColumns={columns:[],data:null,key:null};
import {openCabinet62} from './cabinet62.js?v=0.9.18.88';
import {defensePanel62,allNBAPanel65} from './defense62.js?v=0.9.18.88';
let inboxLogFilters={};
function refreshLog(key){
  const panel=document.querySelector('#eventLog');
  if(!panel)return;
  // Keep the active inbox sheet and the user's position in the surrounding desk.
  panel.outerHTML=eventPanel(w,inboxLogFilters,isEnglish(),V.esc);
  const next=document.querySelector('#eventLog');
  next.querySelector(key==='year'?'#logYear':key==='page'?'.log-rows':'[aria-pressed="true"]')?.focus({preventScroll:true});
}
const pmState={};
async function fetchMargins(){
  const {year,phase}=leagueMilestoneScope();
  const id=u.id,key=[id,u.revision,year,phase].join('/');
  if(pmState.key===key)return;
  Object.assign(pmState,{key,data:null});
  const totals={};
  try{
    const years=year==='all'?new Set([w.year??2003,...(w.history??[]).map(h=>h.year)]):[year];
    for(const y of years){
      const result=await api('analytics?'+new URLSearchParams({id,year:y,phase}));
      if(pmState.key!==key)return;
      for(const [player,line] of Object.entries(result.players)){
        const t=totals[player]??={gp:0,total:0};
        t.gp+=line.gp;
        t.total=t.total==null||!Number.isFinite(line.plusMinus)?null:t.total+line.plusMinus;
      }
    }
    pmState.data=totals;
    if(page==='stats')refreshStatistics();
  }catch(e){if(key===pmState.key)console.warn('Plus/minus',e.message);}
}
const leagueColumns={columns:[],data:null,key:null,descending:true};
const rosterComparison={kind:'skills',sort:'overall',ascending:false};
const narrowRoster=matchMedia('(max-width:1190px)');
narrowRoster.addEventListener('change',()=>{if(w&&page==='roster')render();});
const clubStats={club:'CLE',scope:'regular',average:true,sort:'pts',descending:true,data:null};
let clubStatsKey=null;
const dialog=$('#dialog');
let ratingFilters={};
const pager=createPager($('#main'),isEnglish);
let playerOrigin=null,rendered='';
const boardDrafts70=new Map();
const boardKey=form=>[u.id,u.revision,form.dataset.series,form.dataset.opponent,form.dataset.scope].join('/');
function flagBoard70(form){
  if(!form)return;
  form.dataset.dirty='1';
  const label=form.querySelector('[data-plan-status]');
  if(label)label.textContent=isEnglish()?'Unsaved · Apply changes':'未保存 · 需应用轮换';
}
function rememberBoard(){
  const form=$('#coachForm');
  if(!form||form.dataset.key70!==boardKey(form))return;
  boardDrafts70.set(boardKey(form),{dirty:form.dataset.dirty,fields:[...form.elements].filter(x=>x.matches('select,input')).map(x=>[x.name,x.value]),
    expanded:[...$('#main').querySelectorAll('details')].map(d=>d.open),pan:[...$('#main').querySelectorAll('.tablewrap,.coach-list39')].map(t=>[t.scrollLeft,t.scrollTop])});
}
function restoreBoard(){
  const form=$('#coachForm');
  if(!form)return;
  form.dataset.key70=boardKey(form);
  const snap=boardDrafts70.get(form.dataset.key70);
  if(!snap)return;
  const fields=[...form.elements].filter(x=>x.matches('select,input'));
  if(fields.length!==snap.fields.length||fields.some((n,i)=>snap.fields[i][0]!==n.name))return;
  fields.forEach((x,i)=>x.value=snap.fields[i][1]);
  if(snap.dirty)flagBoard70(form);
  form.elements.attack?.dispatchEvent(new Event('change',{bubbles:true}));
  form.elements.minutes?.[0]?.dispatchEvent(new Event('input',{bubbles:true}));
  $('#main').querySelectorAll('details').forEach((d,i)=>d.open=!!snap.expanded[i]);
  requestAnimationFrame(()=>$('#main').querySelectorAll('.tablewrap,.coach-list39').forEach((t,i)=>t.scroll(...(snap.pan[i]??[0,0]))));
}
function returnLabel(from){
  if(from==='coaching')return isEnglish()?'Back to game plan':'返回战术部署';
  if(from==='forecast')return isEnglish()?'Back to Power Rankings':'返回战力预测榜';
  if(from==='ratings')return isEnglish()?'Back to player ratings':'返回能力值排名';
  if(from==='stats')return isEnglish()?'Back to stats':'返回深度数据';
  return isEnglish()?'Back':'返回';
}
let conversation={role:'gm',person:null,room:null,turns:[],proposal:null};
function restoreSpeaker(id,role='gm',person=null){
  const saved={role,person,room:null,turns:[],proposal:null,mode:localStorage.getItem('hardwood.dialogue.mode')??'offline'};
  try{const raw=JSON.parse(localStorage.getItem('hardwood.talk.'+[id,role,person].join('.')));if(raw){saved.room=raw.room;saved.turns=raw.turns;}}catch{}
  return saved;
}
function selectSpeaker(role,person=null){
  const selected=person??(['player','agent'].includes(role)?I.availablePlayers(w,role)[0]?.id??null:null);
  if(role!==conversation.role||selected!==conversation.person){
    conversation=restoreSpeaker(u.id,role,selected);
    localStorage.setItem('hardwood.speaker.'+u.id,JSON.stringify({role,person:selected}));
  }
}
function talk(role,person){
  if(dialog.open)dialog.close();
  selectSpeaker(role,person);navigate('dialogue');
}
async function api(path,body,progress64) {
  const response=await browserRequest(path,body,progress64);
  const result=await response.json();
  if(!response.ok) throw new Error(result.error||'读取失败');
  return result;
}
function challengeBook(){
  return preference('challenges43',{current:preference('sprint.'+w.year,null),records:[]});
}
async function syncChallenges(){
  const book=challengeBook(),source=u;
  if(!book.current)return;
  try{
    const next=await M.advanceChallenges(w,book,(player,games,year)=>api('challenge-lines?'+new URLSearchParams({id:source.id,player,games:games.join(','),year})));
    if(source!==u||next===book||JSON.stringify(challengeBook().current)!==JSON.stringify(book.current))return;
    remember('challenges43',next);
  }catch{
    // A missing connection or exhausted browser storage must not block loading a save.
    if(source===u)notice(isEnglish()?'Challenge sync pending. Reload to retry.':'挑战记录暂未同步，刷新后重试。');
  }
}
let choosingOpening=false;
async function load(id,advanced=false,landing=false) {
  const needList=page==='universes';
  const rows=await api(needList?'list':'list?brief=1');
  id=rows.some(x=>x.id===id)?id:rows[0].id;
  // Don't reset the open draft, filters or timeline until the read succeeds.
  const next=await api('world?'+new URLSearchParams({id,compact:1}));
  if(landing){
    // Only the untouched, engine-created placeholder is eligible. Deep links,
    // established saves, in-progress drafts and live games keep their owner.
    const nw=next.w;
    choosingOpening=rows.length===1 && rows[0].revision<=1 && rows[0].name==='原始时间线'
      && nw.date==='2003-06-25' && nw.phase==='draft' && !nw.draft?.length
      && !nw.live && !nw.league?.paused?.length && !!next.openingClubs?.length;
  }
  const prior=u;
  if(prior?.revision!==next.revision)boardDrafts70.clear();
  all=rows;timelinesReady=needList;
  if(u?.id!==id){
    boardDrafts70.clear();playerOrigin=null;ratingFilters={};rendered='';pager.resetAll();
    Object.assign(chase45,{tab:'all',query:'',data:null,key:null,pending:null});
    Object.assign(minutesReview,{playerId:'',data:null,key:null});
    historyResults.clear();Object.assign(archive,{tab:'season',filters:{},data:null,key:null});
    bracketYear='';tacticsSeries=null;coachScope='regular';draftTradeAsset=null;
    milestones.query={...defaultMilestones};
    directoryCache.clear();
    duelLogs63[0]={};duelLogs63[1]={};
    Object.assign(playerDirectory,{chartPhase:null,chartYear:null,query:'',player:'',year:'all',phase:'regular',careerTab62:'overview',careerPhase62:'season',custom:false,data:null,key:null});
    Object.assign(directoryMilestones,{query:{...defaultMilestones},data:null,key:null});
    let previous={};try{previous=JSON.parse(localStorage.getItem('hardwood.speaker.'+id))??{};}catch{}
    conversation=restoreSpeaker(id,previous.role,previous.person);
  }
  if(u?.id!==id){inboxLogFilters={};tradeSeason38=null;tradeLog58={};}
  u=next;w=hydrateHistory79(u.w);await syncChallenges();
  if(location.hash==='#legacy')openLegacy81();
  if(advanced&&prior?.id===id){
    const receipt=M.openingReceipt(prior.w,w);
    if(receipt)try{remember('openingReceipt',receipt);}catch{} // A full browser cache must not interrupt simulation.
  }
  if(w.phase==='draft'&&w.draftStage&&(prior?.id!==u.id||prior.w.year!==w.year||prior.w.draftStage!==w.draftStage||prior.w.draft.length!==w.draft.length||prior.w.pickOwners[w.draft.length]!==w.pickOwners[w.draft.length])){
    draftFocus40=null;
    pager.start('draft');
    // A previous search may have no remaining matches when the clock returns to us.
    if(w.pickOwners[w.draft.length]===w.club&&w.draftStage==='live'){
      const filters=preference('draftFilters',{});
      if(filters.query||filters.position)remember('draftFilters',{sort:filters.sort});
    }
  }
  if(prior?.id!==u.id&&u.careerArchives&&w.players[careerPath()])selectCareer(careerPath());
  if(prior?.id!==u.id){
    rosterTeam=w.club;historyClub=w.club;historyYear='';
    const filters=preference('clubStats',{});
    Object.assign(clubStats,{club:w.club,scope:'regular',average:true,sort:'pts',descending:true,data:null},filters);
    if(!w.teams[clubStats.club])clubStats.club=w.club;
    teamColumns.columns=preference('teamMilestoneColumns',[]);
    leagueColumns.columns=preference('leagueMilestoneColumns',[]);
    const team=preference('tradeTeam','CHI');
    tradeTeam=team!==w.club&&w.teams[team]?team:Object.keys(w.teams).find(code=>code!==w.club);
  }
  if(prior?.id!==u.id||prior?.revision!==u.revision){conversation.proposal=null;finder=null;}
  if(!choosingOpening)localStorage.setItem('hardwood.current',id);
  render();
  careerChanges58(prior);
}
// Only show new notices on a transition within a timeline. On a first load,
// import or switch, earlier achievements remain available in the archive.
let seasonAlert58=null,careerTimeout58,clubRetirementQueue74=[];
function showClubRetirement74(){
  if(!clubRetirementQueue74.length||busy||dialog.open)return;
  const records=clubRetirementQueue74;
  clubRetirementQueue74=[];
  show(clubRetirementNotice74(w,records,isEnglish()),'retirement74');
}
function careerChanges58(prior){
  if(prior?.id!==u.id){
    $('#careerNotice58')?.remove();
    seasonAlert58=null;
    clubRetirementQueue74=[];
    return;
  }
  if(prior.revision===u.revision)return;
  const clubRetirees=clubRetirements74(prior.w,w);
  clubRetirementQueue74.push(...clubRetirees);
  showClubRetirement74();
  const news=retirementNews58(prior.w,w,isEnglish());
  if(news&&!clubRetirees.length)careerNotice58(news);
  const year=w.history?.at(-1)?.year;
  if(year!=null&&year>(prior.w.history?.at(-1)?.year??-1))seasonAlert58=year;
  if(seasonAlert58!=null)requestGoat();
}
function careerNotice58(html){
  if(!html)return;
  let panel=$('#careerNotice58');
  if(!panel){
    panel=document.createElement('aside');
    panel.id='careerNotice58';panel.dataset.raw='';panel.setAttribute('role','status');
    const close=document.createElement('button');
    close.type='button';close.textContent='×';close.ariaLabel=isEnglish()?'Dismiss':'关闭';
    panel.append(close);
    panel.addEventListener('click',()=>panel.remove());
    document.body.append(panel);
  }
  panel.insertAdjacentHTML('beforeend',html);
  clearTimeout(careerTimeout58);
  function dismiss(){
    if(!panel.isConnected)return;
    if(dialog.open||document.hidden||panel.matches(':hover,:focus-within'))careerTimeout58=setTimeout(dismiss,6000);
    else panel.remove();
  }
  careerTimeout58=setTimeout(dismiss,14000);
}
function loadClubStats(){
  const key=[u.id,u.revision,clubStats.club,clubStats.scope].join('/');
  if(clubStatsKey===key)return;
  const {id}=u,{club,scope}=clubStats;
  clubStatsKey=key;clubStats.data=null;
  api('team-stats?'+new URLSearchParams({id,team:club,scope})).catch(e=>({error:e.message})).then(data=>{
    if(clubStatsKey!==key)return;
    clubStats.data=data;if(page==='stats')refreshStatistics();
  });
}
let statsRefreshTimer;
function refreshStatistics(){
  clearTimeout(statsRefreshTimer);
  if(page!=='stats')return;
  // Loading team totals, +/- and milestones can finish between pointerdown
  // and click. Wait for the page turn before replacing its target.
  if($('#main .leaf-controls [data-turn]:active')){
    statsRefreshTimer=setTimeout(refreshStatistics,80);
    return;
  }
  const openMenus=['teamMilestoneColumns','leagueMilestoneColumns'].flatMap(id=>{
    const form=document.getElementById(id);
    return form?.closest('details').open?[[id,new Set(new FormData(form).getAll('metric'))]]:[];
  });
  render();
  for(const [id,selection] of openMenus){
    const form=document.getElementById(id);
    form.closest('details').open=true;
    for(const field of form.querySelectorAll('[name=metric]'))field.checked=selection.has(field.value);
  }
}
// A slow archive response must not discard a second search in progress.
function refreshHistory(){
  const before=$('#historyForm'),focused=before?.contains(document.activeElement)?document.activeElement:null;
  const values=before&&new FormData(before);
  render();
  const after=$('#historyForm');
  if(!values||!after)return;
  for(const [key,value] of values){
    const control=after.elements.namedItem(key);
    if(control)control.value=value;
  }
  const field=focused?.name&&after.elements.namedItem(focused.name);
  if(field){
    field.focus({preventScroll:true});
    if(focused.selectionStart!=null)field.setSelectionRange(focused.selectionStart,focused.selectionEnd);
    if(field.hasAttribute('list'))field.dispatchEvent(new Event('input',{bubbles:true}));
  }
}
function archiveQuery(kind,filters,state,ownerPage=kind){
  const query=new URLSearchParams({id:u.id,...filters}),key=kind+' '+u.revision+' '+query;
  if(key===state.key)return state.pending;
  state.key=key;state.data=null;
  if(state===playerDirectory&&directoryCache.has(key)){state.data=directoryCache.get(key);return;}
  if(state===archive&&historyResults.has(key)){state.data=historyResults.get(key);return;}
  const pending=api(kind+'?'+query).catch(error=>({error:error.message})).then(data=>{
    if(state.key!==key)return;
    state.data=data;
    if(state===chase45&&u.id===query.get('id')&&seasonAlert58!=null&&!data.error){
      careerNotice58(goatCongrats58(data,seasonAlert58,isEnglish()));
      seasonAlert58=null;
    }
    if(state===playerDirectory&&!data.error){
      if(directoryCache.size>=5)directoryCache.delete(directoryCache.keys().next().value);
      directoryCache.set(key,data);
    }
    if(state===archive&&!data.error){
      historyResults.set(key,data);
      if(historyResults.size>16)historyResults.delete(historyResults.keys().next().value);
    }
    if(page!==ownerPage)return;
    if(page==='stats')refreshStatistics();
    else if(state===archive)refreshHistory();
    else if(kind==='rotation-minutes'&&$('#rotationMinutesPanel'))$('#rotationMinutesPanel').innerHTML=V.rotationMinutesPanel(w,minutesReview);
    else if(page==='players'&&$('#directoryMilestoneForm')){
      // Archive reads can finish between typing a threshold and clicking Apply.
      const form=$('#directoryMilestoneForm'),focused=form.contains(document.activeElement)?document.activeElement:null;
      render();
      $('#directoryMilestoneForm')?.replaceWith(form);
      focused?.focus({preventScroll:true});
    }
    else render();
  });
  if(state===chase45){state.pending=pending;return pending;}
}
const analyticFilters=()=>({year:analytics.year??w.year??2003,phase:analytics.phase,team:analytics.team});
const teamMilestoneScope=()=>({team:clubStats.club,year:w.year??2003,phase:clubStats.scope==='playoffs'?'playoffs':'regular',
  ...(clubStats.scope.startsWith('last')?{last:clubStats.scope.slice(4)}:{})});
const leagueMilestoneScope=()=>({year:statScope==='current'?w.year??2003:statScope==='career'?'all':statScope,phase:statPost?'playoffs':'regular'});
async function showMilestoneGames(query){
  const result=await api('milestone-leaders?'+new URLSearchParams({id:u.id,...query,details:'true'}));
  show(A.milestoneGames(w,query,result.games),'game');
}
const directoryMilestoneScope=()=>({...directoryMilestones.query,player:playerDirectory.player,year:playerDirectory.year,phase:playerDirectory.phase==='finals'?'playoffs':playerDirectory.phase});
function refreshDirectoryHeat(selector){
  const heat=$('#heatPanel');
  if(!heat)return;
  heat.outerHTML=V.directoryHeat(w,playerDirectory,isEnglish());
  $(selector)?.focus({preventScroll:true});
}
function resetDirectory58(){
  Object.assign(playerDirectory,{year:'all',phase:'regular',careerTab62:'overview',careerPhase62:'season',custom:false,chartYear:null,chartPhase:null,data:null,key:null});
  Object.assign(directoryMilestones,{query:{...defaultMilestones},data:null,key:null});
}
// Old bookmarks referred specifically to the LeBron page, never to the
// previous selection in this or any other save.
function openLegacy81(){
  resetDirectory58();
  const player=directoryPlayer(w.players,'jamesle01');
  Object.assign(playerDirectory,{player:player?.id??'',query:player?.name??'',careerTab62:player?'stats':'overview'});
  page='players';
  history.replaceState(history.state,'','#players');
}
async function showDirectoryPlayer(id,custom=false){
  if(!w.players[id])await loadHistory58();
  const person=directoryPlayer(w.players,id);
  if(!person)return;
  if(dialog.open)dialog.close();
  const previous=playerDirectory.player;
  if(previous!==id||page!=='players')pager.start('players');
  if(previous!==id)resetDirectory58();
  playerDirectory.query=person.name;
  playerDirectory.player=id;
  playerDirectory.custom=custom&&!person.historical58;
  navigate('players');
}
async function reviewTrade(offer,title,label,incoming=false){
  const preview=['0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?await api('trade-preview',{id:u.id,revision:u.revision,offer}):null;
  const value=JSON.stringify(offer);
  const decline=incoming&&w.draftStage?V.btn('拒绝选秀报价','declineDraftTrade',value):
    incoming?V.btn(isEnglish()?'Pass for now':'暂不接受','closeQuote60','pass'):F.cancelQuote60();
  show(F.offerPanel60('<h2>'+title+'</h2>'+F.tradeReview(w,offer,preview),
    (!preview||preview.legal&&!preview.reason?V.btn(label,'submitTrade',value,'btn'):'')+decline));
}
async function showLog(){
  const data=await api('player-log?'+new URLSearchParams({id:u.id,player:logPlayer,...logFilters}));
  show(A.logs(data,logFilters)+V.btn('生涯纪录','playerMilestones',logPlayer));
}
let transcriptSize54;
function pinConversation54(){
  transcriptSize54?.disconnect();
  const log=$('.dialogue-transcript');
  if(!log)return;
  // Pagination sets the final panel height after mount. Pin again once the
  // transcript has its own viewport, including after changing orientation.
  const bottom=()=>{if(log.isConnected)log.scrollTop=log.scrollHeight};
  bottom();
  transcriptSize54=new ResizeObserver(bottom);
  transcriptSize54.observe(log);
}
function renderConversation54(){
  const draft=$('#dialogueForm textarea')?.value;
  render();
  const field=$('#dialogueForm textarea');
  if(field&&draft)field.value=draft;
}
function loadCharacterThread(){
  if(!['0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine))return;
  const room=conversation,{role,person}=room;
  if(['player','agent'].includes(role)&&!I.availablePlayers(w,role).some(p=>p.id===person)){
    const next=I.availablePlayers(w,role)[0];
    if(!next)return;
    selectSpeaker(role,next.id);return loadCharacterThread();
  }
  const key=[u.id,u.revision,role,person,isEnglish()].join('/');
  if(room.loadedFor===key)return;
  room.loadedFor=key;room.menu54=null;room.restart54=false;
  api('character-thread',{id:u.id,revision:u.revision,role,person,language:isEnglish()?'en':'zh'}).then(data=>{
    if(room!==conversation||room.loadedFor!==key)return;
    room.turns=data.turns.flatMap(t=>[...(t.owner?[{speaker:'老板',text:t.owner}]:[]),{speaker:t.speaker,text:t.reply,mode:t.mode,date:t.date,reason:t.reason}]);
    room.commitments=data.commitments;room.summary=data.summary;room.provider=data.provider;room.menu54=data.menu54;
    if(page==='dialogue'){
      const field=$('#dialogueForm textarea'),draft=field?.value;
      const focused=field&&field===document.activeElement;
      const start=field?.selectionStart,end=field?.selectionEnd;
      render();

      const refreshed=$('#dialogueForm textarea');
      if(refreshed&&draft!=null){refreshed.value=draft;if(focused){refreshed.focus();refreshed.setSelectionRange(start,end);}}
    }
  }).catch(e=>notice(e.message));
}
let calendarClubOnly=true;
// A trade draft belongs to one timeline revision. A new partner replaces only their half.
let tradeDraft39,cancelPreview43=()=>{};
function readTradeDraft39(){
  const el=$('.deal-board39');
  if(!el?.dataset.owner)return;
  const sides=[...el.querySelectorAll('.asset-scroll39')].map(list=>({
    top:Number(list.dataset.pendingTop??(list.clientHeight?list.scrollTop:list.dataset.savedTop)??0),ids:[...list.querySelectorAll('input:checked')].map(x=>x.value),
    kind:list.parentElement.querySelector('[data-asset-kind46]').value,query:list.parentElement.querySelector('[data-asset-query46]').value,
    expanded:[...list.querySelectorAll('details[open]')].map(e=>e.closest('.listrow').querySelector('input').value)
  }));
  tradeDraft39={owner:el.dataset.owner,rival:el.dataset.rival,sides};
}
function editPackage43(offer,silent=false){
  tradeTeam=offer.team;draftTradeAsset=null;remember('tradeTeam',tradeTeam);
  pager.target('trade','deals');navigate('trade');
  for(const list of document.querySelectorAll('.asset-scroll39')){
    list.parentElement.querySelector('[data-asset-kind46]').value='';
    list.parentElement.querySelector('[data-asset-query46]').value='';
    for(const input of list.querySelectorAll('input[type="checkbox"]')){
      input.checked=!input.disabled&&offer[input.name].includes(input.value);
    }
    list.dispatchEvent(new Event('change',{bubbles:true}));
  }
  readTradeDraft39();
  const count=tradeDraft39?.sides.reduce((total,s)=>total+s.ids.length,0);
  if(count!==offer.give.length+offer.receive.length)
    notice(isEnglish()?'Some assets are no longer available. Check both sides.':'部分资产已不可用，请重新核对双方筹码。');
  else if(!silent)notice(isEnglish()?'Adjust either side, then choose Bargaining.':'可增减双方筹码，再点「议价」发送新方案。');
}
// Profile links in a review or a counter should also return to that dialog.
let offerDialog43;
function restoreOffer43(){
  const last=offerDialog43;
  if(!last)return;
  if(page==='players'&&playerOrigin?.page==='trade')return;
  offerDialog43=null;
  if(page!=='trade'||dialog.open||last.owner!==u.id+'/'+u.revision)return;
  dialog.dataset.kind=last.kind;$('#detail').replaceChildren(...last.nodes);
  dialog.showModal();last.button.focus({preventScroll:true});dialog.scrollTop=last.top;
}
function rememberOffer43(button){
  if(page!=='trade'||!dialog.contains(button)||offerDialog43)return;
  offerDialog43={button,owner:u.id+'/'+u.revision,kind:dialog.dataset.kind,top:dialog.scrollTop,nodes:[...$('#detail').childNodes]};
  dialog.addEventListener('close',restoreOffer43,{once:true});
}
function activateTrade39(){
  const el=$('.deal-board39');if(!el)return;
  const owner=u.id+'/'+u.revision;
  el.dataset.owner=owner;el.dataset.rival=tradeTeam;
  const saved=tradeDraft39?.owner===owner?tradeDraft39:null;
  el.querySelectorAll('.asset-scroll39').forEach((list,i)=>{
    const previous=(i===0||saved?.rival===tradeTeam)&&saved?.sides[i];
    if(previous){
      for(const input of list.querySelectorAll('input')){
        if(!input.disabled)input.checked=previous.ids.includes(input.value);
        if(previous.expanded.includes(input.value))input.closest('.listrow').querySelector('details')?.setAttribute('open','');
      }
      if(previous.top)list.dataset.pendingTop=previous.top;
    }
    const kind=list.parentElement.querySelector('[data-asset-kind46]'),query=list.parentElement.querySelector('[data-asset-query46]');
    if(previous){kind.value=previous.kind??'';query.value=previous.query??'';}
    const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    const rows=[...list.querySelectorAll('[data-kind46]')].map(row=>({row,box:row.querySelector('input'),tokens:clean(row.dataset.match46)}));
    const count=()=>{
      const words=clean(query.value).trim().split(/\s+/);
      let n=0,hidden=0,visible=0;
      for(const {row,box,tokens} of rows){
        const match=kind.value==='selected'?box.checked:!kind.value||kind.value===row.dataset.kind46;
        row.hidden=!match||!words.every(q=>tokens.includes(q));
        if(!row.hidden)visible++;
        if(box.checked){n++;if(row.hidden)hidden++;}
      }
      list.querySelector('[data-no-assets46]').hidden=!!visible;
      const suffix=hidden?(isEnglish()?' · '+hidden+' hidden':' · 隐藏 '+hidden):'';
      list.parentElement.querySelector('[data-count39]').textContent=(isEnglish()?n+' selected':'已选 '+n+' 项')+suffix;
    };
    const filter=()=>{count();list.scrollTop=0;delete list.dataset.pendingTop;};
    kind.addEventListener('change',filter);query.addEventListener('input',filter);
    list.addEventListener('scroll',()=>{if(list.clientHeight)list.dataset.savedTop=list.scrollTop},{passive:true});
    list.addEventListener('change',count);count();
  });
  const outgoing=$('[data-out46]'),searchResults=$('[data-results46]');
  const syncOutgoing=()=>{
    const give=[...el.querySelectorAll('input[name="give"]:checked')];
    if(outgoing)outgoing.textContent=give.length?(isEnglish()?'Sending · ':'我方送出 · ')+give.map(x=>x.closest('.listrow').querySelector('strong')?.textContent??w.office.assets[w.club].find(a=>a.id===x.value)?.label).join(' / '):
      (isEnglish()?'Select 1–5 assets to offer.':'请先在交易协商中勾选 1–5 项送出资产。');
    if(searchResults&&finder?.results)searchResults.hidden=give.length!==finder.filters.give.length||give.some(x=>!finder.filters.give.includes(x.value));
  };
  el.addEventListener('change',syncOutgoing);syncOutgoing();
  $('#tradeFinderForm')?.addEventListener('input',()=>{if(searchResults)searchResults.hidden=true;});
  const output=el.querySelector('.matching40');
  let retry,generation=0;
  cancelPreview43=()=>{clearTimeout(retry);generation++;};
  const update=()=>{
    if(!output)return;
    const current=++generation;
    clearTimeout(retry);
    const checked=name=>[...el.querySelectorAll('input[name="'+name+'"]:checked')].map(x=>x.value);
    const give=checked('give'),receive=checked('receive');
    const label=(zh,en)=>isEnglish()?en:zh;
    if(!give.length||!receive.length){
      output.textContent=label('勾选双方资产后，自动核对交易规则。','Select assets on both sides to check the trade.');
      return;
    }
    const offer={type:'trade',team:tradeTeam,give,receive};
    const valid=()=>el.isConnected&&u.id+'/'+u.revision===owner&&current===generation;
    output.textContent=label('核对中…','Checking…');
    retry=setTimeout(async()=>{
      if(!valid())return;
      try{
        const result=await api('trade-preview',{id:u.id,revision:u.revision,offer});
        if(!valid())return;
        const terms=F.tradeVerdict40(result);
        if(terms)output.innerHTML=terms;
        else if(result.reason)output.textContent=label('暂不可提交 · 请审阅限制条件','Unavailable · Review trade restrictions');
        else output.textContent=label('规则通过 · ','Trade eligible · ')+(result.recipient?.willing===false?
          label('对手认为回报不足','Partner wants more'):label('审阅后再决定是否提交','Review before submitting'));
      }catch{if(valid())output.textContent=label('暂时无法核对，请点击审阅交易。','Preview unavailable. Select Review trade.')}
    },220);
  };
  el.addEventListener('change',e=>{if(e.target.closest('.asset-scroll39'))update();});update();
  requestAnimationFrame(restoreAssetPositions39);
}
function restoreAssetPositions39(){
  for(const list of document.querySelectorAll('.asset-scroll39[data-pending-top]')){
    if(!list.clientHeight)continue;
    list.scrollTop=Number(list.dataset.pendingTop);
    list.dataset.savedTop=list.scrollTop;
    delete list.dataset.pendingTop;
  }
}
$('#main').addEventListener('click',event=>{
  if(event.target.closest('[data-leaf-tab="deals"]'))requestAnimationFrame(restoreAssetPositions39);
});
function render(){
  readTradeDraft39();
  if(rendered==='coaching')rememberBoard();
  if(page==='coaching'&&w.postseason?.active!=null&&tacticsSeries!=='regular'&&
    (coachScope==='regular'||tacticsSeries!=null))tacticsSeries=w.postseason.active;
  if(page!==rendered){
    if(page==='players'&&rendered){
      playerOrigin={page:rendered,hash:rendered==='archive'&&archive.tab==='career'?'archive/career/'+archive.filters.career?.player:rendered};

    }else if(page!=='players'){
      playerOrigin=null;

    }
    rendered=page;
  }
  const leaders={};
  if(page==='players'&&!statArchive63)loadHistory58().then(()=>{
    if(page==='players'&&playerDirectory.player&&playerDirectory.careerTab62==='stats'&&
       playerDirectory.careerPhase62==='finals'&&!document.activeElement?.matches('#playerDirectoryForm input'))render();
  }).catch(()=>{});
  if(page==='compare'&&!statArchive63)loadHistory58().then(()=>{
    if(page==='compare'&&!document.activeElement?.matches('[data-duel-search]'))render();
  }).catch(()=>notice(isEnglish()?'Historical archive unavailable.':'历史档案暂不可用。'));
  if(page==='players'&&w.players[playerDirectory.player]){
    archiveQuery('player-directory',{player:playerDirectory.player},playerDirectory,'players');
    if(playerDirectory.custom)archiveQuery('milestone-leaders',A.milestoneScope(w,directoryMilestoneScope()),directoryMilestones,'players');
  }
  if(page==='dialogue')loadCharacterThread();
  if(page==='coaching'&&minutesReview.playerId)archiveQuery('rotation-minutes',{player:minutesReview.playerId},minutesReview,'coaching');
  if(page==='analytics')archiveQuery('analytics',analyticFilters(),analytics);
  if(page==='milestone-leaders')archiveQuery('milestone-leaders',A.milestoneScope(w,milestones.query),milestones);
  if(page==='goat45')requestGoat();
  if(page==='ecosystem')archiveQuery('ecosystem',{},ecosystem);
  if(page==='stats'){
    loadClubStats();
    if(teamColumns.columns.length)archiveQuery('milestone-leaders',{...teamMilestoneScope(),metrics:teamColumns.columns.join(',')},teamColumns,'stats');
    fetchMargins();
    if(leagueColumns.columns.length)archiveQuery('milestone-leaders',{...leagueMilestoneScope(),metrics:leagueColumns.columns.join(',')},leagueColumns,'stats');
  }
  const deskView=()=>{const book=challengeBook();return M.desk(w,book.current,isEnglish(),false,preference('openingReceipt',null),book.records);};
  const views={goat45:()=>goatPage45(chase45.data,chase45.tab,isEnglish(),w.players,chase45),compare:()=>V.comparePlayers(w,duel,finalsGames63),injuries:()=>V.injuryCenter(w,injurySort),dashboard:deskView,draft:drafting,roster:()=>V.rosterPage(w,rosterTeam,rosterComparison),
    players:()=>V.playerDirectory(w,playerDirectory,isEnglish(),playerDirectory.custom&&w.players[playerDirectory.player]?
      A.milestoneLeaders(w,directoryMilestoneScope(),directoryMilestones.data,{formId:'directoryMilestoneForm',fixedPlayer:playerDirectory.player,heading:'定制里程碑'}):'',u.careerArchives),finance:()=>V.finance(w)+(w.market?F.finances(w):''),market:()=>F.freeAgency(w,freeFilters()),
    forecast:()=>forecastPage(w,isEnglish()),
    ratings:()=>ratingBoard(w,ratingFilters,isEnglish(),leaders),
    analytics:()=>A.dashboard(w,analytics),'milestone-leaders':()=>A.milestoneLeaders(w,milestones.query,milestones.data),ecosystem:()=>A.ecosystem(w,ecosystem.data,ecosystem.edition?.key===ecosystem.key?ecosystem.edition:null),game:()=>V.game(w),playoffs:()=>P.bracket(w,bracketYear),training:()=>V.trainingGround(w,traineeId),coaching:()=>V.coaching(w,tacticsSeries,coachScope,minutesReview),
    stats:()=>'<section data-plan="league">'+V.stats(w,statPost,statScope,statKey,statAverage,leagueColumns.descending,{...leagueColumns,pm:pmState.data,pager:leaders,query:leagueMilestoneScope()})+
      '</section><section data-plan="club">'+V.teamStats(w,clubStats,{...teamColumns,query:teamMilestoneScope()})+'</section>',standings:()=>V.standings(w),
    archive:renderHistory,history:()=>V.history(w,historyClub,historyYear),trade:()=>w.market?F.exchange(w,tradeTeam,finder??{filters:preference('tradeFilters',{})},draftTradeAsset,tradeSeason38,tradeLog58):V.trade(w,tradeTeam),
    inbox:()=>V.inbox(w,inboxLogFilters),
    briefing:()=>I.briefing(w,u.briefing)||V.card('管理简报','<p class="sub" data-raw>'+(isEnglish()?'No front-office updates.':'暂无待处理事项。')+'</p>'),universes:()=>!timelinesReady?timelinePlaceholder():V.universes(w,u,all,
      window.chrome?.webview&&!u.standaloneDesktop?location.port==='2004'?'打开正式存档':'打开试玩存档':null)};
  const main=$('#main');
  $('#deskModes').innerHTML=M.modeBar(w,false,isEnglish());
  main.innerHTML=views[page]();
  if(page==='goat45'&&chase45.rating===1&&$('#goatSearch45')&&chase45.query)filterGoat45(main,chase45.query);
  // The section name stays above the tabs and the paged sheet, even during a pause.
  let heading=main.querySelector(':scope > .page-head,:scope > [data-plan="league"] > .page-head');
  if(!heading){
    heading=document.createElement('div');
    const h1=main.querySelector(':scope > h1')??document.createElement('h1');
    if(!h1.textContent)h1.textContent=titles[page];
    h1.classList.add('page-title');
    heading.className='page-head';
    heading.append(h1);
  }
  heading.classList.add('route-head');
  main.prepend(heading);
  if(u.historyArchives&&['history','archive'].includes(page)){
    const tabs=document.createElement('nav');
    tabs.dataset.raw='';
    tabs.className='g45tabs history83-tabs';
    tabs.setAttribute('aria-label',isEnglish()?'History views':'历史档案视图');
    for(const [route,zh,en] of [['history','赛季总览','Season overview'],['archive','历史检索','Archive search']]){
      const b=document.createElement('button');
      b.type='button';b.dataset.action='nav';b.dataset.value=route;
      b.setAttribute('aria-pressed',String(page===route));
      b.textContent=isEnglish()?en:zh;
      tabs.append(b);
    }
    if(page==='history')heading.querySelector('h1').textContent=isEnglish()?'Season overview':'赛季总览';
    else heading.querySelector('h1').textContent=isEnglish()?'History & Archives':'历史与档案';
    heading.append(tabs);
  }
  if(page==='inbox'||page==='dashboard'&&['complete','offseason','leagueVote'].includes(w.phase)){
    heading.insertAdjacentHTML('beforeend','<button type="button" class="alt g58shelf" data-action="retirement58" data-raw>'+(isEnglish()?'Retirements':'退役公告')+'</button>');
  }
  if(w.bench44&&['dashboard','coaching','roster','dialogue','market','game'].includes(page))
    heading.insertAdjacentHTML('beforeend',benchButton44(w,page,isEnglish(),page==='roster'?rosterTeam:null));
  if(['playoffs','game','draft','finance','market','coaching','training','inbox'].includes(page)){
    const plan=offseasonPlan(w,isEnglish());
    if(plan){
      const link=document.createElement('button');
      link.type='button';link.className='summer-open41';link.dataset.action='summerInfo';link.dataset.raw='';
      link.textContent=(isEnglish()?'Offseason':'休赛流程')+' · '+(plan.index+1)+'/'+plan.steps.length;
      if(plan.camp&&!plan.paused){
        const summary=document.createElement('span');
        summary.textContent=' · '+(plan.camp.match?plan.camp.next:plan.camp.short?
          (isEnglish()?'Free agency':'自由市场')+' · '+plan.camp.label:plan.target==='training'?plan.action:plan.camp.next);
        link.append(summary);
      }
      link.title=plan.note;heading.append(link);
    }
  }
  const alerts=I.voteBanner(w)+V.interruptBanner(w)+(page==='injuries'?'':V.medicalSummary(w));
  if(alerts){
    const stage=main.querySelector('.po-stage');
    {
      const notices=document.createElement('section');
      notices.className='route-notices';
      notices.innerHTML=alerts;
      if(stage)stage.after(notices);
      else notices.setAttribute('aria-label',isEnglish()?'Team alerts':'球队提醒');
      const go=document.createElement('button');
      go.type='button';go.className='notice-jump';go.dataset.raw='';
      const urgent=notices.querySelector('[role=alert]')||w.league?.paused?.length;
      go.textContent=urgent?(isEnglish()?'Decision required':'待处理'):(isEnglish()?'Team alerts':'球队提醒');
      if(urgent)go.classList.add('urgent');
      go.addEventListener('click',()=>{
        if(stage){pager.reveal(notices);return;}
        show('<h2>'+go.textContent+'</h2>'+notices.outerHTML,'teamAlerts');
        dialog.querySelector('.route-notices').addEventListener('click',ev=>{
          if(ev.target.closest('button[data-action]'))dialog.close();
        });
      });
      heading.append(go);
    }
  }
  if(page==='stats'){
    // One place for the leaderboard's calculation notes, independent of the active tab.
    const note=main.querySelector('[data-plan=league] .card > [data-hint]');
    if(note)heading.append(note);
  }
  prepareHints(main);
  const calendar=$('#main .season-grid');
  if(calendar&&calendarClubOnly)calendar.outerHTML=V.monthGrid(w,calendar.dataset.month,true,calendar.dataset.day,page!=="game");
  const brand=V.clubDisplay(w);
  document.body.dataset.club=w.club;
  document.body.dataset.badge=brand.code;
  document.documentElement.style.setProperty('--club-ink',brand.colors[2]);
  $('meta[name="theme-color"]')?.setAttribute('content',brand.colors[2]);
  document.documentElement.style.setProperty('--club-primary',brand.colors[0]);
  document.documentElement.style.setProperty('--club-accent',brand.colors[1]);
  $('#teamBrand').innerHTML='<span class="crest" aria-hidden="true">'+V.clubMark(w)+'</span><div><span>HARDWOOD CHRONICLES</span><b>'+V.esc(brand.name)+'</b></div>';
  $('#ownerBadge').innerHTML='<span aria-hidden="true">'+V.esc(brand.code)+'</span><strong>'+V.esc(isEnglish()?brand.name:brand.nickname)+'</strong>';
  $('#crumb').textContent=isEnglish()?brand.name+' Front Office':brand.short+'管理中心';
  const timeline=Object.assign(document.createElement('span'),{id:'timelineName',textContent:u.name});
  const engine=Object.assign(document.createElement('span'),{id:'engineName',textContent:'引擎 '+w.engine});
  engine.dataset.version=w.engine;
  $('#branch').replaceChildren(timeline,engine);
  if(w.contractMode==='estimated')$('#branch').append(' · 估算合同测试');
  $('#releaseBadge').textContent='应用版本 '+u.release;
  $('#releaseBadge').dataset.version=u.release;
  if(u.latestEngine&&u.latestEngine!==w.engine)$('#branch').append(' ',Object.assign(document.createElement('a'),{href:'#universes',textContent:'新版 '+u.latestEngine}));
  renderNavigation();
  pager.mount(u.id,page,leaders,page==='players'&&playerOrigin?returnLabel(playerOrigin.page):'');
  if(page==='roster')V.bindRosterGroups(main,rosterComparison,narrowRoster.matches);
  if(page==='standings')V.bindTeamRanks67(main,w,phase=>api('analytics?'+new URLSearchParams({id:u.id,year:w.year,phase})));
  if(page==='forecast')bindForecast(main,w,isEnglish());
  if(page==='ratings')bindRatingBoard(main,next=>{ratingFilters=next;pager.reset();render();});
  if(page==='coaching')restoreBoard();
  if(page==='trade')activateTrade39();
  deskGuide.update(page,w.live);
  if(page==='dialogue')pinConversation54();else transcriptSize54?.disconnect();
}
function followSummer(){
  const plan=offseasonPlan(w,isEnglish());
  if(!plan)return;
  if(dialog.open)dialog.close();
  const target=plan.target;
  if(target==='alert'){$('.notice-jump')?.click();return;}
  if(target==='vote'){show(I.voteBanner(w),'teamAlerts');return;}
  if(target==='playoffs')bracketYear='';
  if(target==='rookies'){pager.target('finance','rookies');navigate('finance');return;}
  if(target==='agents'){pager.target('market','agents');navigate('market');return;}
  if(target==='draft')pager.target('draft','prospects');
  else pager.start(target);
  navigate(target);
}
function navigate(to){if(to==='legacy')openLegacy81();to=supportedPage(to);if(!Object.hasOwn(titles,to))return;if(dialog.open)dialog.close();page=to;location.hash=to;render();window.scrollTo(0,0);}
window.addEventListener('hashchange',()=>{
  if(!w)return;
  if(location.hash==='#legacy'){openLegacy81();render();return;}
  const career=careerPath();
  if(career&&u.careerArchives&&w.players[career]){
    if(archive.tab!=='career'||archive.filters.career?.player!==career)selectCareer(career);
    page='archive';render();return;
  }
  const dest=supportedPage(location.hash.slice(1));
  if(Object.hasOwn(titles,dest)&&dest!==page){page=dest;render();}
});
function show(content,kind='') {dialog.dataset.kind=kind;$('#detail').innerHTML=content;dialog.scrollTop=0;if(!dialog.open)dialog.showModal();}
dialog.addEventListener('close',showClubRetirement74);
dialog.addEventListener('click',event=>{
  const open=dialog.querySelector('.profile-menu52[open]');
  if(open&&!open.querySelector('summary').contains(event.target))open.open=false;
});
dialog.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  const open=dialog.querySelector('.profile-menu52[open]');
  if(!open)return;
  event.preventDefault();
  open.open=false;
  open.querySelector('summary').focus();
});
async function showPlayer(id){
  const p=w.players[id];
  if(!p)return;
  const board=p.status==='prospect'?V.btn(preference(draftBoardKey(),[]).includes(id)?'移除榜单':'加入榜单','boardToggle',id):'';
  const menu=(zh,en,body)=>body?'<details class="profile-menu52" name="profile-tools"><summary data-raw>'+(isEnglish()?en:zh)+'</summary><div>'+body+'</div></details>':'';
  const records=V.btn('球员比赛日志','playerLog',id)+V.btn('表现里程碑','playerMilestones',id)+
    (u.careerArchives?V.btn('查看生涯档案','careerArchive',id):'');
  show('<div class="controls profile-actions">'+V.btn('‹ '+returnLabel(page),'backFromProfile','','btn')+V.btn('球员专栏','directoryPlayer',id)+V.btn('加入对比','comparePlayer',id)+V.trophyLaunch62(id)+board+
    (w.lifecycle&&(p.status==='retired'||w.retirement?.plans?.[id]?.status==='announced'||p.age>=32||p.service>=10)?
      '<span data-raw>'+V.btn(isEnglish()?'Career reel':'生涯回望','reel69',id)+'</span>':'')+
    (w.office?.free?.[id]?V.btn('谈合同','freeOffer',id):'')+
    (p.team===w.club?V.btn('球队合同','nav','finance'):'')+(p.status==='prospect'?V.btn('选秀与球探','nav','draft'):'')+
    menu('数据与荣誉','Game logs & honors',records)+
    '</div>'+mindLine44(w,p,isEnglish())+retirementReferenceLine74(p,isEnglish())+V.profile(w,p,u.profileOnDemand)+F.scouting(w,p),'game');
  if(w.engine!==u.latestEngine)return;
  const placement=$('#detail [data-player-positions]');
  if(placement&&(w.post?.[id]?.gp||w.season?.[id]?.gp&&!w.lifecycle?.season?.positions?.[id])){
    const params=new URLSearchParams({id:u.id,player:id}),key='player-directory '+u.revision+' '+params;
    const owner=w;
    const update=data=>{if(placement.isConnected&&data?.rows)placement.innerHTML=V.profilePositions(owner,p,data.rows);};
    if(directoryCache.has(key))update(directoryCache.get(key));
    else api('player-directory?'+params+'&positions=current').then(update).catch(()=>{}); // A missing archive does not hide known regular-season minutes.
  }
  const container=$('#detail [data-scouting-profile]');
  if(!container)return;
  const owner=u,details=owner.profileOnDemand;
  try{
    const data=await api('scouting-attributes?'+new URLSearchParams({id:owner.id,player:id,
      ...(details?{profile:1,revision:owner.revision}:{})}));
    if(container.isConnected&&owner===u)container.innerHTML=details?
      V.scoutingBreakdown(data.attributes)+V.profileProgress(w,{...p,identityDevelopment:data.identityDevelopment,tacticalProfile:data.tacticalProfile,seasonRatings:data.seasonRatings}):
      V.scoutingBreakdown(data);
  }catch{
    if(!container.isConnected||owner!==u)return;
    container.textContent=isEnglish()?'Detailed scouting unavailable. Reopen the profile to retry.':'细项评分暂时无法读取，请重新打开球员资料。';
    if(details)container.insertAdjacentHTML('beforeend',V.profileProgress(w,p));
  }
}
function keepTeamStats(){
  const {club,scope,average,sort,descending}=clubStats;
  remember('clubStats',{club,scope,average,sort,descending});
}
let toastTimer;
function notice(text) {$('#toast').textContent=text;$('#toast').className='show';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').className='',4500);}
function timelinePlaceholder(){
  if(timelineRequest!==u){
    const owner=timelineRequest=u;
    refreshTimelineList().catch(()=>{
      if(owner===u&&page==='universes')$('#main').textContent=isEnglish()?'Timelines unavailable. Tap Refresh to retry.':'暂时无法读取时间线，请点刷新重试。';
    }).finally(()=>{if(timelineRequest===owner)timelineRequest=null;});
  }
  return '<p role="status">'+(isEnglish()?'Loading timelines…':'正在读取时间线…')+'</p>';
}
async function refreshTimelineList(){
  const owner=u,scroll=$('#main .timeline-list')?.scrollTop??0;
  const rows=await api('list');
  if(owner!==u)return;
  all=rows;timelinesReady=true;
  if(page!=='universes')return;
  render();
  const list=$('#main .timeline-list');
  if(list)list.scrollTop=scroll;
}
async function run(fn) {
  if(busy)return;
  busy=true;refreshButton.disabled=true;document.body.classList.add('busy');
  try {await fn();}catch(e){notice(e.message);if(e.message.includes('刷新')){if(dialog.open)dialog.close();await load(u.id);}}
  finally{busy=false;refreshButton.disabled=false;document.body.classList.remove('busy');showClubRetirement74();}
}
async function openStarArchive(year,replay=false){
  const game=await api('exhibition?'+new URLSearchParams({id:u.id,year}));
  showStarArchive(show,w,game,year,replay);
}
// A pending injury belongs to this universe, game and player. Keep the
// original target while visiting coaching (including a tab refresh).
let incoming64,resume64;
function rememberStop64(ticket){
  incoming64=ticket;
  try{
    const key='hardwood.injury64.'+u.id;
    if(ticket)sessionStorage.setItem(key,JSON.stringify(ticket));
    else sessionStorage.removeItem(key);
  }catch{} // Private storage can be unavailable. In-memory continuation still works.
}
function readStop64(){
  if(!injuryStop(w))return null;
  let ticket=incoming64;
  if(!matchesInjury(ticket,u))try{ticket=JSON.parse(sessionStorage.getItem('hardwood.injury64.'+u.id));}catch{}
  if(matchesInjury(ticket,u)){
    const goal=restoreGoal(ticket.goal);
    if(goal)return {...ticket,goal};
  }
  return injuryTicket(u,{type:'advance',mode:'game'});
}
function promptResume64(ticket){
  resume64=ticket;
  rememberStop64(ticket);
  show(resumePrompt(w,ticket,isEnglish(),V.esc,V.btn),'resume64');
}
function reopenResume64(){
  if(!w.live||dialog.open||w.league?.paused?.length)return;
  let previous;
  try{previous=JSON.parse(sessionStorage.getItem('hardwood.injury64.'+u.id))}catch{return}
  if(resumeAction(previous,u))promptResume64({...previous,goal:restoreGoal(previous.goal)});
}
dialog.addEventListener('close',()=>{
  if(dialog.open||!resume64||dialog.dataset.kind!=='resume64')return;
  if(resume64.universe===u.id)rememberStop64(null);
  resume64=null;
});
async function submitSimulation64(request,background,goal){
  const calendar=goal&&w.phase==='regular'&&!w.live?.exhibition&&
    !['possession','quarter','jumpWarmup','finishBeforeSigning'].includes(goal.mode);
  if(dialog.open)dialog.close();
  const track=calendar?trackCalendar($('#main'),w,goal,isEnglish(),V):null;
  const line=track?null:document.createElement('small');
  if(line){
    line.className='status64';line.dataset.raw='';line.role='status';
    line.textContent=isEnglish()?'Simulating…':'模拟中…';
    $('#main .route-head')?.append(line);
  }
  const observe=status=>{
    if(track)track.progress(status);
    else if(status.stage==='warmup')line.textContent=status.date+' · '+(isEnglish()?'Exhibitions completed: ':'全联盟热身赛已完成 ')+status.warmups;
    else if(status.date)line.textContent=status.date+' · '+(status.stage==='saving'?
      (isEnglish()?'Saving…':'正在保存…'):(isEnglish()?'Simulating…':'模拟中…'));
  };
  try{
    if(background){
      let status=await api('action',{...request,screen82:true}),interval=70;
      while(!['complete','failed'].includes(status.stage)){
        await new Promise(resolve=>setTimeout(resolve,interval));
        interval=Math.min(180,interval+30);
        status=await api('simulation?job='+encodeURIComponent(status.job));
        observe(status);
      }
      if(status.stage==='failed')throw new Error(status.error);
    }else await api('action',{...request,calendar64:true},observe);
    if(line)line.textContent=isEnglish()?'Loading results…':'正在读取赛果…';
    // Once persisted, read the result while the calendar finishes drawing.
    await Promise.all([load(request.id,request.action.type==='advance'),track?.finish()]);
  }catch(error){
    if(error instanceof TypeError)throw new Error(isEnglish()?'Connection lost. Refresh to check saved progress before retrying.':'连接中断。请刷新核对已保存进度后再试。');
    throw error;
  }finally{track?.close();line?.remove();}
}
let campAdvance70=null;
async function action(data,message,skipCamp=false,teamGame=false) {
  const goal64=resumeTarget(w,data);
  if(!skipCamp&&data.type==='advance'&&data.mode!=='jumpWarmup'){
    const camp=summerTraining70(w);
    if(camp&&!camp.count&&!camp.automatic&&w.date<camp.open&&(goal64?.mode!=='date'||goal64.date>=camp.open)){
      campAdvance70={id:u.id,revision:u.revision,data,message,teamGame};
      show(V.campPrompt80(w),'camp70');
      return;
    }
  }
  const stop64=(data.type==='injuryChoice'||data.type==='acknowledge'||data.type==='coach'&&data.injuryOnly)?readStop64():null;
  if(['draftForward','draft'].includes(data.type)&&watchSummer59())data={...data,watchSummer59:true};
  const warmGame=w.live?.warmup55?w.live:null;
  const playingStars=!!w.live?.exhibition&&!warmGame;
  const before=w.cursor,eventCount=w.events.length,phase=w.phase;
  const liveOnly=page==='game'&&w.live&&(!w.live.exhibition||warmGame)&&data.type==='advance'&&['possession','quarter'].includes(data.mode);
  const background=!liveOnly&&u.simulationJobs&&['advance','postseason'].includes(data.type);
  const request={id:u.id,revision:u.revision,action:data,...(background?{background:true}:{})};
  if(!liveOnly&&(goal64||background)){
    await submitSimulation64(request,background,goal64);
  }else if(liveOnly){
    const result=await api('action',{...request,liveOnly:true});
    if(result.live&&result.live.id===w.live?.id&&u.id===request.id&&u.revision===request.revision&&result.revision===u.revision+1){
      u.revision=result.revision;
      const item=all.find(item=>item.id===u.id);
      if(item)item.revision=result.revision;
      w.live=result.live;
      conversation.proposal=null;finder=null;
      if(dialog.open)dialog.close();
      render();
      return;
    }
  }else await api('action',request);
  if(dialog.open)dialog.close();
  if((!goal64&&!background)||liveOnly)await load(request.id,data.type==='advance');
  if((goal64||stop64)&&injuryStop(w)){
    rememberStop64(injuryTicket(u,goal64??stop64.goal));
    show(V.interruptBanner(w),'medical');
    return;
  }
  if(stop64){
    if(resolvedInjury(stop64,u)){
      promptResume64({...stop64,revision:u.revision});
      return;
    }
    rememberStop64(null);
  }
  if(data.type==='advance'&&(warmGame||data.mode==='jumpWarmup')){
    if(page!=='game')navigate('game');
    if(!w.live&&!w.league?.paused?.length&&w.warmupView55){
      const rookie=w.phase==='contracts'?V.btn(isEnglish()?'Review rookie deals':'处理新秀合同','nav','finance','btn'):'';
      show(rookie+V.warmupPane55(w,warmGame?.date),'warm55');
    }
    return;
  }
  if(data.type==='advance'&&playingStars){
    if(!w.live?.exhibition&&w.starFinal)await openStarArchive(w.year);
    return;
  }
  if(data.type==='advance'&&data.mode==='jumpAllStar'){
    navigate('game');
    if(w.live?.exhibition)return;
  }
  if(w.postseason&&w.phase==='playoffs'&&phase==='regular'){bracketYear='';navigate('playoffs');}
  if(data.type==='postseason'&&data.mode==='next'&&w.live)navigate('game');
  else if(w.postseason&&w.postseason.stop?.kind==='review'&&phase==='playoffs'&&w.cursor>before&&page==='game')navigate('playoffs');
  if((data.type==='advance' && ['game','quarter','possession'].includes(data.mode)||data.type==='postseason'&&data.mode==='game') && w.cursor>before) {
    const g=await api('game?id='+u.id+'&game='+w.schedule[before].id);
    show('<h2>终场战报</h2>'+V.boxView(w,g,{justPlayed:true}),'game');
  } else if(message){
    const dissent=w.events.slice(eventCount).find(event=>event.text.includes('管理层对老板的指令提出异议'));
    notice(dissent?.text??message);
  }
}
function offer(id) {
  const p=w.players[id],c=w.contracts[id];
  if(!p||!c)return;
  const first=c.kind==='首轮新秀特例';
  show(F.offerPanel60('<h2>审阅新秀合同</h2><p>'+V.esc(p.name)+' · 第 '+p.pick+' 顺位</p>'+
    (first?'<label class="field">薪级百分比（80–120）<input id="percent" type="number" min="80" max="120" step="1" value="120" required></label>':'')+
    F.rookiePicker82(c)+'<div id="terms" aria-live="polite"></div>','<button class="btn">确认提交报价</button>'+V.btn('保留签约权','confirmHold',id),{name:'offerForm',id}));
  function terms(){
    $('#terms').innerHTML=F.rookieAmounts82(c,$('#term82')?.value,Number($('#percent')?.value??100));
  }
  terms();$('#percent')?.addEventListener('input',terms);$('#term82')?.addEventListener('change',terms);
}
function nodeForm(kind) {
  const fresh=kind==='new',upgrade=kind==='upgrade',forward=kind==='upgrade-progress',career=kind==='retirement';
  const takeover=kind==='takeover';
  const teams=fresh?u.openingClubs:takeover?Object.values(w.teams).filter(team=>team.id!==w.club):null;
  const select=teams?.length?'<label class="field">执掌球队<select name="club" required>'+
    (takeover?'<option value="" disabled selected>选择新球队</option>':'')+
    teams.map(team=>'<option value="'+V.esc(team.id)+'"'+(fresh&&team.id==='CLE'?' selected':'')+'>'+V.esc(team.name)+'</option>').join('')+'</select></label><div class="club-preview" hidden aria-live="polite" data-raw></div>':'';
  show('<h2>'+(fresh?'建立新宇宙':takeover?'换队并建立独立分支':upgrade?'以新版开局建立分支':forward?'将进度升级为独立分支':career?'建立退役系统分支':'保存时间节点')+'</h2><form id="nodeForm" data-kind="'+kind+'"><label class="field">时间线名称<input name="name" maxlength="64" required value="'+V.esc(fresh?'新宇宙':w.date+' · 分支')+'"></label>'+select+
    (fresh?'<label class="field">随机种子<input name="seed" type="number" min="0" max="4294967295" value="20030625" required></label>':'<p class="sub">新节点包含比赛进度、随机数状态、操作记录和全联盟技术统计。建立后会进入副本。</p>')+
    (fresh&&teams?'<p class="sub">从 2003 年选秀前开局。只开放当时已加入联盟的球队。</p><label class="field"><span><input type="checkbox" name="franchiseStories" checked> 启用球队变迁故事</span></label>':'')+
    (takeover?'<p class="sub">阵容、合同、比赛和历史按当前日期复制。新分支只接管所选球队，旧管理层待办和对话仍留在原档。</p>':'')+
    ((fresh||!w.contractMode&&(forward||kind==='fork'&&u.latestEngine===w.engine&&!w.live))?'<label class="field"><span><input type="checkbox" name="estimatedContracts"> 仅供测试：使用标记的估算薪资</span></label>':'')+
    '<div class="controls"><button class="btn">确认建立</button></div></form>');
  const picker=$('#nodeForm [name=club]');
  if(picker){
    const target=$('#nodeForm .club-preview');
    const preview=()=>{
      const choice=teams.find(t=>t.id===picker.value);
      target.hidden=!choice;
      if(!choice)return;
      const draft={club:choice.id,teams:{[choice.id]:choice}};
      const {code,name,colors}=V.clubDisplay(draft);
      target.style.setProperty('--front',colors[0]);
      target.style.setProperty('--edge',colors[1]);
      target.style.setProperty('--back',colors[2]);
      target.innerHTML=V.clubMark(draft)+'<div><small>'+V.esc(code)+' &nbsp; / &nbsp; '+(fresh?'2003':V.esc(w.year))+'</small><strong>'+V.esc(name)+'</strong></div>';
    };
    picker.addEventListener('change',preview);
    preview();
  }
}
function filterPool(){
  const term=$('#findRookie').value.trim().toLowerCase(),only=$('#onlySeen').checked;
  const cross=$('#currentMatches65');
  if(cross){
    const current=term&&!only?D.rankProspects(w,{query:term}):[];
    cross.innerHTML=current.length?'<b>'+w.year+(isEnglish()?' · Current draft':' 届 · 本届球探')+'</b>'+current.map(p=>V.btn(p.name,'draftScout65',p.id,'name')).join(''):'';
    cross.hidden=!current.length;
  }
  const byId=new Map(w.draftDesk.rows.map(p=>[p.id,p]));
  for(const tr of document.querySelectorAll('#earlyPool tbody tr')){
    const p=byId.get(tr.querySelector('[data-pool65]')?.dataset.pool65);
    tr.hidden=!!(p?!D.matchProspect65(p,term):!tr.cells[0].textContent.toLowerCase().includes(term))||only&&!tr.querySelector('[data-action=fieldReport]');
  }
}
document.addEventListener('input',e=>{if(['findRookie','onlySeen'].includes(e.target.id))filterPool();});
function warmCrossing59(mode,date){
  const jump=w.warmupView55?.jump;
  if(!jump||w.live||w.league?.paused?.length)return false;
  if(mode==='date')return !!date&&date>=jump.date;
  const days={day:1,week:7,month:30}[mode];
  if(days)return Date.parse(w.date)+days*86400000>=Date.parse(jump.date);
  return ['season','playoffs','nextClub','teamGame','game','possession','quarter'].includes(mode);
}
// Long jumps still require a deliberate choice. Keep it next to the
// calendar so a confirmation never hides the schedule while it advances.
function confirmFast64(mode,label,kind){
  const en=isEnglish(),grid=$('#main .game-now38 .season-grid');
  if(!grid)return false;
  const choice=(zh,us)=>en?us:zh;
  const when=kind==='warm'?w.warmupView55.jump.date:kind==='allStar'?w.starGame:null;
  const target=mode==='date'?$('#targetDate').value:mode;
  const jump=kind==='warm'?'jumpWarmup':'jumpAllStar';
  const title=kind==='warm'?choice('将经过夏联或季前赛','Exhibition on the way'):kind==='allStar'?choice('将经过全明星赛','All-Star Game on the way'):choice('按当前战术快进并保存？','Simulate and save with your current plan?');
  const action=kind==='warm'?'skipWarm59':kind==='allStar'?'skipStars':'fast';
  const text=mode==='date'?target:label;
  const row=document.createElement('div');
  row.className='confirm64';row.dataset.raw='';
  row.innerHTML='<strong>'+title+(when?' · '+V.esc(when):'')+'</strong><div class="controls">'+
    V.btn(choice('取消','Cancel'),'cancelFast64')+(when?V.btn('Jump In','fast',jump):'')+
    V.btn((when?choice('自动模拟 · ','Auto · '):choice('确认推进 · ','Confirm · '))+text,action,mode,'btn')+'</div>';
  grid.parentElement.querySelector('.confirm64')?.remove();
  grid.after(row);
  row.addEventListener('click',ev=>{if(ev.target.closest('button'))row.remove()});
  row.querySelector('button').focus({preventScroll:true});
  if(row.getBoundingClientRect().bottom>innerHeight)row.scrollIntoView({block:'nearest'});
  return true;
}
function warmSkip59(mode,label){
  if(confirmFast64(mode,label,'warm'))return;
  const jump=w.warmupView55.jump,en=isEnglish();
  const name=jump.kind==='summer'?(en?'Summer League':'夏季联赛'):(en?'Preseason':'季前赛');
  show('<section data-raw><h2>'+name+' · '+V.esc(jump.date)+'</h2><p>'+
     (en?'Advancing past this date will simulate the game automatically. Jump In stops at tipoff.':'继续推进会自动打完途经的热身赛。选择 Jump In 可停在本队开球前。')+
     '</p><div class="controls">'+V.btn(en?'Jump In':'跳入比赛 · Jump In','advance','jumpWarmup','btn')+
     V.btn((en?'Continue · ':'继续 · ')+label,'skipWarm59',mode)+'</div></section>');
}
function passesAllStar(mode,date){
  if(!w.canJumpAllStar)return false;
  if(mode==='date')return date>=w.starGame;
  if(mode==='season'||mode==='playoffs')return true;
  if(mode==='nextClub'||mode==='teamGame')return w.schedule.slice(w.cursor).find(g=>[g.home,g.away].includes(w.club))?.date>=w.starGame;
  const days={day:1,week:7,month:30}[mode];
  if(days)return Date.parse(w.date)+days*86400000>=Date.parse(w.starGame);
  return w.next?.date>=w.starGame;
}
function confirmSkip(mode,label){
  if(confirmFast64(mode,label,'allStar'))return;
  show(starPrompt(w,V.btn((isEnglish()?'Auto-play All-Star Game · ':'自动打完全明星赛 · ')+label,'skipStars',mode)));
}
document.addEventListener('change',e=>{
  if(e.target.id==='teamSwitch44')show(benchPanel44(w,e.target.value,isEnglish()),'coach44');
});
function refreshPlan55(el,entries){
  const p=w.players[el.dataset.player];
  $('#detail').innerHTML=V.practicePlan55(w,p,entries);
  dialog.querySelectorAll('.alloc55').forEach(V.readGym55);
}
dialog.addEventListener('input',event=>{
  if(event.target.matches('[data-gym55]')){
    V.readGym55(event.target.closest('.alloc55'));
    const submit=dialog.querySelector('[data-action=commitPractice]');
    if(submit)submit.disabled=!!dialog.querySelector('.alloc55 .invalid55');
  }
  const panel=event.target.closest('.planner55');
  if(panel)panel.querySelector('[role=alert]').textContent=V.planIssue55(w,w.players[panel.dataset.player],V.readPlan55(panel));
});
dialog.addEventListener('change',event=>{
  const panel=event.target.closest('.planner55');
  if(panel&&event.target.matches('select,input[type=date]'))refreshPlan55(panel,V.readPlan55(panel));
});
// A preview and its walkout warning describe only the terms that were checked.
document.addEventListener('input',e=>{
  const output=e.target.closest('#freeForm')?.querySelector('#offerPreview');
  if(output)output.textContent='';
});
async function pendingButton60(button,text,work){
  if(!button)return work();
  const original=button.textContent;
  button.disabled=true;
  button.setAttribute('aria-busy','true');
  button.setAttribute('aria-live','polite');
  button.textContent=text;
  try{return await work();}
  finally{
    button.disabled=false;button.textContent=original;
    button.removeAttribute('aria-busy');button.removeAttribute('aria-live');
  }
}
function openingNotice60(){
  const plan=offseasonPlan(w,isEnglish());
  if(!plan?.camp)return;
  notice(plan.camp.summary+' · '+(plan.paused?plan.action:plan.camp.next));
}
function endDraft60(){
  const en=isEnglish();
  if(w.live?.warmup55){navigate('game');return;}
  if(w.phase==='contracts'){
    pager.target('finance','rookies');navigate('finance');
    notice(en?'Draft complete. Review your rookie contracts.':'选秀结束，请审阅新秀合同。');
  }else if(w.phase==='regular'){
    pager.target('finance','contracts');navigate('finance');openingNotice60();
  }else if(w.phase==='draft'){
    const pick=w.draft.length+1;
    if(w.pickOwners[pick-1]===w.club)notice(en?'Your pick #'+pick+' · Select a player.':'已到本队第 '+pick+' 签，请选择球员。');
    else if(w.draftPause!==false&&D.draftOffers40(w).length)
      notice(en?'Paused at #'+pick+' for an offer. Review it or advance.':'第 '+pick+' 签收到报价，已暂停。请审阅报价或继续推进。');
    else notice(en?'Pick #'+pick+' is on the clock. Advance or discuss a trade.':'已到第 '+pick+' 签，可继续推进或洽谈交易。');
  }
}
async function advanceDraft60(button,mode){
  const message=D.draftProgress60(w,mode,isEnglish());
  await pendingButton60(button,message,async()=>{
    if(mode==='skip'){
      if(w.phase!=='draft'||w.draftStage!=='live'||w.pickOwners[w.draft.length]===w.club)return;
      const universe=u.id,clock=w.draft.length;
      await action({type:'draftPause',enabled:false});
      if(u.id!==universe||w.phase!=='draft'||w.draft.length!==clock||w.pickOwners[clock]===w.club||w.draftPause!==false)return;
      // Saving the pause preference replaces the button before the simulation starts.
      await pendingButton60($('.dr40-actions [data-action=draftForward][data-value=fast]'),message,
        ()=>action({type:'draftForward',fast:true}));
    }else await action({type:'draftForward',fast:mode!=='one',...(mode==='all'?{all:true}:{})});
    endDraft60();
  });
}
async function rookieDecision60(decision){
  const previous=w.events.length;
  await action(decision);
  const player=w.players[decision.id];
  if(player?.status!==(decision.hold?'held':'active')){
    notice(w.events.slice(previous).at(-1)?.text??(isEnglish()?'Review this contract again.':'请重新审阅新秀合同。'));
    return;
  }
  if(offseasonPlan(w)?.camp){
    pager.target('finance','contracts');navigate('finance');openingNotice60();
  }else notice(w.events[previous]?.text??(isEnglish()?'Contract decision saved.':'新秀合同决定已保存。'));
}
async function delegateFill60(){
  const plan=offseasonPlan(w);
  if(!plan?.camp?.canDelegate||plan.paused)return;
  await action({type:'openMarket',fillRoster60:true});
  openingNotice60();
}
async function handle(button){
  const a=button.dataset.action,id=button.dataset.value;
  $('#main .confirm64')?.remove();
  switch(a){
    case 'month':case 'calFocus59':case 'calDate':{
      const grid=button.closest('.season-grid'),data=grid.dataset,input=$('#targetDate');
      let month=data.month,own=data.club==='1',selected=data.day;
      if(a==='calDate'||a==='calFocus59'){
        selected=id;
        if(input&&id>=input.min&&id<=input.max)input.value=id;
      }else if(id==='club')calendarClubOnly=own=!own;
      else if(id==='today'){month=w.date.slice(0,7);selected=w.date;if(input)input.value=w.date;}
      else{
        const d=new Date(month+'-01T00:00:00Z');
        d.setUTCMonth(d.getUTCMonth()+(id==='next'?1:-1));
        month=d.toISOString().slice(0,7);selected='';
      }
      grid.outerHTML=V.monthGrid(w,month,own,selected,page!=="game");
      break;
    }
    case 'rosterOrder':rosterComparison.ascending=!rosterComparison.ascending;render();break;
    case 'comparePlayer':duel.left=id;duel.yearA='all';navigate('compare');break;
    case 'goatTab45':chase45.tab=id;render();break;
    case 'reel69':{
      if(!w.players[id])break;
      show(reelShell69(w.players[id].name,isEnglish(),w,id),'reel69');
      playReel69(dialog,w,id,isEnglish());
      break;
    }
    case 'dismissRetirement74':dialog.close();break;
    case 'retirement58':show(retirementList58(w,isEnglish()),'career58');break;
    case 'goatHonors58':{
      const owner=u;
      if(chase45.data?.error)chase45.key=null;
      const pending=requestGoat();
      const loading='<p data-raw>'+(isEnglish()?'Reading ranking history…':'正在核对历年榜单…')+'</p>';
      show(loading,'goatHonors58');
      pending.then(()=>{
        if(owner!==u||!dialog.open||dialog.dataset.kind!=='goatHonors58'||!chase45.data)return;
        show(chase45.data.error?'<p>'+V.esc(chase45.data.error)+'</p>':goatHonors58(chase45.data,isEnglish()),'career58');
      });
      break;
    }
    case 'goatDetail45':{
      if(!chase45.data?.top)break;
      if(chase45.rating===1){
        show(goatDetail45(chase45.data,id,isEnglish(),w.players),'goat45');
        break;
      }
      const ticket=goatDetailTicket={world:u.id,revision:u.revision};
      const valid=()=>ticket===goatDetailTicket&&u.id===ticket.world&&u.revision===ticket.revision&&
        dialog.open&&dialog.dataset.kind==='goatDetail83';
      show('<p role="status" data-raw>'+(isEnglish()?'Reading this player’s ranking history…':'正在读取该球员的评分历程…')+'</p>','goatDetail83');
      const args=new URLSearchParams({id:ticket.world,revision:ticket.revision,player:id});
      try{
        const result=await api('goat83-player?'+args+'&rating='+chase45.rating);
        if(valid())show(goatDetail45(chase45.data,id,isEnglish(),w.players,result),'goatDetail83');
      }catch(error){
        if(valid())show('<p role="alert">'+V.esc(error.message)+'</p>','goatDetail83');
      }
      break;
    }
      case 'sign45': {
        const [role,person]=id.split('|');
        await action({type:'hireStaff45',role,id:person});
        show(benchPanel44(w,w.club+'|staff',isEnglish()),'coach44');break;
      }
      case 'bench44':show(benchPanel44(w,id||w.club,isEnglish()),'coach44');break;
    case 'sign44':
      await action({type:'hireCoach44',id});
      show(benchPanel44(w,w.club,isEnglish()),'coach44');break;
    case 'rules':show(M.ruleSheet(w,isEnglish()));break;
    case 'challenge43':{
      if(id==='retry')await syncChallenges();
      show(M.challengeSheet(w,challengeBook(),id,isEnglish()),'challenges43');break;
    }
    case 'goal':{
      const book=challengeBook();
      if(book.current)break;
      const current=M.startRun(w,id,$('#challengePlayer43')?.value);
      if(current){
        remember('challenges43',{current,records:book.records});
        dialog.close();render();
      }
      break;
    }
    case 'delegate':show(M.confirmDraft(w,isEnglish(),D.summerOption59(w,isEnglish(),watchSummer59())));break;
    case 'delegateNow':{
      const office=w.teams[w.club].office;
      if(!office||w.phase!=='draft'||!w.draftStage)return;
      const source=u,steps=[];
      if(!office.delegation.gm)steps.push({type:'governance',goal:office.owner.goal,gm:true,coach:office.delegation.coach});
      if(w.draftStage==='management')steps.push({type:'openDraft'});
      steps.push({type:'draftForward',fast:true,all:true,...(watchSummer59()?{watchSummer59:true}:{})});
      // Each command retains its own optimistic revision and replay log.
      // Fetch the large world once, even after a partial commit or a conflict.
      await pendingButton60(button,D.draftProgress60(w,'all',isEnglish()),async()=>{
        let revision=source.revision;
        try{
          for(const step of steps){
            if(u!==source)return;
            await api('action',{id:source.id,revision,action:step});
            revision++;
          }
        }finally{
          if(u===source){
            if(dialog.open)dialog.close();
            await load(source.id);
          }
        }
        if(u.id===source.id&&u.revision===revision)endDraft60();
      });
      break;
    }
    case 'skipWarm59':
      if(id!=='teamGame'){
        if(passesAllStar(id,$('#targetDate')?.value)){confirmSkip(id,button.textContent);break;}
        await action({type:'advance',mode:id,...(id==='date'?{date:$('#targetDate').value}:{})},'进度已保存');
        break;
      }
      // Continue to the requested regular season opener.
    case 'skipStars':
      if(id!=='teamGame'){
        await action({type:'advance',mode:id,...(id==='date'?{date:$('#targetDate').value}:{})},'进度已保存');break;
      }
      // Continue to the next team game as originally requested.
    case 'teamGame':{
      if(w.phase!=='regular'||w.league?.paused?.length||w.live?.exhibition)break;
      if(a==='teamGame'&&warmCrossing59(a)){warmSkip59(a,button.textContent);break;}
      if(a==='teamGame'&&passesAllStar(a)){confirmSkip(a,button.textContent);break;}
      const own=()=>[w.next?.home,w.next?.away].includes(w.club);
      const stopAtTip=w.live&&!own();
      if(!w.live||!own())await action({type:'advance',mode:'nextClub'},undefined,false,true);
      if(!stopAtTip&&w.live&&own()&&w.phase==='regular'&&!w.league?.paused?.length)await action({type:'advance',mode:'game'});
      break;
    }
    case 'backFromProfile':dialog.close();break;
    case 'backFromPlayer':{
      if(!playerOrigin)break;
      const {page:target,hash}=playerOrigin;
      if(dialog.open)dialog.close();
      history.replaceState(null,'','#'+hash);
      page=target;render();restoreOffer43();break;
    }
    case 'deskAuthority':if(w.teams[w.club].office)show(V.governancePanel(w),'deskAuthority');break;
    case 'deskCalendar':show(V.monthGrid(w,id.slice(0,7),true,id),'deskCalendar');break;
    case 'summerInfo':{
      const plan=offseasonPlan(w,isEnglish());
      if(plan)show(offseasonTrail(plan,isEnglish(),true),'summer');
      break;
    }
    case 'adoptCamp80':
    case 'skipCamp70':{
      const ticket=campAdvance70;campAdvance70=null;
      if(ticket?.id!==u.id||ticket.revision!==u.revision)break;
      dialog.close();
      if(a==='adoptCamp80'){
        await action({type:'autoPractice78',enabled:true,recommend80:true});
        if(ticket.id!==u.id||ticket.revision+1!==u.revision||!w.autoPractice78?.recommend80||w.league?.paused?.length)break;
      }
      await action(ticket.data,ticket.message,true);
      if(ticket.teamGame&&w.live&&[w.next?.home,w.next?.away].includes(w.club)&&!w.league?.paused?.length)
        await action({type:'advance',mode:'game'});
      break;
    }
    case 'summerGo':followSummer();break;
    case 'fillRoster60':{
      const plan=offseasonPlan(w,isEnglish());
      if(!plan?.camp?.canDelegate||plan.paused)break;
      const en=isEnglish();
      show(F.offerPanel60('<h2 data-raw>'+(en?'Delegate one market round?':'委托总经理补员？')+'</h2><p data-raw>'+plan.camp.numbers+
        '</p><p data-raw>'+(en?'The league will run one free agency round. Your GM will try to fill the vacancies under the salary and roster rules. New contracts are saved immediately.':
        '全联盟将进行一轮自由市场报价。总经理会在薪资和名额规则内尝试补员，新合同立即存档。')+'</p>'+
        '<p data-raw>'+(en?'This request covers signings for this round only. The date and existing GM and coach permissions stay unchanged.':
        '本次只委托签约补员。日期、总经理和教练的原有授权均不变。')+'</p>',
        V.btn(en?'Confirm delegation':'确认委托','confirmFill60','','btn')+F.cancelQuote60()));
      break;
    }
    case 'confirmFill60':await pendingButton60(button,isEnglish()?'Signing players…':'正在补员…',delegateFill60);break;
    case 'finalsBallot64':
    case 'mvpBreakdown57':{
      const finals=a==='finalsBallot64';
      const owner=u;
      show('<p role="status">'+(finals?(isEnglish()?'Checking Finals totals…':'正在核对总决赛累计数据…'):(isEnglish()?'Checking the regular-season ballot…':'正在核对常规赛评选记录…'))+'</p>',a);
      try{
        const data=await api((finals?'fmvp-breakdown?':'mvp-breakdown?')+new URLSearchParams({id:owner.id,year:id}));
        if(u===owner&&dialog.open&&dialog.dataset.kind===a)show(finals?P.showFinals64(w,data):P.showMvpBreakdown57(w,data),a);
      }catch(error){
        if(dialog.open&&dialog.dataset.kind===a)dialog.close();
        throw error;
      }
      break;
    }
    case 'deskAlert':$('.notice-jump')?.click();break;
    case 'deskRotation':tacticsSeries=w.postseason?.active??null;coachScope='regular';pager.target('coaching','rotation');navigate('coaching');break;
    case 'deskLink':{
      const dest=id==='cap'?'finance':id;
      if(dest==='roster')rosterTeam=w.club;
      pager.target(dest,id==='cap'?'cap':'');navigate(dest);break;
    }
    case 'inboxSettings':pager.target('inbox','interrupts');navigate('inbox');break;
    case 'leagueHeadlines':pager.target('ecosystem','press');navigate('ecosystem');break;
    case 'nav':navKey='';if(id==='inbox')pager.target('inbox','events');navigate(id);break;
    case 'playoffTactics':if(dialog.open)dialog.close();coachScope='regular';tacticsSeries=id==='regular'?'regular':Number(id);navigate('coaching');break;
    case 'coachMatchup':{
      const g=w.live??w.next;
      if(!g||![g.home,g.away].includes(w.club))break;
      tacticsSeries=g.series!=null&&w.postseason.active===g.series?g.series:null;
      coachScope='opponent:'+(g.home===w.club?g.away:g.home);navigate('coaching');break;
    }
    case 'clearMatchups':{
      flagBoard70($('#coachForm'));
      for(const input of document.querySelectorAll('#coachForm [name=matchPrimary], #coachForm [name=matchSecondary]'))input.value='';
      break;
    }
    case 'scoutTactics':{
      const {series,suggested}=JSON.parse(id);
      tacticsSeries=series;navigate('coaching');
      const form=$('#coachForm');
      if(!form||Number(form.dataset.series)!==series)break;
      for(const key of ['tempo','attack','defense','creation'])if(form.elements[key])form.elements[key].value=suggested[key];
      form.elements.attack?.dispatchEvent(new Event('change',{bubbles:true}));
      if(suggested.assignment){
        if(form.elements.defender){
          form.elements.defender.value=suggested.assignment.defender;form.elements.target.value=suggested.assignment.target;
        }else{
          const line=[...form.querySelectorAll('[data-match-target]')].find(row=>row.dataset.matchTarget===suggested.assignment.target);
          if(line)line.querySelector('[name=matchPrimary]').value=suggested.assignment.defender;
        }
      }
      flagBoard70(form);
      notice('已填入球探建议。审阅后可应用战术。');break;
    }
    case 'seriesReview':{
      const [year,series]=id.split(':');
      show(P.detail(w,await api('series?'+new URLSearchParams({id:u.id,year,series}))));break;
    }
    case 'postseason':
      if(['series','all'].includes(id)){
        show('<h2>确认季后赛快进</h2><p>'+V.esc(id==='series'?'将自动完成本轮系列赛，终场后暂停。':'将自动完成剩余季后赛。已启用的联盟事件中断仍生效。')+'</p>'+
          V.btn('确认快进','postseasonConfirm',id,'btn'));
      }else await action({type:'postseason',mode:id});
      break;
    case 'postseasonConfirm':await action({type:'postseason',mode:id});break;
    case 'clubStatsDirection':pager.reset();clubStats.descending=!clubStats.descending;keepTeamStats();render();break;
    case 'logType':inboxLogFilters={...inboxLogFilters,kind:id,page:0};refreshLog('kind');break;
    case 'logPage':inboxLogFilters={...inboxLogFilters,page:Number(id)};refreshLog('page');break;
    case 'careerTab62':case 'careerPhase62':
      playerDirectory[a]=id;
      render();
      $('#main [data-action="'+a+'"][aria-pressed=true]')?.focus({preventScroll:true});
      break;
    case 'cabinet62':openCabinet62(w,id,isEnglish(),V.esc,button.dataset.year);break;
    case 'allNBA65':show(allNBAPanel65(w,Number(id),isEnglish(),V.esc),'game');break;
    case 'defense62':show(defensePanel62(w,Number(id),isEnglish(),V.esc),'game');break;
    case 'leagueStatsDirection':pager.reset();leagueColumns.descending=!leagueColumns.descending;render();break;
    case 'draftScout65':{
      const p=w.players[id];
      if(p?.status!=='prospect')break;
      show('<h2>'+V.esc(p.name)+' · '+w.year+'</h2>'+F.scouting(w,p),'game');
      const fold=$('#detail details');if(fold)fold.open=true;
      break;
    }
    case 'currentBoard65':
      draftFocus40=null;remember('draftFilters',{});pager.target('draft','prospects');render();break;
    case 'draftOrder40':$('#main [data-leaf-tab="order"]')?.click();break;
    case 'draftFocus40':{
      draftFocus40=id;
      const focus=$('.dr40-focus');
      if(!focus||w.players[id]?.status!=='prospect')break;
      focus.innerHTML=D.focus40(w,w.players[id],preference(draftBoardKey(),[]),isEnglish());
      for(const row of document.querySelectorAll('.dr40-list .dr40-row')){
        const name=row.querySelector('[data-action=draftFocus40]');
        row.dataset.current=String(name===button);
        name.setAttribute('aria-pressed',row.dataset.current);
      }
      break;
    }
    case 'draftFilterReset':draftFocus40=null;remember('draftFilters',{});render();break;
    case 'mockDraft':remember('mockDraft',!preference('mockDraft',false));render();break;
    case 'boardUp':case 'boardDown':case 'boardToggle':{
      const key=draftBoardKey(),ids=preference(key,[]),index=ids.indexOf(id),p=w.players[id];
      if(a==='boardToggle'){
        if(index>=0)ids.splice(index,1);
        else if(p?.status==='prospect'&&ids.length<100)ids.push(id);
      }else{
        const next=index+(a==='boardUp'?-1:1);
        if(index>=0&&next>=0&&next<ids.length)[ids[index],ids[next]]=[ids[next],ids[index]];
      }
      remember(key,ids);render();if(dialog.open)dialog.close();break;
    }
    case 'talk':talk(id);break;
    case 'talkPlayer':talk('player',id);break;
    case 'talkAgent':talk('agent',id);break;
    case 'reviewVote':{
      const vote=w.ballot;
      if(!vote)return;
      show('<h2>确认理事会表决</h2><p>'+V.esc((vote.name??vote.city)+' · '+I.ballots[id])+'</p>'+V.btn('确认表决','confirmVote',JSON.stringify({id:vote.id,choice:id}),'btn'));break;
    }
    case 'confirmVote':await action({type:'leagueVote',...JSON.parse(id)},'本队的表决已提交');followSummer();break;
    case 'providerSettings':show(I.providerForm(await api('provider')));break;
    case 'testProvider':{
      if(id!=='local'&&!window.confirm(isEnglish()?'Test the saved online model? The provider may charge for this request.':'测试已保存的在线模型？服务可能对此请求计费。'))break;
      conversation.provider=await api('provider-test',{});render();show(I.providerForm(conversation.provider));break;
    }
    case 'mediaEdition':{
      const settings=await api('provider');
      if(settings.provider==='offline'){notice('模型编排需要在模型设置中选择服务');break;}
      if(settings.provider!=='local'&&!window.confirm(isEnglish()?'Ask the saved online model to select headlines? The provider may charge.':'由已保存的在线模型编排新闻？服务可能计费。'))break;
      ecosystem.edition={...await api('media-edition',{id:u.id,revision:u.revision,language:isEnglish()?'en':'zh'}),key:ecosystem.key};
      if(!ecosystem.edition.generated)notice(I.deliveryReason(ecosystem.edition.delivery)??'使用本地新闻顺序');
      render();break;
    }
    case 'forgetProvider':await api('provider',{provider:'offline',forget:true});dialog.close();notice('密钥已从本机设置清除');break;
    case 'discardDialogue':{
      if(conversation.proposal)await api('discard',{id:u.id,token:conversation.proposal.token});
      conversation.proposal=null;render();break;
    }
    case 'confirmDialogue':{
      const proposal=conversation.proposal;
      if(!proposal)return;
      const result=await api('confirm',{id:u.id,revision:u.revision,token:proposal.token});
      conversation.proposal=null;
      if(result.event)conversation.turns.push({speaker:'执行记录',text:result.event.text});
      await load(u.id);notice('决定已提交至模拟引擎');break;
    }
    case 'hold64':
    case 'resume64':{
      const ticket=resume64;
      const next=resumeAction(ticket,u);
      resume64=null;dialog.close();
      if(!next)break;
      if(!['dashboard','game','playoffs'].includes(page))navigate('game');
      if(a==='hold64'){rememberStop64(null);break;}
      // Leave the ticket available until the action succeeds. A failed
      // request must never silently replay or discard the original goal.
      try{
        await action(next,isEnglish()?'Progress saved':'进度已保存');
        if(incoming64===ticket)rememberStop64(null);
      }catch(error){
        if(resumeAction(ticket,u)&&!dialog.open)promptResume64(ticket);
        throw error;
      }
      break;
    }
    case 'injuryChoice':{
      const [player,choice]=id.split('|');
      await action({type:'injuryChoice',id:player,choice},'本次出场决定已保存');break;
    }
    case 'acknowledge':await action({type:'acknowledge'},'已确认事件');break;
    case 'fireRole':
      if(id==='coach'&&w.bench44){show(benchPanel44(w,w.club+'|hire',isEnglish()),'coach44');break;}
      show('<h2>更换管理层</h2><p>确认更换该职位。此决定会影响球队声誉。</p>'+V.btn('确认更换','confirmFire',id,'btn'));break;
    case 'confirmFire':await action({type:'dismiss',role:id});break;
    case 'chooseGive46':$('#main [data-leaf-tab="deals"]')?.click();break;
    case 'clearFinder46':finder=null;remember('tradeFilters',{});render();break;
    case 'finderOffer':await reviewTrade(JSON.parse(id),'确认交易报价','提交报价');break;
    case 'askingPrice':{
      const [team,asset]=JSON.parse(id);
      const result=await api('trade-asking-price',{id:u.id,revision:u.revision,team,asset});
      show(F.askingPriceView(w,team,result));break;
    }
    case 'rivalOffer':await reviewTrade(JSON.parse(id),'对手交易报价','提交交易',true);break;
    case 'closeQuote60':
      dialog.close();
      if(id==='pass')notice(isEnglish()?'No trade submitted. You can review this offer while valid.':'未提交交易，报价有效期内可再次审阅。');
      break;
    case 'declineDraftTrade':await action({...JSON.parse(id),type:'declineDraftTrade'},'已拒绝选秀报价');break;
    case 'playerLog':logPlayer=id;logFilters={};await showLog();break;
    case 'restart54':
    case 'scene54':{
      const room=conversation,menu=room.menu54,lang=isEnglish();
      if(!menu||menu.revision!==u.revision||room.mode==='configured'||room.proposal)break;
      if(a==='restart54')room.restart54=!room.restart54;
      else{
        const reply=await api('dialogue',{id:u.id,revision:u.revision,role:room.role,person:room.person,offline:true,
          language:lang?'en':'zh',choice54:{id,stamp:menu.stamp,revision:menu.revision}});
        if(room!==conversation||room.menu54!==menu||lang!==isEnglish()||page!=='dialogue'){
          room.loadedFor=null;break;
        }
        room.room=reply.room;room.transient=null;room.menu54=reply.menu54;room.restart54=false;
        room.turns=[...room.turns,{speaker:'老板',text:reply.owner},{speaker:reply.speaker,text:reply.reply,date:w.date,mode:reply.mode}].slice(-24);
      }
      renderConversation54();
      $('.options54 button')?.focus({preventScroll:true});
      break;
    }
    case 'dialoguePrompt':{
      const field=$('#dialogueForm textarea');
      field.value=id;field.focus();break;
    }
    case 'playerMilestones':showDirectoryPlayer(id,true);break;
    case 'directoryCustomize':showDirectoryPlayer(id,!playerDirectory.custom);break;
    case 'milestoneGames':await showMilestoneGames(JSON.parse(id));break;
    case 'milestoneBox':{
      const {query,game}=JSON.parse(id),box=await api('game?'+new URLSearchParams({id:u.id,game}));
      show('<h2>比赛技术统计</h2>'+V.btn('返回符合条件的比赛','milestoneGames',JSON.stringify(query))+V.boxView(w,box),'game');break;
    }
    case 'starReplay':case 'starBox':await openStarArchive(id,a==='starReplay');break;
    case 'exportStints':{
      const data=await api('analytics?'+new URLSearchParams({id:u.id,...analyticFilters(),stints:'1'}));
      const url=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
      const link=document.createElement('a');link.href=url;link.download='lineup-stints-'+data.year+'.json';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);break;
    }
    case 'slotProfile':{
      const chosen=button.closest('td').querySelector('[name=slot]').value;
      if(chosen)await showPlayer(chosen);else notice('请先选择球员');
      break;
    }
    case 'campCost41':{
      const p=w.players[$('#trainee')?.value];
      if(p?.practiceState)show(V.workoutCosts41(p),'campCosts');
      break;
    }
    case 'startAutoPractice78':{
      await action({type:'autoPractice78',enabled:true,recommend80:true});
      if(!dialog.open)show(V.autoPracticeReport78(w),'autoPractice78');
      break;
    }
    case 'viewAutoPractice78':show(V.autoPracticeReport78(w),'autoPractice78');break;
    case 'stopAutoPractice78':{
      if(!dialog.open||dialog.dataset.kind!=='autoPractice78')break;
      await action({type:'autoPractice78',enabled:false},isEnglish()?'Training-only delegation stopped. Your bookings are unchanged.':'已停止专项委托，保留手动预约。');
      break;
    }
    case 'practiceCalendar':{
      const p=w.players[id];
      if(p?.practiceState?.pending)show(V.practicePlan55(w,p),'practicePlan55');
      break;
    }
    case 'planAdd55':case 'planFill55':case 'planRemove55':case 'planSave55':{
      const panel=button.closest('.planner55');
      if(!panel||!dialog.open)break;
      const p=w.players[panel.dataset.player],entries=V.readPlan55(panel);
      const message=panel.querySelector('[role=alert]');
      if(a==='planSave55'){
        message.textContent=V.planIssue55(w,p,entries);
        if(message.textContent)break;
        try{await action({type:'practiceCalendar',id:p.id,entries},isEnglish()?'Workout calendar saved':'训练日历已更新');}
        catch(err){message.textContent=err.message;throw err;}
        break;
      }
      if(a==='planRemove55')entries.splice(Number(id),1);
      else{
        const before=entries.length;
        V.addPractice55(w,p,entries,a==='planFill55');
        if(before===entries.length){
          message.textContent=isEnglish()?'No eligible date or credit left.':'没有可预约日期或剩余额度。';
          break;
        }
      }
      refreshPlan55(panel,entries);
      break;
    }
    case 'practice':{
      const target=w.players[$('#trainee').value],s=target.practiceState.sessions.find(x=>x.kind===id);
      if(!s||!Object.keys(s.gains).length||target.practiceState.reason)break;
      show(V.confirmTraining(w,target,s),'practice');
      dialog.setAttribute('aria-labelledby','rep-title');
      dialog.addEventListener('close',()=>dialog.removeAttribute('aria-labelledby'),{once:true});
      dialog.querySelector('[data-action=cancelPractice]').focus();
      break;
    }
    case 'cancelPractice':dialog.close();break;
    case 'commitPractice':{
      if(!dialog.open||dialog.dataset.kind!=='practice')break;
      const [player,kind]=JSON.parse(id);
      if(player!==$('#trainee').value)break;
      const gym=V.readGym55(dialog);
      if(dialog.querySelector('.alloc55 .invalid55'))break;
      await action({type:'practice',id:player,kind,...(gym?{gym}:{})},'已完成专项训练');
      break;
    }
    case 'player':rememberOffer43(button);showPlayer(id);break;
    case 'advanced63':show($('#advanced63').innerHTML,'game');break;
    case 'duelRadar':show($('#duelRadar').innerHTML,'game');break;
    case 'shotReport':{
      const court=$('#heatPanel .shot-court'),legend=$('#heatPanel .shot-legend');
      show((court?'<div class="pd-expanded">'+court.outerHTML+(legend?.outerHTML??'')+'</div>':'')+
        '<div class="tablewrap">'+$('#shotInfo').innerHTML+'</div>','game');
      break;
    }
    case 'heatPhase':playerDirectory.chartPhase=id;refreshDirectoryHeat('#heatPanel [aria-pressed="true"]');break;
    case 'fans70':show(V.fanZone70(w,id,isEnglish()),'fans70');break;
    case 'directoryPlayer':if(button.closest('#menu51'))navKey='';await showDirectoryPlayer(id);break;
    case 'retryDirectoryArchive':playerDirectory.key=null;render();break;
    case 'historyTab':pager.reset();if(careerPath())history.replaceState(null,'','#archive');archive.tab=id;archive.key=null;archive.data=null;render();break;
    case 'careerArchive':openCareer(id);break;
    case 'talkRetirement':{
      talk('player',id);
      const field=$('#dialogueForm textarea');
      if(field){field.value=isEnglish()?'Are you considering retirement?':'你目前在考虑退役吗？';field.focus();}
      break;
    }
    case 'careerRival':{
      const [player,rival]=id.split('/');archive.tab='rivalry';archive.filters.rivalry={player,rival};archive.key=null;archive.data=null;navigate('archive');break;
    }
    case 'historyPage':pager.reset();archive.filters[archive.tab]={...archive.filters[archive.tab],page:id};render();break;
    case 'historyTeam':{
      const [team,year]=id.split('/');archive.tab='games';archive.filters.games={team,year};navigate('archive');break;
    }
    case 'tender':await action({type:'tender',id,offer:w.qualifying?.includes(id)?!w.players[id].qualifyingTender?.offer:!w.players[id].tender});break;
    case 'hireScout':await action({type:'hireScout',tier:id,year:w.draftDesk.year},'球探已签约');break;
    case 'fieldReport':case 'observeNext':{
      const search=$('#findRookie')?.value,only=$('#onlySeen')?.checked;
      if(a==='observeNext'){
        await action({type:'observeNext',year:w.draftDesk.year,id});
        $('#findRookie').value=search??'';$('#onlySeen').checked=!!only;filterPool();
      }
      const d=w.draftDesk;
      show(V.fieldNotes(d.rows.find(p=>p.id===id).report,!d.unavailable),'game');break;
    }
    case 'injurySort':injurySort=id;render();break;case 'scout':await action({type:'scout',id});showPlayer(id);break;
    case 'renounce':show('<h2>确认放弃工资帽权利</h2><p>此操作会从本队账本移除对应权利，并影响后续签约。</p>'+V.btn('确认放弃','doRenounce',id,'btn'));break;
    case 'doRenounce':await action({type:'renounce',id},'工资帽账本已更新');break;
    case 'withdrawQualifying':show('<h2>确认撤回资质报价</h2><p>球员将成为完全自由球员。本操作保留鸟权及相应工资帽占位。</p>'+V.btn('确认撤回','doWithdrawQualifying',id,'btn'));break;
    case 'doWithdrawQualifying':await action({type:'withdrawQualifying',id},'资质报价已撤回');break;
    case 'chooseClass80':show(V.futureDialog80(w,false),'class80');break;
    case 'confirmClass80':{
      const [source,mode]=id.split('-');
      show(V.confirmClass80(mode),source==='next'?'classNext80':'class80');break;
    }
    case 'classBack80':show(V.futureDialog80(w,dialog.dataset.kind==='classNext80'),'class80');break;
    case 'lockClass80':{
      const advance=dialog.dataset.kind==='classNext80';
      dialog.close();
      await action({type:'futureClass80',mode:id});
      if(!advance)break;
    }
    // The locked class is now available to the existing offseason workflow.
    case 'nextSeason':
      if(w.future80?.pending){show(V.futureDialog80(w,true),'class80');break;}
      await action({type:'nextSeason'});if(offseasonPlan(w))followSummer();else navigate('draft');break;
    case 'startDraft':await action({type:'startDraft'});if(w.phase==='contracts'){pager.target('finance','rookies');navigate('finance');}break;
    case 'openDraft':await action({type:'openDraft'});break;
    case 'draftOffers':await action({type:'draftOffers'});break;
    case 'draftTrade':{
      const pick=Number(id),code=w.pickOwners[pick-1];
      if(!code||pick<=w.draft.length)break;
      draftTradeAsset={code,id:'d:'+pick};
      if(code!==w.club)tradeTeam=code;
      tradeDraft39=null;pager.target('trade','deals');navigate('trade');break;
    }
    case 'exerciseOption':case 'declineOption':await action({type:'option',id,exercise:a==='exerciseOption'});break;
    case 'tradeYear38':tradeSeason38=id;refreshTradeLog58();break;
    case 'logPage58':refreshTradeLog58({page:Number(id)});break;
    case 'tradeDetails38':show($('#tradeDetail38-'+id).innerHTML);break;
    case 'faPosition':setFreeFilters({...freeFilters(),...Object.fromEntries(new FormData($('#faFilters'))),position:id});break;
    case 'faReset':setFreeFilters({});break;
    case 'shortReview55':show(F.shortReview55(w,...id.split('|')));break;
    case 'short55':{
      const [playerId,mode]=id.split('|');
      await action({type:'short55',id:playerId,mode},isEnglish()?'Contract status updated':'合同状态已更新');
      break;
    }
    case 'freeOffer':show(F.offerForm(w,id));break;
    case 'release':{
      const p=w.players[id],years=p.contract?.guaranteed??p.contract?.years??w.office.records[id]?.guaranteed??[p.salary];
      show('<h2>确认裁员</h2><p>'+V.esc(p.name)+' 的保障薪资仍由本队承担。逐年金额 '+years.map(V.money).join('、')+'。</p>'+V.btn('确认裁员','doRelease',id,'btn'));break;
    }
    case 'doRelease':await action({type:'waive',id});notice(w.events.at(-1).text);break;
    case 'counter':await reviewTrade(w.market.counter,'确认接受还价','接受还价');break;
    case 'pick':
      if(isEnglish()){
        show('<div data-raw><h2>Confirm pick #'+w.nextPick+'</h2><p>'+V.esc(w.teams[w.club].name)+' select <b>'+V.esc(w.players[id].name)+'</b>.</p>'+V.btn('Confirm pick','confirmPick',id,'btn')+'</div>');break;
      }
      show('<h2>确认第 '+w.nextPick+' 顺位</h2><p>'+V.esc(w.teams[w.club].name)+' 选择 <b>'+V.esc(w.players[id].name)+'</b>。'+(w.draftStage?'提交本次选择后可继续交易或推进。':'提交后其他球队将选到骑士的下一次决策。')+'</p>'+V.btn('确认提交选秀','confirmPick',id,'btn'));break;
    case 'confirmPick':await action({type:'draft',id},'选秀决定已存档');if(w.phase!=='draft')endDraft60();break;
    case 'offer':offer(id);break;
    case 'adjust43':editPackage43(JSON.parse(id));break;
    case 'talkReply':show(F.talkReply(w,id));break;
    case 'reviewBargain43':await reviewTrade(JSON.parse(id),isEnglish()?'Review terms':'审阅议价结果',isEnglish()?'Confirm trade':'确认提交交易');break;
    case 'sendBargain43':{
      const offer=JSON.parse(id);
      cancelPreview43();
      await action({...offer,type:'tradeBargain'});
      editPackage43(offer,true);
      show(F.talkReply(w,offer.team));break;
    }
    case 'bargain43':
    case 'reviewTrade':{
      const picks=name=>[...document.querySelectorAll('input[name="'+name+'"]:checked')].map(x=>w.market?x.value:Number(x.value));
      const give=picks('give'),receive=picks('receive');
      if(!give.length||!receive.length)throw new Error(isEnglish()?'Select assets from both teams.':'请分别勾选两队送出的资产');
      if(w.market){
        const proposal={type:'trade',team:tradeTeam,give,receive};
        if(a==='bargain43'){
          const preview=await api('trade-preview',{id:u.id,revision:u.revision,offer:proposal});
          show(F.bargaining(w,proposal,preview));break;
        }
        await reviewTrade(proposal,'确认交易报价','提交报价');break;
      }
      show(F.offerPanel60('<h2>确认选秀权报价</h2><p>本队送出 #'+give.join('、#')+'，向 '+V.esc(tradeTeam)+' 请求 #'+receive.join('、#')+'。对方接受后立即生效。</p>',V.btn('提交报价','submitTrade',JSON.stringify({type:'pickTrade',team:tradeTeam,give,receive}),'btn')+F.cancelQuote60()));break;
    }
    case 'submitTrade':{
      cancelPreview43();
      const n=w.events.length,offer=JSON.parse(id);
      if(offer.type==='trade')offer.bargaining=true;
      await action(offer);
      const talk=F.recentBargain(w,offer.team);
      if(talk&&talk.round>0&&talk.date===w.date&&talk.status!=='agreed')show(F.talkReply(w,offer.team));
      else if(w.events[n])notice(w.events[n].text);
      break;
    }
    case 'confirmHold':show('<h2>保留签约权</h2><p>'+V.esc(w.players[id].name)+' 将不参加本赛季轮换。</p>'+V.btn('确认保留','hold',id,'btn'));break;
    case 'hold':await rookieDecision60({type:'contract',id,hold:true});break;
    case 'recapTab':{
      const key=id==='key'?'replay':id;
      const panel=dialog.querySelector('#recap-'+key);
      if(!panel)break;
      const collapse=id!=='key'&&!panel.hidden;
      for(const section of dialog.querySelectorAll('.recap-panel'))section.hidden=collapse||section!==panel;
      for(const item of dialog.querySelectorAll('.recap-tabs button'))item.setAttribute('aria-pressed',String(!collapse&&item.dataset.value===key));
      const row=id==='key'?panel.querySelector('.recap-key'):null;
      if(row){
        row.closest('details').open=true;
        row.tabIndex=-1;row.focus({preventScroll:true});
        row.scrollIntoView({block:'center',inline:'nearest'});
      }else if(collapse)dialog.scrollTop=0;
      else button.parentElement.scrollIntoView({block:'start'});
      break;
    }
    case 'liveDecision39':$('#main .notice-jump')?.click();break;
    case 'gameExtras39':if(w.live)show('<h2>'+(isEnglish()?'Schedule & results':'战报与日程')+'</h2>'+V.game(w,true),'game');break;
    case 'matchStats39':if(w.live)show('<h2>'+(isEnglish()?'Live box score':'本场技术统计')+'</h2>'+V.boxView(w,w.live),'game');break;
    case 'warmups55':if(w.warmupView55)show(V.warmupPane55(w,id),'warm55');break;
    case 'warmPick55':{
      await action({type:'warmupPlan',kind:id,id:$('#wu-'+id).value},isEnglish()?'Evaluation plan saved':'考察安排已保存');
      if(w.warmupView55&&!dialog.open)show(V.warmupPane55(w),'warm55');
      break;
    }
    case 'warmReplay59':{
      const row=w.warmupView55?.games.find(f=>f.score&&f.id!=null&&String(f.id)===id);
      if(!row)break;
      const g=await api('game?id='+u.id+'&game='+id);
      show(V.btn(isEnglish()?'Back to evaluations':'返回考察安排','warmups55',row.date)+V.boxView(w,g),'game');
      break;
    }
    case 'warmNext55':{
      const date=w.warmupView55?.jump?.date??w.warmupView55?.next;
      if(!date||w.live)break;
      await action({type:'advance',mode:'date',date},isEnglish()?'Calendar advanced':'赛历进度已保存');
      if(w.warmupView55&&!dialog.open&&!w.league?.paused?.length)show(V.warmupPane55(w),'warm55');
      break;
    }
    case 'advance':{
      const a={type:'advance',mode:id};if(id==='date')a.date=$('#targetDate').value;
      if(id==='jumpWarmup'){
        const jump=w.warmupView55?.jump;
        if(jump&&!w.live)await action({...a,date:jump.date});
        break;
      }
      if(warmCrossing59(id,a.date)){warmSkip59(id,button.textContent);break;}
      if(id==='jumpAllStar'){show(starPrompt(w));break;}
      if(passesAllStar(id,a.date)){confirmSkip(id,button.textContent);break;}
      if(['season','playoffs','month'].includes(id)) {
        if(confirmFast64(id,button.textContent))break;
        show('<h2>确认推进'+V.esc(button.textContent)+'</h2><p>期间的比赛将使用当前战术自动完成，并写入这条时间线。</p>'+V.btn('确认推进','fast',id,'btn'));
      }else await action(a,'进度已保存');break;
    }
    case 'cancelFast64':break;
    case 'fast':await action({type:'advance',mode:id,...(id==='jumpWarmup'?{date:w.warmupView55.jump.date}:{})},'联盟进度已保存');break;
    case 'box':show('<h2>比赛技术统计</h2>'+V.boxView(w,await api('game?id='+u.id+'&game='+id)),'game');break;
    case 'new':pavilion.open(u.openingClubs);break;
    case 'fork':case 'takeover':case 'upgrade':case 'upgrade-progress':case 'retirement':nodeForm(a);break;
    case 'openSaveLibrary':window.chrome?.webview?.postMessage('open-other-library');break;
    case 'switch':await load(id);notice('已切换时间线');break;
    case 'trashBranch':{
      const branch=all.find(x=>x.id===id);
      if(!branch)break;
      show('<h2>删除分支</h2><p><strong>'+V.esc(branch.name)+'</strong> · '+V.esc(branch.date)+'</p><p>删除后可从分支回收站恢复。</p>'+
        V.btn('移入回收站','confirmBranchTrash',JSON.stringify({id,revision:branch.revision}),'alt branch-delete'));
      break;
    }
    case 'confirmBranchTrash':
      await api('trash',{...JSON.parse(id),currentId:u.id});
      dialog.close();await refreshTimelineList();notice('分支已移入回收站');break;
    case 'showBranchTrash':{
      const branches=await api('trash');
      if(!id||trashSelection.owner!==u.id)trashSelection.clear();
      trashSelection.owner=u.id;
      for(const [key,rev] of trashSelection)if(!branches.some(b=>b.id===key&&b.revision===rev))trashSelection.delete(key);
      show(V.branchTrash(branches,id,trashSelection));break;
    }
    case 'reviewBatch':
      if(trashSelection.size&&trashSelection.owner===u.id)await reviewPurge({page:id,targets:[...trashSelection].map(([id,revision])=>({id,revision}))},u.id,{api,show,V});
      break;
    case 'reviewPurge':
      await reviewPurge(JSON.parse(id),u.id,{api,show,V});break;
    case 'commitPurge':
      await commitPurge(button,u.id,{api,show,V});break;
    case 'restoreBranch':
      await api('restore',{id});
      dialog.close();await refreshTimelineList();notice('分支已恢复');break;
    case 'watchProspect':await action({type:'watchProspect',id});break;
    case 'openMarket':await action({type:'openMarket'});break;
    case 'matchSheet':case 'declineSheet':await action({type:'offerSheet',id,match:a==='matchSheet'});break;
    case 'draftSkip40':await advanceDraft60(button,'skip');break;
    case 'draftPause':await action({type:'draftPause',enabled:id==='yes'});break;
    case 'draftForward':await advanceDraft60(button,id);break;
    case 'export':{
      const data=await api('export?id='+u.id),href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));
      const link=document.createElement('a');link.href=href;link.download='hardwood-'+w.date+'-'+u.id.slice(0,8)+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(href),1500);break;
    }
  }
}
document.addEventListener('click',e=>{const tab=e.target.closest('button[data-year63],button[data-pulse63]');if(tab)selectBook63(tab);});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b){e.preventDefault();run(()=>handle(b));}});
$('#save').addEventListener('click',()=>{if(u&&!busy)nodeForm('fork');});
document.addEventListener('submit',async e=>{
  if(e.target.id==='playerDirectoryForm'){
    e.preventDefault();
    const query=String(new FormData(e.target).get('query')??'').trim();
    const source=w;
    try{await loadHistory58();}catch{notice(isEnglish()?'Historical archive unavailable. Search covers this save only.':'历史档案暂不可用，当前仅搜索存档球员。');}
    if(source!==w||page!=='players'||!e.target.isConnected||e.target.elements.query.value.trim()!==query)return;
    const matches=V.findDirectoryPlayers(w.players,query);
    pager.reset();
    playerDirectory.query=query;
    if(playerDirectory.player!==matches[0]?.id)resetDirectory58();
    playerDirectory.player=matches.length===1?matches[0].id:'';
    if(!playerDirectory.player){playerDirectory.key=null;playerDirectory.data=null;}
    render();return;
  }
  if(e.target.id==='retiredJerseyForm'){
    e.preventDefault();const form=e.target;
    run(()=>action({type:'recordJerseyNumber',id:form.dataset.player,number:new FormData(form).get('number')}));return;
  }
  if(e.target.id==='historyForm'){
    e.preventDefault();
    const filters=Object.fromEntries(new FormData(e.target));
    for(const k of ['player','rival']){
      const name=filters[k]?.trim();
      if(!name)continue;
      const suggestion=[...e.target.querySelectorAll('#archivePlayers option')].find(o=>o.value===name);
      if(suggestion){filters[k]=suggestion.dataset.player;continue;}
      const exact=historyUI.resolvePerson(w.players,name);
      if(!w.players[name]&&!exact){notice(isEnglish()?'Choose a player from the suggestions.':'请从候选列表中选择球员。');return;}
      filters[k]=w.players[name]?name:exact;
    }
    if(archive.tab==='career'&&filters.player){openCareer(filters.player);return;}
    if(archive.tab==='career'&&careerPath())history.replaceState(null,'','#archive');
    pager.reset();archive.filters[archive.tab]=filters;archive.key=null;archive.data=null;render();return;
  }
  const form=e.target;if(!['coachForm','nodeForm','offerForm','freeForm','faFilters','trainingForm','governanceForm','interruptForm','dialogueForm','providerForm','tradeFinderForm','analyticsForm','milestoneForm','directoryMilestoneForm','teamMilestoneColumns','leagueMilestoneColumns','logsForm','starBallot','playoffPauses','draftFilters'].includes(form.id))return;
  e.preventDefault();
  run(async()=>{
    const f=new FormData(form);
    if(form.id==='playoffPauses'){await action({type:'playoffPauses',series:f.has('series'),pre:f.has('pre'),post:f.has('post')},'暂停设置已保存');return;}
    if(form.id==='faFilters'){setFreeFilters({...freeFilters(),...Object.fromEntries(f)});return;}
    if(form.id==='analyticsForm'){
      pager.reset();
      const old=analytics.mode;
      for(const field of ['year','phase','team','mode','sort','dir'])analytics[field]=f.get(field);
      if(old!==analytics.mode)analytics.sort=analytics.mode==='teams'?'net':'per';
      render();return;
    }
    if(form.id==='logsForm'){logFilters=Object.fromEntries(f);await showLog();return;}
    if(form.id==='milestoneForm'){milestones.query=Object.fromEntries(f);render();return;}
    if(form.id==='directoryMilestoneForm'){
      const {year,phase,...filters}=Object.fromEntries(f);
      Object.assign(playerDirectory,{year,phase});
      directoryMilestones.query={...defaultMilestones,...filters};render();return;
    }
    if(form.id==='teamMilestoneColumns'||form.id==='leagueMilestoneColumns'){
      const isTeam=form.id==='teamMilestoneColumns',board=isTeam?teamColumns:leagueColumns,next=f.getAll('metric');
      if(isTeam&&board.columns.includes(clubStats.sort)&&!next.includes(clubStats.sort))clubStats.sort='pts';
      if(!isTeam&&board.columns.includes(statKey)&&!next.includes(statKey))statKey='pts';
      board.columns=next;remember(form.id,next);if(isTeam)keepTeamStats();render();return;
    }
    if(form.id==='starBallot'){
      await action({type:'allStarVote',ballot:{E:f.getAll('E'),W:f.getAll('W')}},'All-Star ballot recorded');return;
    }
    if(form.id==='draftFilters'){draftFocus40=null;remember('draftFilters',Object.fromEntries(f));render();return;}
    if(form.id==='tradeFinderForm'){
      const give=[...document.querySelectorAll('input[name="give"]:checked')].map(x=>x.value);
      const filters={give,rival:f.get('rival'),position:f.get('position'),archetype:f.get('archetype'),playerName:String(f.get('playerName')??'').trim()};
      for(const key of ['pickRound','pickYear','pickOrigin'])if(f.get(key))filters[key]=f.get(key);
      if(!give.length)throw Error(isEnglish()?'Choose assets to offer on the Trade desk first.':'请先在交易协商中勾选我方送出资产。');
      for(const key of ['maxAge','maxYears','maxSalary'])if(f.get(key)!=='')filters[key]=Number(f.get(key));
      const submit=form.querySelector('button.btn');
      const label=submit.textContent;
      submit.disabled=true;
      submit.textContent=isEnglish()?'Searching…':'正在检索…';
      form.setAttribute('aria-busy','true');
      let results;
      try{
        results=await api('trade-finder',{id:u.id,revision:u.revision,filters:{...filters,diagnostics:true}});
      }finally{
        submit.disabled=false;
        submit.textContent=label;
        form.removeAttribute('aria-busy');
      }
      const {offers,diagnostics,counters,conditions,rejections}=results;
      finder={filters,results:offers,diagnostics,counters,conditions,rejections};const {give:unused,...preferences}=filters;remember('tradeFilters',preferences);render();
      for(const box of document.querySelectorAll('input[name="give"]'))box.checked=give.includes(box.value);
      return;
    }
    if(form.id==='dialogueForm'){
      const message=String(f.get('message')).trim(),person=f.get('person')??null;
      if(conversation.proposal)await api('discard',{id:u.id,token:conversation.proposal.token});
      const reply=await api('dialogue',{id:u.id,revision:u.revision,role:f.get('role'),person,room:conversation.room,message,
        offline:f.get('mode')!=='configured',language:isEnglish()?'en':'zh'});
      conversation.room=reply.room;conversation.proposal=reply.proposal??null;
      conversation.transient=reply.delivery?.reason==='informationBoundary'?reply.reply:null;
      if(['0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)){
        conversation.loadedFor=null;render();$('#dialogueForm textarea')?.focus({preventScroll:true});return;
      }
      conversation.turns=[...conversation.turns,{speaker:'老板',text:reply.owner??''},{speaker:reply.speaker,text:reply.reply,mode:reply.mode,reason:reply.delivery?.reason}].slice(-20);
      try{localStorage.setItem('hardwood.talk.'+[u.id,conversation.role,conversation.person].join('.'),JSON.stringify({room:conversation.room,turns:conversation.turns}));}catch{}
      render();return;
    }
    if(form.id==='providerForm'){
      conversation.provider=await api('provider',{provider:f.get('provider'),model:f.get('model'),apiKey:f.get('apiKey'),localEndpoint:f.get('localEndpoint')||undefined,
        inputLimit:Number(f.get('inputLimit')),outputLimit:Number(f.get('outputLimit')),dailyLimit:Number(f.get('dailyLimit')),
        contextTurns:Number(f.get('contextTurns')),inputPrice:Number(f.get('inputPrice')),outputPrice:Number(f.get('outputPrice')),spendLimit:Number(f.get('spendLimit'))});
      render();show(I.providerForm(conversation.provider));notice('模型设置已保存');return;
    }
    if(form.id==='interruptForm'){
      await action({type:'interrupts',kinds:f.getAll('kind')},'中断条件已保存');return;
    }
    if(form.id==='governanceForm'){
      await action({type:'governance',goal:f.get('goal'),gm:f.has('gm'),coach:f.has('coach')},'球队授权已更新');return;
    }
    if(form.id==='trainingForm'){
      await action({type:'training',training:f.get('training'),workload:f.get('workload')},'训练设置已保存');return;
    }
    if(form.id==='nodeForm') {
      const fresh=form.dataset.kind==='new',upgrade=form.dataset.kind.startsWith('upgrade');
      const r=await api(fresh?'new':upgrade?form.dataset.kind:'fork',{id:u.id,revision:u.revision,name:f.get('name'),seed:Number(f.get('seed')),club:f.get('club'),franchiseStories:f.has('franchiseStories'),estimatedContracts:f.has('estimatedContracts'),retirement:form.dataset.kind==='retirement'});
      dialog.close();await load(r.id);if(fresh)navigate('dashboard');notice('时间线已建立');return;
    }
    if(form.id==='freeForm'){
      const offer={type:'signFA',id:form.dataset.id,method:f.get('method'),years:Number(f.get('years')),salary:Number(f.get('salary')),raise:Number(f.get('raise')??0),option:f.get('option')||null};
      const incentives=Object.fromEntries(['fitness','scoring','shooting'].map(k=>[k,Number(f.get(k)||0)]));
      if(Object.values(incentives).some(Boolean))offer.incentives=incentives;
      if(e.submitter?.name==='preview'){
        const output=$('#offerPreview');
        try{
          const result=await api('offer-preview',{id:u.id,revision:u.revision,offer});
          if(JSON.stringify([...f])!==JSON.stringify([...new FormData(form)]))return;
          const en=isEnglish();
          output.textContent=[en&&result.replyEn?result.replyEn:result.reply,result.years?.map(V.money).join(' / '),
            result.option?(en?'Option ':'选项 ')+V.money(result.option.salary):null,result.total!=null?(en?'Guaranteed ':'总保障 ')+V.money(result.total):null,
            result.impact?(en?'Projected cap room ':'若签约，帽下空间 ')+V.money(result.impact.roomBefore)+' → '+V.money(result.impact.roomAfter)+(en?', remaining MLE ':'，中产余额 ')+V.money(result.impact.mleAfter):null,
            result.impact?.guarantees?.map(r=>r.year+'–'+(r.year+1)+' '+V.money(r.total)).join(' / ')].filter(Boolean).join(' · ')||'请检查报价通道与合同条款。';
        }catch(error){output.textContent=error.message||'无法预览。请检查报价通道与合同条款后重试。';}
        output.scrollIntoView({block:'nearest'});
        return;
      }
      await action(offer);
      notice(w.events.at(-1).text);return;
    }
    if(form.id==='offerForm') {
      const decision={type:'contract',id:form.dataset.id,percent:Number($('#percent')?.value??100)};
      if(f.has('term82'))decision.term82=Number(f.get('term82'));
      await rookieDecision60(decision);return;
    }
    const slots=f.getAll('slot'),mins=f.getAll('minutes').map(Number);
    const rotation=slots.filter(Boolean),minutes=mins.filter((_,i)=>slots[i]);
    if(slots.some((id,i)=>!id && mins[i]!==0))throw new Error('未出场席位的目标分钟须为 0');
    const copyRegular=e.submitter?.name==='copyRegular';
    const defender=f.get('defender'),target=f.get('target');
    if(Boolean(defender)!==Boolean(target))throw Error('请选择对位双方，或同时清空');
    const coached=['0.9.4','0.9.5','0.9.6','0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine);
    if(coached&&slots.slice(0,5).some(id=>!id))throw Error('请为五个首发位置各选择一名球员');
    const selected=(values,slots)=>Object.fromEntries(values.flatMap((value,i)=>value&&slots[i]?[[slots[i],value]]:[]));
    const values=['off','def'].map(kind=>[f.getAll('duty'+kind+'0'),f.getAll('duty'+kind+'1')]);
    const duties=w.roleCatalog?Object.fromEntries(slots.flatMap((id,i)=>id?[[id,Object.fromEntries(['off','def'].map((k,n)=>[k,values[n].map(r=>r[i]).filter(Boolean)]))]]:[])):null;
    const extras=['0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?{
      matchups:[...form.querySelectorAll('[data-match-target]')].flatMap(row=>{
        const primary=row.querySelector('[name=matchPrimary]').value,secondary=row.querySelector('[name=matchSecondary]').value;
        if(!primary&&secondary)throw Error('请先选择首选防守人');
        return primary?[{target:row.dataset.matchTarget,primary,secondary:secondary||null,
          priority:Number(row.querySelector('[name=matchPriority]').value)}]:[];
      }),
      coverage:Object.fromEntries([...f].filter(([key])=>key.startsWith('cover-')).map(([key,value])=>[key.slice(6),value])),
      clutch:{...Object.fromEntries(['primary','secondary','playmaker'].map(key=>[key,f.get('clutch-'+key)||null])),
        shot:f.get('clutch-shot'),plays:f.getAll('clutch-plays').filter(Boolean),lineup:f.getAll('clutch-lineup').filter(Boolean)}
    }:{};
    await action({type:'coach',...(w.rotationRules&&w.league?.paused[0]?.kind==='injury'&&w.live?.medical?.out[w.league.paused[0].key]?{injuryOnly:true}:{}),...(!copyRegular&&form.dataset.series?{series:Number(form.dataset.series)}:{}),
      ...(!copyRegular&&form.dataset.opponent?{opponent:form.dataset.opponent}:{}),...(!copyRegular&&form.dataset.scope?{scope:form.dataset.scope}:{}),
      plan:{...(duties?{duties}:{}),...(coached?{positions:selected(f.getAll('courtPosition'),slots.slice(5)),roles:selected(f.getAll('offensiveRole'),slots)}:{}),...extras,...(copyRegular?{matchups:[]}:{}),
        creation:f.get('creation')||'balanced',assignment:!copyRegular&&defender?{defender,target}:null,tempo:f.get('tempo'),attack:f.get('attack'),
        ...(f.has('set')?{set:f.get('set'),shell:f.get('shell'),feature:f.get('feature')||null}:{}),
        ...(f.get('secondaryAttack')?{secondaryAttack:f.get('secondaryAttack')}:{}),
        defense:f.get('defense'),focus:f.get('focus')||null,rotation,minutes}},(w.league?.paused[0]?.kind==='injury'&&w.live?'伤退调整仅本场生效':copyRegular?'仅复制至常规方案，未改对位':form.dataset.series?'本轮系列赛已保存':form.dataset.opponent?'对手专属方案已保存 · '+form.dataset.opponent:'战术与轮换已保存')+' · '+form.elements.tempo.selectedOptions[0].textContent+(copyRegular?'':' · 指定对位 '+(extras.matchups?.length??0)));
  });
});
document.addEventListener('keydown',e=>{
  if(e.target.matches?.('#dialogueForm textarea')&&e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){
    e.preventDefault();if(!busy&&!e.repeat)e.target.form.requestSubmit();
  }
});
document.addEventListener('change',e=>{
  if(e.target.id==='logYear'){inboxLogFilters={...inboxLogFilters,year:e.target.value,page:0};refreshLog('year');return;}
  if(e.target.id==='trainee'||e.target.id==='practiceHistory'){traineeId=e.target.value;render();return;}
  const target=e.target;
  if(target.id==='challengePlayer43'){
    $('#playerChoices44').innerHTML=M.playerChoices44(w,w.players[target.value],isEnglish(),challengeBook().records);
    return;
  }
  if(target.form?.id==='coachForm'&&e.isTrusted&&target.name!=='linePhase')flagBoard70(target.form);
  if(target.form?.id==='coachForm')V.refreshBoard(w,target.form,target.name);
  if(target.id==='targetDate'&&target.value&&target.validity.valid){
    const grid=$('.season-grid');
    if(grid)grid.outerHTML=V.monthGrid(w,target.value.slice(0,7),grid.dataset.club==='1',target.value,page!=="game");
  }
  if(target.name==='attack'&&target.form?.id==='coachForm'){
    const secondary=target.form.elements.secondaryAttack;
    if(secondary){
      for(const option of secondary.options)option.disabled=!!option.value&&(target.value==='balanced'||option.value===target.value);
      if(secondary.selectedOptions[0]?.disabled)secondary.value='';
    }
  }
  if(target.id==='heatYear'){playerDirectory.chartYear=target.value;refreshDirectoryHeat('#heatYear');return;}
  if(target.id==='playerDirectoryPhase'){playerDirectory.chartPhase=null;playerDirectory.phase=target.value;render();return;}
  if(target.dataset.duel&&Object.hasOwn(duel,target.dataset.duel)){
    duel[target.dataset.duel]=target.value;
    render();return;
  }
  if(target.id==='playerDirectoryYear'){playerDirectory.chartYear=null;playerDirectory.year=target.value;render();return;}
  if(target.id==='coachScope'){pager.openTab(target.value.startsWith('opponent:')?'match':'overview');coachScope=target.value;tacticsSeries='regular';render();}
  if(target.id==='rotationMinutesPlayer'){
    Object.assign(minutesReview,{playerId:target.value,data:null,key:null});
    if(target.value)archiveQuery('rotation-minutes',{player:target.value},minutesReview,'coaching');
    $('#rotationMinutesPanel').innerHTML=V.rotationMinutesPanel(w,minutesReview);return;
  }
  if(target.id==='bracketYear'){bracketYear=target.value;pager.reset();render();}
  if(target.id==='speakerRole'||target.id==='speakerPerson'){
    selectSpeaker($('#speakerRole').value,target.id==='speakerPerson'?target.value:null);render();return;
  }
  if(target.id==='dialogueMode'){
    conversation.mode=target.value;localStorage.setItem('hardwood.dialogue.mode',target.value);
    renderConversation54();
  }
  if(target.id==='rosterKind'){rosterComparison.kind=target.value;render();}
  if(target.id==='rosterSort'){rosterComparison.sort=target.value;render();}
  if(target.id==='rosterTeam'){rosterTeam=target.value;render();}
  if(target.id==='historyYear'){historyYear=target.value;pager.reset();render();}
  if(target.id==='historyClub'){historyClub=target.value;pager.reset();render();}
  if(/^(stat|clubStats)/.test(target.id))pager.reset();
  if(target.id==='clubStatsTeam'){clubStats.club=target.value;keepTeamStats();render();}
  if(target.id==='clubStatsScope'){clubStats.scope=target.value;keepTeamStats();render();}
  if(target.id==='clubStatsAverage'){clubStats.average=target.value==='average';keepTeamStats();render();}
  if(target.id==='clubStatsSort'){clubStats.sort=target.value;keepTeamStats();render();}
  if(target.id==='statScope'){statScope=target.value;render();}
  if(target.id==='statKey'){statKey=target.value;render();}
  if(target.id==='statAverage'){statAverage=target.value==='average';render();}
  if(target.id==='statPhase'){statPost=target.value==='post';render();}
  if(target.id==='tradeSeason38'&&target.value){tradeSeason38=target.value;refreshTradeLog58();}
  if(target.id==='logKind58')refreshTradeLog58({kind:target.value});
  if(target.id==='logTeam58')refreshTradeLog58({club:target.value});
  if(target.id==='logPage58')refreshTradeLog58({page:Number(target.value)});
  if(target.id==='tradeTeam'){tradeTeam=target.value;draftTradeAsset=null;remember('tradeTeam',tradeTeam);render();}
  if(target.id==='seasonPack'&&target.files.length)run(async()=>{
    const file=target.files[0];if(file.size>512*1024)throw Error('赛季包过大');
    const pack=JSON.parse(await file.text());
    show('<h2>确认导入赛季包</h2><p>'+V.esc(file.name)+' · '+V.esc(String(pack.year))+'</p><form id="seasonImport" class="controls"><button class="btn">确认导入</button></form>');
    $('#seasonImport').addEventListener('submit',event=>{event.preventDefault();run(()=>action({type:'importSeason',pack},'赛季包已导入当前宇宙'));});
  });
  if(target.id==='importFile' && target.files.length)run(async()=>{
    const file=target.files[0];if(file.size>127*1024*1024)throw new Error('存档文件过大');
    const data=JSON.parse(await file.text());const r=await api('import',{name:('导入 · '+data.name).slice(0,64),data});await load(r.id);notice('已重放校验存档并建立独立时间线');
  });
});
document.addEventListener('input',e=>{
  if(e.target.name==='minutes')$('#minuteTotal').textContent='目标合计 '+[...document.querySelectorAll('[name="minutes"]')].reduce((sum,n)=>sum+Number(n.value),0)+' 分钟';
  if(e.target.name==='playerSearch'&&e.target.form?.id==='milestoneForm'){
    const term=e.target.value.trim().toLowerCase();
    for(const option of e.target.form.elements.player.options)option.hidden=Boolean(option.value&&!option.selected&&!option.textContent.toLowerCase().includes(term));
  }
});
document.addEventListener('load',event=>{
  const image=event.target;
  if(image instanceof HTMLImageElement&&image.parentElement?.classList.contains('player-avatar')){
    image.parentElement.classList.add('has-photo');
  }
},true);
setupLanguage();
const pavilion=setupPavilion({
  isEnglish,
  loadSeasons:()=>api('openings79'),
  create:options=>api('new',options),
  async enter(id){
    choosingOpening=false;
    await load(id);
    if(page!=='dashboard')navigate('dashboard');
  },
  ready:()=>deskGuide.afterFilm(true),
});
const deskGuide=setupDeskGuide({
  context:()=>w?{world:w,brand:V.clubDisplay(w)}:null,
  isEnglish,
  canNavigate:()=>!busy&&!dialog.open,
  navigate:(target,tab)=>{
    if(tab)pager.target(target,tab);
    else pager.start(target);
    navigate(target);
  },
});
installHints();
const settings=()=>document.querySelector('.desk-settings[open]');
document.addEventListener('click',event=>{
  const menu=settings();
  if(menu&&(!menu.contains(event.target)||event.target.closest('[data-action=rules]')))menu.open=false;
});
document.addEventListener('keydown',event=>{
  const menu=settings();
  if(menu&&event.key==='Escape'&&!dialog.open){
    menu.open=false;menu.querySelector('summary').focus();
  }
});
$('#language').addEventListener('click',()=>{if(!w)return;
  if(page==='coaching')rememberBoard();
  $('#crumb').textContent=isEnglish()?V.clubDisplay(w).name+' Front Office':V.clubDisplay(w).short+'管理中心';
  if(page==='dialogue'){renderConversation54();return;}
  if(page==='market'){
    // Rebuild localized salary ranges, tabs, quotes and accessible star labels.
    // Preserve unapplied filters while switching languages.
    const form=$('#faFilters'),values=form&&new FormData(form);
    const open=form?.querySelector('details')?.open;
    render();
    const next=$('#faFilters');
    if(next&&values){
      for(const [key,value] of values)if(next.elements[key])next.elements[key].value=value;
      if(open)next.querySelector('details').open=true;
      pager.schedule();
    }
  }else if(page==='archive')refreshHistory();
  else if(['dashboard','ecosystem','compare','players','game','training','injuries','coaching','stats','ratings','forecast','finance','trade','playoffs','inbox','draft','goat45','roster'].includes(page))render();
  else {
    renderNavigation();
    pager.schedule();$('#deskModes').innerHTML=M.modeBar(w,false,isEnglish());}});
const launchUrl=new URL(location.href);
const launchUniverse=launchUrl.searchParams.get('universe');
const refreshButton=$('#refresh');
let opened=false;
async function reloadDesk(){
  if(busy)return;
  refreshButton.disabled=true;
  refreshButton.setAttribute('aria-busy','true');
  busy=true;document.body.classList.add('busy');
  try{
    if(!opened){
      const existing=launchUniverse??localStorage.getItem('hardwood.current');
      await load(existing,false,!existing&&!location.hash&&!launchUniverse);
      const requested=Number(launchUrl.searchParams.get('draftYear'));
      const pickYear=!launchUniverse&&!location.hash&&Number.isInteger(requested)&&requested>=2003&&requested<=2026;
      if(launchUniverse){
        launchUrl.searchParams.delete('universe');
        launchUrl.hash=location.hash;
        history.replaceState(null,'',launchUrl);
      }
      opened=true;
      reopenResume64();
      if((choosingOpening||pickYear) && !w.live && !w.league?.paused?.length && !dialog.open){
        const choice=pickYear?{year:requested,club:launchUrl.searchParams.get('team')?.toUpperCase(),actual:launchUrl.searchParams.get('draft')==='real'}:null;
        if(pickYear){
          launchUrl.searchParams.delete('draftYear');
          launchUrl.searchParams.delete('draft');
          launchUrl.searchParams.delete('team');
          history.replaceState(null,'',launchUrl);
        }
        pavilion.open(u.openingClubs,choosingOpening,choice);
        prologue?.start(pavilion.focus);
      }else if(w.live || w.league?.paused?.length || dialog.open)prologue?.bypass();
      else prologue?.start(deskGuide.afterFilm);
      return;
    }
    // Check the saved revision first. No-op refreshes leave unsent messages,
    // trade searches and unsubmitted rotations in place.
    const rows=await api('list?brief=1');
    const current=rows.find(r=>r.id===u.id);
    if(current?.revision!==u.revision||w.live){
      await load(u.id);
      reopenResume64();
      notice(isEnglish()?'Latest save loaded.':'已读取最新进度');
      return;
    }
    if(page==='universes')await refreshTimelineList();
    else {
      let retry=false;
      for(const state of [archive,playerDirectory,directoryMilestones,minutesReview,ecosystem,analytics,chase45,milestones,teamColumns,leagueColumns]){
        if(state.data?.error){state.key=null;retry=true;}
      }
      if(clubStats.data?.error){clubStatsKey=null;retry=true;}
      if(page==='stats'&&!pmState.data){pmState.key=null;retry=true;}
      if(page==='dialogue'){conversation.loadedFor=null;loadCharacterThread();}
      if(retry){
        if(page==='coaching')rememberBoard();
        render();
      }else pager.schedule();
    }
    notice(isEnglish()?'Save is up to date.':'已是最新进度');
  }catch(error){
    if(!opened)prologue?.bypass();
    if(opened)notice(isEnglish()?'Refresh failed. Your current view is unchanged.':'刷新失败，已保留当前页面。');
    else $('#main').textContent=(isEnglish()?'Unable to load. Tap Refresh to retry. ':'读取失败，请点顶栏刷新重试。')+error.message;
  }finally{
    busy=false;document.body.classList.remove('busy');
    refreshButton.removeAttribute('aria-busy');
    refreshButton.disabled=false;
    showClubRetirement74();
  }
}
refreshButton.addEventListener('click',reloadDesk);
reloadDesk();
