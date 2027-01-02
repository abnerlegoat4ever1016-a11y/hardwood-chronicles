import {esc} from './views.js?v=0.9.18.88';
const labels={honors:['个人荣誉','Honors'],seasonStats:['赛季数据','Season production'],
 careerRecords:['历史累计纪录','Career records'],advanced:['高阶数据','Advanced stats'],titles:['冠军贡献','Title credit']};
const awards={mvp:'MVP',fmvp:'FMVP',allNBA1:'最佳一阵',allNBA2:'最佳二阵',allNBA3:'最佳三阵',dpoy:'最佳防守球员',
 allDefense1:'最佳防守一阵',allDefense2:'最佳防守二阵',allStar:'全明星',roy:'最佳新秀',mip:'最快进步',
 scoring:'得分王',rebounds:'篮板王',assists:'助攻王',steals:'抢断王',blocks:'盖帽王',
 eastMvp:'东决 MVP',westMvp:'西决 MVP',cupMvp:'杯赛 MVP',doubleMvp:'同季双 MVP 叠加'};
const awardsEn={allNBA1:'All-NBA First',allNBA2:'All-NBA Second',allNBA3:'All-NBA Third',dpoy:'Defensive Player of the Year',
 allDefense1:'All-Defensive First',allDefense2:'All-Defensive Second',allStar:'All-Star',roy:'Rookie of the Year',mip:'Most Improved',
 scoring:'Scoring leader',rebounds:'Rebounding leader',assists:'Assists leader',steals:'Steals leader',blocks:'Blocks leader',
 eastMvp:'East Finals MVP',westMvp:'West Finals MVP',cupMvp:'Cup MVP',doubleMvp:'Same-season MVP + Finals MVP'};
