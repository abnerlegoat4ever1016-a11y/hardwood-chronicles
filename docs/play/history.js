import {btn,esc,player} from './views.js?v=0.9.18.87';
import {ageText} from './age41.js?v=0.9.18.87';
import {coachLabel59} from './coach-honor59.js?v=0.9.18.87';

const phases={regular:['Regular season','常规赛'],playoffs:['Playoffs','季后赛'],playIn:['Play-in','附加赛']};
const honors={mvp:['MVP','最有价值球员'],fmvp:['Finals MVP','总决赛 MVP'],dpoy:['DPOY','最佳防守球员'],roy:['ROY','最佳新秀'],mip:['Most Improved','进步最快球员'],sixth:['Sixth Man','最佳第六人'],coach:['Coach of the Year','年度最佳教练'],allNBA:['All-NBA','最佳阵容'],allDefense:['All-Defensive','最佳防守阵容'],allRookie:['All-Rookie','最佳新秀阵容'],allStar:['All-Star','全明星'],allStarMvp:['All-Star MVP','全明星 MVP'],champion:['Championships','总冠军']};
const stats={pts:['PTS','得分'],reb:['REB','篮板'],orb:['OREB','前场篮板'],drb:['DREB','后场篮板'],ast:['AST','助攻'],stl:['STL','抢断'],blk:['BLK','盖帽'],tov:['TOV','失误'],pf:['PF','犯规'],fgm:['FGM','投篮命中'],fga:['FGA','投篮出手'],threes:['3PM','三分命中'],threeAtt:['3PA','三分出手'],ftm:['FTM','罚球命中'],fta:['FTA','罚球出手'],sec:['MIN','分钟'],fg:['FG%','投篮%'],threePct:['3P%','三分%'],ft:['FT%','罚球%'],ts:['TS%','真实命中率'],dd:['Double-doubles','两双'],td:['Triple-doubles','三双'],qd:['Quadruple-doubles','四双'],five:['5×5','5×5'],gp:['Games played','出场']};
const percent=new Set(['fg','threePct','ft','ts']);
const formats=new Map();
const fmt=(n,d=0)=>{
  if(!Number.isFinite(n))return '—';
  if(!formats.has(d))formats.set(d,new Intl.NumberFormat(undefined,{maximumFractionDigits:d,minimumFractionDigits:d}));
  return formats.get(d).format(n);
};
const indexed=new WeakMap();
function names(players){
  if(!indexed.has(players)){
    const rows=Object.values(players),counts=new Map();
    for(const p of rows){const k=p.name.toLowerCase();counts.set(k,(counts.get(k)??0)+1);}
    indexed.set(players,rows.map(p=>({id:p.id,value:counts.get(p.name.toLowerCase())>1?p.name+' ('+p.id+')':p.name,key:p.name.toLowerCase()})));
  }
  return indexed.get(players);
}
export function suggestions(players,term){
  const q=term.trim().toLowerCase();
  if(!q)return [];
  return names(players).filter(p=>p.key.includes(q)||p.value.toLowerCase()===q).sort((a,b)=>Number(b.key.startsWith(q))-Number(a.key.startsWith(q))).slice(0,20);
}
export function resolvePerson(players,label){
  return names(players).find(p=>p.value.toLowerCase()===label.toLowerCase())?.id;
}
const statValue=(key,value)=>percent.has(key)?Number.isFinite(value)?fmt(value*100,1)+'%':'—':key==='sec'?fmt(value==null?null:value/60,1):fmt(value);
// Compare numbers, never locale-formatted strings. A tie at the precision
// visible on the page should not look like a win for either player.
const perGame=value=>fmt(value,1);
const shootingPct=value=>statValue('fg',value);
function rivalryValue(value,other,format,lowerWins=false,display=format(value)){
  if(!Number.isFinite(value)||!Number.isFinite(other)||format(value)===format(other))return display;
  const leads=lowerWins?value<other:value>other;
  return leads?'<span class="rivalry-lead52">'+display+'</span>':display;
}
const edition=y=>y==null?'—':y+'–'+String(y+1).slice(-2);
const table=(headers,rows)=>'<div class="table-wrap"><table><thead><tr>'+headers.map(s=>'<th scope="col">'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(s=>'<td>'+s+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';

export function historyPage(w,id,tab,q,result,english,careerEnabled=false){
  const tr=(en,zh)=>english?en:zh;
  const label=pair=>pair?.[english?0:1]??'—';
  const title={drafts:tr('Draft classes','历届选秀名单'),season:tr('Season awards','赛季奖项'),games:tr('Game archive','比赛档案'),rivalry:tr('Head to head','球员交锋'),records:tr('Historical records','历史纪录')};
  if(careerEnabled)title.career=tr('Career archives','球员生涯档案');
  const seasons=[...new Set([w.year??2003,...(w.history??[]).map(s=>s.year)])].sort((a,b)=>b-a).map(y=>[y,edition(y)]);
  const historicalTeams=Object.fromEntries([...Object.values(w.teams),...(w.history??[]).flatMap(s=>Object.values(s.teams??{}))].map(t=>[t.id,t.name]));
  const teams=Object.entries(historicalTeams).map(([code,name])=>[code,`${code} · ${name}`]).sort();
  const person=pid=>w.players[pid]?player(w.players[pid]):w.names79?.[pid]?btn(w.names79[pid],'directoryPlayer',pid,'name'):esc(pid??'—');
  const careerLink=pid=>w.players[pid]?btn(w.players[pid].name,'careerArchive',pid,'name'):esc(pid??'—');
  const team=(code,year)=>{
    const archived=Object.values((w.history??[]).find(s=>s.year===year)?.teams??{}).find(t=>t.id===code);
    return code?btn(archived?.name??historicalTeams[code]??code,'historyTeam',code+'/'+(year??''),'name'):'—';
  };
  const all=tr('All','全部'),none=tr('No matching archive records.','没有符合条件的档案。');
  const personValue=p=>names(w.players).find(x=>x.id===p.id)?.value??p.name;
  const select=(key,name,options)=>'<label>'+esc(name)+' <select name="'+key+'">'+options.map(([value,text])=>'<option value="'+esc(value)+'"'+(String(value)===String(q[key]??'')?' selected':'')+'>'+esc(text)+'</option>').join('')+'</select></label>';
  const input=(key,name,type,list='')=>'<label>'+esc(name)+' <input type="'+type+'" name="'+key+'" value="'+esc(w.players[q[key]]?personValue(w.players[q[key]]):q[key]??'')+'" '+list+'></label>';
  const playerInput=(key,name)=>input(key,name,'search','list="archivePlayers" autocomplete="off"');
  const playerList=['season','drafts'].includes(tab)?'':'<datalist id="archivePlayers"></datalist>';
  const teamSelect=(key,name)=>select(key,name,[['',all],...teams]);
  const yearSelect=select('year',tr('Season','赛季'),tab==='season'?seasons:[['',all],...seasons]);
  const phaseSelect=select('phase',tr('Competition','赛事'),[...(tab==='records'?[]:[['',all]]),...Object.entries(phases).filter(([key])=>key!=='playIn'||tab==='games').map(([key,n])=>[key,label(n)])]);
  const order=select('order',tr('Order','排序'),[['desc',tr('Descending','降序')],['asc',tr('Ascending','升序')]]);
  const recordMetric=select('metric',tr('Statistic','统计项'),Object.entries({...stats,...honors}).map(([key,n])=>[key,label(n)]));
  const filters={drafts:select('year',tr('Draft year','选秀年份'),[['',tr('Latest','最近一届')],...seasons.map(([y])=>[y,y])]),season:yearSelect,games:yearSelect+phaseSelect+input('from',tr('From','起始'),'date')+input('to',tr('Through','结束'),'date')+
    teamSelect('team',tr('Team','球队'))+teamSelect('opponent',tr('Opponent','对手'))+playerInput('player',tr('Player','球员'))+
    select('site',tr('Venue','场地'),[['',all],['home',tr('Home','主场')],['away',tr('Away','客场')]])+
    select('result',tr('Result','赛果'),[['',all],['win',tr('Win','胜')],['loss',tr('Loss','负')]])+
    select('round',tr('Playoff round','季后赛轮次'),[['',all],...[1,2,3,4].map(i=>[i,i])])+
    select('sort',tr('Sort by','排序依据'),[['date',tr('Date','日期')],['points',tr('Combined score','总分')],['margin',tr('Margin','分差')]])+order,
    rivalry:playerInput('player',tr('First player','第一位球员'))+playerInput('rival',tr('Opponent','对手球员'))+yearSelect+phaseSelect,
    career:playerInput('player',tr('Player name','球员姓名')),
    records:select('scope',tr('Scope','范围'),[['game',tr('Single game','单场')],['season',tr('Single season','单季')],['career',tr('Career','生涯')]])+
      phaseSelect+yearSelect+teamSelect('team',tr('Team','球队'))+playerInput('player',tr('Player','球员'))+recordMetric+order};
  const pager=r=>'<div class="controls">'+(r.page>1?btn(tr('Previous','上一页'),'historyPage',r.page-1):'')+
    esc(fmt(r.total)+' · '+r.page+'/'+Math.max(1,Math.ceil(r.total/r.limit)))+(r.page*r.limit<r.total?btn(tr('Next','下一页'),'historyPage',r.page+1):'')+'</div>';
  const series=rows=>rows?.length?table([tr('Season','赛季'),tr('Round','轮次'),tr('Series','系列赛'),tr('Wins','胜场')],rows.map(s=>{
    const year=s.year??result.year;
    return [edition(year),fmt(s.round),s.teams.map(t=>team(t,year)).join(' / '),s.wins.map(n=>fmt(n)).join('–')];
  })):'<p>'+esc(none)+'</p>';
  const awards=season=>{
    const status={pending:tr('Pending','待公布'),missing:tr('Missing historical record','缺少历史记录'),unavailable:tr('Unavailable for this season','该赛季无可用数据'),'no selection':tr('No selection','无入选者')};
    const cal=(w.history?.find(h=>h.year===season.year)??w).awardCalendar;
    const winner=(row,year,key)=>key==='coach'?[esc(coachLabel59(w,year,row,english)),
      team(row.team??row.id,year),Number.isFinite(row.score)?fmt(row.score,2):''].filter(Boolean).join(' · '):
      typeof row==='string'?person(row):[w.players[row.id]||w.names79?.[row.id]?person(row.id):team(row.team??row.id,year),
      row.team&&w.players[row.id]?team(row.team,year):'',Number.isFinite(row.score)?(key==='allNBA'?tr('All-NBA score ','阵容分 '):key==='mvp'?tr('MVP final ','MVP 最终分 '):'')+fmt(row.score,2):''].filter(Boolean).join(' · ');
    return table([tr('Award','奖项'),tr('Selections and award scores','入选者与各奖项评分'),tr('Announced','公布日期')],season.awards.map(a=>{
      const value=a.status!=='recorded'?esc(status[a.status]):a.key==='allStar'&&!season.history79?Object.entries(a.value).map(([conf,t])=>
        '<div><strong>'+esc(conf)+'</strong> '+tr('Starters','首发')+' '+t.starters.map(person).join(', ')+' · '+tr('Reserves','替补')+' '+t.reserves.map(person).join(', ')+'</div>').join(''):
        Array.isArray(a.value)?a.value.map((row,i)=>Array.isArray(row)?'<div>'+fmt(i+1)+' · '+row.map(p=>winner(p,season.year,a.key)).join(' / ')+'</div>':winner(row,season.year,a.key)).join(' '):winner(a.value,season.year,a.key);
      const group=a.status==='recorded'&&(a.key==='allStar'||Array.isArray(a.value)&&Array.isArray(a.value[0]));
      const content=group?'<details><summary>'+tr('View selections','查看入选名单')+'</summary>'+value+'</details>':value;
      const link=season.history79?'':a.key==='fmvp'&&a.status==='recorded'&&a.value?.length?' '+btn(tr('Finals MVP breakdown','FMVP 评选明细'),'finalsBallot64',season.year,'name'):a.key==='allNBA'&&a.status==='recorded'&&a.value?.length?
        ' '+btn(tr('All-NBA ballot','最佳阵容评选明细'),'allNBA65',season.year,'name'):a.key==='allDefense'&&a.status==='recorded'&&cal?.published?.allDefense?.length?
        ' '+btn(tr('All-Defense ballot','防阵评选明细'),'defense62',season.year,'name'):a.key==='mvp'&&a.status==='recorded'&&cal?.model>=12?' '+btn(tr('Ballot details','评选明细'),'mvpBreakdown57',season.year,'name'):'';
      return [esc(label(honors[a.key])),content+link,esc(a.date??(a.status==='pending'?a.scheduled:null)??'—')];
    }));
  };
  // The archive indexes shots by shooter, even when the two players swap sides.
  const defended=(g,i)=>{
    const attempts=g.matchups?.[i];
    if(attempts==null)return '—';
    if(!attempts)return tr('No attempts','无出手');
    const ratio=j=>g.matchups[j]>0&&Number.isFinite(g.matchupMakes?.[j])?g.matchupMakes[j]/g.matchups[j]:null;
    return rivalryValue(ratio(i),ratio(1-i),shootingPct,false,(g.matchupMakes?.[i]??'—')+' / '+attempts);
  };
  const pairLabel=i=>{
    const a=i?q.rival:q.player,b=i?q.player:q.rival;
    return (w.players[a]?.name??a)+tr(' guarded by ',' 出手 · ')+(w.players[b]?.name??b)+tr('',' 防守');
  };
  const games=(r,head=false)=>{
    const rows=r.rows.map(g=>[edition(g.year),esc(g.date),esc(label(phases[g.phase]))+(g.round?' · '+fmt(g.round):''),team(g.away,g.year),team(g.home,g.year),
      String(g.game).startsWith('H')?esc(g.ascore+'–'+g.hscore):btn(g.ascore+'–'+g.hscore,'box',g.game,'name'),...(head?[g.overlap==null?'—':fmt(g.overlap/60,1),defended(g,0),defended(g,1)]:[])]);
    return (rows.length?table([tr('Season','赛季'),tr('Date','日期'),tr('Phase','赛事'),tr('Away','客场'),tr('Home','主场'),tr('Score and box score','比分与技术统计'),
      ...(head?[tr('Shared court MIN','同场分钟'),w.players[q.player]?.name??q.player,w.players[q.rival]?.name??q.rival]:[])],rows):'<p>'+esc(none)+'</p>')+pager(r);
  };
  const rivalry=r=>{
    const played=Object.keys(r.byPhase).filter(k=>r.byPhase[k]?.gp);
    const splits=[...(played.length>1?[['',r.totals]]:[]),...played.map(k=>[k,r.byPhase[k]])];
    if(!splits.length)return '<p>'+none+'</p>';
    const direct=r.direct;
    const guarded=direct?.games?'<div class="direct39" data-raw>'+[0,1].map(i=>{
      const total=direct.attempts[i];
      const pct=j=>direct.attempts[j]>0?direct.fg[j]:null;
      return '<div><span>'+esc(pairLabel(i))+'</span><strong>'+rivalryValue(pct(i),pct(1-i),shootingPct)+'</strong><small>'+
        (total?direct.makes[i]+' / '+total:tr('No attempts','无出手'))+'</small></div>';
    }).join('')+'</div>':'<p class="empty">'+tr('No defensive matchup data on record.','暂无直接对位记录。')+'</p>';
    const lines=splits.flatMap(([key,group])=>['a','b'].map((side,i)=>{
      const line=group[side],other=group[i?'a':'b'];
      const wins=i?group.losses:group.wins,losses=i?group.wins:group.losses;
      const rate=n=>group.gp>0&&Number.isFinite(n)?n/group.gp:null;
      return [esc(key?label(phases[key]):all),person(i?q.rival:q.player),fmt(group.gp),
        rivalryValue(wins,losses,fmt),rivalryValue(losses,wins,fmt,true),rivalryValue(rate(wins),rate(losses),shootingPct),
        ...['pts','reb','ast','stl','blk','tov'].map(k=>rivalryValue(line?.average?.[k],other?.average?.[k],perGame,k==='tov')),
        statValue('sec',line?.average?.sec),
        ...['fg','threePct','ft','ts'].map(k=>rivalryValue(line?.[k],other?.[k],shootingPct))];
    }));
    return '<p class="sub" data-hint="rivalry52">'+tr('Red marks the better result in each split. Fewer losses and turnovers are better. Minutes, ties and missing stats stay neutral. Matchups show the shooter’s makes / attempts, with the higher FG% in red.','各组内红色表示占优。负场和场均失误越少越好。分钟、持平及缺少数据的项目不标红。直接对位按出手人列出命中数 / 出手数，命中率更高的一方标红。')+'</p>'+
      table([tr('Phase','赛事'),tr('Player','球员'),'GP','W','L','W%',...['pts','reb','ast','stl','blk','tov','sec','fg','threePct','ft','ts'].map(k=>label(stats[k]))],lines)+
      '<h3>'+tr('Head-to-head FG%','直接对位下的总命中率')+' <small>'+tr('Games tracked','有记录场次')+' '+(direct?.games??0)+' / '+r.total+'</small></h3>'+guarded+
      (r.series.length?'<h3>'+tr('Playoff series','季后赛系列赛')+'</h3>'+series(r.series):'')+'<h3>'+tr('Qualifying games · Head-to-head FGM / FGA','交锋比赛 · 直接对位命中数 / 出手数')+'</h3>'+games(r,true);
  };
  const records=r=>{
    const metric=q.metric,award=Object.hasOwn(honors,metric);
    if(metric==='coach')return (r.rows.length?
      table([tr('Head coach','主教练'),tr('Season and team','获奖赛季与球队'),tr('Awards','获奖次数')],r.rows.map(row=>[
        esc(row.coachName||tr('Name not recorded','姓名未存档')),
        (row.seasons??[row]).map(s=>edition(s.year)+' · '+team(s.team,s.year)).join('<br>'),fmt(row.value)
      ])):'<p>'+esc(none)+'</p>')+pager(r);
    return (award?'<p>'+tr('Season honors are independent of the competition filter.','赛季荣誉独立于赛事筛选。')+'</p>':'')+
      (r.rows.length?table([tr('Player or team','球员或球队'),tr('Season','赛季'),tr('Team','球队'),tr('Date','日期'),label(stats[metric]??honors[metric]),'GP'],r.rows.map(row=>[
        person(row.id),edition(row.year),team(row.team,row.year),row.game?btn(row.date,'box',row.game,'name'):esc(row.date??'—'),statValue(metric,row.value),fmt(row.gp)])):'<p>'+esc(none)+'</p>')+pager(r);
  };
  const careerPreview=()=>{
    if(tab!=='career'||!w.players[q.player])return '';
    const sources=new Map((w.history??[]).map(season=>[season.year,season]));
    const current=w.year??2003;
    if(w.phase!=='leagueVote'&&!sources.has(current))sources.set(current,w);
    const rows=[];
    for(const [year,season] of [...sources].sort(([a],[b])=>b-a)){
      if(!Number.isInteger(year))continue;
      for(const [key,phase] of [['season','regular'],['post','playoffs']]){
        const line=season[key]?.[q.player];
        if(!Number.isInteger(line?.gp)||line.gp<=0)continue;
        const per=value=>Number.isFinite(value)?fmt(value/line.gp,1):'—';
        const reb=line.reb??line.trb??(Number.isFinite(line.orb)&&Number.isFinite(line.drb)?line.orb+line.drb:null);
        const awards=(w.career?.accolades?.[q.player]??[]).filter(a=>a.year===year&&Object.hasOwn(honors,a.award));
        rows.push([edition(year),esc(label(phases[phase])),fmt(line.gp),per(line.pts),per(reb),per(line.ast),
          phase==='regular'?awards.map(a=>esc(label(honors[a.award]))).join(' · ')||'—':'—']);
      }
      if(rows.length>=4)break;
    }
    if(!rows.length)return '';
    return '<div data-career-preview="true"><h3>'+person(q.player)+' · '+tr('Recent season averages','近期赛季场均')+'</h3>'+
      table([tr('Season','赛季'),tr('Phase','赛事'),'GP','PTS','REB','AST',tr('Season honors','赛季荣誉')],rows)+'</div>';
  };
  const career=r=>{
    if(!r.person)return '<h3>'+tr('Recently retired','近期退役')+'</h3><p>'+tr('Archived retirements','已归档退役人数')+' '+fmt(r.total)+'</p>'+
      table([tr('Player','球员'),tr('Retirement year','退役年份'),tr('Age','年龄')],r.recent.map(p=>{
        const retired=w.players[p.id];
        const display=retired?.status==='retired'&&(retired.ageSource||retired.ageRange)?retired:p;
        return [careerLink(p.id),esc(p.year),esc(ageText(display,english))];
      }));
    const statKeys=['gp','sec','pts','reb','orb','drb','ast','stl','blk','tov','pf','fg','threePct','ft','ts'];
    const averages=(s,k)=>k==='gp'||percent.has(k)?statValue(k,s[k]):k==='sec'?statValue(k,s.average?.sec):fmt(s.average?.[k],1);
    const counts=(s,k)=>statValue(k,s[k]);
    const labels=statKeys.map(k=>label(stats[k]));
    const plan=r.plan;
    const status=r.retirement?tr('Retired','已退役')+' · '+esc(r.retirement.date??r.retirement.year):plan?.status==='announced'?
      (plan.farewell?tr('Farewell season announced','已宣布告别赛季'):tr('Retirement announced','已宣布退役'))+' · '+edition(plan.endSeason):
      plan?.status==='considering'?tr('Considering retirement','正在考虑退役'):tr('Career in progress','生涯仍在继续');
    const history=table([tr('Season','赛季'),tr('Phase','赛事'),...labels],r.seasons.map(s=>[edition(s.year),esc(label(phases[s.phase])),...statKeys.map(k=>counts(s,k))]));
    const highlights=table([tr('Date','日期'),tr('Phase','赛事'),tr('Opponent','对手'),'PTS','REB','AST',tr('Box score','技术统计')],r.signature.map(g=>[
      esc(g.date),esc(label(phases[g.phase])),g.team?team(g.team===g.home?g.away:g.home,g.year):'—',fmt(g.pts),fmt(g.reb),fmt(g.ast),btn(g.ascore+'–'+g.hscore,'box',g.game,'name')]));
    const awardGroups=new Map();
    for(const a of r.accolades){
      const group=awardGroups.get(a.award)??[];group.push(a);awardGroups.set(a.award,group);
    }
    const distinctions=table([tr('Honor','荣誉'),tr('Count','次数'),tr('Seasons','赛季')],[...awardGroups].map(([key,list])=>[
      esc(label(honors[key]??(key==='weekly'?['Weekly award','周最佳']:[key,key]))),fmt(list.length),[...new Set(list.map(a=>edition(a.year)))].join(' · ')]));
    const recognition=r.honors.length?table([tr('Recognition','表彰'),tr('Franchise','球队'),tr('Date','日期'),tr('Jersey number','球衣号码')],r.honors.map(h=>[
      h.kind==='hall'?tr('Simulated Hall of Fame','模拟篮球名人堂'):tr('Jersey retirement honor','球衣退役荣誉'),team(h.team,h.year),esc(h.date),
      h.number!=null?esc(h.number)+(h.numberSource==='owner'?' · '+tr('owner record','管理层确认'):''):h.kind!=='jersey'?'—':h.team===w.club&&!w.live?
        '<form id="retiredJerseyForm" data-player="'+esc(r.person)+'" class="controls"><label>'+tr('Record jersey number','登记球衣号码')+
        ' <input name="number" inputmode="numeric" maxlength="2" pattern="00|0|[1-9][0-9]?" required></label><button class="alt">'+tr('Save','保存')+'</button></form>':
        tr('Unavailable in archive','档案未记录')])):'<p>'+tr('No recorded recognition.','暂无归档表彰。')+'</p>';
    const shared=(rows,rivals=false)=>table([tr('Player','球员'),tr('Shared appearances','共同出场'),tr('Last meeting','最近日期')],rows.map(row=>[
      rivals?btn(w.players[row.id]?.name??row.id,'careerRival',r.person+'/'+row.id,'name'):careerLink(row.id),fmt(row.games),esc(row.last)]));
    const ranks=table([tr('Franchise','球队'),tr('Phase','赛事'),'GP','PTS','REB','AST'],r.franchises.map(row=>[team(row.team,null),esc(label(phases[row.phase])),...['gp','pts','reb','ast'].map(k=>{
      const entry=row.records[k];return entry?fmt(entry.total)+' (#'+fmt(entry.rank)+')':'—';
    })]));
    return '<h3>'+person(r.person)+'</h3><p>'+status+(plan?.date&&plan.status==='announced'?' · '+esc(plan.date):'')+'</p>'+
      (r.totals.length?'':'<p>'+tr('The archive has no recorded NBA appearances for this player.','该球员暂无归档 NBA 出场记录。')+'</p>')+
      '<h3>'+tr('Career totals and per-game averages','生涯总计与场均')+'</h3>'+table([tr('Phase','赛事'),tr('Measure','统计'),...labels],r.totals.flatMap(s=>[
        [esc(label(phases[s.phase])),tr('Total','总计'),...statKeys.map(k=>counts(s,k))],[esc(label(phases[s.phase])),tr('Per game','场均'),...statKeys.map(k=>averages(s,k))]]))+
      '<h3>'+tr('Season totals','赛季总计')+'</h3>'+history+'<h3>'+tr('Honors','荣誉')+'</h3>'+distinctions+
      '<h3>'+tr('Hall of Fame and jersey retirement','名人堂与球衣退役')+'</h3>'+recognition+
      '<h3>'+tr('Signature games by points','代表比赛（按得分）')+'</h3>'+highlights+
      '<h3>'+tr('Franchise career totals and ranks','队史生涯总计与排名')+'</h3>'+ranks+
      '<h3>'+tr('Former teammates','前队友')+'</h3>'+shared(r.formerTeammates)+
      '<h3>'+tr('Most frequent opponents','交锋最多的对手')+'</h3>'+shared(r.rivals,true);
  };
  const drafts=()=>{
    const y=Number(q.year)||w.year,rows=y===w.year?w.draft:w.history?.find(h=>h.year===y)?.draft;
    const paths=w.draftPaths?.filter(x=>x.year===y)??[];
    const extra=paths.filter(x=>['undrafted','deferred'].includes(x.path)&&!rows?.some(d=>d.id===x.id));
    return '<h3>'+y+tr(' draft · ',' 年选秀 · ')+(rows?.length??0)+tr(' picks',' 人入选')+'</h3>'+
      (rows?.length?table([tr('Pick','顺位'),tr('Drafting team','选中球队'),tr('Player','球员'),tr('Current position','现位置')],rows.map(d=>[d.pick,team(d.team,y),person(d.id),esc(w.players[d.id]?.pos??'—')])):'<p>'+none+'</p>')+
      (extra.length?'<h3>'+tr('Other entries','其他参选记录')+'</h3>'+table([tr('Player','球员'),tr('Status','参选结果')],extra.map(x=>[person(x.id),x.path==='undrafted'?tr('Undrafted','落选'):tr('Deferred','延后参选')])):'');
  };
  const pages={drafts,season:s=>'<div data-plan="results" data-tab-zh="赛季结果" data-tab-en="Season results"><h3>'+tr('Champion and runner-up','冠军与亚军')+'</h3><p>'+team(s.champion,s.year)+' / '+team(s.runnerUp,s.year)+'</p>'+series(s.bracket)+'</div>'+
    '<div data-plan="honors" data-tab-zh="奖项" data-tab-en="Awards">'+awards(s)+'</div><div data-plan="leaders" data-tab-zh="数据王" data-tab-en="Leaders"><h3>'+tr('Regular season leaders','常规赛统计领先者')+'</h3>'+
    table([tr('Statistic','统计项'),tr('Archived per-game leader','归档场均领先者'),tr('Season totals','赛季总计')],Object.entries(s.leaders).map(([k,rows])=>{
      const published=s.archivedLeaders?.find(row=>row.stat===k);
      return [esc(label(stats[k])),published?person(published.id)+' '+fmt(published.value,1):'—',rows.map(r=>person(r.id)+' '+fmt(r.total)).join(' / ')];
    }))+'</div>',games,rivalry,records,career};
  const csv=tab==='games'&&result?.total?'<a class="alt" href="#archive" data-web-csv="history/games.csv?'+esc(new URLSearchParams({id,...q}))+'">'+tr('Export matching games as CSV','导出结果 CSV')+'</a>':'';
  const highlightLegend=tab==='rivalry'&&result?.total?'<span class="sub" data-hint-anchor="rivalry52">'+tr('Stat highlights','标红规则')+'</span>':'';
  const ready=tab!=='rivalry'||q.player&&q.rival;
  const reading=tab==='rivalry'?
    tr('Checking head-to-head records… The first lookup may take longer. You can switch tabs while it runs.','正在核对交锋记录… 初次整理比赛档案可能较慢，等待期间可切换栏目。'):
    tab==='career'&&q.player?tr('Checking game records and franchise ranks…','正在核对逐场记录和队史排名…'):tr('Loading archive…','正在读取档案…');
  const note=w.historyStart79&&(!q.year||+q.year<w.historyStart79)?'<p class="sub">'+tr(
    'This archive starts in 2003–04 and includes standings, regular season and playoff scores, season totals and honors. Game boxes, individual game filters, rivalry details and franchise career ranks cover simulated games only.',
    '本页从 2003–04 赛季起收录战绩、常规赛与季后赛比分、赛季总计和荣誉。单场技术统计、逐场球员筛选、交锋与队史个人排名只含本档模拟比赛。')+'</p>':'';
  return '<h1>'+tr('League history','联盟历史')+'</h1><div class="controls">'+Object.entries(title).map(([key,s])=>btn(s,'historyTab',key,key===tab?'btn':'alt')).join('')+
    '</div><section class="card"><h2>'+title[tab]+'</h2><form id="historyForm" class="controls">'+filters[tab]+playerList+
    '<button type="submit" class="btn">'+tr('Apply','应用')+'</button>'+csv+highlightLegend+'</form>'+note+'<div id="historyResults" aria-live="polite">'+
    (!ready?'<p>'+tr('Choose two players to compare.','选择两位球员。')+'</p>':result?.error?'<p role="alert">'+esc(result.error)+'</p>':result?pages[tab](result):careerPreview()+'<p class="sub" role="status" data-raw>'+reading+'</p>')+'</div></section>';
}
