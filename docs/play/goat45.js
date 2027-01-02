import {esc} from './views.js?v=0.9.18.88';
import {portraits} from './portrait-credits.js?v=0.9.18.88';
import {clubDisplay,clubMark} from './team-brand.js?v=0.9.18.88';
import {detail84,hint86,dynasty84} from './goat84.js?v=0.9.18.88';
import {board83,dynasty83,detail83} from './goat83.js?v=0.9.18.88';

const columns=en=>en?['Honors','Peak','Impact','Longevity','Titles','Continuity']:['荣誉','巅峰高度','高阶表现','持续性','冠军贡献','王朝延续'];
const labels=en=>en?['MVP','Finals MVP','Defensive Player of the Year','Rookie of the Year','Sixth Man','Most Improved','All-NBA 1st','All-NBA 2nd','All-NBA 3rd','All-Defense 1st','All-Defense 2nd','All-Rookie 1st','All-Rookie 2nd','All-Star','Scoring champion']:['MVP','总决赛 MVP','最佳防守球员','最佳新秀','最佳第六人','最快进步','最佳一阵','最佳二阵','最佳三阵','防守一阵','防守二阵','新秀一阵','新秀二阵','全明星','得分王'];
const f=n=>n.toFixed(2),pct=n=>(100*n).toFixed(2)+'%',yr=y=>(y-1)+'–'+String(y).slice(-2);
function picture(p,players){
 const src=p.photo?'./'+p.photo.photo:Object.hasOwn(portraits,p.id)?'./portraits/'+p.id+'.jpg':players?.[p.id]?.portrait;
 return '<span class="g45face">'+esc(p.name.split(' ').map(x=>x[0]).slice(0,2).join(''))+(src?'<img loading="'+(p.rank<4?'eager':'lazy')+'" decoding="async" alt="'+esc(p.name)+'" src="'+esc(src)+'">':'')+'</span>';
}
const details=p=>' type="button" data-action="goatDetail45" data-value="'+esc(p.id)+'"';
function podium(d,en,players){
 return '<section class="g45stage" aria-label="'+(en?'Podium':'领奖台')+'">'+[1,0,2].map(i=>{
 const p=d.top[i];
 return '<button data-goat-name="'+esc(p.name)+'" class="g45medal g45m'+p.rank+'"'+details(p)+'>'+picture(p,players)+'<strong>'+esc(p.name)+'</strong><span class="g45step"><b>'+p.rank+'</b><em>'+f(p.score)+'</em></span></button>';
 }).join('')+'</section>';
}
function board(d,tab,en,players){
 const active=tab==='active',rows=active?[...d.top.filter(p=>p.club),...d.active]:d.top.slice(3);
 const names=columns(en);
 return (active?'':podium(d,en,players))+'<div class="g45table" data-local39 tabindex="0"><table><thead><tr><th>#</th><th>'+(en?'Player':'球员')+'</th><th>'+(en?'Score':'总分')+'</th>'+
 names.map(n=>'<th>'+n+'</th>').join('')+'<th>'+(en?'Since '+(d.historyStart79??2003):'较开档')+'</th></tr></thead><tbody>'+
 rows.map(p=>'<tr data-goat-name="'+esc(p.name)+'"><td>'+p.rank+'</td><td><button class="g45link"'+details(p)+'>'+picture(p,players)+'<span>'+esc(p.name)+(p.club?' <small>'+esc(p.club)+'</small>':'')+'</span></button></td>'+
 '<td><strong>'+f(p.score)+'</strong></td>'+p.parts.map((v,i)=>'<td title="'+names[i]+'">'+f(v)+'</td>').join('')+
 '<td>'+(p.opening?p.opening.rank===p.rank?'—':p.opening.rank>p.rank?'↑ '+(p.opening.rank-p.rank):'↓ '+(p.rank-p.opening.rank):en?'New':'新入榜')+'</td></tr>').join('')+'</tbody></table><p class="g45empty" hidden>'+(en?'No matches':'没有匹配球员')+'</p></div>';
}
// A raw continuity link connects two title runs. Never round a small
// positive link into the same label as a missing or ineligible one.
const raw=n=>n>0&&n<.005?'<0.01':f(n);
const fine=n=>n>0&&n<.00005?'<0.00005':n.toFixed(4);
const regRelative=(y,x)=>x?.reg>0&&y.regLead>0?x.reg/y.regLead:0;
function titleLink(y,x,prev,en){
 const t=(zh,eng)=>en?eng:zh;
 if(!prev)return [t('首冠','First'),t('王朝首冠计入冠军贡献。从下一冠起才计算延续。','The first title counts toward championship credit. Continuity starts with the next title.')];
 const other=prev.parts.find(p=>p.id===x.id);
 if(!y.postWeight||!prev.postWeight)return [t('缺档','N/A'),t('两季中缺少一季的季后赛记录，无法计入延续。','Continuity needs postseason data for both titles.')];
 if(!other)return [t('无衔接','No link'),t('上一冠没有该球员的季后赛产出记录。','No playoff production recorded for this player on the previous title run.')];
 const a=regRelative(prev,other),b=regRelative(y,x);
 if(!a||!b)return [t('无衔接','No link'),t('缺少连续两次夺冠的常规赛贡献。','Regular-season contributions are needed for both title seasons.')];
 const factor=Math.sqrt((prev.field??1)*(y.field??1));
 const desc=t('常规赛产出与各季队内第一相比','Regular-season production relative to each team leader')+
   ' · '+yr(prev.year)+' '+pct(a)+' / '+yr(y.year)+' '+pct(b)+t('。取较低值的三次方，再乘竞争系数。','. Cube the lower share and apply the league-size factor.')+
   ' '+Math.min(a,b).toFixed(4)+'³ × '+factor.toFixed(3)+' ≈ '+fine(x.link);
 return [x.link>=.005?'+'+raw(x.link):raw(x.link),desc];
}
function eras(d,en){
 const t=(zh,eng)=>en?eng:zh;
 return '<div class="g45scroll" data-local39><div class="g45dyn">'+d.eras.slice().reverse().map(e=>{
 const totals={};for(const y of e.titles)for(const x of y.parts){const r=totals[x.id]??={name:x.name,value:0,runs:0};r.value+=x.link;r.runs++}
 return '<article><header><b>'+esc(e.titles[0].team)+'</b> '+e.start+' – '+e.end+'<strong>'+e.titles.length+t(' 冠',' titles')+'</strong></header>'+
 '<div class="shares54"><span>'+t('延续贡献前三','Continuity leaders')+'</span><span>'+t('参与夺冠','Title runs')+'</span><span>'+t('延续原分','Raw credit')+'</span></div>'+
 Object.values(totals).sort((a,b)=>b.value-a.value).slice(0,3).map(x=>'<div class="g45bar shares54"><span>'+esc(x.name)+'</span><span>'+x.runs+' / '+e.titles.length+'</span><b>'+esc(raw(x.value))+'</b></div>').join('')+
 e.titles.map((y,i)=>'<details class="title54"><summary>'+yr(y.year)+' · '+esc(y.team)+'</summary>'+
 '<div class="shares54"><span>'+t('球员 · 点开看计算','Player · Breakdown')+'</span><span>'+(y.postWeight?t('季后赛占比','Playoffs'):t('常规赛替代','RS proxy'))+'</span><span>'+t('延续原分','Continuity')+'</span></div>'+
 y.parts.map(x=>{
   const [link,why]=titleLink(y,x,e.titles[i-1],en),rel=x.part/y.parts[0].part;
   return '<details class="link54"><summary class="shares54"><span>'+esc(x.name)+'</span><b>'+pct(x.part)+'</b><b>'+esc(link)+'</b></summary>'+
     '<p>'+(x.id===y.parts[0].id?t('本季产出全队第一','Team production leader'):t('产出相当于队内第一 ','Production relative to ')+esc(y.parts[0].name)+t(' 的 ',' · ')+pct(rel))+'</p><p>'+esc(why)+'</p></details>';
 }).join('')+'</details>').join('')+'</article>';
 }).join('')+'</div></div>';
}
export function rules45(d,en){
 const t=(a,b)=>en?b:a;
 const formulas=[
 ['26 × F(H / 68)',Object.entries(d.weights).map(([,v],i)=>labels(en)[i]+' '+v).join(' · ')],
 ['28 × Σ₃ [0.72 F(q² / 1.1) + 0.014 P] / 3',t('只取最强三季。同季 MVP、FMVP、最佳一阵、防守一阵和得分王各有一个权重，已获为 1，未获为 0，缺奖估计只与实得奖配对，每对按球队数 N / (N + 4) 折减，缺分钟再减半。P 为配对权重乘积的有序和。仅实获五项才记录大满贯。','Best three seasons. Pair the MVP, Finals MVP, All-NBA First Team, All-Defensive First Team and scoring title in each season. P sums ordered pairs of distinct awards, using 1 for wins, 0 for losses and discounted shares before awards were introduced. Pair estimates only with observed wins, weighted by N / (N + 4) for N teams and halved if minutes are missing. Only official wins count toward a sweep.')],
 ['18 × Σ₅ I / 5',t('取最强五季。BPM、WS/48、PER、相对真实命中率、在场百回合净胜分、在场与离场差的相对权重分别为 30、20、15、10、10、15。同季出勤 ≥40%、场均 ≥15 分钟为参照组（早期缺分钟时仅看场次）。覆盖 ≥80% 且 P90 高于中位数 M 时，取 F(max(0, (值−M)/(P90−M))/1.25)。I 为校正后指标加权平均 × min(1, 出勤率/70%, 场均分钟/28)。VORP 仅展示。','Best five seasons. BPM, WS/48, PER, relative TS%, on-court net rating and on/off carry weights of 30, 20, 15, 10, 10 and 15. Use peers with ≥40% of the schedule and ≥15 MPG when tracked. At ≥80% coverage and P90 above median M, apply F(max(0, (value−M)/(P90−M))/1.25). I is the weighted mean × min(1, availability/70%, MPG/28). VORP is for context.')],
 ['8 × F(ΣF(q⁵) / 7)',t('q 是年度 R12 可比表现与当季领先组均值之比。持续性只计算一次。出场、得分、篮板和助攻总量保留在档案中。','q compares the R12 season score with the league leaders. Career counting stats are displayed for context, with a single longevity component.')],
 ['16 × F(C / 3.8)',t('每一冠以季后赛产出份额除以队内最高份额，取 2.5 次方后乘当季竞争系数 L = ln(球队数) / ln(30)，仅有常规赛替代时再减半。得分 45%，篮板和助攻各 20%，抢断和盖帽各 7.5%，缺项重分。FMVP 不再加到 C。','For each title, divide playoff production share by the team leader’s share and raise to 2.5. Multiply by L = ln(teams) / ln(30), halved for regular-season proxies. Sum for C. Points carry 45%, rebounds and assists 20% each, steals and blocks 7.5% each. Reweight missing categories. C excludes Finals MVP votes.')],
 ['4 × F(D / 3)',t('同队六季三冠构成王朝。只连接王朝内前后两次夺冠都参与季后赛的球员。两季常规赛产出各与队内第一相比，取较低值的三次方，乘两季 L 的几何均值，累加为 D。首冠不计延续。','Three titles within six seasons establish a dynasty. For each pair of successive titles, players who contributed to both playoff runs receive the cube of the lesser of their two regular-season shares relative to the team leader. Weight each link by the geometric mean of the two L factors. The first title gives no continuity credit.')]
 ];
 const note=text=>'<p data-hint="formula54">'+esc(text)+'</p>';
 const recap=t('评分公式 · 六项合计 100 分。荣誉 26，巅峰高度 28，高阶表现 18，持续性 8，冠军贡献 16，王朝延续 4。','Scoring · 100 points. Honors 26, peak 28, impact 18, longevity 8, championship credit 16 and dynasty continuity 4.');
 const shares=t('球队王朝 · 同队六季内至少三冠，共享冠军的窗口合并。产出占比按个人占全队的得分、篮板、助攻、抢断、盖帽份额加权，权重为 45%、20%、20%、7.5%、7.5%。缺项时重分权重。','Dynasties · At least three titles within six seasons. Windows with a shared title merge. Production weights each player’s share of team points, rebounds, assists, steals and blocks at 45%, 20%, 20%, 7.5% and 7.5%, reweighting missing categories.');
 const credit=t('季后赛占比用于冠军贡献。延续原分 D 取相邻两冠中较低的常规赛相对贡献，立方后乘竞争系数。首冠没有前一冠可以衔接。展开赛季后点球员可看计算。','Playoff shares determine title credit. Raw continuity D cubes the lower relative regular-season share of two successive title seasons and applies the league-size adjustment. The first title has no preceding link. Expand a season and select a player for the math.');
 const start=d.historyStart79??2003;
 return [note(recap),note(shares),note(credit),note(t('F(x) = 1 − exp(−x)，累积收益递减。开档截至 '+start+' 年总决赛，此后只读取本宇宙已公布奖项和赛季记录。','F(x) = 1 − exp(−x) gives diminishing returns. Records through the '+start+' Finals are followed by published awards and results from this universe.')),
   ...formulas.map(([formula,desc],i)=>note(columns(en)[i]+' · '+formula+'　'+desc)),
   note(t('R12 使用得分、相对效率、助攻、失误、篮板、盖帽、抢断、犯规、胜率和出勤。领先组取球队数的 40% 向上取整，最少 3 人、最多 10 人。','R12 uses scoring, relative efficiency, assists, turnovers, rebounds, blocks, steals, fouls, wins and availability. Compare to 40% of team count rounded up, between 3 and 10 players.')),
   note(t('跨年代估计','Era adjustments')+' · '+t('H 为正式荣誉原分与估计原分之和。MVP 从 1956 年起设立，此前按同季产出分配折扣份额。FMVP 从 1969 年起设立，1950–68 年按总决赛两队效率、产出和胜负分配，早于 1950 年不推算。防守一阵与最佳防守球员分别始于 1969、1983 年，缺项时参考球队防守、上场时间、篮板和已记录的防守表现。估计只用于评分，无法还原真实投票。','H includes observed honors and estimated credit. Before 1956, the model estimates MVP shares from relative production. Before 1969, it uses Finals box scores and series outcomes from both teams, starting in 1950. For missing All-Defensive First Team (before 1969) and DPOY (before 1983), it uses team defense, minutes, rebounds and recorded defensive evidence. These estimates affect scores only. They cannot reconstruct actual votes.')),
   note(t('史料中 PER 和 WS/48 从 1952 年起，BPM 从 1974 年起，正负值从 1997 年起。无 BPM 时参考同季轮换球员的相对产出。仅有相对真实命中率时下调估计可信度，若连篮板和分钟都缺失，年度表现与同期中位数各占一半。有 BPM 时按已记录指标重分。DPM、EPM 未收录。1947–49 年以常规赛代替季后赛。模拟高阶值由本宇宙比赛生成。','Historical PER and WS/48 begin in 1952, BPM in 1974 and plus-minus in 1997. Before BPM, use peer-adjusted production with less confidence when only relative TS% is available. If both rebounds and minutes are missing, blend production equally with the peer median. Once BPM is tracked, available metrics are reweighted. DPM and EPM are unavailable. Regular-season shares stand in for 1947–49. Simulated impact comes from archived games.'))].join('');
}
export function goatPage45(d,tab,en,players,options){
 const t=(a,b)=>en?b:a;
 const version=options?.rating??1;
 const head='<div class="page-head" data-raw><h1 class="page-title">'+(options?hint86('overview',t('GOAT 追逐','GOAT Chase'),en):t('GOAT 追逐','GOAT Chase'))+'</h1>';
 const tools='';
 if(!d?.top)return head+(d?.error&&options?tools:'')+'</div><p role="'+(d?.error?'alert':'status')+'">'+esc(d?.error||t('正在核对历史档案…','Reading career records…'))+'</p>';
 if(tab==='rules')tab='all';
 const asOf=options?'<span class="goat83-asof">'+(version+'.0')+' · '+t('截至 ','Through ')+esc(d.asOfDate??d.date)+'</span>':'';
 const tabs='<div class="g45tabs">'+[['all',t('历史前 100','Top 100')],['active',t('现役追逐','Active')],['eras',t('球队王朝','Dynasties')]].map(([k,label])=>'<button type="button" data-action="goatTab45" data-value="'+k+'" aria-pressed="'+(tab===k)+'">'+label+'</button>').join('')+'</div>';
 const search=['active','all'].includes(tab)?'<input id="goatSearch45" type="search" value="'+esc(options?.query??'')+'" placeholder="'+t('搜索球员','Find a player')+'" aria-label="'+t('搜索球员','Find a player')+'">':'';
 const records='<button class="alt g58shelf" type="button" data-action="goatHonors58">'+t('入榜成就','Achievements')+'</button>';
 const content=version>=2?(tab==='eras'?(version===3?dynasty84(d,en):dynasty83(d,en)):board83(d,tab,en,players,{picture,podium},options?.query)):
   '<div class="g45" data-raw>'+(tab==='eras'?eras(d,en):board(d,tab,en,players))+'</div>';
 return head+(options?asOf+tabs+tools:rules45(d,en)+tabs)+records+search+'</div>'+content;
}
export function redrawGoat83(data,tab,en,players,query){
 return board83(data,tab,en,players,{picture,podium},query);
}
function photoCredit(p){
 const src=p.photo??portraits[p.id];
 return src?'<a href="'+esc(src.source)+'" target="_blank" rel="noreferrer">'+esc(src.credit||p.name)+'</a> · '+(src.terms?'<a href="'+esc(src.terms)+'" target="_blank" rel="noreferrer">'+esc(src.license)+'</a>':esc(src.license)):'';
}
function championship54(d,p,en){
 const t=(zh,eng)=>en?eng:zh;
 if(!p.credits.length)return '';
 const creditTitle=t('冠军贡献','Title credit')+' '+f(p.parts[4])+' / 16';
 const dynastyTitle=t('王朝延续','Continuity')+' '+f(p.parts[5])+' / 4';
 return '<h3>'+creditTitle+'　'+dynastyTitle+'</h3><p>'+t('冠军原分 C','Raw title credit C')+' '+esc(fine(p.c))+
   '　'+t('延续原分 D','Raw continuity D')+' '+esc(fine(p.d))+
   ' · '+t('累计原分再折算为总评中的两项得分。','Career totals are converted to the two scores above.')+'</p>'+
   p.credits.map(x=>{
     const run=d.eras.find(e=>e.titles.some(y=>y.year===x.year));
     const y=run?.titles.find(y=>y.year===x.year),entry=y?.parts.find(z=>z.id===p.id);
     const [link,why]=entry?titleLink(y,entry,run.titles[run.titles.indexOf(y)-1],en):[t('未成王朝','No dynasty'),''];
     return '<details class="credit54"><summary>'+yr(x.year)+' · '+esc(x.team)+(x.fmvp?' · FMVP':'')+
       '　'+(x.fallback?t('常规赛替代','RS proxy'):t('季后赛占比','Playoff share'))+' '+pct(entry?.part??x.part)+
       '　'+t('队内','Team ')+'#'+x.place+'</summary><p>'+t('冠军原分','Title credit')+' '+esc(fine(x.core))+
       '　'+t('延续原分','Continuity')+' '+esc(x.link>0?fine(x.link):link)+(x.field?'　'+t('竞争系数','League factor')+' '+x.field.toFixed(3):'')+
       '</p>'+(why?'<p>'+esc(why)+'</p>':'')+'</details>';
   }).join('');
}
export function goatDetail45(d,id,en,players,detail){
 const t=(a,b)=>en?b:a,p=d.top.concat(d.active).find(x=>x.id===id);if(!p)return '';
 const links=photoCredit(p);
 if(detail?.version==='3.0')return detail84({...p,...detail},en,players,{picture});
 if(detail)return detail83({...p,...detail},en,players,{picture,source:links,medals:key=>goatMedals58(d,key,en)});
 const awards=Object.keys(d.weights).map((k,i)=>p.h[k]?labels(en)[i]+' × '+p.h[k]:'').filter(Boolean);
 return '<article class="g45bio" data-raw><div class="g45title">'+picture(p,players)+'<div><small>#'+p.rank+' · '+esc(p.club||t('历史档案','Career archive'))+'</small><h2>'+esc(p.name)+'</h2><button type="button" class="link" data-action="directoryPlayer" data-value="'+esc(id)+'">'+t('球员专栏','Player profile')+'</button> <b>'+f(p.score)+' / 100</b></div></div><div class="g45line">'+p.parts.map((x,i)=>'<div>'+columns(en)[i]+'<b>'+f(x)+'</b></div>').join('')+'</div>'+
 goatMedals58(d,p.id,en)+'<p class="g45career-line"><span>'+p.gp+t(' 场',' GP')+'</span><span>'+p.pts+' PTS</span><span>'+p.reb+' REB</span><span>'+p.ast+' AST</span></p><p>'+t('正式荣誉原分 ','Official honors ')+f(p.official??p.raw)+'　'+awards.join(' · ')+'</p>'+
 (p.estimated>0&&p.withoutRank?'<p>'+t('若全联盟关闭缺奖估计','Excluding estimated awards league-wide')+' · #'+p.withoutRank+' · <span class="score-total">'+f(p.withoutScore)+' / 100</span></p>':'')+
 (p.estimated>0?'<details><summary>'+t('跨年代估计原分 +','Estimated era credit +')+f(p.estimated)+t('　不计入正式奖项','　Excluded from official awards')+'</summary><p>MVP +'+f(p.estimates.mvp)+' · FMVP +'+f(p.estimates.fmvp)+' · '+t('防守 +','Defense +')+f(p.estimates.defense)+'</p>'+(p.estimates.series?.length?'<p>'+t('各年总决赛估计份额　','Estimated Finals shares　')+p.estimates.series.map(s=>yr(s.year)+' '+pct(s.share)).join(' · ')+'</p>':'')+'</details>':'')+
 '<h3>'+t('巅峰三季','Three best seasons')+' · '+t('等效巅峰季 ','Elite seasons ')+f(p.elite)+'</h3>'+
 p.peak.map(x=>'<div class="g45split"><span>'+yr(x.year)+'　'+x.badges.map(k=>labels(en)[Object.keys(d.weights).indexOf(k)]).join(' · ')+'</span><b>q '+f(x.q)+'　+'+f(28*x.level/3)+'</b></div>').join('')+
 '<p>'+t('同季五项全取','Five honors in one season')+'　'+(p.sweeps.map(yr).join(' / ')||'—')+'</p>'+
 '<h3 data-hint-anchor="impact52">'+t('高阶表现 · 最强五季','Impact · Top five seasons')+'</h3>'+metricTable45(p.impact,en)+
 (p.impact.some(x=>x.earlyEstimate)?'<p>'+t('＊早期赛季以相对真实命中率与同期产出估算，跨年代比较的把握较低。','＊Early estimates use relative TS% and peer-adjusted production.')+'</p>':'')+
 (p.missingImpact?.length?'<p>'+t('未计入高阶评分的赛季（比赛明细不足）　','Incomplete records excluded from impact scoring　')+p.missingImpact.map(yr).join(' / ')+'</p>':'')+
 (Object.keys(p.firsts).length?'<details><summary>'+t('同季轮换球员中排名第一（含并列）','League leads among rotation players, including ties')+'</summary>'+Object.entries(p.firsts).map(([key,list])=>'<div class="g45split"><b>'+({bpm:'BPM',ws48:'WS/48',per:'PER',rTS:'rTS',pm100:'±/100',onOff:'On/Off'}[key])+' × '+list.length+'</b><span>'+list.map(yr).join(' / ')+'</span></div>').join('')+'</details>':'')+
 (p.splits.length?'<details><summary>'+t('查看全部有正负值的赛季','All seasons with plus-minus')+'</summary>'+metricTable45(p.splits,en)+'</details>':'')+
 '<p data-hint="impact52">'+t('rTS 以百分点计。± 为在场百回合净胜分，On/Off 为在场与离场的净胜分差。横线表示未收录，VORP 只展示。','rTS is in percentage points. ± is net rating on the court. On/Off compares on-court and bench net ratings. Dashes mean unavailable. VORP is for context.')+'</p>'+
 championship54(d,p,en)+'<p class="g45credit">'+links+'</p></article>';
}
function metricTable45(rows,en){
 const keys=['bpm','ws48','per','rTS','pm100','onOff','vorp'];
 return '<div class="g45metrics"><table><thead><tr><th>'+(en?'Season':'赛季')+'</th><th>BPM</th><th>WS/48</th><th>PER</th><th>rTS</th><th>±/100</th><th>On/Off</th><th>VORP</th><th>I</th></tr></thead><tbody>'+
 rows.map(r=>'<tr><th>'+yr(r.year)+(r.earlyEstimate?'＊':'')+'</th>'+keys.map(k=>'<td>'+(Number.isFinite(r[k])?r[k].toFixed(k==='ws48'?3:k==='rTS'?2:1):'—')+'</td>').join('')+'<td>'+pct(r.level)+'</td></tr>').join('')+'</tbody></table></div>';
}
// Keep name filtering local to this snapshot. Typing never reloads a universe.
export function filterGoat45(root,term){
 const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}0-9]+/gu,'');
 const q=fold(term);let n=0;
 for(const row of root.querySelectorAll('[data-goat-name]')){
   const match=fold(row.dataset.goatName).includes(q);
   if(match)n++;
   if(row.tagName==='TR')row.hidden=!match;
   else row.toggleAttribute('data-dim',!match);
 }
 root.querySelector('.g45empty').hidden=!!n;
 root.querySelector('.g45table').scrollTop=0;
}

