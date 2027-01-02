import {btn,card,esc,player,scoutBand,table,team,clubMark,clubDisplay,skillNames,scoutingDesk} from './views.js?v=0.9.18.87';
import {ageText} from './age41.js?v=0.9.18.87';
import {isEnglish} from './locale.js?v=0.9.18.87';

const row=values=>'<tr>'+values.map(value=>'<td>'+value+'</td>').join('')+'</tr>';
const positions=['PG','SG','SF','PF','C'];
const options=(items,current)=>items.map(([id,label])=>'<option value="'+esc(id)+'"'+(current===id?' selected':'')+'>'+esc(label)+'</option>').join('');
const report=(w,p)=>w.office?.reports[p.id];
const projection=(w,p)=>report(w,p)?.estimate??p.grade??0;
const board=(w,p)=>{
  const scout=report(w,p)?.projection, immediate=projection(w,p);
  const upside=scout?.potentialMedian??immediate;
  // A display-only biography correction must not move a prospect on the model board.
  const interest=report(w,p)?.body65?.interest??0;
  return 7*interest+.58*upside+.42*immediate+(scout?.scoutingReport?1.5:0)+.4*(21-(p.ageSource?21:p.age??21));
};
const fold65=value=>String(value??'').normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'');
const names65={doncilu01:'东契奇 东契齐 东七七 卢卡东契奇',gilgesh01:'亚历山大 吉尔杰斯亚历山大 谢伊 SGA',bolbo01:'波尔波尔 波尔 bolbo',willizi01:'锡安 威廉森 胖虎'};
export function matchProspect65(p,query){
  const q=fold65(query);
  if(!q)return true;
  const initials=p.name.split(/[\s-]+/).map(part=>part[0]).join('');
  return [p.name,p.school,initials,names65[p.id]].some(x=>fold65(x).includes(q));
}
export function rankProspects(w,filters={}){
  const query=(filters.query??'').trim().toLocaleLowerCase();
  const prospects=Object.values(w.players).filter(p=>p.status==='prospect'&&(!filters.position||p.pos===filters.position)&&
    matchProspect65(p,query));
  return prospects.sort((a,b)=>(filters.sort==='grade'?projection(w,b)-projection(w,a):
    filters.sort==='upside'?(report(w,b)?.projection?.potentialMedian??projection(w,b))-(report(w,a)?.projection?.potentialMedian??projection(w,a)):filters.sort==='confidence'?(report(w,b)?.visits??0)-(report(w,a)?.visits??0):0)||
    board(w,b)-board(w,a)||projection(w,b)-projection(w,a)||a.id.localeCompare(b.id));
}
export function draftFilters(filters){
  return '<form id="draftFilters" class="controls"><label>候选搜索<input name="query" type="search" maxlength="80" value="'+esc(filters.query)+'"></label>'+
    '<label>位置<select name="position">'+options([['','全部位置'],...positions.map(p=>[p,p])],filters.position??'')+'</select></label>'+
    '<label>排序<select name="sort">'+options([['forecast','综合预测'],['upside','潜力'],['grade','球探初评'],['confidence','观察次数']],filters.sort??'forecast')+'</select></label>'+
    '<button class="alt">应用筛选</button>'+btn('重置','draftFilterReset')+'</form>';
}
export function mockPicks(w){
  const candidates=rankProspects(w),picks=[];
  const rosterCounts={};
  for(const p of Object.values(w.players)){
    if(!p.team||p.status!=='active')continue;
    const counts=rosterCounts[p.team]??={};
    counts[p.pos]=(counts[p.pos]??0)+1;
  }
  const firstRound=Object.keys(w.teams).length;
  for(let i=w.draft.length;i<firstRound&&i<w.pickOwners.length&&candidates.length;i++){
    const code=w.pickOwners[i],counts=rosterCounts[code]??={};
    const fit=p=>projection(w,p)+Math.max(0,2-(counts[p.pos]??0))*1.4;
    let best=0;
    for(let j=1;j<candidates.length;j++)if(fit(candidates[j])>fit(candidates[best]))best=j;
    const [p]=candidates.splice(best,1),depth=counts[p.pos]??0;
    picks.push({pick:i+1,code,p,depth});
    counts[p.pos]=depth+1;
  }
  return picks;
}
export function draftRoom(w,ids,showMock){
  if(!w.office||!['draft','contracts'].includes(w.phase))return '';
  const shortlist=ids.flatMap(id=>w.players[id]?[w.players[id]]:[]);
  const board=card('个人候选榜',shortlist.length?table(['排名','球员','位置','当前状态','球探区间','观察次数','调整顺序'],shortlist.map((p,i)=>{
    const s=report(w,p);
    return row([i+1,player(p),p.pos,p.status==='prospect'?'可选':'已离开候选池',scoutBand(w,s),s?s.visits+' / 3':'—',
      (i?btn('上移','boardUp',p.id):'')+(i+1<shortlist.length?btn('下移','boardDown',p.id):'')+btn('移除','boardToggle',p.id)]);
  })):'<p class="sub">从候选名单加入球员。排序将保存在此浏览器的当前宇宙中。</p>');
  const comparison=shortlist.length>=2?card('候选比较',table(['评估项',...shortlist.slice(0,4).map(player)],[
    row(['位置',...shortlist.slice(0,4).map(p=>p.pos)]),
    row(['年龄',...shortlist.slice(0,4).map(p=>esc(ageText(p,isEnglish())))]),
    row(['当前贡献估计',...shortlist.slice(0,4).map(p=>{const s=report(w,p);return scoutBand(w,s);})]),
    row(['潜力估计',...shortlist.slice(0,4).map(p=>report(w,p)?.projection?.potential.join('–')??'—')]),
    row(['观察次数',...shortlist.slice(0,4).map(p=>(report(w,p)?.visits??0)+' / 3')])
  ])+'<p class="sub" data-hint>对比候选榜前四名。区间越宽，估计越不确定。</p>'):'';
  const mock=w.phase==='draft'?card('首轮模拟选秀',showMock?
    '<p class="sub" data-hint>根据剩余球探估计与当日阵容深度生成。仅供规划，各队独立做出实际选择。</p>'+
    table(['顺位','球队','预测人选','位置','同位置登记人数'],mockPicks(w).map(({pick,code,p,depth})=>row([pick,team(code),player(p),p.pos,depth]))):
    '<p class="sub">查看当前签位和剩余候选人的首轮预测。</p>',btn(showMock?'收起模拟选秀':'查看模拟选秀','mockDraft','','link')):'';
  return board+comparison+mock;
}

