import {btn,card,esc,player,scoutBand,table,team} from './views.js?v=0.9.18.39';

const row=values=>'<tr>'+values.map(value=>'<td>'+value+'</td>').join('')+'</tr>';
const positions=['PG','SG','SF','PF','C'];
const options=(items,current)=>items.map(([id,label])=>'<option value="'+esc(id)+'"'+(current===id?' selected':'')+'>'+esc(label)+'</option>').join('');
const report=(w,p)=>w.office?.reports[p.id];
const projection=(w,p)=>report(w,p)?.estimate??p.grade??0;
const board=(w,p)=>{
  const scout=report(w,p)?.projection, immediate=projection(w,p);
  const upside=scout?.potentialMedian??immediate;
  return .58*upside+.42*immediate+(scout?.scoutingReport?1.5:0)+.4*(21-(p.age??21));
};
export function rankProspects(w,filters={}){
  const query=(filters.query??'').trim().toLocaleLowerCase();
  const prospects=Object.values(w.players).filter(p=>p.status==='prospect'&&(!filters.position||p.pos===filters.position)&&
    (!query||[p.name,p.school].some(value=>value?.toLocaleLowerCase().includes(query))));
  return prospects.sort((a,b)=>(filters.sort==='grade'?projection(w,b)-projection(w,a):
    filters.sort==='confidence'?(report(w,b)?.visits??0)-(report(w,a)?.visits??0):0)||
    board(w,b)-board(w,a)||projection(w,b)-projection(w,a)||a.id.localeCompare(b.id));
}
export function draftFilters(filters){
  return '<form id="draftFilters" class="controls"><label>候选搜索<input name="query" type="search" maxlength="80" value="'+esc(filters.query)+'"></label>'+
    '<label>位置<select name="position">'+options([['','全部位置'],...positions.map(p=>[p,p])],filters.position??'')+'</select></label>'+
    '<label>排序<select name="sort">'+options([['forecast','潜力预测'],['grade','球探初评'],['confidence','观察次数']],filters.sort??'forecast')+'</select></label>'+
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
    row(['年龄',...shortlist.slice(0,4).map(p=>p.age??'待核验')]),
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