// Only sealed seasons can set a record. The live board is still visible while
// votes and playoff results are being published.
const tiers58=[
 [100,'百强留名','Top 100 debut'],[75,'跻身七十五强','Top 75 milestone'],
 [50,'五十杰','Top 50 honors'],[25,'历史二十五强','Top 25 distinction'],
 [10,'十强殿堂','All-time top ten'],[5,'五强传奇','All-time top five'],
 [3,'登上领奖台','Podium debut'],[1,'登顶历史第一','Greatest of all time']
];
const tierName58=(level,en)=>tiers58.find(row=>row[0]===level)?.[en?2:1]??'';
const mark58=(level,en)=>'<span class="g58mark" data-tier="'+level+'"><b>'+(level===1?'#1':'TOP '+level)+'</b> '+tierName58(level,en)+'</span>';
function goatMedals58(d,id,en){
 const earned=d.achievements58?.filter(r=>r.id===id)??[];
 if(!earned.length)return '';
 return '<div class="g58earned"><h3>'+(en?'GOAT milestones':'GOAT 入榜成就')+'</h3>'+
 earned.map(r=>'<div><time>'+yr(r.year+1)+'</time> '+r.levels.map(level=>mark58(level,en)).join('')+'</div>').join('')+'</div>';
}
export function goatHonors58(d,en){
 const t=(cn,eng)=>en?eng:cn;
 const earned=[...(d.achievements58??[])].sort((a,b)=>b.year-a.year||a.rank-b.rank);
 return '<section class="g58list" data-raw><h2>GOAT · '+t('入榜成就','Ranking milestones')+'</h2>'+
  '<p>'+t('每季总决赛结束后按历史总榜结算。首次跨过每道门槛各得一枚，掉出后重返不重复。开档时已有的名次不补发。','Awarded on the all-time board after each Finals. Each new threshold earns one medal. Opening ranks and re-entries earn none.')+
  (d.achievementsVersion?t(' 本记录沿用评分 '+d.achievementsVersion+'。',' This record uses Rating '+d.achievementsVersion+'.'):'')+'</p>'+
  '<div class="g58tiers">'+tiers58.map(([level])=>mark58(level,en)).join('')+'</div>'+
  '<h3>'+t('首次达成','First entries')+'</h3>'+
  (earned.map(r=>'<div class="g58item"><time>'+yr(r.year+1)+'</time><div><button type="button" class="link" data-action="directoryPlayer" data-value="'+esc(r.id)+'">'+esc(r.name)+'</button> · #'+r.rank+' · '+f(r.score)+
    '<div>'+r.levels.map(level=>mark58(level,en)).join('')+'</div></div></div>').join('')||
   '<p>'+t('还没有新的入榜成就。','No new milestones yet.')+'</p>')+'</section>';
}
export function goatCongrats58(data,year,en){
 const records=(data.achievements58??[]).filter(r=>r.year===year).sort((a,b)=>a.rank-b.rank);
 if(!records.length)return '';
 const first=records[0],best=first.levels.at(-1);
 return '<button type="button" data-action="goatHonors58" data-tier="'+best+'">'+
 mark58(best,en)+'<strong>'+esc(first.name)+'</strong> · '+(en?'Congratulations on reaching #':'恭喜首次升至历史第 ')+
 first.rank+(en?'!':' 名！')+(records.length>1?' +'+(records.length-1):'')+' ›</button>';
}