// An owner's decision and the player list share one viewport. The draft order,
// personal board, and next year's scouting remain reachable without scrolling past them.
const label40=en=>(zh,us)=>en?us:zh;
const range40=a=>Array.isArray(a)?a.join('–'):'—';
export function draftOffers40(w){
  const current='d:'+(w.draft.length+1);
  return (w.agency?.inquiries??[]).filter((o,i)=>w.office?.inquiryStatus?.[i]?.current!==false&&
    (o.give.includes(current)||o.receive.includes(current)));
}

export function draftProgress60(w,mode,en=false){
  const t=label40(en),next=w.pickOwners.indexOf(w.club,w.draft.length+1);
  if(mode==='all')return t('总经理正在完成选秀与签约…','GM drafting and signing rookies…');
  if(mode==='one')return t('正在处理第 '+(w.draft.length+1)+' 签…','Processing pick #'+(w.draft.length+1)+'…');
  const target=next<0?t('正在推进至选秀结束','Simulating to the end'):
    t('正在推进至第 '+(next+1)+' 签','Simulating to pick #'+(next+1));
  return target+(mode!=='skip'&&w.draftPause!==false?t('，遇报价暂停…',' · Stops for offers…'):t('，跳过报价…',' · Skipping offers…'));
}

export function focus40(w,p,ids,en){
  const t=label40(en),s=report(w,p);
  const key={inside:'Finishing',mid:'Mid-range',three:'3PT',free:'FT',pass:'Passing',handle:'Handles',
    perimeter:'Perimeter D',rim:'Rim protection',board:'Rebounding',stamina:'Stamina',usage:'Scoring',vision:'Vision',help:'Help D'};
  const strengths=(s?.strengths??[]).map(k=>(en?key[k]:skillNames[k])??k).join(' · ');
  const body=s?.body65;
  const info=[p.pos,ageText(p,en,true),p.school,body?.size.height&&body.size.height[0]+' cm',body?.size.weight&&body.size.weight[0]+' kg'].filter(Boolean).join(' · ');
  const metric=(a,b)=>'<div><small>'+a+'</small><strong>'+esc(b)+'</strong></div>';
  return '<small class="dr40-kicker">'+t('当前查看','Prospect report')+'</small>'+
    player(p)+'<div class="dr40-info">'+esc(info)+'</div>'+
    '<div class="dr40-grades">'+metric(t('即战力估计','Est. OVR'),s?.estimate??p.grade??'—')+
    metric(t('潜力区间','Upside'),range40(s?.projection?.potential))+metric(t('观察次数','Visits'),(s?.visits??0)+' / 3')+'</div>'+
    (body?.interest?'<div class="dr40-traits">'+t('同期选秀关注度','Pre-draft interest')+' · '+(body.interest===2?t('热门','Very high'):t('较高','High'))+'</div>':'')+
    (strengths?'<div class="dr40-traits">' +t('特长　','Strengths · ')+esc(strengths)+'</div>':'')+
    '<div class="dr40-links">'+btn(ids.includes(p.id)?t('移除榜单','Remove'):t('加入榜单','Shortlist'),'boardToggle',p.id)+
    btn(w.market?.watch?.includes(p.id)?t('取消关注','Unfollow'):t('关注','Follow'),'watchProspect',p.id)+
    btn(t('球员资料','Profile'),'player',p.id,'link')+
    (s?btn(t('本届球探报告','Scouting report'),'draftScout65',p.id,'btn'):'')+'</div>';
}

