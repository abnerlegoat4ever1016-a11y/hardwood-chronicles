import {card,table,btn,esc,team,player,seasonLabel,milestoneCount} from './views.js?v=0.9.18.88';
import {statCells,statColumns} from './stat-lines.js?v=0.9.18.88';
import {isEnglish} from './locale.js?v=0.9.18.88';
import {starEntry,starArchive} from './all-star.js?v=0.9.18.88';

const row=values=>'<tr>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
const n=(value,d=2)=>value==null?'—':Number(value).toFixed(d);
const opt=(items,key)=>items.map(([value,label])=>'<option value="'+esc(value)+'" '+(String(key)===String(value)?'selected':'')+'>'+esc(label)+'</option>').join('');
const select=(name,label,items,key)=>'<label>'+label+'<select name="'+name+'">'+opt(items,key)+'</select></label>';
const labelPlayer=(w,id)=>w.players[id]?player(w.players[id]):esc(id);
const name=(w,id)=>esc(w.players[id]?.name??id);
const leagueFields=[['plusMinusPerGame','场均正负值'],['per','PER est.'],['bpm','BPM est.'],['obpm','OBPM est.'],['dbpm','DBPM est.'],['vorp','VORP est.'],['ws','WS est.'],['ws48','WS/48 est.'],
  ['usg','USG%'],['ast','AST%'],['reb','REB%'],['tov','TOV%']];