// A farewell announcement is a future plan. Only the lifecycle log confirms
// a departure. Do not reveal the private considerations of other teams.
function announcements58(w){
 return Object.entries(w.retirement?.plans??{}).filter(([,p])=>p.status==='announced').map(([id,p])=>({...p,id}));
}
export function retirementNews58(before,w,en){
 const prior=before.lifecycle?.retirements?.length??0;
 const retired=(w.lifecycle?.retirements??[]).slice(prior);
 const plans=announcements58(w).filter(p=>before.retirement?.plans?.[p.id]?.status!=='announced');
 if(!plans.length&&!retired.length)return '';
 const summary=(list,cn,eng)=>{
   if(!list.length)return '';
   const ours=list.filter(x=>x.team===w.club).map(x=>esc(w.players[x.id]?.name??x.id));
   const lead=ours.length?ours[0]:esc(w.players[list[0].id]?.name??list[0].id);
   return '<strong>'+(en?eng:cn)+' '+list.length+'</strong> · '+(ours.length?(en?'Our team · ':'本队 · '):'')+lead+(list.length>1?(en?' and others':' 等'):'');
 };
 return '<button type="button" data-action="retirement58">'+[summary(retired,'正式退役','Retired'),summary(plans,'宣布退役计划','Retirements announced')].filter(Boolean).join(' · ')+' ›</button>';
}
const retirementKey=r=>`${r.id}:${r.endSeason??r.year-1}:${r.date??''}`;
export function clubRetirements74(before,w){
 const already=new Set((before.lifecycle?.retirements??[]).map(retirementKey));
 return (w.lifecycle?.retirements??[]).filter(r=>{
   if(r.team!==w.club||!w.players[r.id]||already.has(retirementKey(r)))return false;
   const last=w.history?.find(h=>h.year===(r.endSeason??r.year-1));
   return (last?.appearances?.[r.id]?.teams?.[w.club]??0)>0||
     before.players[r.id]?.team===w.club||
     (w.market?.moves??[]).some(m=>m.type==='expiration'&&m.id===r.id&&m.team===w.club&&m.date===r.date);
 });
}
export function retirementReferenceLine74(p,en){
 const reference=p.retirementReference74;
 if(!reference)return '';
 const t=(zh,english)=>en?english:zh;
 const d=p.drive80;
 const focus={title:t('争冠与荣誉','Titles and honors'),role:t('场上地位','Role'),pay:t('合同回报','Earnings')};
 const status={leaning:t('倾向赛季后退役','Leaning toward retirement'),playing:t('倾向继续','Wants to play'),review:t('季末再评估','Reassessing after the season'),
   considering:t('考虑退役','Considering retirement'),announced:t('已宣布退役计划','Retirement announced')};
 const cues={fulfilled:t('多年目标已实现','Long-term goals met'),drought:t('多年未再夺冠','Title drought'),
   chase:t('仍有争冠动力','Another shot at a title'),contract:t('尚有合同','Under contract'),
   health:t('伤停较多','Missed time'),role:t('出场机会减少','Reduced role'),
   decline:t('表现或能力下滑','Declining production or skills'),age:t('年龄与恢复压力','Age and recovery')};
 const detail=d?'<p>'+t('最看重','Main goal')+' · '+focus[d.goal]+(d.signals.length?'　'+d.signals.map(s=>cues[s]).join(' · '):'')+
   '</p><p>'+t('意愿越低越可能退役。35 岁起，连续两季低于 36 且本季低于 25 时显示退役倾向。季末结合年龄、出场、健康、市场和合同决定，意向不等于公告。','At 35+, desire below 36 last season and below 25 now signals a lean toward retirement. Age, minutes, health, demand and contracts inform the season-end decision. This is not an announcement.')+'</p>':'';
 const bases=en?{
   historical:'Last documented NBA season, position and playing style.',
   recorded:'NBA seasons on file, position and playing style.',
   position:'Position and playing style.',
 }:{
   historical:'参考最后一季的NBA出场记录、位置和打法。',
   recorded:'参考现有NBA出场记录、位置和打法。',
   position:'参考位置和打法。',
 };
 return '<details class="retirement-reference74" data-raw><summary>'+(d?t('继续出战意愿 ','Desire to play ')+d.desire+'/100 · '+status[d.status]+'　':'')+(
   en?'Retirement reference · Around '+reference.age:'退役年龄参考 · 约 '+reference.age+' 岁')+
   '</summary>'+detail+'<p>'+bases[reference.source]+' '+(en?
     'Health, opportunity and contract commitments can change when the player retires.':'健康、出场机会和合同会影响实际退役时间。')+'</p></details>';
}
export function clubRetirementNotice74(w,records,en){
 const t=(cn,eng)=>en?eng:cn;
 const heading=records.length>1?t('本队球员正式退役','Team retirements'):t('本队球员正式退役','A player retires');
 return '<section class="retire74 memoir74" data-raw'+memoirTheme74(w,w.club)+'>'+memoirClubHeader74(w,w.club,heading,en)+
   '<ul>'+records.map(r=>'<li><div><strong>'+esc(w.players[r.id].name)+'</strong><time>'+
   esc(r.date??r.year)+(Number.isFinite(r.age)?' · '+r.age+t(' 岁',' years old'):'')+'</time></div>'+
   '<button class="btn" type="button" data-action="reel69" data-value="'+esc(r.id)+'">'+t('打开回忆录','Open memoir')+' ›</button></li>').join('')+'</ul>'+
   '<button class="alt" type="button" data-action="dismissRetirement74">'+t('稍后回看','View later')+'</button></section>';
}
export function retirementList58(w,en){
 const t=(cn,eng)=>en?eng:cn;
 const ours=(a,b)=>Number(b.team===w.club)-Number(a.team===w.club);
 const plans=announcements58(w).sort((a,b)=>ours(a,b)||a.endSeason-b.endSeason);
 const retired=[...(w.lifecycle?.retirements??[])].sort((a,b)=>b.year-a.year||ours(a,b));
 const groups=new Map();
 for(const r of retired){
   if(!groups.has(r.year))groups.set(r.year,[]);
   groups.get(r.year).push(r);
 }
 const row=(p,announced)=>{
   const name=esc(w.players[p.id]?.name??p.id);
   const label=announced?(p.farewell?t('告别赛季','Farewell season'):t('已宣布退役','Announced')):t('正式退役','Retired');
   const date=announced?yr(p.endSeason+1)+(en?' season end':' 结束后'):esc(p.date??p.year);
   return '<div class="g58item" data-club="'+(p.team===w.club)+'"><time>'+date+'</time><div>'+
    (w.players[p.id]?'<button type="button" class="link" data-action="directoryPlayer" data-value="'+esc(p.id)+'">'+name+'</button><button type="button" class="link open69" data-action="reel69" data-value="'+esc(p.id)+'">'+t('生涯回望','Career reel')+' ›</button>':name)+
    '<small>'+[label,p.team?esc(p.team):'',p.team===w.club?t('本队','Our team'):'',
      !announced&&Number.isFinite(p.age)?p.age+t(' 岁',' yrs'):''].filter(Boolean).map(x=>'<span>'+x+'</span>').join(' · ')+'</small></div></div>';
 };
 return '<section class="g58list" data-raw><h2>'+t('退役公告','Retirement report')+'</h2>'+
   '<h3>'+t('已宣布 · 待生效','Announced · Pending')+' ('+plans.length+')</h3>'+
   (plans.map(p=>row(p,true)).join('')||'<p>'+t('暂无退役声明。','No pending announcements.')+'</p>')+
   '<h3>'+t('历年正式退役','Retirement history')+' ('+retired.length+')</h3>'+
   ([...groups].map(([year,people],i)=>'<details class="g58group"'+(!i?' open':'')+'><summary>'+year+' · '+people.length+t(' 人',' players')+'</summary>'+people.map(p=>row(p,false)).join('')+'</details>').join('')||'<p>'+t('尚无正式退役记录。','No retirements recorded.')+'</p>')+'</section>';
}

