import {physicalUnit} from './units80.js?v=0.9.18.88';
import {isEnglish as english31} from './locale.js?v=0.9.18.88';
import {openingRoster,supportsMarketRound} from './offseason41.js?v=0.9.18.88';
import {ageText} from './age41.js?v=0.9.18.88';
import {profileFold} from './detailed-scouting.js?v=0.9.18.88';
import {esc,btn,card,table,player,money,team,skillNames,roleNames,conditioningRows} from './views.js?v=0.9.18.88';
const row=values=>'<tr>'+values.map(v=>'<td>'+v+'</td>').join('')+'</tr>';
const labels={committed:'开局前已签',restricted:'到期 · 受限',unrestricted:'到期 · 完全自由',unresolved:'合同待核验',unattached:'开局已自由',option:'未执行选项 · 金额待核验',qualifying:'待决定受限资格'};
const sourceName={salaryArchive:'Bender 2003–04 年薪档案',transferAudit:'后续转队核对',east:'SBJ 东部合同表',west:'SBJ 西部合同表',fa:'同期自由球员名单',next:'Bender 2003–04 年薪',prior:'Bender 2002–03 年薪',cle:'骑士选秀前合同档案',duncan:'同期市场公告',transactions:'逐日交易记录',kings:'国王队年鉴'};
export function exchange(w,rival,finder=null,selected=null,tradeSeason=null,tradeLog={}) {
  const negotiation=['0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine);
  const filter=(code,key)=>{
    const t=text38;
    return '<div class="asset-filter46" data-raw><select data-asset-kind46="'+key+'" aria-label="'+esc(code+' · '+t('资产类型','Asset type'))+'">'+
      [['',t('全部资产','All assets')],['p',t('球员与签约权','Players & rights')],['1',t('首轮签','1st round')],['2',t('次轮签','2nd round')],['selected',t('已选筹码','Selected')]]
      .map(([id,title])=>'<option value="'+id+'">'+title+'</option>').join('')+'</select>'+
      '<input type="search" data-asset-query46="'+key+'" aria-label="'+esc(code+' · '+t('查找资产','Search assets'))+'" placeholder="'+t('球员、年份或原队','Player, year or original team')+'" maxlength="80"></div>';
  };
  const metadata=a=>{
    const pick=/^[df]:/.test(a.id),origin=a.pickOrigin??a.pickEstimate?.origin;
    const tokens=pick?[a.pickEstimate?.year??a.year,origin,origin&&w.teams[origin]?.name,origin&&team(origin),a.id.startsWith('d:')?'#'+a.id.slice(2):'',
      a.first?'首轮 1st first':'次轮 2nd second']:[a.label,w.players[a.id.slice(2)]?.name];
    return ' data-kind46="'+(pick?a.first?'1':'2':'p')+'" data-match46="'+esc(tokens.filter(Boolean).join(' '))+'"';
  };
  const assets=(code,side)=>(w.office.assets[code]??[]).map(a=>'<div class="listrow"'+metadata(a)+'><label class="trade-option"><input type="checkbox" name="'+side+'" value="'+esc(a.id)+'" '+(a.reason?'disabled':selected?.code===code&&selected.id===a.id?'checked':'')+'><div>'+
    (a.player?.contract&&a.id.startsWith('p:')?assetText49(w,code,a.id,null,null,true):
      tradeAsset(w,code,a.id)+(a.player?.ability!=null?'<small>总评 '+(w.players[a.id.slice(2)]?.currentOverall??a.player.ability)+'</small>':''))+
    (a.reason?'<small>'+esc(a.restriction?(a.reason+' · '+(a.restriction.after?'最早 '+a.restriction.after+' · ':'')+a.restriction.hint):a.reason)+'</small>':'')+'</div></label>'+
    '<div>'+tradeRatings(w,a.id,a.player?.contract)+(negotiation&&side==='receive'?btn('询问要价','askingPrice',JSON.stringify([code,a.id]),'link'):'')+'</div></div>').join('');
  const open=!w.live && !['leagueVote','offseason','complete','playoffs'].includes(w.phase) && w.date<=(w.calendar?.deadline??'2004-02-19');
  const counter=w.market.counter;
  const inquiries=w.agency?.inquiries??[];
  const incoming=inquiries.map((offer,index)=>({offer,status:w.office.inquiryStatus?.[index]}));
  const current=incoming.filter(({status})=>status?.current!==false);
  const stale=incoming.filter(({status})=>status?.current===false);
  const side=(code,key)=>'<section class="card trade-side39"><div class="panelhead"><h2>'+esc(team(code))+'</h2>'+
    '<strong data-count39="'+key+'" data-raw></strong></div>'+filter(code,key)+'<div class="asset-scroll39" tabindex="0" data-local39 aria-label="'+esc(team(code))+'">'+assets(code,key)+
    '<p hidden class="sub" data-no-assets46 data-raw>'+text38('没有匹配的资产','No matching assets')+'</p></div></section>';
  const hasOffers=current.length||stale.length||w.market.tradeFeedback||counter;
  return '<div class="page-head"><h1 class="page-title">交易中心</h1><p class="sub" data-hint>组合球员、签约权、本届和未来选秀权。双方分别核算薪资、名额与连续首轮保障。</p></div>'+
    '<section data-plan="deals" data-tab-zh="交易协商" data-tab-en="Trade desk">'+
    (open?'<div class="deal-board39"><div class="controls"><label>'+text38('交易对手','Trade partner')+'<select id="tradeTeam">'+Object.values(w.teams).filter(t=>t.id!==w.club).map(t=>'<option value="'+t.id+'" '+(t.id===rival?'selected':'')+'>'+esc(t.name)+'</option>').join('')+'</select></label>'+
       '<div class="talk-buttons43">'+(negotiation?bargainButtons(w,rival):'')+btn(text38('审阅交易','Review trade'),'reviewTrade','','btn')+'</div>'+'</div><div class="sides39">'+side(w.club,'give')+side(rival,'receive')+'</div><div class="matching40" data-raw role="status"></div></div>':
       '<p class="note">当前不在可交易时段。</p>')+'</section>'+ 
    (open?'<section class="trade-extra39" data-local39 data-plan="finder" data-tab-zh="查找报价" data-tab-en="Find trades">'+tradeFinder(w,finder):'')+
    (open&&['0.9.4','0.9.5','0.9.6','0.9.7','0.9.8','0.9.9','0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&w.contractMode!=='estimated'?'<div class="controls">'+btn('建立估算合同测试分支','fork')+'</div>':'')+
    (open?'</section>':'')+
    (open&&hasOffers?'<section class="trade-extra39" data-local39 data-plan="incoming" data-tab-zh="对手报价" data-tab-en="Offers">':'')+
    (open&&current.length?card('对手主动报价',current.map(({offer})=>'<div class="listrow trade-row">'+terms(w,offer)+
      btn('审阅','rivalOffer',JSON.stringify(offer))+'</div>').join('')):'')+
    (open&&stale.length?card('已失效的历史报价','<details><summary>'+stale.length+' 条原始报价</summary>'+
      stale.map(({offer,status})=>'<div class="listrow trade-row">'+terms(w,offer)+
        '<small>'+esc(offer.date??'')+' · '+esc(status.reason)+'</small></div>').join('')+'</details>'):'')+
    (open&&w.market.tradeFeedback?card('上次交易答复',negotiationView(w.market.tradeFeedback.recipient,w)):'')+
    (open && counter?card(team(counter.team)+'的还价',terms(w,counter)+btn('审阅还价','counter','','btn')):'')+
    (open&&hasOffers?'</section>':'')+'<section class="trade-extra39" data-local39 data-plan="transactions" data-tab-zh="交易记录" data-tab-en="Trade history">'+card('交易记录','<div id="transactionLog58">'+tradeHistory(w,tradeSeason,tradeLog)+'</div>')+'</section>';
}
function tradeFinder(w,search){
  const value=(key,defaultValue='')=>search?.filters?.[key]??defaultValue;
  const option=(values,key)=>values.map(([id,name])=>'<option value="'+esc(id)+'" '+(value(key)===id?'selected':'')+'>'+esc(name)+'</option>').join('');
  const number=(key,label,max)=>'<label>'+label+'<input name="'+key+'" type="number" min="0" max="'+max+'" value="'+esc(value(key))+'"></label>';
  const t=text38;
  const picks=Object.entries(w.office.assets).filter(([team])=>team!==w.club).flatMap(([,assets])=>assets.filter(a=>/^[df]:/.test(a.id)));
  const unique=xs=>[...new Set(xs.filter(Boolean))].sort();
  const years=unique(picks.map(a=>a.pickEstimate?.year??a.year)).map(y=>[String(y),y]);
  const origins=unique(picks.map(a=>a.pickOrigin??a.pickEstimate?.origin)).map(x=>[x,x+' · '+t(team(x),w.teams[x]?.name??x)]);
  const fields='<form id="tradeFinderForm"><div class="finder-out46" data-raw><span data-out46></span><button type="button" class="link" data-action="chooseGive46">'+t('选择送出筹码','Choose outgoing assets')+'</button></div>'+
    '<div class="pick-finder46" data-raw><label>'+t('目标选秀权','Draft capital')+'<select name="pickRound">'+option([['',t('不限','Any assets')],['any',t('至少一枚选秀权','Any draft pick')],['1',t('首轮签','First-round pick')],['2',t('次轮签','Second-round pick')]],'pickRound')+'</select></label>'+
    '<label>'+t('选秀年份','Draft year')+'<select name="pickYear">'+option([['',t('全部年份','All years')],...years],'pickYear')+'</select></label>'+
    '<label>'+t('选秀权原队','Original team')+'<select name="pickOrigin">'+option([['',t('不限原队','Any origin')],...origins],'pickOrigin')+'</select></label>'+
    '<label>'+t('当前持有球队','Current holder')+'<select name="rival">'+option([['',t('全联盟','All teams')],...Object.values(w.teams).filter(x=>x.id!==w.club).map(x=>[x.id,x.id+' · '+t(team(x.id),x.name)])],'rival')+'</select></label></div>'+
    '<p class="sub" data-hint data-raw>'+t('按签位原队或持有球队筛选。若同时指定球员，报价须一并包含目标球员和选秀权。','Filter by original team or current holder. Combining player and pick filters requires both in each offer.')+'</p>'+
    '<div class="controls"><label>目标球员<input name="playerName" type="search" maxlength="100" placeholder="例如 科比 或 Bryant" value="'+esc(value('playerName'))+'"></label>'+
    '<label>目标位置<select name="position">'+option([['','不限'],...['PG','SG','SF','PF','C'].map(x=>[x,x])],'position')+'</select></label>'+
    '<label>球员类型<select name="archetype">'+option([['','不限'],['creator','组织者'],['shooter','射手'],['interior','内线终结者'],['defender','防守者'],['rebounder','篮板手'],...([...new Set(Object.values(w.roleCatalog??{}).flat())].filter(k=>!['rebounder','creator','shooter'].includes(k)).map(k=>[k,roleNames[k]??k]))],'archetype')+'</select></label>'+
    number('maxAge','年龄上限',60)+number('maxYears','剩余年限上限',10)+number('maxSalary','年薪上限',100000000)+
    '<button class="btn">查找报价</button><button type="button" class="link" data-action="clearFinder46" data-raw>'+t('清空筛选','Clear filters')+'</button></div></form>';
  const results=search?.results?search.results.map(a=>{
    const {type,team,give,receive}=a;
    return '<div class="listrow"><div>'+terms(w,a)+'<small>'+money(a.giveSalary)+' → '+money(a.receiveSalary)+'</small>'+
      (a.recommended===false?'<small>对手愿意谈 · 己方总经理不建议（净值 '+a.ownerValue.toFixed(1)+'）</small>':
        a.recommended===true?'<small>双方估值均支持</small>':'')+'</div>'+
      btn('审阅报价','finderOffer',JSON.stringify({type,team,give,receive}))+'</div>'+
      (a.alternatives?.length?'<details><summary>相近替代报价 · '+a.alternatives.length+'</summary>'+a.alternatives.map(receive=>
        '<div class="listrow"><div>'+receive.map(id=>tradeAsset(w,team,id)+tradeRatings(w,id)).join('')+'</div>'+btn('审阅报价','finderOffer',JSON.stringify({type,team,give,receive}))+'</div>').join('')+'</details>':'');
  }).join('')||(search.diagnostics?.matchedPicks===0?'<p data-raw>'+t('该范围内没有可交易的选秀权，请调整年份、轮次或球队。','No tradable picks match this round, year and team. Try broader filters.')+'</p>':search.diagnostics?.matchedPlayers===0?'<p>筛选范围内没有可交易的同名球员。</p>':'<p>没有找到符合条件且通过交易规则的报价。</p>'):'';
  const d=search?.diagnostics;
  const explanation=d?(d.matchedPicks!=null?'<p data-raw class="matched-picks46">'+t('符合筛选的可交易选秀权 ','Tradable picks matching filters · ')+d.matchedPicks+'</p>':'')+(english31()?'<p data-raw class="sub">'+(d.matchedPlayers!=null?'Players matched · '+d.matchedPlayers+'. ':'')+
    d.teams+' teams · '+d.packages+' packages · '+d.unwilling+' declined · '+d.blocked+' blocked by trade rules or consent · '+d.mutual+' supported by both teams · '+d.ownerReview+' not recommended by your GM.</p>':
    '<p class="sub">'+(d.matchedPlayers!=null?'符合筛选的目标球员 '+d.matchedPlayers+' 人。':'')+'搜索 '+d.teams+' 支球队、'+d.packages+' 个组合。对手估值拒绝 '+d.unwilling+
    ' 个；通过对手估值后被交易规则或球员同意要求挡下 '+d.blocked+' 个。双方估值支持 '+d.mutual+
    ' 个；'+d.ownerReview+' 个可审阅但己方总经理不建议。</p>')+
    (d.reasons.length?'<details><summary>规则限制明细</summary><ul>'+d.reasons.map(([reason,count])=>
      '<li>'+esc(reason)+' · '+count+'</li>').join('')+'</ul></details>':''):'';
  const counters=search?.counters?.length?'<h3>可谈的反报价</h3>'+search.counters.map(a=>
    '<div class="listrow"><div>'+terms(w,a)+'<small>己方额外送出 '+tradeAsset(w,w.club,a.added)+'</small>'+
      (a.recommended===false?'<small data-raw>'+t('对方接受，己方总经理认为补价偏高','They’ll accept, but your GM thinks the extra pick costs too much.')+'</small>':'')+'</div>'+
      btn('审阅反报价','finderOffer',JSON.stringify({type:a.type,team:a.team,give:a.give,receive:a.receive}))+'</div>').join(''):'';
  const conditions=search?.conditions?.length?'<h3>受条件限制的方案</h3>'+search.conditions.map(a=>{
    const c=a.condition;
    const details=c.code==='salary'?team(c.team)+' 尚需 '+money(c.additionalMatchingSalary??c.shortfall)+' 可计入的薪资匹配额度':
      c.code==='aggregation'?'最早 '+c.after+' 重新核验':'需要球员同意，须重新核验';
    return '<div class="listrow"><div>'+terms(w,a)+'<small>'+esc(a.reason)+'</small><small>'+esc(details)+' · 当前不可提交</small></div></div>';
  }).join(''):'';
  const rejections=search?.rejections?.length?'<details><summary>符合规则但对手拒绝的方案</summary>'+
    search.rejections.map(a=>'<div class="listrow"><div>'+terms(w,a)+
      '<small data-raw>'+t('对方要求更高回报，当前不可提交。','They want more in return. Unavailable for submission.')+'</small></div></div>').join('')+'</details>':'';
  return card('交易搜索','<p class="sub" data-hint>先选择送出资产。搜索结果为可审阅的报价，提交时将重新核验。</p>'+fields+'<div data-results46>'+explanation+results+counters+conditions+rejections+'</div>');
}
const modeLabel={win:'争冠',rebuild:'重建',balance:'均衡'};
function salaryImpact46(side,w){
  const t=text38;
  const liabilities=[['acquired',t('换入','Incoming')],['sold',t('送出','Outgoing')]].flatMap(([key,label])=>
    (side[key]??[]).filter(x=>x.contractBurden>=.05).map(x=>{
      const name=w?.players?.[x.id?.slice(2)]?.name??x.id;
      return '<div><b>'+label+' · '+esc(name)+'</b>　'+t('合同负担','Contract penalty')+' −'+x.contractBurden.toFixed(1)+
        '<small>'+t('首年超出估值 ','First-year overpay ')+money(Math.round(x.excessSalary??0))+' · '+
        t('后续超额折现占工资帽 ','Discounted future overpay as a share of the cap ')+((x.futureExcess??0)*100).toFixed(1)+'%</small></div>';
    }));
  if(!liabilities.length&&!side.floorApplied)return '';
  return '<div class="salary-impact46" data-raw>'+liabilities.join('')+
    (liabilities.length?'<small>'+t('合同负担已计入球员单项估值。','The penalty is already included in each player’s valuation.')+'</small>':'')+
    (side.floorApplied?'<p>'+t('可填补最低工资总额缺口 ','Payroll credited toward the salary floor ')+money(side.floorApplied)+t('。接收薪资仍会占用帽下空间。','. Incoming salary still uses cap space.')+'</p>':'')+'</div>';
}
export function negotiationView(side,w,fold){
  if(!side)return '';
  const review=side.market58;
  const premium=list=>(list??[]).reduce((sum,x)=>sum+(x.reputation57?.points??0)*(x.total?x.marginal/x.total:0),0);
  const netPremium=premium(side.acquired)-premium(side.sold);
  if(review&&w?.club&&side.team!==w.club){
    const aims={capital:['积累选秀权','Draft capital'],rotation:['升级轮换','Rotation upgrade'],depth:['补充深度','Depth'],
      request:['处理离队申请','Trade request'],youth:['年轻化','Youth'],fit:['体系适配','Fit'],tax:['降低税负','Tax relief'],
      absorb:['承接薪资','Using cap space'],contract:['减轻合同负担','Salary relief'],value:['资产回报','Market return']};
    const reasons=review.reasons.map(k=>aims[k]?text38(...aims[k]):'').filter(Boolean);
    const verdict=side.willing?text38('愿意接受','Interested'):
      review.protection>0?text38('首轮风险过高','Too much draft risk'):
      review.market<0?text38('要求提高回报','Asking for more'):text38('倾向保留现有资产','Prefers to hold');
    return '<div class="note" data-raw><b>'+esc(team(side.team))+' · '+verdict+'</b>'+
      (reasons.length?'<div>'+text38('考虑因素 · ','Priorities · ')+reasons.join(' / ')+'</div>':'')+
      (review.unsettled?'<small>'+text38('休赛期阵容尚未成形，会同时考虑自由市场。','Still building the roster and considering free agents.')+'</small>':'')+'</div>';
  }
  const line=(label,value)=>row([label,Number.isFinite(value)?value.toFixed(1):'—']);
  const prospects=list=>list.reduce((n,q)=>n+(q.option??0)*(q.total?q.marginal/q.total:0),0);
  const option=prospects(side.acquired??[])-prospects(side.sold??[]);
  const verdict='<p><strong>'+esc(team(side.team))+'</strong> · '+esc(modeLabel[side.mode]??side.mode)+' · '+(side.willing?'愿意接受':'回报不足')+'</p>';
  const detail=
    (review?'<p class="sub" data-raw>'+text38('整包估值按市场基准 85% 和球队判断 15% 计算。星级只展示区间，薪资、留队及首轮风险另计。','Package value blends 85% market and 15% team assessment. Stars show ranges. Financial, retention and pick costs apply separately.')+'</p>':'')+
    salaryImpact46(side,w)+
    (side.acquired??[]).filter(x=>x.specialty!=null).map(x=>{
      const notes=[];
      if(x.complement>1.2)notes.push(text38('补强阵容短板','Fills a roster need'));
      if(x.specialty>=.4)notes.push(text38('专项能力突出','Standout skill'));
      if(x.lane<-.8)notes.push(text38('同位置竞争激烈','Crowded depth chart'));
      if(x.replacementDiscount>.28)notes.push(text38('可从自由市场补充','Free-agent alternatives'));
      if(x.total<0)notes.push(text38('合同负担','Salary burden'));
      const p=w?.players?.[x.id.slice(2)];
      return p&&notes.length?'<small class="pick41" data-raw><b>'+esc(p.name)+'</b> '+notes.join(' · ')+'</small>':'';
    }).join('')+
    table(['评估因素','价值分'],[...(review?[
      line(text38('市场基准净差','Market difference'),review.market),
      line(text38('球队调整（含轮换）','Team adjustment incl. rotation'),review.adjustment)]:[line('资产交换净值',side.assetGain)]),
      ...[['acquired',1],['sold',-1]].flatMap(([keys,sign])=>(side[keys]??[]).filter(x=>x.pickEstimate&&Number.isFinite(x.marginal)).map(x=>{
        const q=x.pickEstimate,name=q.fixed?q.year+' #'+q.slot:(q.origin+' '+q.year);
        return line(esc((sign>0?text38('其中 · 收入首轮 ','Incoming first · '):text38('其中 · 送出首轮 ','Outgoing first · '))+name),sign*x.marginal);
      })),
      ...(Math.abs(option)<.05?[]:[line(english31()?'Of which, net prospect value':'其中 · 新秀培养净值',option)]),
      ...(Math.abs(netPremium)<.05?[]:[line('<span data-raw>'+text38('其中 · 上季表现与荣誉净溢价','Of which, net prior-season premium')+'</span>',netPremium)]),
      line('薪资影响',side.finances),...(side.salaryAbsorption?[line('<span data-raw>'+text38('填补工资下限缺口','Salary floor credit')+'</span>',side.salaryAbsorption)]:[]),line('新增名额成本',-side.slotCost),
      ...(review||side.rosterDepth==null?[]:[line('补强位置与轮换深度',side.rosterDepth)]),
      ...(side.continuity==null?[]:[line(english31()?'Cost of trading down':'主要资产降档成本',-side.continuity)]),
      ...(side.flexibility?[line(english31()?'Future pick flexibility':'未来首轮运作成本',-side.flexibility)]:[]),
      line('核心球员整合成本',-side.consolidation),line('元勋留队成本',-(side.retention??0)+(side.youthRisk??0)+(side.reversal??0)),...(side.youthRisk?[line(english31()?'Young rotation value':'年轻轮换保留价值',-side.youthRisk)]:[]),...(side.reversal?[line(english31()?'Quick turnaround cost':'短期再交易成本',-side.reversal)]:[]),line('谈判成本',-side.friction),line('净收益',side.margin)]);
  if(fold===undefined)return verdict+detail;
  return verdict+'<details class="valuation60"'+(fold?'':' open')+'><summary data-raw>'+
    text38('估值明细','Valuation details')+(Number.isFinite(side.margin)?text38(' · 净收益 ',' · Net value ')+side.margin.toFixed(1):'')+
    '</summary>'+detail+'</details>';
}
export function tradeVerdict40(preview){
  const m=preview?.matching;
  if(!m)return '';
  const delta=m.received-m.sent,limit=m.sent>0?m.limit:0;
  const amount=n=>'$'+n.toLocaleString('en-US');
  const item=(zh,en,n)=>'<span>'+text38(zh,en)+' <b>'+esc(n)+'</b></span>';
  return '<div class="terms40" data-raw><strong>'+esc(m.team)+' · '+text38('薪资匹配未通过','Salary mismatch')+'</strong>'+
    item('匹配薪资净增','Net increase',(delta>0?'+':'')+amount(delta))+
    item('可接收上限','Incoming limit',amount(limit))+
    item('超额','Over limit',amount(m.shortfall))+'</div>';
}
function tradeMotives40(move){
  if(!Array.isArray(move.decision))return '';
  const labels={value:['市场回报','Market return'],fit:['体系适配','Tactical fit'],rotation:['提升轮换实力','Rotation upgrade'],depth:['补足位置深度','Depth'],capital:['回收选秀权','Draft capital'],contract:['腾出未来薪资空间','Shed long-term salary'],absorb:['利用空间承接合同','Use room to absorb salary'],tax:['减轻奢侈税压力','Tax relief'],youth:['年轻化与合同控制','Youth and team control'],request:['球员申请交易','Trade request']};
  return '<div data-raw class="motives40">'+move.decision.filter(Boolean).map(d=>{
    const why=(Array.isArray(d.reasons)?d.reasons:[]).filter(code=>Object.hasOwn(labels,code)).map(code=>text38(...labels[code])).join(' · ');
    const grade=v=>Number.isFinite(v)?v.toFixed(1):'—';
    const mode=({win:['争冠','Contending'],balance:['均衡','Balanced'],rebuild:['重建','Rebuilding']})[d.mode];
    return '<div><strong>'+esc(d.team)+'　'+(mode?text38(...mode):'')+'</strong><p>'+esc(why)+'</p>'+
      '<small>'+text38('换出 → 换入总评','OVR out → in')+'　'+grade(d.out?.grade)+' → '+grade(d.in?.grade)+'　'+
      text38('净估值','Net value')+' '+(d.margin>0?'+':'')+grade(d.margin)+'</small></div>';
  }).join('')+'</div>';
}
export function recentBargain(w,team){
  const talk=w.market?.bargaining?.[team];
  return talk?.club===w.club&&w.date<talk.until?talk:null;
}
function bargainButtons(w,rival){
  const talk=recentBargain(w,rival);
  const label=talk?.status==='closed'?text38('暂停至 ','Paused until ')+talk.until:
    talk?text38('上轮答复 · ','Last reply · ')+talk.round:'';
  return '<div class="talk-buttons43" data-raw>'+
    (talk?btn(label,'talkReply',rival,'link'):'')+
    (talk?.status==='closed'?'':btn(text38('议价','Bargaining'),'bargain43'))+'</div>';
}
const discuss43=(offer,label,kind='alt')=>btn(label,'adjust43',JSON.stringify(offer),kind);
function talkTerms(w,offer){
  const part=(code,ids)=>'<div><b>'+esc(code)+text38(' 送出',' sends')+'</b>'+
    ids.map(id=>{
      const p=/^[pr]:/.test(id)&&w.players[id.slice(2)];
      return '<div>'+(p?player(p)+(id.startsWith('r:')?text38(' · 签约权',' · rights'):''):tradeAsset(w,code,id))+'</div>';
    }).join('')+'</div>';
  return '<div class="talk-terms43">'+part(w.club,offer.give)+part(offer.team,offer.receive)+'</div>';
}
const instructions43=()=>'<p data-raw class="sub">'+text38(
  '在我方勾选更多资产可以加价，在对方勾选更多资产可以要求加码。反复提出回报不足的条件，对方会暂停谈判 7 天。',
  'Add assets on your side to sweeten the deal, or select more on theirs to ask for more. Repeated low offers can stall talks for seven days.')+'</p>';
// Keep controls inside their original form and outside the scrolling terms.
export function rookiePicker82(c){
  if(!c.terms82?.length)return '';
  const t=text38;
  return '<label class="field" data-raw>'+t('合同年限','Contract length')+'<select name="term82" id="term82">'+
    c.terms82.map(term=>{
      const n=term.years.length;
      const label=n===1?t('1 年新秀底薪','1 year · Rookie minimum'):t(n+' 年 + 球队选项',n+' years + team option');
      return '<option value="'+n+'"'+(n===c.years.length?' selected':'')+'>'+label+'</option>';
    }).join('')+'</select></label>';
}
export function rookieAmounts82(c,term82,percent){
  const selected=c.terms82?.find(term=>term.years.length===Number(term82))??c;
  const first=c.kind==='首轮新秀特例',ratio=first?percent/120:1,t=text38;
  const amount=value=>money(Math.round(value*ratio));
  return '<h3>'+esc(selected.kind)+'</h3>'+
    selected.years.map((value,i)=>'<div class="listrow" data-raw>'+t('第 '+(i+1)+' 年','Year '+(i+1))+'　'+amount(value)+'</div>').join('')+
    (selected.options?.length?selected.options.map(o=>'<p class="sub" data-raw>'+o.year+t(' 球队选项 · ',' team option · ')+amount(o.salary)+'</p>').join(''):
      first?'<p class="sub" data-raw>'+t('第 4 年为球队选项，约 ','Year 4 team option · ')+amount(selected.option)+'</p>':'')+
    (c.terms82?.length?'<p class="sub" data-raw>'+t('按模拟最低薪级计算，未来赛季金额为估算。','Based on the simulated minimum scale. Future salaries are estimates.')+'</p>':'');
}
export function offerPanel60(content,actions,form=null){
  const tag=form?'form':'div';
  return '<'+tag+' class="quote-panel60"'+(form?' id="'+form.name+'" data-id="'+esc(form.id)+'"':'')+'>'+
    '<div class="quote-scroll60" tabindex="0">'+content+'</div><div class="quote-actions60">'+actions+'</div></'+tag+'>';
}
export const cancelQuote60=()=>btn(text38('取消','Cancel'),'closeQuote60');
export function bargaining(w,offer,preview){
  const t=text38,talk=recentBargain(w,offer.team);
  const valid=preview.legal&&!preview.reason;
  return offerPanel60('<div class="talk43"><h2 data-raw>'+t('议价','Bargaining')+' · '+esc(offer.team)+'</h2>'+
    instructions43()+talkTerms(w,offer)+tradeVerdict40(preview)+
    (valid?'<p data-raw>'+t('只向对方征求意见，双方确认前不成交。','Sound out the other GM. No trade goes through until you confirm.')+
      (talk?.strikes===2?t(' 对方的耐心已接近极限。',' Their patience is wearing thin.'):'')+'</p>':
      '<p class="note">'+esc(preview.reason)+'</p>')+'</div>',
    (valid?btn(t('发送议价方案','Send proposal'),'sendBargain43',JSON.stringify(offer),'btn'):'')+
    discuss43(offer,t('调整筹码','Edit package'))+cancelQuote60());
}
export function talkReply(w,rival){
  const t=text38,talk=recentBargain(w,rival);
  if(!talk)return '';
  const {round,mode,date,offer,reply,status,gap,until,strikes}=talk;
  const closed=status==='closed';
  const heading={agreed:t('对方愿意接受','Ready to deal'),counter:t('对方还价','Counteroffer'),
    declined:t('回报不足','Offer declined'),closed:t('对方已终止谈判','Talks suspended')};
  const aim={win:t('争冠','Contending'),rebuild:t('重建','Rebuilding'),balance:t('均衡','Balanced')};
  return offerPanel60('<div class="talk43"><h2 data-raw>'+esc(rival)+' · '+heading[status]+'</h2>'+
    '<div class="talk-note43" data-raw><strong>'+date+' · '+(english31()?'Round '+round:'第 '+round+' 轮')+' · '+aim[mode]+'</strong><p>'+
    (closed?t('反复索取过多，对方已暂停谈判。最早可再联系的日期为 ','Repeated low offers. Talks can resume on ')+until:
      status==='agreed'?t('对方愿意按原条件交易。请审阅后决定是否提交。','They like your offer. Review it before committing.'):
      t('对方认为回报不足。','They want more in return. ')+(reply?t('对方提出了下面的方案。','They sent revised terms.'):
      t('对方没有合适的还价，请更换筹码。','They have no suitable counter. Try a different package.'))+
      (strikes===2?t(' 再不让步，对方可能终止谈判。',' They may walk away without a concession.'):''))+
    '</p></div>'+
    (reply?talkTerms(w,reply):'')+
    (closed?'':instructions43())+
    (status==='agreed'?'':'<h3 data-raw>'+t('我方原报价','Your original proposal')+'</h3>'+talkTerms(w,offer))+'</div>',
    (closed?btn(t('关闭','Close'),'closeQuote60'):
      (reply?btn(t('审阅后决定','Review terms'),'reviewBargain43',JSON.stringify(reply),'btn'):'')+
      (reply&&status==='counter'?discuss43(reply,t('基于还价再谈','Counter their offer')):'')+
      discuss43(offer,t('修改我方方案','Revise my offer'))+cancelQuote60()));
}
export function tradeReview(w,offer,preview){
  const talk=recentBargain(w,offer.team);
  const edit=preview&&talk?.status!=='closed'?'<div class="controls" data-raw>'+discuss43(offer,text38('议价 · 调整筹码','Bargaining · Edit package'))+'</div>':'';
  return edit+tradeVerdict40(preview)+terms(w,offer)+(preview?'<p>'+ (preview.legal?'通过交易规则检查':'未通过交易规则检查')+'</p>'+
    (preview.reason?'<p class="note">'+esc(preview.reason)+'</p>':'')+negotiationView(preview.recipient,w,false)+negotiationView(preview.initiator,w,false):'');
}
export function askingPriceView(w,code,result){
  return '<h2>询问要价</h2>'+tradeAsset(w,code,result.asset.id)+tradeRatings(w,result.asset.id)+(result.available?
    '<p>'+esc(team(code))+' · '+esc(modeLabel[result.mode]??result.mode)+' · 参考要价 '+result.estimate.toFixed(1)+' <span>价值分</span></p>'+
    (result.price.reputation57?.points>=.05?'<p class="sub" data-raw>'+esc(reputationDetail57(result.price.reputation57))+'</p>':'')+
    (result.price.slot?'<p>预计轮内顺位 '+result.price.slot.toFixed(1)+(result.price.uncertainty?' · 不确定区间 ±'+result.price.uncertainty:'')+'</p>':'')+
    (result.comparable.length?'<p>模型估值相近的己方资产</p><ul>'+result.comparable.map(a=>'<li>'+tradeAsset(w,w.club,a.id)+'</li>').join('')+'</ul>':'')+
    '<p class="sub">此为参考要价。实际报价仍需核验资产、薪资和双方意愿。</p>':'<p class="note">'+esc(result.reason)+'</p>');
}
function tradeRatings(w,id,contract){
  if(!/^[pr]:/.test(id))return '';
  const p=w.players[id.slice(2)];
  if(!p)return '';
  const skills={...p.skills,...p.mental};
  const rows=Object.entries(skillNames).filter(([key])=>Number.isFinite(skills[key]));
  if(!rows.length)return '';
  const estimate=['prospect','rights','held','developing'].includes(p.status);
  return '<details class="trade-ratings"><summary>'+(estimate?'查看球探能力估计':contract?text38('能力与合同','Ratings & contract'):'查看具体能力')+'</summary>'+(contract?contractSummary(contract):'')+'<dl>'+
      [...rows.map(([key,name])=>[name,skills[key]]),...(p.shooting?.tools?[['力量',p.shooting.tools.strength],['投篮创造',p.shooting.shotCreation],['投篮稳定性',p.shooting.shotStability]]:[]),...conditioningRows(p)].map(([name,value])=>'<div><dt>'+name+'</dt><dd>'+value+'</dd></div>').join('')+'</dl></details>';
}
// Market estimates are attached to the pick by the same model that prices it in negotiations.
// An old transaction must never show today's projection.
function firstRoundLabel(w,q){
  const t=text38,fmt=n=>n.toFixed(1);
  const pct=p=>p>0&&p<.001?'<0.1%':fmt(Math.max(0,Math.min(1,p))*100)+'%';
  const club=q.origin&&w.teams[q.origin],games=club?.w+club?.l;
  const line=[q.fixed?t('已定顺位','Locked pick'):t('预计顺位','Projected pick')+(q.slot==null?' —':' #'+fmt(q.slot))];
  if(!q.fixed&&club&&games)line.push(t('原队 ','Original team ')+q.origin+' '+club.w+'–'+club.l);
  if(!q.fixed)line.push(t('前五概率 ','Top 5 ')+pct(q.topFive));
  if(q.protected)line.push(t('兑现概率 ','Conveys ')+pct(q.conveyance));
  const title=t('市场基准分综合顺位、原队实力、年份与保护，交易双方会按建队计划独立报价。','Market value reflects draft position, original team strength, time and protections. Each front office makes its own offer.');
  return '<small class="pick41" data-raw title="'+esc(title)+'"><b>'+t('基准 ','Value ')+fmt(q.value)+'</b> '+esc(line.join(' · '))+'</small>';
}
function comparablePick49(w,team,burden){
  // Value comparison only. Availability and salary matching apply to the whole deal.
  const value=a=>a.pickEstimate?.value??a.market49?.capital;
  const choices=(w.office?.assets?.[team]??[]).filter(a=>!a.reason&&value(a)>0&&
    Math.abs(value(a)-burden)<=.25*burden);
  choices.sort((a,b)=>Math.abs(value(a)-burden)-Math.abs(value(b)-burden));
  const a=choices[0];
  if(!a)return '';
  const year=a.year??a.pickEstimate?.year??w.year;
  const origin=a.pickOrigin??a.pickEstimate?.origin;
  const pick=a.id.startsWith('d:')?'#'+a.id.slice(2):
    [origin,a.first?text38('首轮','1st'):text38('次轮','2nd')].filter(Boolean).join(' ');
  return text38(' · 价值接近 ',' · Comparable to ')+esc(year+' '+pick);
}

// Both paths share the same left outline. The half ends at the exact
// symmetry axis, so zoom, system fonts and translation cannot shift it.
export function assetStars51(value,label){
  if(!Number.isFinite(value))return '';
  const halves=Math.max(1,Math.min(10,Math.round(value*2)));
  const icon=half=>'<svg aria-hidden="true" focusable="false" width="'+(half?8:16)+'" height="16" viewBox="0 0 '+(half?10:20)+' 20"><path fill="currentColor" d="M10 1.2 7.8 8 1 8 6.5 12.15 4.4 18.8 10 14.7 15.6 18.8 13.5 12.15 19 8 12.2 8Z"/></svg>';
  const number=halves/2;
  const alt=label+' '+number+text38(' 星',number===1?' star':' stars');
  return '<span class="rating51" role="img" aria-label="'+esc(alt)+'" data-stars="'+number+'">'+
    icon(false).repeat(Math.floor(number))+(halves%2?icon(true):'')+'</span>';
}

const prize57={
  mvp:['MVP','MVP'],fmvp:['总决赛 MVP','Finals MVP'],dpoy:['最佳防守球员','DPOY'],
  roy:['最佳新秀','Rookie of the Year'],sixth:['最佳第六人','Sixth Man'],mip:['最快进步球员','Most Improved'],
  allNBA1:['最佳一阵','All-NBA 1st'],allNBA2:['最佳二阵','All-NBA 2nd'],allNBA3:['最佳三阵','All-NBA 3rd'],
  allStar:['全明星','All-Star'],allStarMvp:['全明星 MVP','All-Star MVP'],
  allDefense1:['防守一阵','All-Defense 1st'],allDefense2:['防守二阵','All-Defense 2nd'],
  allRookie1:['新秀一阵','All-Rookie 1st'],allRookie2:['新秀二阵','All-Rookie 2nd'],
  pts:['得分王','Scoring leader'],ast:['助攻王','Assists leader'],reb:['篮板王','Rebounding leader'],
  stl:['抢断王','Steals leader'],blk:['盖帽王','Blocks leader']
};
function reputationDetail57(r){
  const t=text38;
  const prizes=r.best.filter(k=>Object.hasOwn(prize57,k)).map(k=>t(...prize57[k]));
  const metric={ast:t(' 助攻',' APG'),reb:t(' 篮板',' RPG'),stocks:t(' 抢断和盖帽',' STL + BLK per game')};
  return [seasonLabel(r.year),r.gp+t(' 场',' games'),t('场均 ','')+r.ppg.toFixed(1)+t(' 分',' PPG'),
    r.specialty?r.specialty.value.toFixed(1)+metric[r.specialty.stat]:'',
    r.ts!=null?'TS '+(r.ts*100).toFixed(1)+'%':'',
    r.production?t('表现 +','Production +')+r.production.toFixed(2):'',
    prizes.length?prizes.join(' / ')+' +'+r.awards.toFixed(2):'',
    t('已计入估值。出勤、效率和合同影响溢价，同季荣誉递减。','Already included. Availability, efficiency and contract terms matter. Overlapping awards count less.')
  ].filter(Boolean).join(' · ');
}
function assetBadge49(w,code,r,rights){
  if(!r)return '';
  const t=text38;
  const premium=r.reputation57;
  const detail=premium?reputationDetail57(premium):'';
  const prior=premium?t('上季 +','Last season +')+premium.points.toFixed(1):'';
  if(Number.isFinite(r.burden)){
    return '<small class="pick41 market49" data-raw title="'+esc(detail)+'"><b>'+t('负价值合同','Negative-value contract')+'</b> '+
      t('预计需补偿约 ','Estimated offset ')+r.burden.toFixed(1)+t(' 价值分',' value points')+comparablePick49(w,code,r.burden)+(prior?' · '+prior:'')+'</small>';
  }
  if(!Number.isFinite(r.stars))return '';
  const roles={guard:['外线防守','Perimeter defense'],paint:['内线防守','Interior defense'],
    wing:['三分与外防','3-and-D'],spacing:['拉开空间','Floor spacing'],creation:['持球组织','Playmaking']};
  const notes=[];
  if(Object.hasOwn(roles,r.role))notes.push(t(...roles[r.role]));
  if(r.need)notes.push(t('补本队短板','Fits a team need'));
  if(r.replaceable)notes.push(t('可替代人选较多','Alternatives available'));
  const label=rights?t('球探估值','Scouted value'):t('市场参考','Market value');
  const help=[Number.isFinite(r.points)?t('市场基准 ','Market reference ')+r.points.toFixed(1):'',detail,
    t('同星级也有价差。谈判按实际价值、球队需求和合同评估。','Values can differ within a tier. Offers reflect value, team needs and contracts.')].filter(Boolean).join(' · ');
  if(prior)notes.unshift(prior);
  if(Number.isFinite(r.capital))notes.unshift(t('基准 ','Value ')+r.capital.toFixed(1));
  return '<small class="pick41 market49" data-raw title="'+esc(help)+'"><b>'+assetStars51(r.stars,label)+'</b> '+notes.join(' · ')+'</small>';
}

function tradeAsset(w,code,id,date=null,assessed=null){
  return assetText49(w,code,id,date,assessed)+(date?'':assetBadge49(w,code,w.office?.assets?.[code]?.find(a=>a.id===id)?.market49,id.startsWith('r:')));
}
function assetText49(w,code,id,date,assessed,compact=false){
  const listed=w.office?.assets?.[code]?.find(asset=>asset.id===id);
  const key=id.startsWith('p:')||id.startsWith('r:')?id.slice(2):id;
  const p=Object.hasOwn(w.players,key)?w.players[key]:null;
  if(p||id.startsWith('p:')||id.startsWith('r:')){
    const current=p?.team&&w.office?.assets?.[p.team]?.find(asset=>asset.id==='p:'+key);
    const age=ageText(p?.age!=null||p?.ageRange?p:current?.player,english31());
    const position=current?.player?.position??p?.pos??'—';
    const secondary=current?.player?.secondary??p?.secondaryPositions??[];
    const status=p?.status;
    const salary=date?assessed?.salary:current?current.salary:status==='active'?p.salary:null;
    const years=current?.player?.years;
    const inactive=status&&status!=='active';
    const name=p?.name??listed?.label??'球员资料待核验';
    const contract=date?assessed?.contract:current?.player?.contract;
    const label='<strong>'+esc(name)+'</strong>'+(id.startsWith('r:')?text38(' · 签约权',' · rights'):'');
    const link=p?'<button type="button" class="name" data-action="player" data-value="'+esc(key)+'">'+label+'</button>':label;
    if(compact&&current?.player?.contract&&id.startsWith('p:')){
      const rating=p?.currentOverall??current.player.ability;
      const ageLine=[position,...secondary].join('/')+' · '+ageText(p?.age!=null||p?.ageRange?p:current.player,english31(),true);
      const term=years===0?text38(' · 合同到期',' · Expiring'):years!=null?' · '+years+text38(' 年',' yr'):'';
      return '<div class="asset-head51">'+link+(rating!=null?'<span data-raw>'+text38('总评 ','OVR ')+rating+'</span>':'')+
        assetBadge49(w,code,listed?.market49,false)+'</div>'+
        '<small data-raw>'+esc(ageLine)+' · '+text38('匹配薪资 ','Matching salary ')+money(salary)+
        (current.estimated?text38('（估）',' (est.)'):'')+term+'</small>';
    }
    return link+
      '<small>'+esc([position,...secondary].join('/'))+' · 年龄 '+esc(age)+
      ' · '+(date?'交易计入薪资':contract?'匹配薪资（'+seasonLabel(contract.capYear)+'）':'当前薪资')+' '+(!date&&inactive?'—':money(salary))+
      ((date?assessed?.estimated:current?.estimated)?' · 估算薪资':'')+
      (contract||date?'':' · 剩余合同 '+(years!=null?years+' 年':inactive?'—':'待核验'))+'</small>'+
      (contract?contractSummary(contract):'');
  }
  if(!date&&listed?.first&&listed.pickEstimate){
    const q=listed.pickEstimate;
    const right=!q.fixed&&w.market?.rights?.find(item=>item.id===id.slice(2));
    const label=q.fixed?q.year+text38(' 年首轮第 ',' · First round #')+q.slot+text38(' 顺位',''):
      q.origin+' '+q.year+text38(' 年首轮',' first-round pick');
    return '<strong data-raw>'+esc(label)+'</strong>'+
      (right?.protection?' · '+esc(right.protection):'')+firstRoundLabel(w,q);
  }
  if(/^d:\d+$/.test(id))
    return esc((date?.slice(0,4)??w.year??2003)+text38(' 第 ',' pick #')+id.slice(2)+text38(' 顺位',''));
  if(id.startsWith('f:')){
    const right=w.market?.rights?.find(pick=>pick.id===id.slice(2));
    if(right)return esc(right.origin+' '+right.year+text38(' 第 '+right.round+' 轮',' Rd. '+right.round)+(right.protection?' · '+right.protection:''));
    const pick=/^f:(\d{4})-([A-Z]{3})-([12])$/.exec(id);
    if(pick)return esc(pick[2]+' '+pick[1]+text38(' 第 '+pick[3]+' 轮',' Rd. '+pick[3]));
  }
  return listed?esc(listed.label):text38('资产资料待核验','Asset pending verification');
}
const seasonLabel=year=>year==null?'待核验':year+'–'+String(year+1).slice(-2);
function contractSummary(c){
  const agency={unknown:'待核验',optionPending:'取决于选项',qualifyingEligible:'符合资质报价条件',unrestricted:'到期后完全自由'};
  const rights={blocked:'本交易不能转移',reset:'经球员同意后重置',bird:'随合同转移（完整）',earlyBird:'随合同转移（早期）',
    nonBird:'随合同转移（非鸟）',none:'无'};
  const option=c.option?' · '+(c.option.holder==='team'?'球队':'球员')+'选项 '+seasonLabel(c.option.year)+' '+money(c.option.salary)+
    '（'+({pending:'未确定',exercised:'已执行',declined:'已拒绝'}[c.option.decision])+'）':'';
  return '<small>合同结束 '+seasonLabel(c.expirationSeason)+' · 剩余可出战赛季 '+(c.seasons??'待核验')+
    ' · 自由市场 '+agency[c.freeAgency]+option+' · 鸟权 '+rights[c.rights]+'</small>';
}
export function terms(w,a,{archived=false}={}){
  const club=a.club??w.club;
  const side=(code,ids,assessed)=>'<div class="trade-side"><b>'+esc(team(code))+' 送出</b>'+
    ids.map(id=>'<div class="trade-asset">'+tradeAsset(w,code,id,archived?a.date:null,assessed?.find(x=>x.id===id))+(archived?'':tradeRatings(w,id))+'</div>').join('')+'</div>';
  return '<div class="trade-terms">'+side(club,a.give,a.assessed?.give)+side(a.team,a.receive,a.assessed?.receive)+'</div>';
}
const text38=(zh,en)=>english31()?en:zh;

// Rebuild the ledger only from completed moves. The live player may have been
// traded, re-signed or retired since the archived contract was signed.
const routes58={'底薪特例':'Minimum','中产特例':'Mid-level exception','原队续约':'Re-signing','工资帽空间':'Cap space',
  '十天合同':'10-day','双向合同':'Two-way'};
const season58=date=>Number(date.slice(0,4))-Number(date.slice(5,7)<'06');
const signing58=m=>m?.type==='contract'&&Object.hasOwn(routes58,m.contract?.kind)&&!m.contract.converted55;
const signingYear58=m=>m.contract.startYear??season58(m.date);
const route58=c=>text38(c.kind,routes58[c.kind]);
const signedPlayer58=(w,m)=>w.players[m.id]?btn(w.players[m.id].name,'player',m.id,'name'):esc(m.id);
const salary58=n=>Number.isFinite(n)?money(n):'—';
const option58=o=>o.holder==='player'?text38('球员选项','Player option'):text38('球队选项','Team option');

function signingDetail58(w,m){
  const c=m.contract,y=signingYear58(m),t=text38;
  const amounts=(c.years??[]).map((pay,i)=>row([seasonLabel(y+i),salary58(pay),route58(c)]));
  for(const opt of c.options??[])amounts.push(row([seasonLabel(opt.year),salary58(opt.salary),option58(opt)]));
  return '<section data-raw><h2>'+t('签约记录','Signing')+' · '+esc(m.date)+'</h2><p>'+esc(m.team)+' · '+signedPlayer58(w,m)+
    (c.until55?' · '+t('至 ','Through ')+esc(c.until55):'')+'</p>'+
    table([t('赛季','Season'),t('基本薪资','Base salary'),t('签约条款','Terms')],amounts)+
    '<p class="sub">'+t('按签约当日合同显示，奖金另计。','Terms at signing, excluding bonuses.')+'</p></section>';
}
export function archivedTrade(w,index){
  const move=w.market.moves[index];
  if(signing58(move))return signingDetail58(w,move);
  if(move?.type!=='trade')return '';
  return '<h2>'+text38('交易记录','Trade history')+' · '+esc(move.date)+'</h2><p class="sub" data-raw>'+
    text38('位置与年龄取自当前球员档案，薪资以成交时保存的记录为准。','Position and age are current. Salaries reflect the archived trade.')+'</p>'+tradeMotives40(move)+terms(w,move,{archived:true});
}
export function tradeHistory(w,filter,{kind='',club='',page=0}={}){
  const history=[],dates=new Set(),t=text38;
  w.market.moves.forEach((move,index)=>{
    const signed=signing58(move);
    if(!signed&&move.type!=='trade')return;
    const {date}=move;
    if(!signed)dates.add(date);
    history.push({move,index,date,kind:signed?'sign':'trade',year:signed?signingYear58(move):season58(date)});
  });
  for(const {date,text} of w.events){
    if(/管理层提交了还价|拒绝报价/.test(text)||/交易达成|双方同意交易/.test(text)&&!dates.has(date))
      history.push({date,text,kind:'note',year:season58(date)});
  }
  const current=w.year??season58(w.date),first=history.reduce((n,e)=>Math.min(n,e.year),current);
  const year=filter==='all'?'all':Number(filter)>=first&&Number(filter)<=current?Number(filter):current;
  const selected=history.filter(e=>(year==='all'||e.year===year)&&(!kind||e.kind===kind)&&
    (!club||e.move?.team===club||e.kind==='trade'&&(e.move.club??w.club)===club));
  selected.reverse().sort((a,b)=>b.date.localeCompare(a.date));
  const size=16,pages=Math.max(1,Math.ceil(selected.length/size)),at=Math.min(pages-1,Math.max(0,Number(page)||0));
  const yearButton=(value,label)=>'<button class="alt" data-action="tradeYear38" data-value="'+value+'" aria-pressed="'+(year===value)+'">'+label+'</button>';
  const seasons=Array.from({length:current-first+1},(_,i)=>current-i);
  const select=(id,label,items,value)=>'<select id="'+id+'" aria-label="'+label+'">'+items.map(([key,name])=>
    '<option value="'+esc(key)+'"'+(key===value?' selected':'')+'>'+esc(name)+'</option>').join('')+'</select>';
  const teams=[['',t('全联盟','All teams')],[w.club,t('我的球队','My team')+' · '+w.club],
    ...Object.keys(w.teams??{}).filter(id=>id!==w.club).sort().map(id=>[id,t(id+' · '+team(id),id)])];
  const kinds=[['',t('全部动态','All activity')],['trade',t('仅交易','Trades')],['sign',t('仅签约','Signings')]];
  const controls=pages>1?'<span class="logPages58">'+
    '<button class="alt" data-action="logPage58" data-value="'+(at-1)+'" aria-label="'+t('上一页','Previous page')+'"'+(!at?' disabled':'')+'>‹</button>'+
    select('logPage58',t('记录页码','History page'),Array.from({length:pages},(_,i)=>[i,(i+1)+' / '+pages]),at)+
    '<button class="alt" data-action="logPage58" data-value="'+(at+1)+'" aria-label="'+t('下一页','Next page')+'"'+(at===pages-1?' disabled':'')+'>›</button></span>':'';
  const trades=selected.filter(e=>e.kind==='trade').length,signings=selected.filter(e=>e.kind==='sign').length;
  const bar='<div class="season38" data-raw>'+seasons.slice(0,4).map(y=>yearButton(y,seasonLabel(y))).join('')+
    (seasons.length>4?select('tradeSeason38',t('往季','Earlier seasons'),[['',t('往季','Earlier seasons')],...seasons.slice(4).map(y=>[y,seasonLabel(y)])],year):'')+
    yearButton('all',t('全部赛季','All seasons'))+select('logTeam58',t('球队','Team'),teams,club)+select('logKind58',t('记录类型','Activity type'),kinds,kind)+
    '<strong role="status">'+[kind!=='sign'&&t('交易 ','Trades ')+trades,kind!=='trade'&&t('签约 ','Signings ')+signings].filter(Boolean).join(' · ')+'</strong>'+controls+'</div>';
  const asset=(id,move)=>{
    const who=w.players[id.replace(/^[rp]:/,'')];
    if(who)return btn(who.name,'player',id.replace(/^[rp]:/,''),'name')+(id.startsWith('r:')?text38('（签约权）',' (rights)'):'');
    if(id.startsWith('d:'))return season58(move.date)+' #'+esc(id.slice(2));
    if(id.startsWith('f:')){
      const right=w.market.rights?.find(p=>p.id===id.slice(2));
      const [year,code,round]=right?[right.year,right.origin,right.round]:id.slice(2).split('-');
      if(!/^\d{4}$/.test(year))return text38('受保护选秀权','Protected pick');
      return esc(code+' '+year+' '+(english31()?'Rd. '+round:'第 '+round+' 轮')+(right?.protection?text38('（保护）',' (protected)'):''));
    }
    return esc(id);
  };
  const side=(move,code,assets)=>'<div><b>'+esc(code)+'</b> '+assets.map(id=>asset(id,move)).join(' · ')+'</div>';
  const records=selected.slice(at*size,at*size+size).map(({date,move,index,text,kind})=>{
    if(!move)return '<div class="deal38" data-whole38><time>'+esc(date)+'</time><span class="memo38">'+esc(text)+'</span></div>';
    const c=move.contract;
    const badge=kind==='trade'?t('交易','Trade'):c.kind==='原队续约'?t('续约','Re-signed'):t('签约','Signed');
    const stamp='<time>'+esc(date)+'<span class="logLabel58">'+badge+'</span></time>';
    let body;
    if(kind==='trade')body=side(move,move.club??w.club,move.give)+'<span aria-hidden="true">⇄</span>'+side(move,move.team,move.receive);
    else {
      const duration=c.mode55?'':(c.years?.length??0)+(c.options?.length?'+'+c.options.length:'')+t(' 年',' yr');
      const pay=(c.years?.length>1?t('首年 ','Year 1 '):'')+salary58(c.years?.[0]);
      body='<div><b>'+esc(move.team)+'</b> '+signedPlayer58(w,move)+'</div><span aria-hidden="true">＋</span><div>'+
        [route58(c),duration,pay].filter(Boolean).join(' · ')+'</div>';
    }
    return '<div class="deal38" data-move58="'+kind+'" data-raw data-whole38>'+stamp+body+
      btn(t('明细','Details'),'tradeDetails38',index,'link')+
      '<template id="tradeDetail38-'+index+'">'+archivedTrade(w,index)+'</template></div>';
  }).join('');
  const head=(trades||signings)?'<div class="deal38 dealHead38" data-raw><span>'+t('日期','Date')+'</span><span>'+
    [trades&&t('球队送出','Sent'),signings&&t('签约球员','Signing')].filter(Boolean).join(' / ')+'</span><span></span><span>'+
    [trades&&t('对方送出','Received'),signings&&t('合同','Contract')].filter(Boolean).join(' / ')+'</span></div>':'';
  return bar+head+(records||'<p class="sub" data-raw>'+t('暂无符合条件的记录','No matching activity')+'</p>');
}
const routeNames={minimum:'年资底薪',room:'帽下空间',mle:'中产特例',own:'本队续约权'};
const positions=['PG','SG','SF','PF','C'];
const marketRoles=['threeAndD','playmaker','secondScorer','rimRunner','rimProtector','organizer'];
const marketSort={asking:'经纪人报价',stars:'签约吸引力',market:'估算市值',ability:'估算能力',potential:'潜力区间中点',age:'年龄',pts:'上季得分',ast:'上季助攻',reb:'上季篮板',ts:'上季真实命中率'};
function marketQuote(o,detail=false){
  const en=english31();
  const amount=money(o.asking);
  if(!o.quoteYears)return detail?'经纪人一年报价 '+amount:amount;
  const q=o.agent57;
  if(q?.closed)return '<strong data-raw>'+text38('本季谈判破裂','Talks ended for this season')+'</strong>';
  const term=q?.option?text38('首年 ','Year one ')+amount+' · '+q.years+'+1':en?o.quoteYears+' yr · '+amount+'/yr':o.quoteYears+' 年 · '+amount+'/年';
  const waiting=o.openDays>42?(en?o.openDays+' days unsigned':'待签 '+o.openDays+' 天'):'';
  const bid=o.titleBid69;
  if(bid?.accepted&&bid.original>o.asking){
    const reason=o.asking===o.minimum?text38('争冠 · 一年底薪','Title pursuit · one-year minimum'):text38('争冠 · 一年让薪','Title pursuit · one-year discount');
    return '<span class="bid69" data-raw>'+reason+' · '+amount+(detail?text38('（原要价 ',' (initial ask ')+money(bid.original)+(en?')':'）'):'')+'</span>';
  }
  if(bid&&!bid.accepted)return '<span class="bid69" data-raw>'+term+' · '+(bid.available?text38('仍差 ','Short by ')+money(o.asking-bid.available):text38('暂无可签通道','No legal route'))+'</span>';
  if(o.minimumBridge59){
    const label=o.quoteYears===1?text38('可签一年底薪','One-year minimum accepted'):text38('可谈两年底薪报价单','Two-year minimum offer sheet');
    const note=o.quoteYears===1?text38('一年保障合同','One guaranteed year'):text38('次年按年资底薪表，原队可匹配','Year two follows the minimum scale. Prior team can match.');
    const detailText=text38('经纪人接受首年 ','Agent accepts ')+amount+text38(' · 较原报价让步 ',' · Below initial ask by ')+money(o.minimumBridge59-o.asking);
    return '<span data-raw>'+label+(detail?' · '+detailText+' · '+note+(waiting?' · '+waiting:''):'<br><small>'+amount+'</small>')+'</span>';
  }
  const cut=o.beforeWait>o.asking?(en?' · Discount for time unsigned ':' · 待签让价 ')+money(o.beforeWait-o.asking):'';
  if(!detail)return '<span data-raw>'+term+(waiting?'<br><small>'+waiting+'</small>':'')+'</span>';
  return '<span data-raw>'+(en?'Agent asks for ':'经纪人报价 ')+term+(waiting?' · '+waiting:'')+cut+'</span>';
}
function marketList(w,free,actionable,filters){
  const opts=(name,items)=>'<select name="'+name+'">'+items.map(([id,label])=>'<option value="'+esc(id)+'" '+((filters[name]??'')===id?'selected':'')+'>'+esc(label)+'</option>').join('')+'</select>';
  const input=(key,label,type='number')=>'<label>'+label+'<input type="'+type+'" '+(type==='number'?'min="0" ':'')+'name="'+key+'" value="'+esc(filters[key]??'')+'"></label>';
  const range=(x,lo,hi)=>(!filters[lo]||x!=null&&x>=Number(filters[lo]))&&(!filters[hi]||x!=null&&x<=Number(filters[hi]));
  const selected=filters.position??'';
  const filtered=free.filter(p=>{
    const o=w.office.free[p.id];
    return (!selected||p.pos===selected||filters.scope!=='primary'&&p.secondaryPositions?.includes(selected))&&
      p.name.toLocaleLowerCase().includes((filters.name??'').trim().toLocaleLowerCase())&&
      (!filters.minAge||(p.ageRange?.[1]??p.age)>=Number(filters.minAge))&&
      (!filters.maxAge||(p.ageRange?.[0]??p.age)<=Number(filters.maxAge))&&range(o.asking,'minSalary','maxSalary')&&
      (!filters.status||o.restricted===(filters.status==='rfa'))&&
      (!filters.route||o.routes[filters.route]?.enabled)&&(!filters.role||p.marketScout.roles.includes(filters.role));
  });
  const stat=(o,k)=>o.priorMarket?.[({pts:'points',reb:'rebounds',ast:'assists'})[k]??k]??null;
  const key=filters.sort||'asking',direction=filters.direction==='asc'?1:-1;
  const sortValue=p=>{
    const o=w.office.free[p.id],s=p.marketScout;
    if(key==='potential')return s.potential?s.potential.reduce((a,b)=>a+b)/2:null;
    if(key==='age')return p.ageRange?(p.ageRange[0]+p.ageRange[1])/2:p.age;
    return ({asking:o.asking,stars:signingStars51(p,o),market:o.market,ability:s.ability})[key]??stat(o,key);
  };
  filtered.sort((a,b)=>{
    const x=sortValue(a),y=sortValue(b);
    return Number(x==null)-Number(y==null)||(x!=null&&y!=null?direction*(x-y):0)||a.name.localeCompare(b.name);
  });
  return '<div class="controls" aria-label="自由球员位置">'+[['','全部'],...positions.map(x=>[x,x])].map(([id,text])=>btn(text,'faPosition',id,id===selected?'btn':'alt')).join('')+'</div>'+
    '<form id="faFilters"><div class="controls">'+input('name','球员姓名','search')+
    '<label>排序'+opts('sort',Object.entries(marketSort))+'</label>'+
    '<label>顺序'+opts('direction',[['','从高到低'],['asc','从低到高']])+'</label>'+
    '<button class="btn">应用筛选</button>'+btn('重置筛选','faReset')+'</div>'+
    '<details class="refine51" '+(['scope','minAge','maxAge','minSalary','maxSalary','route','status','role'].some(k=>filters[k])?'open':'')+'><summary data-raw>'+text38('更多筛选','More filters')+'</summary><div class="controls">'+
    '<label>位置范围'+opts('scope',[['','主位置和副位置'],['primary','仅主位置']])+'</label>'+
    input('minAge','最低年龄')+input('maxAge','最高年龄')+input('minSalary','最低报价（美元）')+input('maxSalary','最高报价（美元）')+
    '<label>自由球员类型'+opts('status',[['','全部'],['ufa','UFA'],['rfa','RFA']])+'</label>'+
    '<label>可用签约途径'+opts('route',[['','全部'],...Object.entries(routeNames)])+'</label>'+
    '<label>功能类型'+opts('role',[['','全部'],...marketRoles.map(k=>[k,roleNames[k]??(k==='lowTurnover'?'低失误组织者':k)])])+'</label>'+
    '</div></details></form>'+
    '<p id="faCount" aria-live="polite">'+filtered.length+' / '+free.length+' 名球员</p>'+
    (filtered.length?table(english31()?['Player','Pos · Age','Type','OVR · POT','Last yr PTS / REB / AST · TS%','Min. salary','Value','Asking price','']:
      ['球员','位置 · 年龄','类型','估算能力 · 潜力','上季场均分 / 板 / 助 · TS%','年资底薪','估算市值','经纪人报价',''],filtered.map(p=>{
      const o=w.office.free[p.id],s=p.marketScout;
      const previous=['pts','reb','ast'].map(k=>stat(o,k)?.toFixed(1)??'—').join(' / ')+' · '+(stat(o,'ts')==null?'—':(stat(o,'ts')*100).toFixed(1)+'%');
      return row([player(p)+signingBadge49(w,p,o),esc([p.pos,...(p.secondaryPositions??[])].join('/')+' · '+ageText(p,english31())),o.restricted?'RFA':'UFA',s.ability+' · '+(s.potential?.join('–')??'待观察'),previous,money(o.minimum),money(o.market),marketQuote(o),actionable?btn(text38('谈合同','Negotiate'),'freeOffer',p.id):'—']);
    })):'<p>没有符合筛选条件的球员。</p>');
}
function signingStars51(p,o){
  if(Number.isFinite(o.stars))return o.stars;
  if(!Number.isFinite(p.marketScout?.ability))return null;
  // Legacy saves and unobserved prospects use only public scouting.
  const age=p.age??26,scout=p.marketScout,grade=scout.ability;
  const upside=Math.max(0,(scout.potential?.[1]??grade)-grade);
  const runway=upside*.31/(1+Math.exp((age-23)/2));
  const price=Math.max(.125,o.asking/Math.max(1,o.market));
  const discount=Number.isFinite(price)?-2*Math.log(price):0;
  return Math.max(.5,Math.min(5,Math.round((grade-56+runway+discount)/3.4)/2));
}
function signingBadge49(w,p,o){
  if(w.careerRules!==1)return '';
  const stars=signingStars51(p,o);
  if(stars==null)return '';
  const label=text38('签约吸引力','Signing appeal');
  return '<small class="pick41 market49" data-raw title="'+label+text38(' · 综合当前能力、轮换表现、成长空间和要价。',' · Accounts for current ability, rotation role, upside and asking price.')+'">'+assetStars51(stars,label)+'</small>';
}
function shortReason55(key){
  const t=text38;
  return ({window:t('请在签约期或两场常规赛之间操作','Wait for a signing window between games'),
    early:t('尚未开放','Not open yet'),late:t('签约窗口已过','Window closed'),
    full:t('标准名额已满','Standard roster full'),injury:t('本赛季仅可替补伤员','Injury replacement only'),
    limit:t('合同名额已满','No slots left'),era:t('2017–18 赛季起开放','Available from 2017–18'),
    closed57:t('本赛季谈判已终止','Talks have ended for this season'),
    rights:t('仅可签约符合条件的完全自由球员','Eligible unrestricted free agents only'),
    twice:t('与本队单季已签两次','Already signed twice this season'),
    price:t('经纪人要求标准合同','Agent wants a standard deal'),
    service:t('仅限 NBA 年资 0–3 年','Requires 0–3 years of service'),
    three:t('与本队已签满三季','Already signed for three seasons with this team')})[key];
}

function shortOffers55(w,p){
  const o=w.office.free[p.id]?.short55,b=w.office.short55,t=text38;
  if(!o||!b)return '';
  const label=t('十天合同','10-day'),two=t('双向合同','Two-way');
  return '<div data-raw class="controls">'+
    (o.ten?'<small>'+label+' · '+shortReason55(o.ten)+'</small>':btn(label+' '+o.number+'/2 · '+money(o.pay)+' · '+t('至 ','through ')+b.until,'shortReview55',p.id+'|tenDay'))+
    (o.two?'<small>'+two+' · '+shortReason55(o.two)+'</small>':btn(two+' · '+money(b.twoPay)+' · '+b.quota+t(b.daysMode?' 天':' 场',b.daysMode?' days':' games'),'shortReview55',p.id+'|twoWay'))+
    '</div>';
}

export function shortReview55(w,id,mode){
  const p=w.players[id],b=w.office.short55,t=text38;
  const message={
    tenDay:t('签十天合同，至 ','Sign through ')+b.until+' · '+money(w.office.free[id]?.short55?.pay)+t('。到期自动返回自由市场，费用继续计入本季工资帽。',' · Returns to free agency at expiry. The cap charge stays on the books.'),
    twoWay:t('签本赛季双向合同，先进入发展名单。','Sign a one-season two-way deal. Starts on assignment.')+' '+money(b.twoPay)+' · '+b.quota+t(b.daysMode?' 天':' 场',b.daysMode?' days':' games'),
    convert:t('转为本季标准底薪合同，计入 15 人名单。','Convert to a standard minimum deal for the season. Counts toward 15.')+' '+money(b.conversion[id]),
    release:t('解除双向合同。球员进入自由市场，本季不能签回。','Release from the two-way deal. Cannot re-sign here this season.')
  }[mode];
  return offerPanel60('<div data-raw><h2>'+esc(p.name)+'</h2><p>'+esc(message)+'</p></div>',btn(t('确认','Confirm'),'short55',id+'|'+mode,'btn')+cancelQuote60());
}

function shortDesk55(w,free){
  const b=w.office.short55,t=text38;
  if(!b)return '';
  const eligible=free.filter(p=>{const o=w.office.free[p.id].short55;return !o.ten||!o.two});
  const rules='<div class="sub">'+t('十天合同','10-day')+' · '+b.opens+' · '+t('十天与三场取较长者，同队每季最多两次，占标准名额。','Longer of ten days or three games. Twice per team per season. Uses a standard slot.')+
    (b.tenBlock?' <b>'+shortReason55(b.tenBlock)+'</b>':'')+'</div><div class="sub">'+
    t('双向合同','Two-way')+' · '+(b.slots?b.used+'/'+b.slots+' · '+t('截止 ','Through ')+b.deadline+' · '+t('年资 0–3 年，另计名额，不计工资帽。季后赛前需转正。','0–3 years of service. Separate roster slots and cap exempt. Convert before playoffs.')+
      (b.daysMode?t('召回按天计薪。','NBA days earn extra salary.'):t('召回后一队比赛都计入额度。','All NBA games while recalled count.'))+
      (w.year>=2023?' · '+t('标准合同不足 15 人时激活','Activations below 15')+' '+b.under+'/90':''):'')+
    (b.twoBlock?' <b>'+shortReason55(b.twoBlock)+'</b>':'')+'</div>';
  const list=b.active.map(id=>{
    const p=w.players[id],c=p.contract,two=c.mode55==='twoWay',value=two?
      t('双向','Two-way')+' · '+(p.unavailable?t('发展名单','Assigned'):t('一队','Recalled'))+' · '+c.used55+'/'+c.quota55+t(b.daysMode?' 天':' 场',b.daysMode?' days':' games'):
      t('十天 · 至 ','10-day · Through ')+c.until55;
    const buttons=(!b.open?'':(two?(p.unavailable?(c.used55<c.quota55?btn(t('召回','Recall'),'short55',id+'|recall'):''):btn(t('下放','Assign'),'short55',id+'|park')):'')+
      (!two||b.room>0?btn(t('转正','Convert'),'shortReview55',id+'|convert'):t('转正需空位','Needs a slot'))+
      (two?btn(t('解约','Release'),'shortReview55',id+'|release'):''));
    return '<div class="listrow">'+player(p)+' · '+value+' · '+money(p.salary)+' '+buttons+'</div>';
  }).join('');
  return '<section class="sheet38" data-raw data-plan="short55" data-tab-zh="短约与双向" data-tab-en="Short deals">'+
    card(t('短约与双向','Short deals'),rules+list+(eligible.length?table([t('可签球员','Eligible'),t('位置','Pos'),t('年资','Service'),t('合同选择','Contract options')],eligible.map(p=>
      row([player(p),esc(p.pos),p.service??0,shortOffers55(w,p)]))):'<p class="sub">'+t('当前没有可签短约的球员。','No eligible short deals today.')+'</p>'))+'</section>';
}

export function freeAgency(w,filters={}){
  if(!w.office)return card('自由市场','此时间线沿用 0.1 引擎。');
  const free=Object.values(w.players).filter(p=>p.status==='free'&&!p.team&&!p.contract&&w.office.free[p.id]).sort((a,b)=>Number(w.office.free[b.id].minimumReady)-Number(w.office.free[a.id].minimumReady)||(b.mpg??0)-(a.mpg??0));
  const actionable=signingWindow(w).open;
  const own=Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active');
  const expected=Object.values(w.players).filter(p=>p.team===w.club && ['restricted','unrestricted'].includes(p.expiry));
  return '<div class="page-head"><h1 class="page-title">自由市场</h1><p class="sub" data-hint>双方确认后登记合同。模拟报价、原队匹配与保障薪资写入本时间线。</p></div>'+
    '<section data-plan="agents" data-tab-zh="签约市场" data-tab-en="Free agents" class="agents38">'+
    (supportsMarketRound(w)&&w.phase==='regular'&&!w.cursor&&!w.market.marketYears?.includes(w.year)?btn('开启自由市场报价轮次','openMarket'):'')+
    (Object.keys(w.market.offers??{}).length?card('待匹配报价单',Object.entries(w.market.offers).map(([id,o])=>'<div class="listrow">'+player(w.players[id])+' · '+esc(team(o.rival))+' · '+o.due+' 截止 · '+money(o.salary)+' / 年'+(['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&o.rival===w.club?btn('匹配','matchSheet',id)+btn('放弃匹配','declineSheet',id):'')+'</div>').join('')):'')+
    rosterWindows(w,own.filter(p=>p.contract?.mode55!=='twoWay').length)+
    (w.phase==='draft'?card('资质报价决定',own.filter(p=>p.expiry==='qualifying').map(p=>'<div class="listrow">'+player(p)+btn(p.tender?'撤回预设意向':'选秀后保留匹配权','tender',p.id)+'</div>').join('')||'暂无'):'')+
    '<div class="section">'+card('可谈判球员 · '+free.length,['0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&free.length?marketList(w,free,actionable,filters):free.length?table(['球员','位置','类别','年资底薪','经纪人参考价',''],free.map(p=>{
      const o=w.office.free[p.id];return row([player(p),p.pos,o.restricted?'受限':o.minimumReady?'可谈一年底薪':'完全自由',money(o.minimum),money(o.asking),actionable?btn('谈合同','freeOffer',p.id):'—']);
    })):w.phase==='draft'?'签约窗口 '+ (w.calendar?.sign??'2003-07-16')+' 开启。本队到期名单：'+expected.map(p=>esc(p.name)).join('、'):'暂无球员')+'</div>'+
    '</section>'+shortDesk55(w,free)+'<section class="sheet38" data-plan="roster" data-tab-zh="名单管理" data-tab-en="Roster management">'+card('本队名单管理',table(['球员','保障年薪','操作'],own.map(p=>row([player(p),money(p.salary),p.contract?.mode55==='twoWay'?text38('双向合同','Two-way'):actionable&&(p.contract||(w.finance?w.office.records[p.id]?.guaranteed:w.office.records[p.id]?.through===2004))&&p.salary!=null?btn('审阅裁员','release',p.id):'—']))))+'</section>';
}
function incentiveForm(w){
  const t=(a,b)=>english31()?b:a;
  const fields=[['fitness',t('体重及体脂达标','Conditioning')],['scoring',t('场均至少 20 分','20+ PPG')],['shooting',t('三分命中率至少 40%','40%+ from three')]];
  return '<details class="incentives31" data-raw><summary>'+t('附加年度奖金（美元）','Annual incentives (USD)')+'</summary><div class="controls">'+
    fields.map(([name,title])=>'<label>'+title+'<input name="'+name+'" type="number" min="0" step="1" value="0"></label>').join('')+
    '</div><p>'+t('每季结算。模拟体重偏差不超过 3%，体脂增幅不超过 1.5 个百分点。两项数据奖励均需常规赛出场 58 场，三分还需出手 100 次。','Paid annually. Weight within 3% of target and body fat up at most 1.5 pp. Both stat goals require 58 regular-season games and the 3PT goal requires 100 attempts.')+
    '</p><p>'+t('体型奖励和上季已达标项目计入工资帽。非预期奖金上限为基本工资的 ','Conditioning and likely bonuses count toward the cap. Unlikely bonus limit is ')+(w.year>=2011?15:25)+'%'+
    t('。底薪和外队受限报价单不可用。',' of base pay. Not available on minimum deals or outside offer sheets.')+'</p></details>';
}
function priorities57(o){
  const q=o.agent57,t=text38;
  if(!q)return '';
  if(q.closed)return '<p class="note" data-raw>'+t('经纪人因连续大幅压价拒绝本队本赛季的后续报价，仍会听取其他球队邀请。','After repeated low offers the agent has ended talks with your team for this season. Other clubs may still bid.')+'</p>';
  const goal=o.titleBid69&&!o.titleBid69.accepted?t('有争冠意向，暂不接受本队可给的条件','Interested in competing, but unwilling to accept current terms'):q.priority==='title'?t('争冠优先，愿为补强空间让价','Title pursuit · willing to leave room for upgrades'):
    q.priority==='security'?t('重视收入和保障','Prioritizes pay and security'):t('兼顾角色与薪资','Weighs role and salary');
  const terms=q.option?t(' · 希望保障 ',' · Wants ')+q.years+t(' 年，年涨 ',' guaranteed years, ')+q.raise+
    t('%，另加一年球员选项，最长 ','% raises and a player option, up to ')+(q.years+1)+
    t(' 年。长约诉求有效至 ',' years. Long-term request through ')+q.through:'';
  const firm=q.firm?t('。至少保障两年并附球员选项，或保障四年。年涨幅至少 2%',' · Requires raises of at least 2% with two guaranteed years plus a player option or four guaranteed years'):'';
  const warning=q.warned?t('经纪人已警告，继续大幅压价可能导致本赛季谈判破裂。','Agent warning. Further low offers risk ending talks for the season.'):
    t('预览不影响关系。多次大幅压价可能导致本季谈判破裂。','Previews are safe. Repeated low offers may end talks for the season.');
  return '<p data-raw><b>'+goal+'</b>'+(q.champion==null?'':' · '+(q.champion?t('已夺冠','Champion'):t('尚未夺冠','No ring yet')))+
    (q.contender?t(' · 看好本队争冠前景',' · Sees a title window'):'')+terms+firm+'</p><p class="note" data-raw>'+warning+'</p>';
}
export function offerForm(w,id){
  const p=w.players[id],o=w.office.free[id];
  if(!o)return '<h2>自由球员谈判</h2><p>该球员当前不可报价。</p>';
  const contractForm=content=>offerPanel60(content+'<p class="note" id="offerPreview" aria-live="polite"></p>',
    (o.routes||supportsMarketRound(w)?'<button class="alt" name="preview" value="yes">预览报价</button>':'')+
    '<button class="btn">确认提交报价</button>'+cancelQuote60(),{name:'freeForm',id});
  if(o.routes){
    if(o.agent57?.closed)return '<h2>'+esc(p.name)+' · '+text38('合同谈判','Contract talks')+'</h2>'+priorities57(o);
    const allowed=Object.entries(o.routes).filter(([,r])=>r.enabled);
    if(o.agent57?.option)allowed.sort((a,b)=>b[1].max-a[1].max);
    const q=o.agent57;
    const fits=r=>!q?.option||(r.maxYears>q.years&&r.raise>=q.raise);
    const enabled=allowed.find(([key])=>key===o.titleBid69?.method)||(o.quoteYears&&allowed.find(([,r])=>r.max>=o.asking&&r.minYears<=o.quoteYears&&r.maxYears>=o.quoteYears&&fits(r)))||allowed[0];
    const requested=q?.option&&enabled&&fits(enabled[1]);
    const noRoom=enabled&&enabled[1].max<o.asking;
    const options=Object.entries(o.routes).map(([method,r])=>'<option value="'+method+'" '+(r.enabled?(method===enabled?.[0]?'selected':''):'disabled')+'>'+routeNames[method]+(r.rights?' · '+r.rights:'')+'</option>').join('');
    const routes=table(['签约通道','最高首年薪资','保障年限','最高年涨幅','状态'],Object.entries(o.routes).map(([method,r])=>
      row([routeNames[method]+(r.rights?' · '+r.rights:'')+(method==='mle'?'<small>'+signingWindow(w).mle+'</small>':''),money(r.max)+(r.ownerMax63!=null?'<small data-raw>'+text38('老板预算上限 ','Owner limit ')+money(r.ownerMax63)+'</small>':''),r.minYears>r.maxYears?'—':r.minYears+'–'+r.maxYears,r.raise+'%',r.enabled?'可用':r.reason==='受限报价单窗口已关闭'&&english31()?'Offer-sheet deadline has passed':esc(r.reason)])),'routes57');
    const intro='<h2>'+esc(p.name)+' · 合同谈判</h2><p class="sub">年资底薪 '+money(o.minimum)+' · 估算市值 '+money(o.market)+' · '+marketQuote(o,true)+'</p>'+priorities57(o)+shortOffers55(w,p)+routes+
      (noRoom&&q?'<p class="note" data-raw>'+text38('所选通道的首年额度低于当前要价，建议先预览。','Initial route falls short of the asking price. Preview before submitting.')+'</p>':'');
    if(!enabled)return intro+'<p class="note">当前无可用签约通道。请审阅各通道状态或球队账本。</p>';
    return contractForm(intro+'<div class="controls"><label>签约通道<select name="method">'+options+'</select></label>'+
      '<label>首年薪资（美元）<input name="salary" type="number" min="'+o.minimum+'" step="1" value="'+Math.min(enabled[1].max,o.asking)+'" required></label>'+
      '<label>保障年数<input name="years" type="number" min="1" max="7" value="'+(requested?q.years:enabled[1].minYears)+'" required></label>'+
      '<label>每年涨幅（%）<input name="raise" type="number" min="0" max="12.5" step="0.1" value="'+(requested?q.raise:0)+'"></label>'+
      '<label>额外选项年<select name="option"><option value="">无</option><option value="team">球队</option><option value="player"'+(requested?' selected':'')+'>球员</option></select></label></div>'+
      (o.restricted&&!o.own?'<p>接受后原队可在匹配期限内保留球员。</p>':'')+
      (w.year>=2005&&(!o.restricted||o.own)?incentiveForm(w):''));
  }
  return contractForm('<h2>'+esc(p.name)+' · 合同谈判</h2><p class="sub">年资底薪 '+money(o.minimum)+'。经纪人参考价 '+money(o.asking)+'，球员会考虑角色及年限。</p>'+(o.legal?'<p class="sub">顶薪 '+money(o.legal.max)+' · 可用帽下空间 '+money(o.legal.capRoom)+(o.legal.ownMax!=null?' · 原队续约额度 '+money(o.legal.ownMax):'')+'</p>':'')+'<div class="controls"><label>签约通道<select name="method"><option value="minimum">'+(w.finance?'年资底薪（1–2 年）':'一年底薪')+'</option>'+
    ((w.finance?.mleAvailable??w.teams[w.club].mleConfirmed)?'<option value="mle">中产特例</option>':'')+(w.finance?'<option value="room">工资帽空间</option>':'')+(o.own?'<option value="own">原队续约</option>':'')+
    '</select></label><label>每年薪资（美元）<input type="number" style="width:145px" min="'+o.minimum+'" step="1" name="salary" value="'+o.minimum+'" required></label><label>保障年数<input name="years" type="number" min="1" max="6" value="1" required></label></div>'+
    (w.year?'<div class="controls"><label>每年涨幅（%）<input name="raise" type="number" min="0" max="12.5" step="0.1" value="0"></label><label>额外选项年<select name="option"><option value="">无</option><option value="team">球队</option><option value="player">球员</option></select></label></div>':'')+
    '<p class="note">底薪按年资计算。确认后，球员可接受或拒绝；受限球员的原队可匹配。</p>');
}
export function signingWindow(w){
  const f=w.finance??{}, from=w.calendar?.sign, to=w.calendar?.last;
  // In June the cap sheet can still describe the closing season. Show
  // the upcoming schedule but never pair it with last season's balance.
  const stale=!!from&&f.taxYear!=null&&f.taxYear!==Number(from.slice(0,4));
  const start=stale&&w.year>=2003&&w.year<=2004?w.year+'-08-01':stale?null:f.mleOpens;
  const opens=start&&(!from||start>from)?start:from;
  const closed=!!(to&&w.date>to)||['playoffs','offseason','complete'].includes(w.phase);
  const open=!closed&&['contracts','regular'].includes(w.phase)&&!w.live&&(!from||w.date>=from);
  const normal=closed?text38('窗口已关闭','Closed'):w.live?text38('比赛中暂停','Game in progress'):open?text38('开放','Open'):text38('尚未开放','Not yet open');
  const retained=f.mleRetained??f.mleAvailable??w.teams[w.club].mleConfirmed;
  const amount=stale?null:f.mleBalance??f.mleRemaining??w.teams[w.club].mle;
  const full=Object.values(w.players).filter(p=>p.team===w.club&&p.status==='active'&&p.contract?.mode55!=='twoWay').length>=15;
  const status=closed?normal:stale?text38('新赛季额度待结算','Pending annual reset'):!retained?text38('未保留额度','Not retained'):
    amount===0?text38('已用完','Exhausted'):!open?normal:opens&&w.date<opens?text38('尚未开放','Not yet open'):
    full?text38('名额已满','Roster full'):f.mleAvailable?text38('可申请，须逐笔审核','Subject to review'):text38('当前不可用','Unavailable');
  const range=day=>(day??'—')+' – '+(to??'—');
  return {open,normal,status,from,to,opens,amount,signing:range(from),mle:range(opens)};
}
const block38=(name,value,note='',tip='')=>'<div><small'+(tip?' data-hint-anchor="financeRule"':'')+'>'+name+'</small><b>'+value+'</b>'+
  (note?'<span>'+note+'</span>':'')+(tip?'<span data-hint="financeRule" data-raw>'+esc(tip)+'</span>':'')+'</div>';
function rosterWindows(w,count){
  const d=signingWindow(w),camp=openingRoster(w,english31());
  return '<div class="line38" data-whole38 data-raw>'+
    block38(text38('球队名额','Roster spots'),count+' / 15',text38('常规赛至少 ','Regular-season minimum · ')+(w.year>=2017?14:12)+(camp?' · '+camp.label:''))+
    block38(text38('合同签约期','Signing window'),d.signing,d.normal+' · '+w.date)+
    block38(text38('中产特例使用期','Mid-level exception window'),d.mle,d.status+(d.amount>0?' · '+money(d.amount):''),text38('在可用期内还要核对剩余额度、球队名额和合同条件。','Check the remaining exception, open roster spots and contract terms before signing.'))+'</div>';
}
export function scouting(w,p){
  if(!w.office)return '';
  const r=w.office.records[p.id],s=w.office.reports[p.id];
  if(!s)return '';
  const sources={combine:'选秀前联合试训',scouting:'同期球探资料',role:'年龄与位置先验',limited:'年龄与位置先验',
    amateur:'选秀前比赛数据',priorNBA:'开局前 NBA 统计'};
  const measured=s.projection?.measurements??{};
  const modern=w.simulationRules>=10&&s.projection;
  const t=(zh,en)=>english31()?en:zh;
  const bands=modern?'<section data-raw><h3>'+t('球探评估','Scouting report')+'</h3>'+
    table([t('评估项','Grade'),t('中心估计','Estimate'),t('球探区间','Scouting range')],[
      row([t('当前即战力','Current OVR'),'<b>'+esc(s.estimate)+'</b>',esc(s.low)+'–'+esc(s.high)]),
      row([t('发展潜力','Projected upside'),'<b>'+esc(s.projection.potentialMedian)+'</b>',esc(s.projection.potential.join('–'))])
    ])+'<p class="sub">'+(Number.isFinite(p.currentOverall)?t('当前总评 ','Current player rating ')+
      esc(p.currentOverall)+' · ':'')+t('已观察 ','Scouting visits ')+s.visits+' / 3</p><p class="sub" data-hint>'+
      t('即战力按位置和已观察的能力估算。区间表示球探的不确定性，实际表现可能超出区间。潜力还取决于未来的训练和出场。',
        'Current OVR uses position weights and observed skills. Ranges reflect scouting uncertainty. Players can outperform or fall short of them. Development also depends on training and playing time.')+
    '</p></section>':'';
  let forecast='';
  if(w.medicalRotationRules&&s.projection?.basis){
    const q=s.projection,b=q.basis,prev=w.scoutReferences?.[p.id],factors=[];
    // Forecast history uses the simulation age at the time of the report.
    const modelAge=p.ageSource||p.ageRange;
    if(prev){
      if(b.age!==prev.age)factors.push(modelAge?t('模型年龄 ','Model age ')+prev.age+' → '+b.age:
        '年龄 '+prev.age+' → '+b.age+' 岁（预测会重新计算剩余成长年限）');
      if(b.visits!==prev.visits)factors.push('考察 '+prev.visits+' → '+b.visits+' 次');
      if(b.minutes!==prev.minutes||b.source!==prev.source)factors.push('比赛样本 '+prev.source+' '+prev.minutes+' → '+b.source+' '+b.minutes+' 分钟');
      if(b.width!==prev.width)factors.push((b.width<prev.width?'估计范围收窄':'估计范围扩大')+'，半宽 '+prev.width+' → '+b.width);
    }
    forecast=(modern?'':'<h4>潜力预测</h4><p>　球探中位数 '+q.potentialMedian+'　乐观上沿 '+q.potential[1]+'</p>')+
      (prev?'<p>与 '+esc(prev.date)+' 记录相比：中位数 '+prev.median+' → '+q.potentialMedian+'，上沿 '+prev.high+' → '+q.potential[1]+'。'+
        (factors.length?'评估依据变化：'+esc(factors.join('；'))+'。':'年龄、样本与考察次数均无变化。')+'</p>':
        modelAge?'<p data-raw>'+t('首次记录 · 模型年龄 ','First report · Model age ')+esc(b.age)+
          ' · '+esc(b.source)+' '+esc(b.minutes)+t(' 分钟 · 考察 ',' min · Visits ')+esc(b.visits)+'</p>':
        '<p>首次记录前没有可比较的报告。年龄 '+b.age+' 岁，'+b.source+'样本 '+b.minutes+' 分钟，考察 '+b.visits+' 次。</p>')+
      (modern?'':'<p class="sub" data-hint>球探沿用潜力预测口径，与位置总评分开计算。中位数是中心预测，乐观上沿是估计区间的高端。实际成长按各项技能、出场和训练结算。</p>');
  }
  const measurements=Object.entries({height:[s.projection?.measurementBasis?.height==='combine'?'体测身高（裸足）':'身高'],
    listedHeight:['名单身高'],weight:['体重'],wingspan:['臂展'],reach:['站立摸高'],
    vertical:['垂直弹跳'],agility:['敏捷测试',' 秒'],sprint:['冲刺',' 秒'],bench:['卧推',' 次']})
    .filter(([key])=>Number.isFinite(measured[key])).map(([key,[name,unit]])=>name+' '+(unit?measured[key]+unit:physicalUnit(measured[key],key)));
  const notes=s.projection?.scoutingReport;
  const publicBody=s.body65;
  const bodyLabel=publicBody?'<p data-raw>'+[
    p.generated80?t('模拟体测','Simulated measurements'):'',
    publicBody.size.height?(publicBody.measured?t('裸足身高 ','Barefoot '):t('名单身高 ','Listed '))+publicBody.size.height[0]+' cm':t('身高待核实','Height unavailable'),
    publicBody.size.weight?publicBody.size.weight[0]+' kg':'',
    publicBody.size.span?t('臂展 ','Wingspan ')+publicBody.size.span[0]+' cm':'',
    publicBody.source?esc(publicBody.source)+' · '+esc(publicBody.through):''
  ].filter(Boolean).join(' · ')+'</p>':'';
  const observe=(s.visits<3&&w.phase!=='complete'?s.closed65?'<small data-raw>'+t('本届选秀前已无复查窗口','No further visits before the draft')+'</small>':s.locked?'<button class="alt" disabled>下次可观察日期 '+esc(s.locked)+'</button>':btn('追加观察','scout',p.id):'');
  const content=bands+bodyLabel+observe+forecast+(modern?'<p class="sub">':'<h3>球探观察</h3><p>当前贡献评估区间 '+s.low+'–'+s.high+' · 观察 '+s.visits+' / 3 次</p><p class="sub">区间越宽，估计越不确定。新增观察会收窄区间。')+
    (p.estimate||s.projection?.provenance?'依据 '+esc(sources[s.projection?.provenance??p.estimate.kind]??'估计')+' · ':'')+
    '专长 '+s.strengths.map(k=>skillNames[k]??esc(k)).join('、')+
    (s.weaknesses?.length?' · 薄弱项 '+s.weaknesses.map(k=>skillNames[k]??esc(k)).join('、'):'')+
    (p.tendencies?.three!=null?' · 三分出手基础倾向 '+Math.round(p.tendencies.three*100)+'%':'')+
    ' · '+(p.unavailable?'伤停':p.health?.injury?.returnOn>w.date?(['continue','limited'].includes(p.health.injury.decision)?'带伤可出场':'伤停'):'可参加评估')+'。</p>'+
    (s.projection?'<p>'+(modern?'':'潜力估计 '+s.projection.potential.join('–')+' · ')+esc(({higher:t('较高置信','Higher confidence'),moderate:t('中等置信','Moderate confidence'),limited:t('置信度有限','Limited confidence')})[s.projection.confidence]??s.projection.confidence)+' · '+
      esc(s.projection.risk==='age unresolved'?t('预测采用模型年龄，档案年龄为 ','Forecast uses model age. Profile age ')+ageText(p,english31()):({'development uncertainty':t('成长存在不确定性','Development uncertainty'),'limited measurements':t('体测资料有限','Limited measurements')})[s.projection.risk]??s.projection.risk)+'</p>'+
      (s.projection.roles?'<p class="sub">'+(modern?'':'球探即战力估计 '+s.projection.readiness+'（依据已观察的分项能力） · ')+esc(s.projection.positions.join(' / '))+
        ' · '+esc(({creator:'组织',spacer:'空间投射',interior:'内线终结',scorer:'得分'})[s.projection.roles.offense])+
        ' / '+esc(({perimeter:'外线防守',rim:'护筐',rebounding:'篮板'})[s.projection.roles.defense])+'</p>':'')+
      (s.projection.provenance?'<p class="sub">'+(modern?'':'球探潜力中位估计 '+s.projection.potentialMedian+' · ')+'入行时记录'+
        (measurements.length?' · '+measurements.join(' · '):publicBody?.source?' · '+esc(publicBody.source):' · 无可核实的同期体测')+
        (s.projection.evidence?.combine?' · <a href="'+esc(s.projection.evidence.combine)+'" target="_blank" rel="noopener">体测资料</a>':'')+
        (s.projection.evidence?.roster?' · <a href="'+esc(s.projection.evidence.roster)+'" target="_blank" rel="noopener">同期名单测量</a>':'')+'</p>':'')+
      (p.simBody?'<p class="sub">本宇宙当前体型 · 身高 '+physicalUnit(p.simBody.height??p.simBody.listedHeight)+' · 体重 '+physicalUnit(p.simBody.weight,'weight')+'</p>':'')+
      (s.projection.evidence?.source?'<p><a href="'+esc(s.projection.evidence.source)+'" target="_blank" rel="noopener">比赛资料</a>'+
      [['games','场'],['points','分'],['assists','助攻'],['rebounds','篮板'],['blocks','盖帽']].filter(([key])=>Number.isFinite(s.projection.evidence[key]))
        .map(([key,label])=>' · '+s.projection.evidence[key]+' '+label).join('')+
      (s.projection.evidence.minutesEstimated?' · 总分钟由场均时间估算':'')+'</p>':'')+
      (notes?'<p>'+esc([...notes.strengths,...notes.questions].join(' · '))+' · <a href="'+esc(notes.source)+'" target="_blank" rel="noopener">同期球探资料</a></p>':'')+
      table(['属性','球探估计'],Object.entries(s.projection.skills).map(([key,value])=>row([skillNames[key]??key,value.join('–')]))):'');
  const contract=(r?'<h3>开局合同审核</h3><p>'+labels[r.market]+' · '+(r.confidence==='corroborated'?'交叉核对的年薪':r.confidence==='high'?'高置信':r.confidence==='medium'?'中等置信':'待核验')+'</p><p>02–03 '+money(r.oldSalary)+'　/　03–04 既有年薪 '+money(r.salary)+'</p><p class="sub">'+
    (r.optionYear?'选项年度 '+r.optionYear+' · '+(r.optionHolder==='team'?'球队':'球员')+'<br>':'')+
    (r.salaryEstimate?'历史报道估算 '+money(r.salaryEstimate)+' · 工资帽金额待核验<br>':'')+
    r.sources.map(k=>'<a href="'+esc(w.office.sources[k])+'" target="_blank" rel="noopener">'+esc(sourceName[k]??k)+'</a>').join(' · ')+'</p>':'')+
    (p.contract?.incentives?'<p data-raw>'+(english31()?'Annual bonuses · Conditioning ':'年度奖金 · 体重体脂 ')+money(p.contract.incentives.fitness)+' · 20 PPG '+money(p.contract.incentives.scoring)+' · 40% 3PT '+money(p.contract.incentives.shooting)+'</p>':'')+
    (['0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)&&p.contract?.source?.some(k=>w.office.sources[k])?'<p class="sub">当前合同依据 '+p.contract.source.filter(k=>w.office.sources[k]).map(k=>'<a href="'+esc(w.office.sources[k])+'" target="_blank" rel="noopener">'+esc(sourceName[k]??({cleBoozerOption:'骑士公告',cleBoozerContemporary:'同期报道',diopOption:'迪奥普选项记录',diopSalary:'迪奥普年薪表'})[k]??k)+'</a>').join(' · ')+'</p>':'');
  const summary=[s.projection?.potential?t('潜力 ','Potential ')+s.projection.potential.join('–'):'',t('观察 ','Visits ')+s.visits+' / 3'];
  return profileFold(esc,'report',t('球探报告与观察','Scouting report and visits'),summary.filter(Boolean).join(' · '),content)+
    profileFold(esc,'contract',t('合同资料','Contract records'),t('薪资与来源','Salary and sources'),contract);
}
export function finances(w){
  const sum=w.finance?w.finance.lines.filter(l=>l.kind==='dead').reduce((v,l)=>v+(l.amount??0),0):w.market.dead.filter(x=>x.team===w.club).reduce((v,x)=>v+x.years[0],0);
  const f=w.finance;
  const labels={estimatedSalary:['0.9.10','0.9.10.1','0.9.11','0.9.12','0.9.14','0.9.14.1','0.9.14.2','0.9.14.4','0.9.14.6','0.9.14.8','0.9.14.9','0.9.15','0.9.16','0.9.17'].includes(w.engine)?'宇宙合同 · 估算来源':'估算薪资 · 测试',salary:'登记薪资',unresolved:'待核验',dead:'死钱',emptyRoster:'空名单占位',freeHold:'自由球员占位',rookieHold:'首轮签占位',exception:'中产占位',tradeException:'交易特例',offer:'报价单',mleOffer:'中产报价单'};
  const mayRenounce=['regular','contracts'].includes(w.phase)&&!w.live;
  const sheet=f?table(['项目','类型','金额',''],f.lines.map(l=>{
      const p=w.players[l.id];
      const drop=mayRenounce&&(l.kind==='exception'&&!w.teams[w.club].mleType||l.kind==='tradeException'||(l.kind==='freeHold'&&p?.status==='free'&&p.expiry!=='restricted'));
      return row([esc(p?.name??l.id),labels[l.kind]+(l.kind==='freeHold'&&p?.holdSalaryEvidence==='estimated'?' · 估算来源':''),money(l.amount),
        drop?btn('放弃权利','renounce',l.id):l.canWithdrawQualifying?btn('撤回资质报价','withdrawQualifying',l.id):'—']);
    })):'';
  const d=signingWindow(w);
  const taxLine=f?.taxStatus==='inactive'?text38('当季未触发','Not triggered'):f?.taxStatus==='unknown'?text38('待核验','Unverified'):money(f?.taxThreshold);
  const type={room:text38('帽下','Room'),nonTaxpayer:text38('非纳税','Non-taxpayer'),taxpayer:text38('纳税','Taxpayer')};
  const ledger=f?'<div class="line38 cap38" data-whole38>'+
    block38(text38('工资帽','Salary cap')+(f.taxYear?' · '+seasonLabel(f.taxYear):''),money(f.ceiling??w.cap),text38('特例占位前 ','Before exceptions ')+money(f.base))+
    block38(text38('已计入帽账','Cap charges'),money(f.counted),text38('含裁员承诺 ','Dead money ')+money(sum),text38('已裁球员仍可能占用工资帽。打开帽账明细可查看合同、占位和特例。','Waived players can still count against the cap. See Cap breakdown for contracts, holds and exceptions.'))+
    block38(text38('可用空间','Cap space'),money(f.capSpace),text38('待核验项目 ','Unresolved ')+f.unresolved.length)+
    block38(text38('奢侈税线','Luxury tax line'),taxLine,f.hardCap?text38('硬工资帽 ','Hard cap ')+money(f.hardCap):'')+
    block38(text38('预计税额','Projected tax'),money(f.tax),text38('已知税额下限 ','Tax floor ')+money(f.taxFloor),text38('按当季税线和计税工资估算，待核验的薪资可能改变税额。','The estimate uses this season’s tax threshold and taxable salaries. Unverified amounts may change the bill.'))+
    block38(text38('中产特例','Mid-level exception')+(type[f.mleType]?' · '+type[f.mleType]:''),money(f.mleBalance??f.mleRemaining),d.status+' · '+d.mle)+'</div>':'';
  const coverage=w.coverage?.length?card('全联盟薪资与交易限制',table(['球队','登记人数','已知年薪','其中模拟签约','测试估算已入账','已确认到期待处理','已到期/保留权利','选项待处理','在约薪资缺失','其余缺项','其中仅有估算','帽账待核验','受限资产'],w.coverage.map(c=>row([
    esc(c.team),c.registered,c.known-c.modeled,c.signed,c.modeled,c.expiring,c.expired,c.pending,c.activeMissing,c.registered-c.known-c.expiring-c.pending-c.activeMissing,c.estimate,c.unresolved??'—',
    c.blocked.length?'<details><summary>'+c.blocked.length+'</summary>'+c.blocked.map(x=>'<div>'+esc(x.label+' · '+x.reason)+'</div>').join('')+'</details>':'—'
  ])))+'<p class="sub" data-hint>已知年薪为当前登记合同的已知金额。对手资产可用性仍须通过双方交易校验。</p>'):'';
  const projection=f?.payroll?.length?card('未来工资承诺',table(['赛季','合同金额','已保障','未执行选项','裁员承诺','估算来源'],f.payroll.map(r=>row([r.year,money(r.scheduled),money(r.guaranteed),money(r.options),money(r.dead),money(r.estimated)])))+'<p class="sub" data-hint data-raw>'+text38('未执行选项会随球队或球员的决定变化，已保障金额和裁员承诺请分列查看。','Options depend on future decisions. Review guaranteed salary and dead money separately.')+'</p>'):'';
  const audit=w.office?.financialAudit;
  const leagueGate=w.gate63?.league?.length?'<details data-raw><summary>'+text38('各队主场收入与本地支持度','Team gates and local support')+'</summary>'+
    table([text38('球队','Club'),text38('本地支持度','Local support'),text38('主场','Games'),text38('本季票房','Gate'),text38('场均','Per game'),text38('老板投入','Backing')],
    w.gate63.league.slice().sort((a,b)=>b.support-a.support).map(x=>row([esc(x.club),x.support.toFixed(1),x.games,money(x.gross)+(x.estimated?text38(' 含回估',' incl. est.'):''),
    x.games?money(Math.round(x.gross/x.games)):'—',x.funding.toFixed(2)+'×'])))+'</details>':'';
  const obligations=audit?card('全联盟财务义务核对',table(['球队','工资帽账本','可用空间','生效中产','未解决义务','档案待核验'],audit.map(a=>row([
    esc(a.team),money(a.book),money(a.room),money(a.mle),a.unknown.length?esc(a.unknown.map(id=>w.players[id]?.name??id).join('、')):'—',
    a.review.length?'<details><summary>'+a.review.length+'</summary>'+esc(a.review.map(e=>w.players[e.id]?.name??e.id).join('、'))+'</details>':'—'
  ])))+'<p class="sub" data-hint>档案核验项保留来源和缺失情况。已登记的未解决义务会阻止依赖该金额的交易。</p>'):'';
  return '<section data-plan="cap" data-tab-zh="工资帽与奢侈税" data-tab-en="Cap &amp; tax" class="capDesk38">'+
    (ledger||card('裁员保障薪资',money(sum)+' · 当前赛季裁员承诺'))+projection+'</section>'+
    (sheet?'<section data-plan="ledger" data-tab-zh="帽账明细" data-tab-en="Cap breakdown" class="sheet38">'+
      card(text38('帽账明细','Cap breakdown'),sheet+'<p class="sub" data-raw data-hint>'+text38('放弃权利会改变可用的签约或交易方式。请先核对占位类型和金额。','Renouncing rights changes your signing or trade options. Check each charge and its amount first.')+'</p>')+'</section>':'')+
    (obligations||coverage?'<section class="league38" data-plan="leagueFinance" data-tab-zh="联盟财政" data-tab-en="League finances">'+leagueGate+
      (coverage?'<details><summary>'+text38('展开薪资与交易限制','Salary and trade restrictions')+'</summary>'+coverage+'</details>':'')+obligations+'</section>':'');
}