function pool40(w,ids,filters,en,focus,canPick){
  const t=label40(en),rows=rankProspects(w,filters);
  const first=rows.find(p=>p.id===focus)??rows[0];
  const form='<div class="dr40-filter"><form id="draftFilters">'+
    '<input name="query" type="search" maxlength="80" aria-label="'+t('候选搜索','Find prospect')+'" placeholder="'+t('姓名、缩写或学校','Name, initials, school')+'" value="'+esc(filters.query)+'">'+
    '<select name="position" aria-label="'+t('位置','Position')+'">'+options([['',t('位置','All')],...positions.map(p=>[p,p])],filters.position??'')+'</select>'+
    '<select name="sort" aria-label="'+t('排序','Sort')+'">'+options([['forecast',t('综合预测','Forecast')],['upside',t('潜力','Upside')],['grade',t('初评','OVR')],['confidence',t('观察','Visits')]],filters.sort??'forecast')+'</select>'+
    '<button class="alt">'+t('筛选','Apply')+'</button></form>'+btn(t('重置','Reset'),'draftFilterReset','','link')+'</div>';
  const list=rows.map(p=>{
    const s=report(w,p);
    return '<div class="dr40-row" data-current="'+(p===first)+'">'+
      '<button class="name" data-action="draftFocus40" data-value="'+esc(p.id)+'" aria-pressed="'+(p===first)+'">'+esc(p.name)+'</button>'+
      '<span>'+esc(p.pos)+'</span><span>'+scoutBand(w,s,p.grade)+'</span><span class="dr40-ceiling">'+esc(range40(s?.projection?.potential))+'</span>'+
      (canPick?btn(t('选择','Draft'),'pick',p.id,'btn'):btn(t('查看','View'),'player',p.id,'link'))+'</div>';
  }).join('');
  return '<div class="dr40-grid" data-raw><div class="dr40-pool">'+form+
    '<div class="dr40-row dr40-label"><span>'+t('可选球员','Available')+' · '+rows.length+'</span><span>'+t('位置','Pos')+'</span><span>'+t('即战力估计','Est. OVR')+'</span><span class="dr40-ceiling">'+t('潜力','Upside')+'</span><span>'+t('操作','Action')+'</span></div>'+
    '<div class="dr40-list" tabindex="0" aria-label="'+t('可选球员','Available players')+'">'+(list||'<p class="empty">'+t('没有符合筛选条件的候选人。','No matching players.')+'</p>')+'</div></div>'+
    (first?'<section class="dr40-focus" aria-live="polite">'+focus40(w,first,ids,en)+'</section>':'')+'</div>';
}