const t=(en,zh,english)=>en?english:zh;
const n=x=>Number.isFinite(x)?x.toFixed(2):'—';
const pct=x=>Number.isFinite(x)?(x*100).toFixed(1)+'%':'—';
const phase=(en,name)=>name==='regular'?t(en,'常规赛','Regular season'):t(en,'季后赛','Playoffs');
const safe=x=>esc(String(x??'—'));
const section=(name,body)=>'<details class="goat83-section"><summary>'+safe(name)+'</summary>'+body+'</details>';
const table=(headers,rows)=>rows.length?'<div class="g45metrics" data-local39 tabindex="0"><table><thead><tr>'+
 headers.map(h=>'<th>'+safe(h)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+
 r.map(v=>'<td>'+safe(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'<p>—</p>';
const number=(en,y)=>t(en,y+' 年结束',String(y));
export function detail84(d,en,players,{picture}){
 const chosen=(zh,eng)=>t(en,zh,eng);

 const obs=d.observed85??[];
 const advancedLabel=obs.some(x=>x.rank)?n(d.parts.advanced):obs.some(x=>Object.keys(x.values).length)?chosen('未参评','Unranked'):chosen('缺资料','Unavailable');
 const score=Object.entries(labels).map(([k,label])=>'<div>'+hint86(k,chosen(...label),en)+'<b>'+(k==='advanced'?advancedLabel:n(d.parts[k]))+'</b></div>').join('');
 const awardsTable=table([chosen('赛季','Season'),chosen('荣誉','Award'),chosen('基础分','Base'),chosen('票数／理论满分','Vote points / max'),chosen('投票加分','Vote bonus')],
   d.awards.map(a=>[number(en,a.year),en?(awardsEn[a.award]??a.award):(awards[a.award]??a.award),n(a.base),a.vote?.join(' / '),a.vote?n(a.bonus):'—']));
 const seasonRows=['regular','playoffs'].flatMap(p=>d[p].map(r=>[number(en,r.year),phase(en,p),r.games,n(r.value),pct(r.sample),
   r.peak?chosen('巅峰','Peak'):chosen('延续','Longevity'),r.metrics.join(' / ').toUpperCase(),n(r.points*(p==='regular'?.6:.4))]));
 const seasons=table([chosen('赛季','Season'),chosen('阶段','Phase'),chosen('场次','Games'),chosen('场均值','Per game'),
   chosen('样本','Sample'),chosen('归属','Counted as'),chosen('实测项目','Recorded fields'),chosen('计入总分','Points')],seasonRows);
 const career=table([chosen('阶段','Phase'),chosen('项目','Stat'),chosen('累计值','Total'),chosen('名次','Rank'),chosen('有记录赛季','Seasons covered'),chosen('得分','Points')],
   d.records.map(r=>[phase(en,r.phase),r.field.toUpperCase(),r.value,r.rank,r.coverage,n(r.points)]));
 const state={scored:chosen('前三','Top 3'),outside:chosen('未进前三','Outside top 3'),sample:chosen('出场样本不足','Below minutes / games threshold'),missing:chosen('无可核实数据','Unavailable'),derived:chosen('仅有推算值','Estimates only'),incomplete:chosen('可比数据不足','Insufficient coverage')};
 const metric=(r,k)=>Number.isFinite(r.values[k])?r.values[k]:Number.isFinite(r.approx?.[k])?'≈'+r.approx[k]:'—';
 const adv='<p>'+chosen('按总决赛年份显示。0.00 表示参评未进前三。— 表示缺档或未参评。≈ 表示由已舍入分项推算，仅供查看，不计分。未完赛季不评。','Finals year. Zero means ranked outside the top three. Dashes mean unavailable or unranked. Estimates (≈) use rounded components and do not score. Completed seasons only.')+'</p>'+
   table([chosen('赛季','Season'),chosen('阶段','Phase'),chosen('状态','Status'),chosen('名次 / 人数','Rank / pool'),chosen('得分','Points'),'BPM','VORP','WS','WS/48',chosen('计排名指标','Ranked metrics')],
   obs.map(r=>[number(en,r.year),phase(en,r.phase),state[r.status],r.rank?r.rank+' / '+r.peers:'—',n(r.points),...['bpm','vorp','ws','ws48'].map(k=>metric(r,k)),r.columns?.map(k=>k==='ws48'?'WS/48':k.toUpperCase()).join(' · ')]));
 const titles=table([chosen('赛季','Season'),chosen('球队','Team'),chosen('季后赛份额','Playoff share'),chosen('总决赛份额','Finals share'),
   chosen('原分','Raw'),chosen('折算','Multiplier'),chosen('实得','Points')],
   [...d.titles].sort((a,b)=>a.year-b.year).map(r=>[number(en,r.year),r.team,pct(r.whole),pct(r.finalShare),n(r.raw),pct(r.multiplier),n(r.points)]));
 return '<article class="g45bio goat83-bio" data-raw><div class="g45title">'+picture(d,players)+'<div><small>#'+d.rank+'</small><h2>'+
   safe(d.name)+'</h2><b>'+n(d.score)+'</b>'+'</div></div><div class="g45line">'+score+'</div>'+
   '<p>'+chosen('「—」表示资料未得到核实或该项不适用。榜单截止至 ','“—” means unavailable or inapplicable. Records through ')+safe(d.asOfDate)+'</p>'+
   section(chosen(...labels.honors),awardsTable)+section(chosen(...labels.seasonStats),seasons)+
   section(chosen(...labels.careerRecords),career)+section(chosen(...labels.advanced),adv)+section(chosen(...labels.titles),titles)+'</article>';
}
const notes86={
 "overview": [
  "总分由个人荣誉、赛季数据、历史累计纪录、高阶数据与冠军贡献相加。点击球员可查逐季和逐冠明细。",
  "Honors, season production, career records, advanced stats and title credit add up to the total. Select a player to inspect seasons and championships."
 ],
 "honors": [
  "MVP 从 110 分递减。FMVP 从 90 分递增。前两次累计均为 200 分。双 MVP 同季额外 20 分，高等级防守荣誉与数据王可增加叠加分。核实票数最多增加奖项基础分的 5%。",
  "MVP decreases from 110 points and Finals MVP increases from 90. Two of either award total 200. A same-season double adds 20 points, with additional credit for defensive honors and statistical titles. Verified vote shares add up to 5%."
 ],
 "seasonStats": [
  "场均得分 + 0.5 × 助攻 + 0.4 ×（篮板 + 抢断 + 盖帽）。常规赛与季后赛各取表现最好的三季计入巅峰，其余季归入延续。两阶段按 60% 和 40% 合并。历史累计排位单独计分。",
  "Points + 0.5 × assists + 0.4 × (rebounds + steals + blocks), per game. The best three results in each phase score as peak. Other seasons score as longevity. Regular season and playoffs account for 60% and 40%. Career record placements score separately."
 ],
 "careerRecords": [
  "生涯累计按常规赛和季后赛分榜。只计有记录的项目，按当前历史名次一次计分。",
  "Regular season and playoff totals rank separately. Only documented stats count, once per current career rank."
 ],
 "advanced": [
  "同一季的合格球员按实际可用的同口径指标比较。常规赛前三最多 15、10、5 分，季后赛最多 10、6、4 分。缺项降低积分覆盖，早期没有实测的项目保留空白。",
  "Qualifying players are compared on shared metrics within each season. The regular-season top three earn up to 15, 10 and 5, and the playoff top three up to 10, 6 and 4. Metric coverage scales the awards."
 ],
 "titles": [
  "一冠分配 100 分。有完整总决赛记录时，全部季后赛占 80%，总决赛占 20%。贡献按实际个人表现和出勤分配，生涯逐冠按原分从高到低乘 0.85 的次方。",
  "A title allocates 100 points. When complete Finals records are available, the whole playoff run carries 80% and the Finals 20%. Individual production and exposure determine the shares. Career title credit decays by 0.85, strongest run first."
 ],
 "dynasty": [
  "六季内至少三冠，重叠区间合并。每冠全队共 100 原始分，个人生涯递减另算。",
  "Three championships in six seasons. Overlapping windows merge. Each title has 100 team points before individual career adjustments."
 ]
};
export function hint86(key,label,en){
 return '<span data-hint-anchor="goat86-'+key+'">'+safe(label)+'</span><span data-hint="goat86-'+key+'">'+safe(notes86[key][en?1:0])+'</span>';
}
export function dynasty84(d,en){
 return '<div class="g45" data-raw><div class="g45scroll" data-local39><p>'+
  hint86('dynasty',t(en,'球队王朝与逐冠贡献','Dynasties and title shares'),en)+
  '</p><div class="g45dyn">'+[...(d.eras??[])].reverse().map(e=>'<article><header><b>'+safe(e.team)+'</b> '+e.start+' – '+e.end+
  '</header>'+e.titles.map(r=>section(r.year+' · '+r.team,table([t(en,'球员','Player'),t(en,'团队份额','Team share'),
    t(en,'原分','Raw points')],r.parts.map(p=>[p.name,pct(p.part),n(p.raw)])))).join('')+'</article>').join('')+'</div></div></div>';
}