// One frame per recorded season, plus a reunion page. Never infer a debut
// or simultaneous court time from an archived season roster.
export function careerReel69(w,id,en=false){
 const p=w.players[id],t=(cn,eng)=>en?eng:cn;
 if(!p)return [];
 const exits=new Map((w.lifecycle?.retirements??[]).map(r=>[r.id,r]));
 const ageAt=(key,y)=>{
   const a=w.players[key],r=exits.get(key);
   const age=r?.age??a?.age;
   return Number.isFinite(age)?age-((r?.year??a.retiredYear??w.year)-y):null;
 };
 const years=[...(w.history??[])];
 if(!years.some(h=>h.year===w.year))years.push({year:w.year,season:w.season,post:w.post,appearances:w.lifecycle?.season?.appearances});
 const played=years.filter(h=>h.season?.[id]?.gp||h.post?.[id]?.gp).sort((a,b)=>a.year-b.year);
 const honors=w.career?.accolades?.[id]??[],labels={champion:t('总冠军','Champion'),fmvp:'FMVP',mvp:'MVP',dpoy:'DPOY',allNBA:t('最佳阵容','All-NBA'),allDefense:t('最佳防守阵容','All-Defense'),roy:t('最佳新秀','ROY'),allStar:t('全明星','All-Star')};
 const first=played.find(h=>Object.keys(h.appearances?.[id]?.teams??{}).length);
 const teams=Object.keys(first?.appearances?.[id]?.teams??{});
 const cohort=Object.entries(first?.appearances??{}).filter(([k,a])=>k!==id&&w.players[k]&&teams.some(team=>a.teams?.[team]>0))
   .map(([k])=>({name:w.players[k].name,out:exits.get(k)?.year??w.players[k].retiredYear,active:w.players[k].status==='active'}))
   .sort((a,b)=>(a.out??Infinity)-(b.out??Infinity)||a.name.localeCompare(b.name));
 const stats=(h,key)=>{
   const s=h[key]?.[id];
   if(!s?.gp)return '';
   return (key==='season'?t('常规赛','Season'):t('季后赛','Playoffs'))+'  '+s.gp+t(' 场',' GP')+'   ·   '+
    [[s.pts,'分','PTS'],[s.orb+s.drb,'篮板','REB'],[s.ast,'助攻','AST']].filter(([n])=>Number.isFinite(n)).map(([n,zh,eng])=>(n/s.gp).toFixed(1)+' '+t(zh,eng)).join('   ');
 };
 const frames=played.map((h,i)=>{
   const clubs=Object.keys(h.appearances?.[id]?.teams??{}).join(' / ');
   const ending=cohort.filter(a=>a.out===h.year+1);
   const badges=Object.keys(labels).filter(k=>honors.some(x=>x.year===h.year&&x.award===k)).map(k=>labels[k]);
   const age=ageAt(id,h.year);
   const older=Object.keys(h.season??{}).filter(k=>h.season[k]?.gp&&ageAt(k,h.year)>age).length;
   const notes=[];
   if(i>0&&cohort.length){
     const gone=cohort.filter(a=>a.out&&a.out<=h.year).length;
     if(gone===cohort.length)notes.push(t('最初的那批队友已经全部退役。这一季，你仍在场上。','The entire first group has retired. You are still playing.'));
     else if(gone&&!ending.length)notes.push(t('最初的队友中，已经有 ','From that first group, already retired · ')+gone+' / '+cohort.length+t(' 人退役。',''));
   }
   if(h===first&&cohort.length)notes.push(t('那一年，同季效力于 ','That year at ')+teams.join(' / ')+t(' 的还有 ',' alongside ')+cohort.slice(0,4).map(a=>a.name).join(' · ')+(cohort.length>4?t(' 等人',' and others'):''));
   if(ending.length)notes.push(t('这一季过后，最初的队友中告别联盟的有 ','From that first group, retiring after this season · ')+ending.map(a=>a.name).join(' · '));
   if(age>=33&&h.season?.[id]?.gp)notes.push(t('当季有出场且年龄已知的球员中，年长者有 ','Older players with recorded age and regular-season minutes · ')+older+t(' 人',''));
   return {time:yr(h.year+1),label:[clubs,age>0?age+t(' 岁',' yrs'):''].filter(Boolean).join('   ·   '),
    title:!i?t('档案的第一页','First season on file'):badges.includes(labels.champion)?t('捧杯之年','A championship year'):i===played.length-1?t('最近的出场记录','Latest season on file'):t('赛季足迹','Season memories'),
    lines:[stats(h,'season'),stats(h,'post'),badges.join('  ·  '),...notes].filter(Boolean)};
 });
 const ended=exits.get(id),gp=played.reduce((n,h)=>n+(h.season?.[id]?.gp??0),0);
 frames.push({time:ended?.date??ended?.year??p.retiredYear??w.date,title:p.status==='retired'?t('告别赛场','Farewell'):t('回望来路','Looking back'),
   label:played.length?played.length+t(' 个赛季 · 常规赛 ',' seasons · ')+gp+t(' 场',' regular games'):t('暂无出场记录','No recorded appearances'),
   lines:cohort.length?[yr(first.year+1)+'  ·  '+teams.join(' / ')+t('  最初的队友中已有 ','  First teammates retired · ')+cohort.filter(x=>x.out).length+' / '+cohort.length+t(' 人退役','')]:[],
   cohort:cohort.map(a=>[a.name,a.out?a.out+t(' 退役',' retired'):a.active?t('在队','On roster'):t('未见退役记录','No retirement on file')])});
 return frames;
}