const teamFields=[['ortg','ORTG'],['drtg','DRTG'],['net','Net'],['pace','Pace'],['efg','eFG%'],['tov','TOV%'],['orb','ORB%'],['ftr','FTM/FGA %']];
const sorted=(entries,key,dir,read)=>entries.sort(([a,x],[b,y])=>{
  const left=read(x,key),right=read(y,key);
  return left==null?right==null?a.localeCompare(b):1:right==null?-1:(dir==='asc'?left-right:right-left)||a.localeCompare(b);
});
export function dashboard(w,state){
  const advanced=state.data,mode=state.mode,visible=mode==='teams'?teamFields:leagueFields;
  const sort=visible.some(([key])=>key===state.sort)?state.sort:(mode==='teams'?'net':'per');
  const years=[...new Set([w.year??2003,...(w.history??[]).map(x=>x.year)])].sort((a,b)=>b-a);
  const wrap=body=>'<div class="page-head"><h1 class="page-title">进阶数据</h1>'+
    '<p class="sub" data-hint>效率优先按回合记录计算，其余依据技术统计估算。— 表示不可用。</p></div>'+
    '<section class="card">'+body+'</section>';
  const controls='<form id="analyticsForm" class="controls">'+
    select('year','赛季',years.map(y=>[y,y+'–'+(Number(y)+1)]),state.year??w.year)+
    select('phase','阶段',[['regular','常规赛'],['playoffs','季后赛']],state.phase)+
    select('team','球队',[['','所有球队'],...Object.values(w.teams).map(t=>[t.id,t.name])],state.team)+
    select('mode','视图',[['players','球员'],['teams','球队'],['lineups','阵容与在场／离场']],state.mode)+
    select('sort','排序依据',visible,sort)+select('dir','顺序',[['desc','降序'],['asc','升序']],state.dir)+
    '<button class="btn">应用筛选</button></form>';
  if(!advanced||advanced.error)return wrap(controls+'<p>'+esc(advanced?.error??'正在读取进阶数据…')+'</p>');
  const note='<p class="sub" data-hint-anchor="analyticsScope">管理层统计 · '+advanced.coverage.tracked+' 场有回合记录 / '+advanced.coverage.games+
    ' 场 · '+advanced.coverage.skipped+' 场缺少有效球队归属。</p>';
  let content;
  if(mode==='teams'){
    const value=(r,k)=>r[k]??r.factors[k];
    const teams=Object.entries(advanced.teams).filter(([id])=>!state.team||id===state.team);
    const netFields=[...teamFields,['oppEfg','Opp eFG%'],['oppTov','Opp TOV%'],['oppOrb','Opp ORB%'],['oppFtr','Opp FTM/FGA %']];
    content=table(['球队','场次','有回合记录',...netFields.map(([,l])=>l)],sorted(teams,sort,state.dir,value).map(([id,r])=>
      row([esc(team(id)),r.gp,r.tracked,...teamFields.map(([k])=>n(value(r,k),1)),...['efg','tov','orb','ftr'].map(k=>n(r.opponentFactors[k],1))])));
  }else if(mode==='lineups'){
    const l=advanced.lineups;
    if(!state.team)content='<p>选择球队以查看阵容与在场／离场。</p>';
    else if(!l?.covered)content='<p>这些比赛没有逐回合阵容记录。</p>';
    else {
      const headers=['分钟','进攻回合','防守回合','ORTG','DRTG','Net'];
      const values=r=>[n(r.seconds/60,1),r.off,r.def,n(r.ortg,1),n(r.drtg,1),n(r.net,1)];
      content='<p class="sub">'+l.covered+' 场有回合记录。</p><p class="sub" data-hint="analyticsScope">在场与离场对照使用可确认名单的比赛。少量回合的效率波动较大。</p>'+
        btn('导出阵容时间段记录','exportStints')+
        table(['阵容',...headers],Object.entries(l.units).sort(([,a],[,b])=>b.seconds-a.seconds).map(([ids,r])=>
          row([ids.split(',').map(id=>name(w,id)).join(' / '),...values(r)])))+
        table(['球员',...headers,'离场净效率','在场／离场净效率差'],Object.entries(l.players).sort(([,a],[,b])=>b.on.seconds-a.on.seconds)
          .map(([id,r])=>row([labelPlayer(w,id),...values(r.on),n(r.off.net,1),n(r.onOff,1)])));
    }
  }else{
    const people=Object.entries(advanced.players).filter(([,r])=>!state.team||r.teams.includes(state.team));
    const value=(r,key)=>r[key];
    content='<p class="sub" data-hint="analyticsScope">场均正负值需要完整的在场记录，记录不全时显示 —。累计不足 10 分钟或估算进攻回合少于 20 时，暂不显示 BPM、OBPM、DBPM、VORP、WS 和 WS/48。PER 等指标为模拟估算。按球队筛选会包含曾为该队出场的球员，统计仍涵盖所选赛季和阶段的所有球队。</p>'+
      table(['球员','球队','场次','分钟',...leagueFields.map(([,l])=>l)],sorted(people,sort,state.dir,value).map(([id,r])=>
        row([labelPlayer(w,id),r.teams.map(t=>esc(team(t))).join(' / '),r.gp,n(r.minutes,1),...leagueFields.map(([k])=>n(r[k]))])));
  }
  return wrap(controls+note+content);
}