function scoutSwitch65(w,en){
  const t=label40(en),all=rankProspects(w);
  return '<section class="class65" data-raw><div><strong>'+w.year+t(' 届 · 本届球探',' · Current draft')+'</strong><small>'+
    all.length+t(' 人可选，初评对所有球队开放',' available · Public grades')+'</small></div>'+
    '<button type="button" class="btn" data-action="currentBoard65">'+t('查看本届全部候选人','View this class')+'</button></section>';
}
export function summerOption59(w,en,checked){
  if(!w.earlySummer59)return '';
  const label=en?'Jump In before signings':'签约前跳入夏联';
  return '<label class="watch59" data-raw><input type="checkbox" data-watch-summer59'+(checked?' checked':'')+'>'+
    esc(w.earlySummer59.slice(5))+' · '+label+'</label>';
}
export function liveRoom40(w,ids,filters,showMock,en,focus,watch=false){
  const t=label40(en),n=w.draft.length,owner=w.pickOwners[n],home=owner===w.club,pre=w.draftStage==='management';
  const gm=w.teams[w.club].office?.delegation.gm;
  const next=w.pickOwners.indexOf(w.club,n+1);
  const club=clubDisplay(w,owner),offers=draftOffers40(w),pause=w.draftPause!==false;
  const status=pre?t('选秀前管理','Pre-draft'):home?t('轮到本队决定，请选择球员','Your pick · Select a player'):offers.length&&pause?
    t('收到本签报价，已暂停。请审阅或继续','Paused for an offer · Review or advance'):t('正在选秀','On the clock');
  const nextLabel=next>=0?t('本队下一签 #','Your next pick #')+(next+1):home?t('本队最后一签','Your final pick'):t('本队无剩余签位','No picks left for your team');
  const skip=!pre&&!home&&pause&&next>=0;
  const advance=pre?btn(t('开启现场选秀','Start draft'),'openDraft','','btn'):
    (!home?btn(next>=0?t('推进到本队顺位','Sim to my pick'):t('推进至结束','Sim to end'),'draftForward','fast','btn'):'')+
    (!home||gm?btn(home?t('让总经理选择','GM picks'):t('下一顺位','Next pick'),'draftForward','one'):'')+
    (gm?btn(t('委托完成选秀','Delegate draft'),'draftForward','all'):'');
  const banner='<header class="dr40-clock" data-raw>'+clubMark(w,owner)+
    '<div><div class="dr40-kicker">'+w.year+t(' 年选秀大会',' NBA Draft')+'　/　'+status+'</div>'+
    '<strong>#'+(n+1)+' · '+esc(en?club.name:club.nickname)+'</strong><small>'+nextLabel+'</small></div>'+
    '<div class="dr40-actions">'+summerOption59(w,en,watch)+advance+(offers.length?btn(t('审阅报价','Review offer')+' · '+offers.length,'rivalOffer',JSON.stringify(offers[0]),'alt'):'')+
    (skip?btn(t('跳过报价，到本队','Skip offers to my pick'),'draftSkip40','','link'):
      !pre?btn(pause?t('取消报价暂停','Skip offer stops'):t('恢复报价暂停','Resume offer stops'),'draftPause',pause?'no':'yes','link'):'')+'</div></header>';
  const pickText=d=>'#'+d.pick+' '+esc(clubDisplay(w,d.team).code)+' · '+esc(w.players[d.id]?.name);
  const recent=w.draft.slice(-3).reverse().map(d=>'<span>'+pickText(d)+'</span>').join('');
  const order=w.pickOwners.map((id,i)=>{
    const d=w.draft[i];
    return '<div class="dr40-order-row" data-current="'+(i===n)+'"><b>#'+(i+1)+'</b><span>'+esc(clubDisplay(w,id).code)+'</span>'+
      (d?player(w.players[d.id]):'<span>'+(i===n?status:'—')+'</span>')+
      (d?'<span>'+esc(w.players[d.id]?.pos)+'</span>':btn(t('洽谈签位','Trade pick'),'draftTrade',i+1,'link'))+'</div>';
  }).join('');
  const market='<div class="dr40-links" data-raw>'+btn(t('征询选秀报价','Request offers'),'draftOffers')+
    btn(t('交易中心','Trade center'),'nav','trade')+
    (skip?btn(t('取消报价暂停','Skip offer stops'),'draftPause','no','link'):'')+
    offers.map(o=>btn(esc(clubDisplay(w,o.team).code)+' · '+t('审阅报价','Review offer'),'rivalOffer',JSON.stringify(o),'link')).join('')+'</div>';
  const calendar=[['draft','选秀','Draft'],['market','自由市场','Free agency'],['finance','合同审阅','Contracts'],['game','揭幕战','Opening night']].map(([to,zh,us],i)=>{
    const date=w.calendar?.[['draft','sign','sign','open'][i]];
    return date?btn(date+' · '+t(zh,us),'nav',to,'link'):'';
  }).join('');
  const pane=(key,zh,us,html,extra='')=>'<section data-plan="'+key+'" data-tab-zh="'+zh+'" data-tab-en="'+us+'" class="dr40-pane '+extra+'">'+html+'</section>';
  return '<div class="page-head"><h1 class="page-title">'+t('选秀与球探','Draft & Scouting')+'</h1></div>'+
    '<div class="dr40" data-local39>'+banner+
    pane('prospects',w.year+' 届 · 候选球员',w.year+' Prospects',pool40(w,ids,filters,en,focus,home&&!pre),'dr40-picks')+
    pane('shortlist','我的榜单','My board',draftRoom(w,ids,showMock))+
    pane('order','顺位与交易','Picks & trades','<div data-raw>'+market+order+'</div>')+
    pane('next','球探与日程','Scouting','<div class="dr40-links" data-raw>'+calendar+'</div>'+scoutSwitch65(w,en)+scoutingDesk(w))+
    '<footer data-raw><b>'+t('最近顺位','Latest picks')+'</b>'+(recent||'<span>'+t('尚未选人','No picks yet')+'</span>')+btn(t('全部顺位 →','All picks →'),'draftOrder40','','link')+'</footer></div>';
}