export function playReel69(dialog,w,id,en){
 const root=dialog.querySelector('.reel69'),frames=careerReel69(w,id,en);
 const t=(cn,eng)=>en?eng:cn,prev=root.querySelector('.prev69'),next=root.querySelector('.next69'),play=root.querySelector('.play69');
 let i=0,timer,auto=frames.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
 const stop=()=>clearTimeout(timer);
 dialog.addEventListener('close',stop,{once:true});
 function draw(){
   stop();
   const f=frames[i];
   if(i===frames.length-1)auto=false;
   root.querySelector('article').innerHTML='<div class="date69"><b>'+esc(f.time)+'</b><span>'+esc(f.label)+'</span></div><h3>'+esc(f.title)+'</h3>'+
     f.lines.map(line=>'<p>'+esc(line)+'</p>').join('')+(f.cohort?.length?'<ul>'+f.cohort.map(([name,status])=>'<li>'+esc(name)+'<small>'+esc(status)+'</small></li>').join('')+'</ul>':'');
   root.querySelector('article').scrollTop=0;
   root.querySelector('output').textContent=(i+1)+' / '+frames.length;
   root.querySelector('input').value=i;
   prev.disabled=i===0;next.disabled=i===frames.length-1;
   play.disabled=frames.length===1;
   play.textContent=auto?t('暂停','Pause'):next.disabled?t('重播','Replay'):t('播放','Play');
   if(auto)timer=setTimeout(function tick(){
     if(!root.isConnected||!dialog.open)return;
     if(document.hidden){timer=setTimeout(tick,1000);return;}
     i++;draw();
   },5300);
 }
 prev.onclick=()=>{auto=false;i--;draw();};
 next.onclick=()=>{auto=false;i++;draw();};
 play.onclick=()=>{if(next.disabled)i=0;auto=!auto;draw();};
 const slider=root.querySelector('input');
 slider.max=frames.length-1;
 slider.oninput=()=>{auto=false;i=Number(slider.value);draw();};
 draw();
}

