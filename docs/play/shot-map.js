// Deliberately keep coarse historical attempts out of this court.
export function shotMap(rows,benchmarks,t,ledger=0,compact=false){
  const zones={},league={},seen=new Set();
  let detailed=0,total=0;
  function merge(map,key,data){
    const z=map[key]??={made:0,attempts:0,expected:0};
    for(const field of Object.keys(z))z[field]+=data[field]??0;
  }
  for(const r of rows){
    if(r.status!=='played')continue;
    total+=r.line.fga;
    for(const z of Object.values(r.zones??{}))for(const [key,c] of Object.entries(z.cells??{})){
      merge(zones,key,c);detailed+=c.attempts;
    }
    const sample=r.year+'-'+r.phase;
    if(!seen.has(sample)){
      seen.add(sample);
      for(const [key,c] of Object.entries(benchmarks?.[r.year]?.[r.phase]??{}))merge(league,key,c);
    }
  }
  if(!detailed)return '';
  const colors=['#ff904b','#ffda41','#68c0f3','#e5e6e5','#d2d8e1'];
  const keys=[t('高于平均','Above average'),t('接近平均','Near average'),t('低于平均','Below average'),t('无出手','No attempts'),t('缺联盟样本','No benchmark')];
  const pct=(n,d)=>d?(100*n/d).toFixed(1)+'%':'—';
  const point=(r,deg)=>[400+r*Math.sin(deg*Math.PI/180),82+r*Math.cos(deg*Math.PI/180)].map(v=>v.toFixed(2)).join(' ');
  function band(r,R,a,b){
    return 'M'+point(r,a)+' A'+r+' '+r+' 0 0 0 '+point(r,b)+' L'+point(R,b)+' A'+R+' '+R+' 0 0 1 '+point(R,a)+'Z';
  }
  const cells=[
    ['arcLeft','左翼三分','Left wing 3','M0 126H326L271 394L224 650H0Z',137,522],
    ['arcRight','右翼三分','Right wing 3','M800 126H474L529 394L576 650H800Z',663,522],
    ['arcTop','弧顶三分','Top 3','M326 126H474L529 394L576 650H224Z',400,512],
    ['leftCorner','左底角三分','Left corner 3','M0 0H66V126H0Z',33,57],
    ['rightCorner','右底角三分','Right corner 3','M734 0H800V126H734Z',767,57],
    ['baseLeft','左底线中投','Left baseline','M66 0H400V82L'+point(337,-57)+' A337 337 0 0 1 66 126Z',107,89],
    ['baseRight','右底线中投','Right baseline','M734 0H400V82L'+point(337,57)+' A337 337 0 0 0 734 126Z',693,89],
    ['wingLeft','左翼中投','Left mid-range',band(250,337,-57,-22),214,303],
    ['wingRight','右翼中投','Right mid-range',band(250,337,22,57),586,303],
    ['elbow','正面中投','Central mid-range',band(250,337,-22,22),400,364],
    ['shortLeft','左侧近投','Left short','M150 0H400V82L'+point(250,-24)+' A250 250 0 0 1 150 82Z',212,110],
    ['shortRight','右侧近投','Right short','M650 0H400V82L'+point(250,24)+' A250 250 0 0 0 650 82Z',588,110],
    ['shortCenter','正面近投','Central short',band(132,250,-24,24),400,267],
    ['restricted','限制区','Restricted area','M268 0H532V82A132 132 0 0 1 268 82Z',400,174]
  ];
  // A Finals split still compares to the season's full playoff field.
  const baseline=rows.every(row=>row.phase==='playoffs')?t('联盟季后赛','League playoffs'):t('联盟','League');
  const paths=[],labels=[],items=[];
  for(const [key,zh,en,path,x,y] of cells){
    const z=zones[key]??{made:0,attempts:0},l=league[key];
    const n=z.attempts,title=t(zh,en),fg=pct(z.made,n),count=z.made+'/'+n;
    const avg=pct(l?.made,l?.attempts),expected=pct(z.expected,n);
    const gap=l?.attempts&&n?z.made/n-l.made/l.attempts:null;
    const index=!n?3:gap==null?4:gap>.03?0:gap<-.03?2:1;
    const info=title+' · '+fg+' ('+count+') · '+t('预期','Expected')+' '+expected+' · '+baseline+' '+avg;
    paths.push('<path data-shot-cell="'+key+'" tabindex="0" aria-label="'+info+'" fill="'+colors[index]+'" d="'+path+'"><title>'+info+'</title></path>');
    labels.push('<text x="'+x+'" y="'+y+'" font-size="'+(key.endsWith('Corner')?15:19)+'">'+fg+
      '<tspan x="'+x+'" dy="21" font-size="'+(key.endsWith('Corner')?13:15)+'" font-weight="500">'+count+'</tspan></text>');
    items.push('<tr><td>'+title+'</td><td>'+count+'</td><td>'+pct(n,detailed)+'</td><td>'+fg+'</td><td>'+expected+'</td><td>'+avg+'</td></tr>');
  }
  const svg='<svg class="shot-map" viewBox="0 0 800 650" role="group" aria-label="'+t('十四区模拟投篮热图','14-region shot chart')+'">'+
    '<g stroke="#fff" stroke-width="2" fill="none">'+paths.join('')+'</g>'+
    '<g stroke="#fff" stroke-width="5" fill="none" pointer-events="none">'+
    '<path d="M66 0V126A337 337 0 0 0 734 126V0 M268 0V298H532V0 M300 298A100 100 0 0 0 500 298 M344 52H456 M400 52V62 M329 82A71 71 0 0 0 471 82 M300 650A100 100 0 0 1 500 650"/>'+
    '<circle cx="400" cy="82" r="20"/></g><g fill="#10233c" text-anchor="middle" font-weight="750" pointer-events="none">'+labels.join('')+'</g></svg>';
  const legend=keys.map((k,i)=>i<4||Object.keys(zones).some(k=>!league[k]?.attempts)?
    '<span><i style="background:'+colors[i]+'"></i>'+k+'</span>':'').join('');
  if(compact)return '<div class="shot-court">'+svg+'</div><div class="shot-legend">'+legend+
    '<span title="'+t('有落点记录的出手 / 总出手','Mapped shots / total attempts')+'">'+detailed+' / '+Math.max(total,ledger)+'</span></div>';
  return '<div class="shot-layout"><div><div class="shot-court">'+svg+'</div><div class="shot-legend">'+legend+'</div></div>'+
    '<div><h4>'+t('细分落点','Shot locations')+' · '+detailed+' / '+Math.max(total,ledger)+'</h4><p class="sub">'+
    t('出手占比以有十四区落点的出手为分母。按所选赛季与赛事的联盟同区命中率着色，差距在 3 个百分点内为接近平均。图中显示实际命中率与命中/出手。分区为模拟示意，早期比赛不补造落点。','Compared to the same zone, seasons and competition. Within 3 percentage points is near average. Labels show FG% and FGM/FGA. Simulated locations only, no retroactive estimates.')+
    '</p><div class="tablewrap"><table><thead><tr><th>'+t('区域','Region')+'</th><th>FGM/A</th><th>'+t('出手占比','Share')+'</th><th>FG%</th><th>'+t('预期','xFG%')+'</th><th>'+t('联盟','League')+'</th></tr></thead><tbody>'+
    items.join('')+'</tbody></table></div></div></div>';
}
