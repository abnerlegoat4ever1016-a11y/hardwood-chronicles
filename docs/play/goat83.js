import {esc} from './views.js?v=0.9.18.87';
import {playerNameMatches,playerSearchKey} from './player-search.js?v=0.9.18.87';

const parts={
  peak:['巅峰','Peak',30],
  longevity:['持续价值','Longevity',25],
  playoffs:['季后赛','Playoffs',20],
  honors:['个人荣誉','Honors',15],
  titles:['冠军贡献','Title credit',10]
};
const choose=en=>(zh,eng)=>en?eng:zh;
const fmt=(n,digits=2)=>Number.isFinite(n)?n.toFixed(digits):'—';
const pct=n=>Number.isFinite(n)?fmt(n*100,0)+'%':'—';
const season=y=>Number.isInteger(y)?(y-1)+'–'+String(y).slice(-2):'—';
const change=n=>Number.isFinite(n)?(n>0?'+':'')+fmt(n):'—';
const escapeText=x=>esc(String(x??'—'));
const awards={
  mvp:['MVP','MVP'],
  fmvp:['总决赛 MVP','Finals MVP'],
  allNBA1:['最佳一阵','All-NBA First Team'],
  allNBA2:['最佳二阵','All-NBA Second Team'],
  allNBA3:['最佳三阵','All-NBA Third Team'],
  dpoy:['最佳防守球员','Defensive Player of the Year'],
  allDefense1:['防守一阵','All-Defense First Team'],
  allDefense2:['防守二阵','All-Defense Second Team']
};
const awardNames=(list,en)=>Array.isArray(list)?list.map(k=>awards[k]?.[en?1:0]??k).join(en?', ':'、'):'';
const button=(label,action,value='',attrs='')=>'<button type="button" class="alt" data-action="'+action+'" data-value="'+escapeText(value)+'" '+attrs+'>'+escapeText(label)+'</button>';
const table=(heading,rows)=>'<div class="g45metrics" data-local39 tabindex="0"><table><thead><tr>'+heading.map(x=>'<th scope="col">'+escapeText(x)+'</th>').join('')+
  '</tr></thead><tbody>'+rows.map(([first,...cells])=>'<tr><th scope="row">'+escapeText(first)+'</th>'+cells.map(x=>'<td>'+escapeText(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const fold=(title,body)=>'<details class="goat83-section"><summary>'+escapeText(title)+'</summary>'+body+'</details>';

export function board83(data,tab,en,players,{picture,podium},query=''){
  const t=choose(en),filter=playerSearchKey(query);
  const searching=Boolean(filter);
  const available=tab==='active'?[...data.top.filter(p=>p.club),...data.active]:data.top;
  const rows=available.filter(p=>!searching||playerNameMatches(p,filter));
  const list=tab==='all'&&!searching?rows.slice(3):rows;
  const headline=tab==='all'&&!searching&&rows.length>=3?podium(data,en,players):'';
  const grid=list.map(p=>{
    const prior=p.opening?.rank;
    const movement=Number.isFinite(prior)?prior===p.rank?'—':(prior>p.rank?'↑ ':'↓ ')+Math.abs(prior-p.rank):t('新入榜','New');

    return '<tr><td>'+p.rank+'</td><td><button type="button" class="g45link" data-action="goatDetail45" data-value="'+escapeText(p.id)+'">'+
      picture(p,players)+'<span>'+escapeText(p.name)+(p.club?' <small>'+escapeText(p.club)+'</small>':'')+'</span></button></td><td><strong>'+fmt(p.score)+'</strong></td>'+
      '<td>'+escapeText(movement)+'</td></tr>';
  }).join('');
  return '<div id="goatResults83" class="g45 goat83-board" data-raw aria-live="polite">'+headline+
    '<div class="g45table goat83-table" data-local39 tabindex="0"><table><thead><tr><th scope="col">#</th><th scope="col">'+t('球员','Player')+
    '</th><th scope="col">'+t('总分','Score')+'</th><th scope="col">'+'<span data-hint-anchor="movement86">'+t('较开档','Since start')+'</span><span data-hint="movement86">'+t('与所选开档年份的名次比较。上箭头表示排名上升。','Rank change since your starting season. Up means a higher placing.')+'</span>'+
    '</th></tr></thead><tbody>'+grid+'</tbody></table>'+(grid?'':'<p class="g45empty">'+t('没有匹配球员','No matching players')+'</p>')+'</div></div>';
}

export function dynasty83(data,en){
  const t=choose(en);
  return '<div class="g45" data-raw><div class="g45scroll" data-local39>'+
    '<p>'+t('同队六季内至少三冠。重叠的夺冠区间合并。以下为各次夺冠的季后赛贡献记录。','Three titles in a six-season window qualify. Overlapping title windows merge. Expand a title run to see playoff contributions.')+'</p>'+
    '<div class="g45dyn">'+[...(data.eras??[])].reverse().map(e=>{
      const titles=e.titles??[];
      return '<article><header><b>'+escapeText(titles[0]?.team??e.team)+'</b> '+season(e.start)+' – '+season(e.end)+'<strong>'+titles.length+t(' 冠',' titles')+'</strong></header>'+
        titles.map(title=>{
          const known=title.parts?.length&&!title.fallback;
          const rows=(title.parts??[]).filter(x=>x.T!=null||x.part!=null||x.R!=null).map(x=>[x.name,pct(x.T??x.part),pct(x.R),fmt(x.c,3)]);
          return '<details><summary>'+season(title.year)+' · '+escapeText(title.team)+'</summary>'+
            (known&&rows.length?table([t('球员','Player'),t('全队份额','Team share'),t('相对核心','Relative to leader'),t('冠军原分','Title credit')],rows):
              '<p>'+t('季后赛来源不足。','Playoff evidence is incomplete.')+'</p>')+'</details>';
        }).join('')+'</article>';
    }).join('')+'</div></div></div>';
}

export function rules83(data,en){
  const t=choose(en);
  const descriptions=[
    ['30 × Σ(最强三季 q) / 3','30 × sum of best three q / 3'],
    ['25 × (1 − exp(−Σ(q^1.5) / 6))，剔除巅峰三季','25 × (1 − exp(−Σ(q^1.5) / 6)), excluding peak seasons'],
    ['12 × Σ(最强五季 r) / 5 + 8 × (1 − exp(−Σ(其余 r^1.5) / 4))','12 × sum of best five r / 5 + 8 × (1 − exp(−sum of other r^1.5 / 4))'],
    ['MVP 6、FMVP 3、最佳阵容 4、防守 2，各自累进折算','Diminishing returns within award pools: MVP 6, Finals MVP 3, All-NBA 4, defense 2'],
    ['10 × (1 − exp(−Σ c / 2.5))。c 按实际分钟、个人表现和队内份额计算','10 × (1 − exp(−Σ c / 2.5)). c uses playoff minutes, quality and a player’s share of team value']
  ];
  return '<article class="g45rules" data-raw><h2>'+t('GOAT 2.0 评分说明','How GOAT 2.0 works')+'</h2>'+
    '<p>'+t('记录截至 ','Through ')+escapeText(data?.asOfDate??data?.date)+t('。开档前采用 NBA／BAA 历史，之后使用本存档记录。',' · NBA and BAA history before the opening, followed by this universe’s record.')+'</p>'+
    '<ol>'+Object.values(parts).map(([zh,eng,max],i)=>'<li><strong>'+t(zh,eng)+' / '+max+'</strong><p>'+escapeText(t(...descriptions[i]))+'</p></li>').join('')+'</ol>'+
    fold(t('年度表现与样本校正','Season ratings and sample adjustments'),'<p>'+t(
      'Q 权重为基础表现 60%、高阶 40%。基础包含得分与相对真实命中率 40%、组织与失误控制 25%、篮板 15%、抢断和盖帽 20%。高阶权重为 BPM 50%、WS/48 30%、可校正的 On/Off 20%。',
      'Q blends production (60%) and advanced impact (40%). Production uses scoring and relative TS% (40%), creation and turnover control (25%), rebounding (15%), steals and blocks (20%). BPM, WS/48 and adjusted on/off carry 50%, 30% and 20% of impact.')+'</p><p>'+t(
      '每 75 回合或按可用的场均样本与同季球员比较。中位、P90、P99 分别对应 0、0.60、0.90，超过 P99 按分布继续插值，最高 1。常规赛 q = Q × √min(1, 分钟 ÷ (应赛场次 × 70% × 28))，缺分钟时按出勤场次估计。季后赛 r = Qpo × 样本系数。Qpo 以当季为基准并小幅调整对手强弱。',
      'Compare per 75 possessions or per game when needed. The median, P90 and P99 map to 0, 0.60 and 0.90, with remaining distance scaled up to 1. Regular-season q = Q × √min(1, minutes ÷ (scheduled games × 70% × 28)). Use games played if minutes are absent. Playoff r = Qpo × sample factor. Qpo uses season peers and a modest adjustment for documented opponent strength.')+'</p>')+
    fold(t('荣誉点数','Award points'),'<p>'+t(
      '各奖项按 1 − exp(−原分 / 尺度) 折算。MVP 与总决赛 MVP 每次为 1 原分，尺度分别为 3、2.5。最佳一、二、三阵分别为 1、0.55、0.30，尺度为 7。最佳防守球员、防守一阵、防守二阵分别为 1.5、0.65、0.35，同季取最高值，尺度为 4。',
      'Use 1 − exp(−raw points / scale) within each pool. Each MVP or Finals MVP counts once, with scales of 3 and 2.5. The three All-NBA tiers count 1, 0.55 and 0.30, with a scale of 7. DPOY and the two All-Defensive teams count 1.5, 0.65 and 0.35. Take the highest defense honor per season and use a scale of 4.')+'</p>')+
    '<p>'+t('历史证据不足时，明细标明缺项与估计来源。荣誉分按已核实的官方奖项计算。','Player details identify coverage gaps and estimated evidence. Honors credit uses verified official awards.')+'</p>'+
    '<p>'+t('王朝记录属于球队。既有入榜徽章保留发放时的计分口径。','Dynasty records belong to teams. Previously earned milestones retain their original scoring rules.')+'</p></article>';
}

function seasonEvidence(rows,selected,en,isPlayoff){
  const t=choose(en);
  const header=[t('赛季','Season'),'Q',isPlayoff?'r':'q',t('分钟','Min'),
    isPlayoff?t('样本','Sample'):t('出勤','Avail.'),t('覆盖','Coverage'),t('资料','Evidence')];
  const missing=t('缺少有效样本','Insufficient evidence');
  const lines=rows.map(x=>[
    season(x.year)+(selected.has(x.year)?' ★':''),fmt(x.Q,3),fmt(isPlayoff?x.r:x.q,3),
    fmt(x.minutes,0),pct(isPlayoff?x.reliability:x.availability),pct(x.coverage),
    x.Q==null?t('缺档','Missing'):x.availabilitySource==='games'?t('按场次估计','By games'):
      x.estimated?t('含估计','Estimated'):t('已记录','Recorded')
  ]);
  return lines.length?table(header,lines):'<p>'+missing+'</p>';
}

function careerCurve(timeline,en){
  const t=choose(en);
  if(timeline.length<2)return '';
  const largest=Math.max(1,...timeline.map(p=>p.parts?.longevity??0));
  const maxRank=Math.max(1,...timeline.map(p=>p.rank??0));
  const rankPower=n=>Number.isFinite(n)?Math.max(5,100*(1-Math.log2(Math.max(1,n))/Math.log2(maxRank+1))):0;
  const bars=(k,value,describe)=>'<div class="goat83-spark" aria-label="'+escapeText(k)+'"><h4>'+escapeText(k)+'</h4><div class="goat83-bars">'+
    timeline.map(x=>'<div class="goat83-bar"><span role="img" aria-label="'+escapeText(season(x.year)+' · '+describe(x))+
      '" title="'+escapeText(season(x.year)+' · '+describe(x))+'" style="--level:'+value(x)+'%"></span></div>').join('')+
    '</div><small>'+season(timeline[0].year)+' – '+season(timeline.at(-1).year)+'</small></div>';
  return '<div class="goat83-curves">'+bars(t('累计持续价值','Cumulative longevity'),x=>100*(x.parts?.longevity??0)/largest,x=>fmt(x.parts?.longevity)+' / 25')+
    bars(t('历史名次变化','All-time rank over time'),x=>rankPower(x.rank),x=>Number.isFinite(x.rank)?'#'+x.rank:'—')+'</div>';
}

function titleCredit(rows,en){
  const t=choose(en),list=(rows??[]).filter(x=>x);
  if(!list.length)return '';
  const columns=[t('赛季／球队','Season / Team'),t('分钟','Minutes'),'Qpo','R','T','c'];
  return fold(t('逐冠贡献','Championship runs'),'<p>'+t(
    'R 是相对于队内第一的贡献，T 是全队正向贡献占比。c = (0.65 × R^1.3 + 0.35 × min(1, T / 0.25)) × √Qpo。',
    'R compares the player with the team leader and T is the player’s share of team value. c = (0.65 × R^1.3 + 0.35 × min(1, T / 0.25)) × √Qpo.')+'</p>'+
    table(columns,list.map(x=>[season(x.year)+' · '+x.team+(x.estimated?' *':''),fmt(x.minutes,0),fmt(x.Q,3),pct(x.R),pct(x.T),fmt(x.c,3)]))+
    (list.some(x=>x.estimated)?'<p>'+t('* 含估计或不完整季后赛记录。','* Includes estimated or incomplete playoff evidence.')+'</p>':''));
}

export function detail83(data,en,players,{picture,medals,source}){
  const t=choose(en),coverage=data.coverage??{},timeline=data.timeline??[],regular=data.regular??[],playoffs=data.playoffs??[];
  const bestRegular=data.bestRegular??[],bestPlayoffs=data.bestPlayoffs??[];
  const bestYears=list=>new Set(list.map(x=>Number.isInteger(x)?x:x.year));
  const qYears=bestYears(bestRegular),rYears=bestYears(bestPlayoffs);
  const seasonAwards=new Map((Array.isArray(data.honors)?data.honors:[]).map(x=>[x.year,x]));
  const legacy=Number.isFinite(data.legacy?.rank)?' <small>'+t('旧版','1.0')+' #'+data.legacy.rank+' · '+fmt(data.legacy.score)+'</small>':'';
  const tally=Object.entries(parts).map(([key,[zh,eng,max]])=>'<div>'+t(zh,eng)+'<b>'+fmt(data.parts?.[key])+' <small>/ '+max+'</small></b></div>').join('');
  const headline='<div class="g45title">'+picture(data,players)+'<div><small>#'+data.rank+(data.club?' · '+escapeText(data.club):'')+'</small><h2>'+
    escapeText(data.name)+'</h2><b>'+fmt(data.score)+' / 100</b>'+legacy+
    '<div>'+button(t('球员专栏','Player profile'),'directoryPlayer',data.id)+'</div></div></div>';
  const method='<p class="goat83-coverage">'+[
    [t('常规赛','Regular season'),coverage.regular],
    [t('季后赛','Playoffs'),coverage.playoffs],
    [t('高阶','Advanced'),coverage.impact]
  ].filter(([,n])=>Number.isFinite(n)).map(([label,n])=>escapeText(label+' '+pct(n))).join(' · ')+
    (coverage.estimates>0?'<br>'+escapeText(t('含估计的常规赛／季后赛记录 ','Regular-season and playoff records with estimates ')+coverage.estimates):'')+
    ((coverage.missingPlayoffYears??[]).length?'<br>'+t('未完整收录季后赛的赛季 ','Incomplete playoff archives ')+
      coverage.missingPlayoffYears.map(season).join('、'):'')+'</p>';
  const recent=(list,years)=>list.filter(x=>years.has(x.year)).sort((a,b)=>(b.q??b.r??0)-(a.q??a.r??0));
  const championship=titleCredit(data.titles,en);
  const ordered=[...timeline].sort((a,b)=>a.year-b.year);
  const history=ordered.length?careerCurve(ordered,en)+fold(t('各季评分和荣誉变化','Season scores and awards'),
    table([t('赛季','Season'),t('名次','Rank'),t('总分','Score'),t('变化','Change'),t('持续价值','Longevity'),t('实得计分荣誉','Official scoring awards')],
      ordered.map(x=>[season(x.year)+(x.provisional?' *':''),x.rank,fmt(x.score),change(x.delta),fmt(x.parts?.longevity),
        Object.entries(seasonAwards.get(x.year)?.changes??{}).map(([key,points])=>
          awardNames([key],en)+' '+change(points)).join(en?', ':'、')||'—']))+
    (ordered.some(x=>x.provisional)?'<p>'+t('* 进行中赛季。','* Season in progress.')+'</p>':'')):'';
  const era=Array.from(seasonAwards.values()).filter(x=>x.missing?.length||x.unavailable?.length);
  const eraDetails=era.length?fold(t('历史荣誉覆盖','Historical award coverage'),table(
    [t('赛季','Season'),t('当时未设立','Not yet awarded'),t('资料缺失','Missing record')],
    era.map(x=>[season(x.year),awardNames(x.unavailable,en)||'—',awardNames(x.missing,en)||'—']))):'';
  return '<article class="g45bio goat83-bio" data-raw>'+headline+'<div class="g45line">'+tally+'</div>'+method+
    '<div class="goat83-best"><section><h3>'+t('常规赛巅峰三季','Top three regular seasons')+'</h3>'+seasonEvidence(recent(regular,qYears),new Set(),en,false)+
    '</section><section><h3>'+t('季后赛最强五季','Top five playoffs')+'</h3>'+seasonEvidence(recent(playoffs,rYears),new Set(),en,true)+'</section></div>'+
    history+eraDetails+championship+
    fold(t('其他赛季表现','Other seasons'),'<h3>'+t('常规赛','Regular season')+'</h3>'+seasonEvidence(regular.filter(x=>!qYears.has(x.year)),new Set(),en,false)+
      '<h3>'+t('季后赛','Playoffs')+'</h3>'+seasonEvidence(playoffs.filter(x=>!rYears.has(x.year)),new Set(),en,true))+
    (medals?.(data.id)??'')+(source?'<p class="g45credit">'+source+'</p>':'')+'</article>';
}
