import {btn,esc,clubDisplay,clubMark,player} from './views.js?v=0.9.18.88';
import {coachVerdict53,coachReason53} from './culture44.js?v=0.9.18.88';
import {prepareHints} from './help37.js?v=0.9.18.88';

const tiers=en=>en?['Title contenders','Playoff threats','Playoff teams','On the bubble','Long shots','Rebuilding']:
  ['争冠球队','季后赛劲旅','季后赛球队','季后赛竞争者','弱队','摆烂球队'];
const season=y=>y+'–'+String(y+1).slice(-2);
const fixed=n=>Number.isFinite(n)?n.toFixed(1):'—';
const signed=n=>Number.isFinite(n)?(n>0?'+':'')+n.toFixed(2):'—';
const tr=en=>(zh,eng)=>en?eng:zh;
const intent=(key,en)=>({win:en?'Contend':'争冠',balanced:en?'Improve':'稳步提升',rebuild:en?'Develop youth':'培养新人'})[key];
const badge=(x,en)=>'<span class="band53 b53-'+x.tier+'">'+tiers(en)[x.tier]+'</span>';
const logo=(w,k)=>'<span aria-hidden="true" class="crest53">'+clubMark(w,k)+'</span>';
function depthNotes68(data,row,rank,en){
  const rules=data.depthRules68,groups=row.depthGroups68;
  if(!rules||!groups)return '';
  const t=tr(en),teams=data.rows,n=teams.length;
  const group=(label,key)=>{
    const points=teams.map(r=>r.depthGroups68[key]);
    const mean=points.reduce((s,x)=>s+x,0)/n;
    const place=1+points.filter(x=>x>groups[key]).length;
    return label+'　'+groups[key].toFixed(2)+' / '+mean.toFixed(2)+'　#'+place;
  };
  const total=row.depth.toFixed(2),base=groups.base.toFixed(2),bonus=' +'+(row.depth-groups.base).toFixed(2);
  const weights=rules.weights.join(en?', ':'、');
  const notes=[
    t('轮换深度 #'+rank+' / '+n+'　'+total+' = 即战力 '+base+bonus+' 成长',
      'Depth #'+rank+' / '+n+'　'+total+' = '+base+' now'+bonus+' upside'),
    [t('按总评从高到低 · 本队均值 / 联盟同段均值','By overall rating · Team / league average'),
      group(t('第 4–6 人','No. 4–6'),'early'),group(t('第 7–11 人','No. 7–11'),'late')].join('\n'),
    t('第 4–11 人权重依次为 '+weights+'（%）。空位按 '+rules.replacement+' 分计。第 4–12 人中未满 26 岁的球员按近期成长空间加分。',
      'Weights for No. 4–11 (%) are '+weights+'. Empty slots count as '+rules.replacement+'. Players under 26 in slots 4–12 can earn a near-term upside bonus.'),
    t('排名不直接决定上场时间。','Rank does not set minutes. ')+
      (rules.adaptive?t('教练根据可用替补与主力的差距、比分、剩余时间和体力调整轮换。','Coaches weigh the gap to available backups, score, clock and fatigue.'):
        t('临场轮换还看目标分钟、比分、体力和可用人选。','Rotations consider target minutes, score, fatigue and availability.'))
  ];
  return notes.map(note=>'<span data-hint="depth68">'+esc(note)+'</span>').join('');
}
function detail(w,row,en){
  if(!row)return '';
  const t=tr(en),data=w.forecast53,k=row.id,target=row.target,brand=clubDisplay(w,k);
  const parts=[['form',t('近期战绩','Recent form'),fixed(row.form)],
    ['stars',t('核心阵容','Core'),fixed(row.stars)],['depth',t('轮换深度','Depth'),fixed(row.depth)],
    ['staff',t('教练能力','Coaching'),fixed(row.staff)],['upgrade',t('补强净值','Roster change'),signed(row.upgrade)]];
  const review=row.review;
  const log=row.records.map(r=>'<span>'+season(r.year)+' <b>'+Math.round(r.wins)+t(' 胜',' W')+'</b>'+(r.champion?' · '+t('冠军','Champions'):'')+'</span>').join('');
  const controls=w.bench44?btn(t('教练档案','Coach profile'),'bench44',k+'|home','link'):'';
  const teamName=esc(en?brand.name:brand.nickname);
  const staff=w.teams[k].office?.coach;
  return '<div class="detailTop53"><button type="button" data-back53 class="alt">'+t('‹ 排名','‹ Rankings')+'</button>'+
    logo(w,k)+'<div><h2>'+teamName+'</h2><small>'+t('主教练','Head coach')+' · '+esc(staff?.name??'—')+'</small></div>'+controls+'</div>'+
    '<section class="target53"><div><strong>'+fixed(row.wins)+'</strong> '+t('预测胜场','projected wins')+'</div>'+badge(row,en)+
    '<p>'+t('管理层目标','Front office')+' · '+intent(target.goal,en)+
    (data.locked?'　'+t('考核基准','Baseline')+' '+fixed(target.wins)+t(' 胜',' W')+' · '+tiers(en)[target.tier]:'　'+t('开赛时锁定','Locks at tipoff'))+'</p></section>'+
    (row.margin66!=null?'<p class="form66">'+t('场均净胜','Margin')+' '+signed(row.margin66)+'　'+t('战绩项内本季权重','Current share of form')+' '+fixed(100-row.history66)+'%</p>':'')+
    '<h3>'+t('战力构成','Team profile')+'</h3><p data-hint>'+
    t('本季按胜率六成、净胜分折算四成，逐渐替代近三季战绩。过去冠军只小幅影响历史部分。核心取前三人，深度看后续轮换和短期成长空间。补强比较人员进出，留队球员自然成长单独计入阵容。旧档用上季最后出场球队估算。教练综合攻防、临场、沟通与培养。各项先与全联盟比较，再按权重计算。','Win rate (60%) and scoring margin (40%) gradually replace the three-year record and title bonus. The core uses the top three ratings. Depth includes rotation quality and near-term upside. Moves compare additions and exits, holding returning players fixed. Older saves use the last recorded team. Staff covers offense, defense, adjustments, relationships and development. Each factor is measured against the league before weighting.')+
    '</p><div class="factors53">'+parts.map(([name,key,val])=>{
      const rank=1+data.rows.filter(r=>r[name]>row[name]).length;
      const notes=name==='depth'?depthNotes68(data,row,rank,en):'';
      return '<div><span'+(notes?' data-hint-anchor="depth68"':'')+'>'+key+' <small>'+Math.round(100*data.weights[name])+'%</small></span><b>'+val+'</b><meter min="0" max="'+data.rows.length+'" value="'+(data.rows.length+1-rank)+'" aria-label="'+key+' #'+rank+'"></meter><small>#'+rank+'</small>'+notes+'</div>';
    }).join('')+'</div>'+
    '<h3>'+t('主要核心','Core players')+'</h3><div class="core53">'+row.core.map(id=>{const p=w.players[id];return p?'<span>'+player(p)+' <b>'+esc(p.currentOverall??'—')+'</b></span>':''}).join('')+'</div>'+
    (log?'<h3>'+t('近季表现','Recent seasons')+'</h3><div class="recent53">'+log+'</div>':'')+
    (review?'<h3>'+season(review.year)+' · '+t('执教评估','Coach review')+'</h3><div class="verdict53">'+esc(review.name)+'　<b>'+coachVerdict53(review,en)+'</b> · '+coachReason53(review,en)+
      '<br>'+t('实际','Actual')+' '+fixed(review.actualWins)+' / '+t('预计','Expected')+' '+fixed(review.expectedWins)+
      (review.decision==='dismissed'?' · '+t('已解聘','Dismissed'):'')+'</div>':'');
}
function rowsHtml(w,list,selected,en){
  return list.map(x=>{
    const name=clubDisplay(w,x.id);
    return '<tr class="'+(x.id===w.club?'mine53':'')+'"><td>'+x.rank+'</td><td>'+
      '<button type="button" data-focus53="'+esc(x.id)+'" aria-pressed="'+(x.id===selected)+'">'+logo(w,x.id)+
      '<span>'+esc(en?name.name:name.nickname)+'</span></button></td><td>'+badge(x,en)+'</td>'+
      '<td class="wins53">'+fixed(x.wins)+(w.forecast53.locked&&Number.isFinite(x.target?.wins)&&Math.abs(x.wins-x.target.wins)>=.05?
        '<small class="delta54" data-direction="'+(x.wins>x.target.wins?'up':'down')+'">'+(x.wins>x.target.wins?'+':'')+fixed(x.wins-x.target.wins)+'</small>':'')+'</td><td>'+x.w+'–'+x.l+'</td><td>'+signed(x.upgrade)+'</td></tr>';
  }).join('');
}
export function forecastPage(w,en){
  const t=tr(en),data=w.forecast53;
  const title='<div class="page-head" data-raw><h1 class="page-title">'+t('战力预测榜','Power Rankings')+'</h1>';
  if(!data?.rows?.length)return title+'</div><p data-raw>'+t('当前存档缺少球队档案。','Team profiles unavailable for this universe.')+'</p>';
  const selected=data.rows.find(x=>x.id===w.club)??data.rows[0];
  const options=tiers(en).map((label,i)=>[label,i,data.rows.filter(r=>r.tier===i).length]).filter(([,i,n])=>n);
  const status=!data.locked?t('赛前预测','Preseason'):(selected.target.gamesAtStart?t('接手基准','Midseason baseline'):t('考核基准','Opening baseline'));
  return title+'<p data-hint>'+t('预测胜场为已赢场次加剩余赛程预计胜场。争冠集团优先看高位球队之间至少 4 个预测胜场的明显断档。同胜场不拆分，各档不限名额。摆烂档还要求球队处于重建期。教练考核保留开季或旧档接手时的目标。','Projected wins include wins to date and expected wins in remaining matchups. Title tiers prioritize gaps of at least four projected wins near the top, without quotas. Rebuilding also requires a development mandate. The coaching baseline stays fixed at opening night or when an older save is first played.')+'</p>'+
    '<span class="sub">'+season(w.year)+' · '+(data.locked?t('动态预测','Live projections')+' · '+status+' '+esc(data.locked):status)+'</span>'+
    '</div>'+
    '<div class="forecast53" data-raw><section class="rank53"><div class="filters53">'+
    '<select aria-label="'+t('战力分层','Tier')+'" data-band53><option value="">'+t('全部球队','All teams')+' · '+data.rows.length+'</option>'+
    options.map(([label,i,n])=>'<option value="'+i+'">'+label+' · '+n+'</option>').join('')+'</select>'+
    '<button class="link" type="button" data-mine53>'+t('查看本队','My team')+'</button></div>'+
    '<div class="scroll53" data-local39><table><thead><tr>'+['#',t('球队','Team'),t('分层','Tier'),t('预测胜场','Proj. W'),t('战绩','W–L'),t('补强','Moves')].map(s=>'<th>'+s+'</th>').join('')+'</tr></thead>'+
    '<tbody>'+rowsHtml(w,data.rows,selected.id,en)+'</tbody></table></div></section>'+
    '<section class="dossier53" data-local39 tabindex="-1">'+detail(w,selected,en)+'</section></div>';
}
export function bindForecast(main,w,en){
  const panel=main.querySelector('.forecast53');
  if(!panel)return;
  const detailBox=panel.querySelector('.dossier53'),filter=panel.querySelector('[data-band53]');
  let source;
  const select=(row,open=false)=>{
    for(const b of panel.querySelectorAll('[data-focus53]'))b.setAttribute('aria-pressed',b.dataset.focus53===row.id);
    detailBox.innerHTML=detail(w,row,en);prepareHints(detailBox);detailBox.scrollTop=0;
    if(open&&matchMedia('(max-width: 1050px)').matches){
      source=document.activeElement;panel.classList.add('show53');detailBox.querySelector('[data-back53]').focus();
    }
  };
  const reset=mine=>{
    const list=w.forecast53.rows.filter(x=>!filter.value||x.tier===Number(filter.value));
    const row=list.find(x=>x.id===w.club)??list[0];
    panel.querySelector('tbody').innerHTML=rowsHtml(w,list,row.id,en);
    panel.querySelector('.scroll53').scrollTop=0;select(row,mine);
    if(mine)panel.querySelector('[aria-pressed="true"]').scrollIntoView({block:'nearest'});
  };
  filter.addEventListener('change',()=>reset(false));
  panel.addEventListener('click',event=>{
    const pick=event.target.closest('[data-focus53]');
    if(pick)select(w.forecast53.rows.find(r=>r.id===pick.dataset.focus53),true);
    else if(event.target.closest('[data-mine53]')){filter.value='';reset(true);}
    else if(event.target.closest('[data-back53]')){panel.classList.remove('show53');source?.focus();}
  });
}