export const milestoneFields=[['pts','得分'],['reb','篮板'],['ast','助攻'],['stl','抢断'],['blk','盖帽'],['threes','三分命中'],['tov','失误']];
export const milestoneSorts=[['count','达成场次'],['rate','达成率'],['current','当前连续'],['longest','最长连续'],['appearances','出场']];
export function milestoneScope(w,query){
  const {sort,dir,playerSearch,...filters}=query;
  return {...filters,year:query.year==='current'?w.year??2003:query.year};
}
export function milestoneLeaders(w,query,data,{formId='milestoneForm',fixedPlayer=null,heading=fixedPlayer?'生涯纪录':'表现里程碑'}={}){
  const years=[...new Set([w.year??2003,...(w.history??[]).map(x=>x.year)])].sort((a,b)=>b-a);
  const clubs=w.statisticsTeams??Object.entries(w.teams).map(([id,t])=>[id,t.name]);
  const players=fixedPlayer?[]:Object.values(w.players).sort((a,b)=>a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
  const search=(query.playerSearch??'').toLowerCase();
  const playerOptions=players.map(p=>'<option value="'+esc(p.id)+'" '+(p.id===query.player?'selected':p.name.toLowerCase().includes(search)?'':'hidden')+'>'+esc(p.name)+'</option>').join('');
  const controls='<form id="'+formId+'"><div class="controls">'+
    select('year','统计范围',[['current','当前赛季'],['all','生涯'],...years.map(year=>[year,seasonLabel({year})])],query.year)+
    select('phase','阶段',[['regular','常规赛'],['playoffs','季后赛']],query.phase)+
    (fixedPlayer?'<input type="hidden" name="player" value="'+esc(fixedPlayer)+'">':
      select('team','球队',[['','所有球队'],...clubs.map(([id,name])=>[id,id+' · '+name])],query.team)+
      '<label>搜索球员<input type="search" name="playerSearch" value="'+esc(query.playerSearch)+'"></label>'+
      '<label>球员<select name="player"><option value="">所有球员</option>'+playerOptions+'</select></label>')+
    select('category','里程碑类别',[['double','两双'],['triple','三双'],['quadruple','四双'],['5x5','5×5'],['custom','仅按门槛']],query.category)+
    select('exact','两双／三双／四双计数方式',[['false','至少指定项数'],['true','恰好指定项数']],query.exact??'false')+'</div>'+
    '<p class="sub" data-hint>门槛可叠加。每个已填写的条件都必须满足。</p><div class="controls">'+milestoneFields.map(([key,label])=>
      '<label>'+label+' ≥<input type="number" min="0" step="1" name="'+key+'" '+(key==='pts'?'list="'+formId+'Scoring" ':'')+
      'value="'+esc(query[key])+'"></label>').join('')+
    '<datalist id="'+formId+'Scoring">'+Array.from({length:19},(_,i)=>'<option value="'+(10+5*i)+'"></option>').join('')+'</datalist>'+
    [['efg','有效命中率'],['ts','真实命中率']].map(([key,label])=>'<label>'+label+' % ≥<input type="number" min="0" step="any" name="'+key+'" value="'+esc(query[key])+'"></label>').join('')+
    '<label><input type="checkbox" name="zeroTurnovers" value="true" '+(query.zeroTurnovers==='true'?'checked':'')+'> 零失误</label></div><div class="controls">'+
    (fixedPlayer?'':select('sort','排序依据',milestoneSorts,query.sort)+select('dir','顺序',[['desc','降序'],['asc','升序']],query.dir))+
    '<button class="btn">应用筛选</button></div></form>';
  const ruleNote='<p class="sub" data-hint>两双、三双和四双按得分、篮板、助攻、抢断和盖帽判断。5×5 要求这五项均至少达到 5。门槛计数是累计的，例如 50 分也计入 40+。</p>';
  if(!data||data.error)return card(heading,controls+ruleNote+'<p role="status">'+esc(data?.error??'正在读取归档技术统计…')+'</p>');
  const {coverage}=data;
  const rows=sorted(data.rows.map(r=>[r.id,r]),query.sort,query.dir,(r,key)=>r[key]);
  const missing='<p class="sub">归档比赛 '+coverage.games+' · 缺少技术统计 '+coverage.missingGames+
    ' · 出场未核验 '+coverage.unknownAppearance+' · 球队未核验 '+coverage.unknownAffiliation+'</p>';
  const note='<p class="sub" data-hint>达成率按可判定的实际出场计算。DNP 不计入。连续场次按当前筛选范围计算，缺失数据会中断可核实的连续纪录。表演赛和附加赛不纳入此榜单。</p>';
  const results=rows.length?table(['球员','球队','出场','可判定出场','未核验','达成场次','达成率','当前连续','最长连续'],
    rows.map(([id,r])=>row([labelPlayer(w,id),r.teams.map(code=>esc(team(code))).join(' / ')||'—',r.appearances,r.eligible,
      r.appearances-r.eligible+r.uncertain,milestoneCount(r.count,id,milestoneScope(w,query)),
      r.rate==null?'—':(r.rate*100).toFixed(1)+'%',r.current??'—',r.longest??'—'])),'pinned-names'):
    '<p class="empty">此筛选范围内没有可用的归档出场记录。</p>';
  return card(heading,controls+ruleNote+missing+note+results);
}

export function milestoneGames(w,query,games){
  return '<h2>'+name(w,query.player)+' · 符合条件的比赛</h2>'+(games.length?
    '<p class="sub" data-hint>对手首发按归档开场位置配对。主要防守者按有明确对位记录的投篮和失误事件统计；资料缺失或并列时显示 —。</p>'+
    table(['赛季','日期','阶段','对手','主客场','终场比分（主／客）','结果','对手首发对位','主要防守者',...statColumns,'技术统计'],
      games.map(g=>row([seasonLabel(g),esc(g.date),g.phase==='playoffs'?'季后赛':'常规赛',esc(g.opponentName??team(g.opponent)??'—'),
        g.home==null?'—':g.home?'主场':'客场',g.score?esc(g.homeTeam+' '+g.score[0]+' – '+g.score[1]+' '+g.awayTeam):'—',esc(g.result??'—'),
        g.starter?name(w,g.starter)+' · '+esc(g.position):'—',g.primaryDefender?name(w,g.primaryDefender)+' ('+g.assignments+')':'—',
        ...statCells(g.line,false,{preserveMissing:true}),btn('比赛技术统计','milestoneBox',JSON.stringify({query,game:g.game}),'link')])),'pinned-names'):
      '<p class="empty">没有符合条件的比赛。</p>');
}
export function logs(data,{phase='competitive',year='all',split='all'}={}){
  const rows=data.rows.filter(r=>(year==='all'||+year===r.year)&&(phase==='competitive'?r.phase==='regular'||r.phase==='playoffs':r.phase===phase)&&
    ({home:r.home===true,away:r.home===false,starter:r.starter===true,bench:r.starter===false}[split]??true));
  const all=data.splits.all;
  const scoped=data.scoped;
  const labels=[['pts','得分'],['reb','篮板'],['ast','助攻'],['stl','抢断'],['blk','盖帽'],['tov','失误'],['minutes','分钟']];
  const filters='<form id="logsForm" class="controls">'+
    select('year','赛季',[['all','所有赛季'],...([...new Set(data.rows.map(x=>x.year))].sort((a,b)=>b-a)).map(x=>[x,x])],year)+
    select('phase','阶段',[['competitive','正式比赛'],['regular','常规赛'],['playoffs','季后赛'],['playIn','附加赛'],['exhibition','表演赛']],phase)+
    select('split','场景',[['all','所有场景'],['home','主场'],['away','客场'],['starter','首发'],['bench','替补']],split)+
    '<button class="btn">筛选日志</button></form>';
  const trend=table(['统计项','均值','中位数','样本标准差','最高值','近 5 场','近 10 场'],labels.map(([k,label])=>{
    const r=scoped.stats[k];return row([label,n(r.mean,1),n(r.median,1),n(r.sd,1),n(scoped.highs[k],1),n(scoped.last5[k],1),n(scoped.last10[k],1)]);
  }));
  const recent=rows.filter(r=>r.line).slice(-24);
  const chartLabels={pts:'得分',ast:'助攻',reb:'篮板',minutes:'出场分钟'};
  const charts=recent.length>=3?'<div class="twocol game-trends">'+labels.filter(([k])=>['pts','ast','reb','minutes'].includes(k)).map(([k,label])=>{
    const max=Math.max(1,...recent.map(r=>r.line[k]));
    const bars=recent.map(r=>'<span class="trend-bar" title="'+esc(r.date+' · '+chartLabels[k]+' '+n(r.line[k],1))+'" style="--height:'+Math.round(100*r.line[k]/max)+'%"></span>').join('');
    return '<figure><figcaption>'+chartLabels[k]+' · '+recent.length+' 场</figcaption><div class="trend-bars" aria-hidden="true">'+bars+'</div><small>'+recent[0].date+' – '+recent.at(-1).date+' · '+n(max,1)+'</small></figure>';
  }).join('')+'</div>':'';
  const badges='<p>正式比赛生涯 · '+all.gp+' 场出赛 · '+all.dnp+' 场有记录未出场</p>';
  const lines=table(['日期','阶段','球队','对手','结果','比分（主客）','实际位置与分钟','+/-',...statColumns],
    [...rows].reverse().map(r=>{
      const positions=r.positions?Object.entries(r.positions).map(([k,s])=>k+' '+n(s/60,1)).join(' / '):'—';
      return row([r.date,({regular:'常规赛',playoffs:'季后赛',playIn:'附加赛',exhibition:'表演赛'}[r.phase]??r.phase),esc(team(r.team)??'—'),esc(team(r.opponent)??'—'),r.result??'—',r.score.join('–'),positions,r.plusMinus??'—',
        ...(r.line?statCells(r.line):['DNP',...statColumns.slice(1).map(()=> '—')])]);
    }));
  return '<h2>'+esc(data.name)+' · 球员比赛日志</h2>'+filters+badges+
    '<p class="sub" data-hint>趋势按当前筛选计算。实际位置、出场分钟与正负值依赖阵容时间段记录。未能核验的缺席不计入，表演赛单独标记。</p>'+
    charts+trend+lines;
}
// Drafts belong to one report revision. Only submitted votes affect the rankings.
const drafts=new WeakMap();
function ballotDraft(data){
  if(!drafts.has(data)){
    const picks=data.eligible.filter(p=>data.ballot?.[p.conf]?.includes(p.id)).map(p=>p.id);
    drafts.set(data,{conf:'E',team:'',slot:'',sort:'votes',dir:-1,page:0,picks});
  }
  return drafts.get(data);
}
export function changeBallot(w,data,field,value){
  const d=ballotDraft(data);
  if(field==='conf'){d.conf=value;d.team='';d.slot='';}
  if(field==='team'||field==='slot')d[field]=value;
  if(field==='sort'){d.dir=d.sort===value?-d.dir:value==='team'?1:-1;d.sort=value;}
  if(field==='pick'){
    if(d.picks.includes(value))d.picks=d.picks.filter(id=>id!==value);
    else d.picks.push(value);
  }else d.page=field==='page'?Number(value):0;
  return starBallot(w,data);
}
export function starBallot(w,data){
  if(!data.eligible.length)return '';
  const d=ballotDraft(data),en=isEnglish(),t=(zh,english)=>en?english:zh;
  const names={guard:t('后卫','G'),forward:t('前锋','F'),center:t('中锋','C'),front:t('前场','Frontcourt')};
  const quota=Object.entries(data.calendar.frontcourt?{guard:2,front:3}:{guard:2,forward:2,center:1});
  const picked=data.eligible.filter(p=>d.picks.includes(p.id));
  const count=(conf,slot)=>picked.filter(p=>p.conf===conf&&(!slot||p.slot===slot)).length;
  const full=p=>count(p.conf,p.slot)>=Object.fromEntries(quota)[p.slot];
  const valid=['E','W'].every(c=>quota.every(([s,n])=>count(c,s)===n));
  const pool=data.eligible.filter(p=>p.conf===d.conf),size=8;
  const teams=[...new Set(pool.map(p=>p.team))].sort();
  const rows=pool.filter(p=>(!d.team||p.team===d.team)&&(!d.slot||p.slot===d.slot)).sort((a,b)=>
    d.dir*(d.sort==='team'?a.team.localeCompare(b.team):a[d.sort]-b[d.sort])||b.votes-a.votes||a.id.localeCompare(b.id));
  const pages=Math.max(1,Math.ceil(rows.length/size));
  d.page=Math.min(Math.max(0,d.page),pages-1);
  const button=(key,v,label,on=false,disabled=false)=>'<button type="button" class="'+(on?'btn':'alt')+'" data-ballot="'+key+'" data-value="'+esc(v)+'" '+
    (disabled?'disabled ':'')+(['conf','pick'].includes(key)?'aria-pressed="'+on+'"':'')+'>'+label+'</button>';
  const tabs=['E','W'].map(c=>button('conf',c,(c==='E'?t('东部','East'):t('西部','West'))+' · '+count(c)+'/5',c===d.conf)).join('');
  const filter=(key,label,items)=>'<select aria-label="'+label+'" data-ballot="'+key+'">'+opt([['',label],...items],d[key])+'</select>';
  const heading=(key,label)=>'<th aria-sort="'+(key!==d.sort?'none':d.dir>0?'ascending':'descending')+'">'+
    button('sort',key,label+(key!==d.sort?' ↕':d.dir>0?' ↑':' ↓'))+'</th>';
  const lineup=quota.map(([slot,limit])=>'<div><b>'+names[slot]+' '+count(d.conf,slot)+'/'+limit+'</b>'+
    picked.filter(p=>p.conf===d.conf&&p.slot===slot).map(p=>button('pick',p.id,esc(w.players[p.id].name)+' ×',true)).join('')+'</div>').join('');
  const body=rows.slice(d.page*size,(d.page+1)*size).map(p=>{
    const selected=d.picks.includes(p.id),blocked=!selected&&full(p);
    return '<tr class="'+(selected?'on':'')+'" data-candidate="'+esc(p.id)+'"><td>'+esc(w.players[p.id].name)+'</td><td>'+esc(p.pos)+'</td><td>'+esc(p.team)+'</td><td>'+
      n(p.ppg,1)+'</td><td><strong>'+p.votes.toLocaleString('en-US')+'</strong>'+(p.loyalVotes!=null?' <small data-raw>'+t('累计人气 ','Following ')+p.loyalVotes.toLocaleString('en-US')+'</small>':'')+(p.localPct!=null?' <small data-raw>'+t('本地 ','Local ')+(p.localPct>0?'+':'')+p.localPct.toFixed(1)+'%</small>':'')+'</td><td>'+
      button('pick',p.id,selected?t('撤选','Remove'):blocked?t('已满','Full'):t('选入','Pick'),selected,blocked)+'</td></tr>';
  }).join('');
  return '<form id="starBallot"><div class="controls">'+tabs+filter('team',t('全部球队','All teams'),teams.map(c=>[c,en?c:c+' · '+team(c)]))+
    filter('slot',t('全部位置','All positions'),quota.map(([s])=>[s,names[s]]))+'</div>'+
    '<div class="star-slots">'+lineup+'</div><div class="star-scroll"><table><thead><tr><th>'+t('球员','Player')+'</th><th>'+t('位置','Pos')+'</th>'+
    heading('team',t('球队','Team'))+heading('ppg',t('场均得分','PPG'))+heading('votes',t('当前票数','Fan votes'))+'<th>'+t('选票','Ballot')+'</th></tr></thead><tbody>'+
    (body||'<tr><td colspan="6">'+t('没有符合条件的球员','No eligible players')+'</td></tr>')+'</tbody></table></div>'+
    picked.map(p=>'<input type="hidden" name="'+p.conf+'" value="'+esc(p.id)+'">').join('')+
    '<div class="controls">'+button('page',d.page-1,t('上一页','Previous'),false,!d.page)+'<span aria-live="polite">'+(d.page+1)+' / '+pages+' · '+rows.length+t(' 人',' players')+'</span>'+
    button('page',d.page+1,t('下一页','Next'),false,d.page+1>=pages)+'<button class="btn" type="submit" '+(valid?'':'disabled')+'>'+
    t('提交全明星选票','Submit ballot')+' · '+picked.length+'/10</button></div><small>'+
    t('按位置选满东西部各五人。当前票数随赛季表现变化，提交后才计入你的选票。','Select five starters per conference. Fan votes track season performance. Only submitted ballots count.')+'</small></form>';
}

export function ecosystem(w,data,edition=null){
  if(!data||data.error)return card('联盟生态','<p>'+esc(data?.error??'正在读取联盟报告…')+'</p>');
  const cols=['球员','球队','场次','竞逐评分'];
  const titles={mvp:'最有价值球员竞逐',defense:'最佳防守球员竞逐',rookies:'最佳新秀竞逐',sixth:'最佳第六人竞逐',mip:'最快进步球员竞逐',fmvp:'总决赛最有价值球员竞逐',allNBA:'最佳阵容观察',allDefense:'最佳防守阵容观察'};
  const races=Object.entries(data.races).map(([key,rows])=>{
    const sixth=key==='sixth'&&rows.some(x=>Number.isInteger(x.reserves));
    const progress=key==='mip'&&rows.some(x=>x.change69);
    const delta=x=>x==null?'—':(x>0?'+':'')+n(x,1);
    const help=progress?'<span data-hint>'+(isEnglish()?
      '64% change in per-game production and 36% change per 36 minutes. Both include efficiency, playmaking, rebounding and defense. Limited samples carry less weight. Overall rating changes do not count.':
      '场均综合贡献变化占 64%，每 36 分钟贡献变化占 36%。计入得分和效率、组织、篮板及防守，样本少时降低权重。总评涨幅不计分。')+'</span>':'';
    const headers=progress?[...cols.slice(0,3),isEnglish()?'Δ MPG / PPG':'场均变化 · 分钟 / 得分',cols[3]]:sixth?[cols[0],cols[1],isEnglish()?'GP · GS / Bench':'场次 · 首发 / 替补',
      isEnglish()?'Bench MPG / PPG':'替补分钟 / 得分',cols[3]]:cols;
    const displayHeaders=key==='mvp'||key==='allNBA'?[...headers.slice(0,-1),key==='mvp'?(isEnglish()?'MVP score':'MVP 评选分'):(isEnglish()?'All-NBA score':'阵容分')]:headers;
    const published=w.awardCalendar?.published?.[key]?.length;
    const detail=published&&['mvp','fmvp'].includes(key)&&(key==='fmvp'||w.awardCalendar.model>=12)?btn(isEnglish()?'Ballot details':'评选明细',key==='fmvp'?'finalsBallot64':'mvpBreakdown57',w.year,'name'):'';
    return card(detail?(key==='mvp'?'MVP':'FMVP')+(isEnglish()?' · Final':' · 最终排名'):titles[key],detail+help+(rows.length?table(displayHeaders,rows.map(p=>row([labelPlayer(w,p.id),esc(team(p.team)),
      ...(progress?[p.gp,delta(p.change69?.minutes)+' / '+delta(p.change69?.points)]:sixth?[p.gp+' · '+p.starts+' / '+p.reserves,n(p.benchMPG,1)+' / '+n(p.benchPPG,1)+
        (p.benchSample<p.reserves?' ('+p.benchSample+' GP)':'')]:[p.gp]),n(p.score,key==='mvp'||key==='fmvp'||key==='allNBA'?2:1)]))):'<p class="sub">比赛样本不足</p>'));
  }).join('');
  const weekly=card('周最佳',table(['周次','分区','球员','场次','PTS','AST','REB'],data.weekly.flatMap(week=>week.winners.map(p=>
    row([week.from,p.conf,labelPlayer(w,p.id),p.gp,p.pts,p.ast,p.reb])))));
  const midpoint=Math.ceil(data.power.length/2);
  const power='<div class="twocol">'+[0,midpoint].filter((start,i)=>!i||start>0&&start<data.power.length).map(start=>
    card('实力榜 · '+(start+1)+'–'+Math.min(start+midpoint,data.power.length),table(['排名','球队','W','L','净胜分','近期胜率'],data.power.slice(start,start+midpoint).map((x,i)=>
      row([start+i+1,esc(team(x.id)),x.w,x.l,n(x.margin,1),x.form==null?'—':n(x.form*100,1)+'%']))))).join('')+'</div>';
  const language=isEnglish()?'en':'zh';
  const voices={results:['赛果编辑','Results desk'],scout:['球探专栏','Scouting column'],awards:['奖项记者','Awards desk'],
    market:['交易记者','Market desk'],availability:['伤停更新','Availability desk'],rivalry:['对位观察','Rivalry watch'],archive:['档案室','Archive desk']};
  const stories=data.stories??[];
  const article=s=>'<article class="news-story"><small>'+esc(s.date)+' · '+esc(voices[s.voice]?.[language==='en'?1:0]??'')+'</small>'+
    '<h3 data-raw>'+esc(s.title[language])+'</h3><p data-raw>'+esc(s.body[language])+'</p>'+
    (s.player?btn('查看球员','player',s.player,'link'):s.series!=null?btn('查看系列赛','seriesReview',w.year+':'+s.series,'link'):
      s.kind==='trade'?btn('交易中心','nav','trade','link'):'')+'</article>';
  const ordered=edition?[...edition.keys.flatMap(id=>stories.filter(s=>s.id===id)),...stories.filter(s=>!edition.keys.includes(s.id))]:stories;
  const media=card('联盟新闻',(edition?.generated?'<p class="sub">模型编排 · 报道来自模拟记录</p>':'')+
    (ordered.length?'<div class="edition31">'+ordered.slice(0,3).map(article).join('')+'</div>'+(ordered.length>3?'<details><summary>'+(isEnglish()?'More headlines':'更多报道')+' · '+(ordered.length-3)+'</summary>'+ordered.slice(3).map(article).join('')+'</details>':''):'<p class="sub">暂无已记录的联盟新闻。</p>'),
    ordered.length?btn('模型编排简报','mediaEdition','','link'):'');
  const c=data.calendar;
  const events=data.allStars.slice().reverse().map(a=>'<details><summary>'+a.date+(a.score?' · 东部 '+a.score[0]+' / 西部 '+a.score[1]:'')+
    '</summary>'+(a.teams?['E','W'].map(conf=>'<p><strong>'+conf+'</strong> · '+a.teams[conf].starters.map(id=>name(w,id)).join(', ')+' · 替补 '+a.teams[conf].reserves.map(id=>name(w,id)).join(', ')+'</p>'+
        (a.teams[conf].replacements??[]).map(x=>'<p class="sub" data-raw>'+name(w,x.out)+(isEnglish()?' · selected, unavailable':' · 入选未出赛')+
          (x.starter?'　'+name(w,x.starter)+(isEnglish()?' · promoted to starter':' · 递补首发'):'')+
          (x.in?'　'+name(w,x.in)+(isEnglish()?' · replacement':' · 递补入选'):'')+'</p>').join('')).join(''):'')+
    (a.unavailable?'<p>'+esc(a.unavailable)+'</p>':'')+(a.mvp?'<p>MVP · '+name(w,a.mvp)+'</p>':'')+
    (a.score?starArchive(a.year,a.replay):'')+'</details>').join('');
  const ballot=starBallot(w,data);
  const pane=(id,cn,en,html)=>html?'<div data-plan="'+id+'" data-tab-zh="'+cn+'" data-tab-en="'+en+'">'+html+'</div>':'';
  const dates=c?'比赛日期 '+c.game+' · 投票日期 '+c.voteOpen+' 至 '+c.voteClose:'当前引擎没有全明星记录。';
  // Keep the ballot and its own page controls on the same sheet. Older
  // exhibitions can grow without bound and must not split the ballot.
  const star=ballot?'<div class="star-vote42" data-local39>'+card('全明星赛日程',starEntry(w)+ballot,'<small>'+dates+'</small>')+'</div>':
    card('全明星赛日程',starEntry(w)+'<p>'+dates+'</p>'+events);
  const archive=ballot&&events?pane('starArchive','历届全明星','All-Star history',card(isEnglish()?'All-Star history':'历届全明星',events)):'';
  return pane('stars','全明星','All-Star',star)+archive+pane('press','联盟新闻','Headlines',media)+pane('power','实力榜','Power rankings',power)+
    pane('races','奖项竞争','Award races','<div class="twocol">'+races+'</div>')+pane('weekly','周最佳','Players of the Week',weekly);
}
