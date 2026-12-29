import {esc} from './views.js?v=0.9.18.50';
import {portraits} from './portrait-credits.js?v=0.9.18.50';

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
 names.map(n=>'<th>'+n+'</th>').join('')+'<th>'+(en?'Since 2003':'较开档')+'</th></tr></thead><tbody>'+
 rows.map(p=>'<tr data-goat-name="'+esc(p.name)+'"><td>'+p.rank+'</td><td><button class="g45link"'+details(p)+'>'+picture(p,players)+'<span>'+esc(p.name)+(p.club?' <small>'+esc(p.club)+'</small>':'')+'</span></button></td>'+
 '<td><strong>'+f(p.score)+'</strong></td>'+p.parts.map((v,i)=>'<td title="'+names[i]+'">'+f(v)+'</td>').join('')+
 '<td>'+(p.opening?p.opening.rank===p.rank?'—':p.opening.rank>p.rank?'↑ '+(p.opening.rank-p.rank):'↓ '+(p.rank-p.opening.rank):en?'New':'新入榜')+'</td></tr>').join('')+'</tbody></table><p class="g45empty" hidden>'+(en?'No matches':'没有匹配球员')+'</p></div>';
}
function eras(d,en){
 const t=(a,b)=>en?b:a;
 return '<div class="g45scroll" data-local39><p>'+t('同一支球队在连续六季内至少三冠，重叠且共享冠军的窗口合并。按王朝延续原分 D 排序。展开单季可看夺冠产出份额和本次延续原分。','Three titles within six seasons. Windows sharing a title merge. Ranked by continuity (D). Expand a year to see production shares and continuity.')+'</p><div class="g45dyn">'+d.eras.slice().reverse().map(e=>{
 const totals={};for(const y of e.titles)for(const x of y.parts){const r=totals[x.id]??={name:x.name,value:0};r.value+=x.link}
 return '<article><header><b>'+esc(e.titles[0].team)+'</b> '+e.start+' – '+e.end+'<strong>'+e.titles.length+t(' 冠',' titles')+'</strong></header>'+
 '<small>'+t('王朝延续 · 前三','Continuity · Top three')+'</small>'+
 Object.values(totals).sort((a,b)=>b.value-a.value).slice(0,3).map(x=>'<div class="g45bar"><span>'+esc(x.name)+'</span><meter min="0" max="'+(e.titles.length-1)+'" value="'+x.value+'"></meter><b>'+'D '+f(x.value)+'</b></div>').join('')+
 e.titles.map(y=>'<details><summary>'+yr(y.year)+' · '+esc(y.team)+'</summary><p>'+(y.postWeight?t('季后赛产出占比','Playoff production shares'):t('常规赛替代 · 无延续加分','Regular-season proxy · No continuity credit'))+'</p>'+y.parts.map(x=>'<div class="g45split"><span>'+esc(x.name)+'</span><b>'+pct(x.part)+'　D +'+f(x.link)+'</b></div>').join('')+'</details>').join('')+'</article>';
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
 return '<article class="g45rules"><h2>'+t('六项相加 · 100 分制','Six components · 100 points')+'</h2><p>'+t('F(x) = 1 − exp(−x)，累积收益递减。开档截至 2003 年总决赛，此后只读取本宇宙已公布奖项和赛季记录。','F(x) = 1 − exp(−x) gives diminishing returns. Records through the 2003 Finals are followed by published awards and results from this universe.')+'</p>'+
 formulas.map(([formula,desc],i)=>'<section><h3>'+columns(en)[i]+'</h3><b>'+formula+'</b><p>'+desc+'</p></section>').join('')+
 '<p>'+t('R12 使用得分、相对效率、助攻、失误、篮板、盖帽、抢断、犯规、胜率和出勤。领先组取球队数的 40% 向上取整，最少 3 人、最多 10 人。','R12 uses scoring, relative efficiency, assists, turnovers, rebounds, blocks, steals, fouls, wins and availability. Compare to 40% of team count rounded up, between 3 and 10 players.')+'</p>'+
 '<h3>'+t('跨年代估计','Era adjustments')+'</h3><p>'+t('H 为正式荣誉原分与估计原分之和。MVP 从 1956 年起设立，此前按同季产出分配折扣份额。FMVP 从 1969 年起设立，1950–68 年按总决赛两队效率、产出和胜负分配，早于 1950 年不推算。防守一阵与最佳防守球员分别始于 1969、1983 年，缺项时参考球队防守、上场时间、篮板和已记录的防守表现。估计只用于评分，无法还原真实投票。','H includes observed honors and estimated credit. Before 1956, the model estimates MVP shares from relative production. Before 1969, it uses Finals box scores and series outcomes from both teams, starting in 1950. For missing All-Defensive First Team (before 1969) and DPOY (before 1983), it uses team defense, minutes, rebounds and recorded defensive evidence. These estimates affect scores only. They cannot reconstruct actual votes.')+'</p>'+
 '<p>'+t('史料中 PER 和 WS/48 从 1952 年起，BPM 从 1974 年起，正负值从 1997 年起。无 BPM 时参考同季轮换球员的相对产出。仅有相对真实命中率时下调估计可信度，若连篮板和分钟都缺失，年度表现与同期中位数各占一半。有 BPM 时按已记录指标重分。DPM、EPM 未收录。1947–49 年以常规赛代替季后赛。模拟高阶值由本宇宙比赛生成。','Historical PER and WS/48 begin in 1952, BPM in 1974 and plus-minus in 1997. Before BPM, use peer-adjusted production with less confidence when only relative TS% is available. If both rebounds and minutes are missing, blend production equally with the peer median. Once BPM is tracked, available metrics are reweighted. DPM and EPM are unavailable. Regular-season shares stand in for 1947–49. Simulated impact comes from archived games.')+'</p></article>';
}
export function goatPage45(d,tab,en,players){
 const t=(a,b)=>en?b:a;
 const head='<div class="page-head" data-raw><h1 class="page-title">'+t('GOAT 追逐','GOAT Chase')+'</h1>';
 if(!d?.top)return head+'</div><p>'+esc(d?.error||t('正在核对历史档案…','Reading career records…'))+'</p>';
 return head+'<div class="g45tabs">'+[['all',t('历史前 100','Top 100')],['active',t('现役追逐','Active')],['eras',t('球队王朝','Dynasties')],['rules',t('评分公式','Formula')]].map(([k,label])=>'<button type="button" data-action="goatTab45" data-value="'+k+'" aria-pressed="'+(tab===k)+'">'+label+'</button>').join('')+'</div>'+(['active','all'].includes(tab)?'<input id="goatSearch45" type="search" placeholder="'+t('搜索球员','Find a player')+'" aria-label="'+t('搜索球员','Find a player')+'">':'')+'</div>'+
 '<div class="g45" data-raw>'+(tab==='eras'?eras(d,en):tab==='rules'?'<div class="g45scroll" data-local39>'+rules45(d,en)+'</div>':board(d,tab,en,players))+'</div>';
}
export function goatDetail45(d,id,en,players){
 const t=(a,b)=>en?b:a,p=d.top.concat(d.active).find(x=>x.id===id);if(!p)return '';
 const src=p.photo??portraits[id];
 const links=src?'<a href="'+esc(src.source)+'" target="_blank" rel="noreferrer">'+esc(src.credit||p.name)+'</a> · '+(src.terms?'<a href="'+esc(src.terms)+'" target="_blank" rel="noreferrer">'+esc(src.license)+'</a>':esc(src.license)):'';
 const awards=Object.keys(d.weights).map((k,i)=>p.h[k]?labels(en)[i]+' × '+p.h[k]:'').filter(Boolean);
 return '<article class="g45bio" data-raw><div class="g45title">'+picture(p,players)+'<div><small>#'+p.rank+' · '+esc(p.club||t('历史档案','Career archive'))+'</small><h2>'+esc(p.name)+'</h2><b>'+f(p.score)+' / 100</b></div></div><div class="g45line">'+p.parts.map((x,i)=>'<div>'+columns(en)[i]+'<b>'+f(x)+'</b></div>').join('')+'</div>'+
 '<p>'+p.gp+t(' 场',' GP')+'　'+p.pts+' PTS　'+p.reb+' REB　'+p.ast+' AST</p><p>'+t('正式荣誉原分 ','Official honors ')+f(p.official??p.raw)+'　'+awards.join(' · ')+'</p>'+
 (p.estimated>0&&p.withoutRank?'<p>'+t('若全联盟关闭缺奖估计','Excluding estimated awards league-wide')+' · #'+p.withoutRank+' · '+f(p.withoutScore)+' / 100</p>':'')+
 (p.estimated>0?'<details><summary>'+t('跨年代估计原分 +','Estimated era credit +')+f(p.estimated)+t('　不计入正式奖项','　Excluded from official awards')+'</summary><p>MVP +'+f(p.estimates.mvp)+' · FMVP +'+f(p.estimates.fmvp)+' · '+t('防守 +','Defense +')+f(p.estimates.defense)+'</p>'+(p.estimates.series?.length?'<p>'+t('各年总决赛估计份额　','Estimated Finals shares　')+p.estimates.series.map(s=>yr(s.year)+' '+pct(s.share)).join(' · ')+'</p>':'')+'</details>':'')+
 '<h3>'+t('巅峰三季','Three best seasons')+' · '+t('等效巅峰季 ','Elite seasons ')+f(p.elite)+'</h3>'+
 p.peak.map(x=>'<div class="g45split"><span>'+yr(x.year)+'　'+x.badges.map(k=>labels(en)[Object.keys(d.weights).indexOf(k)]).join(' · ')+'</span><b>q '+f(x.q)+'　+'+f(28*x.level/3)+'</b></div>').join('')+
 '<p>'+t('同季五项全取','Five honors in one season')+'　'+(p.sweeps.map(yr).join(' / ')||'—')+'</p>'+
 '<h3>'+t('高阶表现 · 最强五季','Impact · Top five seasons')+'</h3>'+metricTable45(p.impact,en)+
 (p.impact.some(x=>x.earlyEstimate)?'<p>'+t('＊早期赛季以相对真实命中率与同期产出估算，跨年代比较的把握较低。','＊Early estimates use relative TS% and peer-adjusted production.')+'</p>':'')+
 (p.missingImpact?.length?'<p>'+t('未计入高阶评分的赛季（比赛明细不足）　','Incomplete records excluded from impact scoring　')+p.missingImpact.map(yr).join(' / ')+'</p>':'')+
 (Object.keys(p.firsts).length?'<details><summary>'+t('同季轮换球员中排名第一（含并列）','League leads among rotation players, including ties')+'</summary>'+Object.entries(p.firsts).map(([key,list])=>'<div class="g45split"><b>'+({bpm:'BPM',ws48:'WS/48',per:'PER',rTS:'rTS',pm100:'±/100',onOff:'On/Off'}[key])+' × '+list.length+'</b><span>'+list.map(yr).join(' / ')+'</span></div>').join('')+'</details>':'')+
 (p.splits.length?'<details><summary>'+t('查看全部有正负值的赛季','All seasons with plus-minus')+'</summary>'+metricTable45(p.splits,en)+'</details>':'')+
 '<p>'+t('rTS 以百分点计。± 为在场百回合净胜分，On/Off 为在场与离场的净胜分差。横线表示未收录，VORP 只展示。','rTS is in percentage points. ± is net rating on the court. On/Off compares on-court and bench net ratings. Dashes mean unavailable. VORP is for context.')+'</p>'+
 '<h3>'+t('冠军贡献与王朝延续','Championships and continuity')+'　C '+f(p.c)+'　D '+f(p.d)+'</h3>'+
 p.credits.map(x=>'<div class="g45split"><span>'+yr(x.year)+' · '+esc(x.team)+(x.fmvp?' · FMVP':'')+(x.fallback?t(' 常规赛替代',' Regular-season proxy'):'')+'　'+t('队内','Team ')+'#'+x.place+' · '+pct(x.part)+(x.field?' · L '+f(x.field):'')+'</span><b>C +'+f(x.core)+'　D +'+f(x.link)+'</b></div>').join('')+'<p class="g45credit">'+links+'</p></article>';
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
