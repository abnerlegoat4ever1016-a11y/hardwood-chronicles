export const shotOrigins=[['catch','接球直接终结','Catch finish'],['backdown','接球背打创造空间','Catch and back down'],
    ['roll','掩护顺下','Roll finish'],['pop','掩护外弹','Pick and pop'],['putback','补篮','Putback'],['onBall','持球自主出手','On-ball creation']];

const areas=[
  ['restricted','限制区','Restricted area'],
  ['paintOther','油漆区（限制区外）','Paint (non-RA)'],
  ['mid','中距离','Mid-range'],
  ['leftCorner','左底角三分','Left corner 3'],
  ['rightCorner','右底角三分','Right corner 3'],
  ['aboveBreak','弧顶及两翼三分','Above the break 3']
];

export function shotChart(rows,english){
  const t=(zh,en)=>english?en:zh;
  const current={},legacy={},origins={};
  let covered=0,old=0,total=0,classified=0,oldSelf=0;
  function add(target,map){
    for(const [key,z] of Object.entries(map)){
      const r=target[key]??={made:0,attempts:0,expected:0,self:0};r.made+=z.made;r.attempts+=z.attempts;r.expected+=z.expected??0;
      if(z.origins){
        r.self+=z.self??0;r.classified=(r.classified??0)+z.attempts;classified+=z.attempts;
        for(const [label,count] of Object.entries(z.origins))origins[label]=(origins[label]??0)+count;
      }else if(target===current)oldSelf+=z.self??0;
    }
  }
  for(const r of rows){
    if(r.status!=='played')continue;
    total+=r.line.fga;
    if(r.zones){add(current,r.zones);covered+=r.line.fga;}
    else if(r.legacyZones){add(legacy,r.legacyZones);old+=r.line.fga;}
  }
  const pct=z=>z?.attempts?(100*z.made/z.attempts).toFixed(1)+'%':'—';
  const color=k=>{
    const z=current[k];
    if(!z?.attempts)return '#ece8e0';
    const share=z.made/z.attempts;
    return share<.30?'#87b8df':share<.40?'#bad7e8':share<.50?'#f1d291':share<.60?'#e7a465':'#d26a50';
  };
  const path=(key,d)=>{
    const area=areas.find(([k])=>k===key),z=current[key];
    return '<path fill="'+color(key)+'" d="'+d+'"><title>'+t(area[1],area[2])+' · '+(z?.made??0)+' / '+(z?.attempts??0)+' · '+pct(z)+'</title></path>';
  };
  const svg='<svg viewBox="0 0 500 470" width="340" style="max-width:100%;height:auto" role="img" aria-label="'+t('分区投篮半场图','Shooting zones')+'"><g stroke="#59534b" stroke-width="2">'+
    path('aboveBreak','M0 0H500V470H0Z')+
    path('mid','M30 0V142A237.5 237.5 0 0 0 470 142V0Z')+
    path('leftCorner','M0 0H30V142H0Z')+path('rightCorner','M470 0H500V142H470Z')+
    path('paintOther','M170 0H330V190H170Z')+
    path('restricted','M210 40V52.5A40 40 0 0 0 290 52.5V40Z')+
    '<path fill="none" d="M220 40h60"/><circle cx="250" cy="52.5" r="7.5" fill="none"/></g></svg>';
  const row=([k,zh,en],map)=>{const z=map[k];return '<tr><td>'+t(zh,en)+'</td><td>'+(z?.made??0)+' / '+(z?.attempts??0)+'</td><td>'+pct(z)+'</td>'+(map===current?'<td>'+(z?.attempts?(100*z.expected/z.attempts).toFixed(1)+'%':'—')+'</td><td>'+(z?.classified?z.self:'—')+'</td>':'')+'</tr>';};
  const table=(regions,map)=>'<table><thead><tr><th>'+t('区域','Zone')+'</th><th>FGM / FGA</th><th>FG%</th>'+(map===current?'<th>'+t('预期命中率','Expected FG%')+'</th><th>'+t('自主出手（新分类）','Self-created FGA (classified)')+'</th>':'')+'</tr></thead><tbody>'+regions.map(a=>row(a,map)).join('')+'</tbody></table>';
  const breakdown=classified?'<h4>'+t('出手方式','Shot origins')+'</h4><p>'+t('已分类出手','Classified attempts')+' '+classified+' / '+total+
    '</p><table><thead><tr><th>'+t('方式','Origin')+'</th><th>FGA</th></tr></thead><tbody>'+
    shotOrigins.map(([key,zh,en])=>'<tr><td>'+t(zh,en)+'</td><td>'+(origins[key]??0)+'</td></tr>').join('')+'</tbody></table>':'';
  const oldNote=covered>classified?'<p>'+t('旧六区记录的自主出手（旧口径）','Self-created attempts in older six-zone records')+' '+oldSelf+' / '+(covered-classified)+'</p>':'';
  return '<section class="card"><h3>'+t('投篮热区','Shot chart')+'</h3><p>'+t('有六区记录的出手','Attempts with six-zone coverage')+' '+covered+' / '+total+'</p>'+
    (covered?svg+'<p class="sub">'+t('颜色为本球员命中率。蓝色低于 40%，浅黄 40–49.9%，橙色 50–59.9%，红色 60% 及以上，灰色无出手。','Colors show raw FG%: blue below 40%, yellow 40–49.9%, orange 50–59.9%, red 60% or more, gray no attempts.')+'</p>'+table(areas,current):'')+breakdown+oldNote+
    (old?'<h4>'+t('旧档投篮区域','Legacy shooting zones')+'</h4>'+table([['paint','漆区合计','All paint'],areas[2],['three','三分合计','All threes']],legacy):'')+
    (total>covered+old?'<p>'+t('缺少区域记录的出手','Attempts without location data')+' '+(total-covered-old)+'</p>':'')+'</section>';
}