function memoirClubHeader74(w,team,title,en){
 const brand=clubDisplay(w,team);
 return '<header class="memoir-team74">'+
   '<span aria-hidden="true">'+clubMark(w,team)+'</span><div><small>'+esc(en?brand.name:brand.short)+'</small><h2>'+esc(title)+'</h2></div></header>';
}

function memoirTheme74(w,team){
 const [primary,trim,ink]=clubDisplay(w,team).colors;
 return ' style="--memoir-primary:'+primary+';--memoir-trim:'+trim+';--memoir-ink:'+ink+'"';
}

export function reelShell69(name,en,w,id){
 const t=(cn,eng)=>en?eng:cn;
 const p=w?.players[id],exit=w?.lifecycle?.retirements?.find(r=>r.id===id);
 const team=w&&(exit?.team??p?.team??p?.former??w.club);
 return '<section class="reel69 memoir74" data-raw'+(w?memoirTheme74(w,team):'')+'>'+(
   w?memoirClubHeader74(w,team,name,en):'<h2>'+esc(name)+'</h2>')+
   '<small>'+t('生涯回忆录 · 本宇宙记录','Career memoir · This timeline')+'</small><article></article>'+
   '<input type="range" min="0" aria-label="'+t('赛季进度','Season progress')+'"><footer><output></output><button type="button" class="alt prev69">'+t('上一幕','Back')+
   '</button><button type="button" class="btn play69"></button><button type="button" class="alt next69">'+t('下一幕','Next')+'</button></footer></section>';
}
