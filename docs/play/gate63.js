// A read-only projection. Switching years here never runs a command.
const num=n=>Math.round(n).toLocaleString('en-US');
const dollars=n=>'$'+num(n);
const price=x=>'$'+x.toFixed(2);
const sign=x=>(x>0?'+':'')+x.toFixed(1);
const season=y=>y+'–'+String(y+1).slice(2);
const gross=row=>row.regular.gross+row.playoffs.gross;
const avg=r=>r.sold?price(r.gross/r.sold):'—';
const tile=(name,value,caption)=>'<div><small>'+name+'</small><strong>'+value+'</strong><small>'+caption+'</small></div>';
export function revenuePanel63(w,en,esc){
 const r=w.gate63;
 if(!r)return '';
 const t=(zh,english)=>en?english:zh;
 const person=id=>esc(w.players[id]?.name??'');
 const stage=n=>[t('常规赛','Regular season'),t('首轮','First round'),t('分区半决赛','Conf. semis'),t('分区决赛','Conf. finals'),t('总决赛','Finals')][n]??t('季后赛','Playoffs');
 const reasons=g=>[g.rivalry?(g.rivalry.seventh?t('抢七重逢','Game 7 rematch'):g.rivalry.round===4?t('总决赛重逢','Finals rematch'):t('季后赛重逢','Playoff rematch'))+' · '+season(g.rivalry.year):'',
   g.duel?t('恶犯后再遇','Flagrant rematch')+' · '+g.duel.map(person).join(' / '):'',person(g.visitor)].filter(Boolean).join(' · ');
 const periods=[r,r.previous].filter(Boolean);
 const active=!r.home.length&&r.previous?r.previous:r;
 const info=t('常规赛与季后赛主场终场后入账。均价按售票数加权。胜负持续改变本地支持度，球星表现、化学反应和情绪影响购票需求。季后赛均价高于本季最贵的常规赛场次。旧档回估使用赛程、可用的赛季末阵容和中性气氛。容量为模拟设定，金额只含门票，未扣成本。','Home gates settle at the final buzzer. Average prices are weighted by attendance. Results change local support over time. Star appeal, chemistry and player mood affect demand. Playoff tickets clear the regular-season peak. Prior saves use schedule results, available closing rosters and neutral morale. Capacity is modeled. Figures are gross ticket sales only.');
 const book=(x)=>{
   const {regular,playoffs,home}=x,units=regular.sold+playoffs.sold;
   const capacity=r.capacity*home.length;
   const percent=capacity?(100*units/capacity).toFixed(1)+'%':'—';
   const estimated=regular.estimated+playoffs.estimated;
   const heading=season(x.year)+' · '+t('主场票房','Home gate')+(estimated?' · '+t('回估 '+estimated+' 场',estimated+' estimated'):'');
   const total=dollars(gross(x));
   const summaries=tile(heading,total,home.length+' '+t('个主场','home games'))+
     tile(t('常规赛','Regular season'),dollars(regular.gross),t('均价 ','Avg. ')+avg(regular))+
     tile(t('季后赛','Playoffs'),dollars(playoffs.gross),t('均价 ','Avg. ')+avg(playoffs))+
     tile(t('上座率','Occupancy'),percent,t('售出 ','Sold ')+num(units));
   const table=home.length?'<table><thead><tr>'+[t('日期','Date'),t('对手','Away'),t('阶段','Stage'),t('看点','Draw'),t('票价','Price'),t('观众','Crowd'),t('票房','Gate')].map(x=>'<th>'+x+'</th>').join('')+
    '</tr></thead><tbody>'+home.slice().reverse().map(g=>'<tr><td>'+esc(g.date)+(g.estimated?'<small> '+t('估','Est.')+'</small>':'')+'</td><td><b>'+esc(g.away)+'</b></td><td>'+(g.round?'<b>'+stage(g.round)+'</b>':stage(0))+
    '</td><td>'+(reasons(g)||'—')+'</td><td data-caption="'+t('票价','Price')+'">'+price(g.cents/100)+'</td><td data-caption="'+t('观众','Crowd')+'">'+num(g.sold)+'</td><td data-caption="'+t('票房','Gate')+'">'+dollars(g.gross)+'</td></tr>').join('')+'</tbody></table>':
    '<p class="idle63">'+t('本季尚无已完赛的主场比赛。','No home games completed this season.')+'</p>';
   return '<div class="period63" data-book63="'+x.year+'" '+(active===x?'':'hidden')+'><div class="tiles63">'+summaries+'</div>'+
     '<div class="gate-table63" data-local39 tabindex="0">'+table+'</div></div>';
 };
 const a=r.owner,doors=periods.map(x=>'<button type="button" data-year63="'+x.year+'" aria-pressed="'+(x===active)+'">'+season(x.year)+'</button>').join('');
 const row=(a,b)=>'<div><span>'+a+'</span><b>'+b+'</b></div>';
 const cash=(label,v)=>row(label,dollars(v));
 const next=r.next;
 const nod=t('本地支持度影响球迷票与老板投入。收入按本队市场和主场场次校正，上季表现逐步让位于本季实绩。情绪变化作用于目标值，逐步传导到化学反应。老板额度与工资帽分开核算，已有合同继续履行，底薪通道保留。','Local support affects fan votes and ownership. Income is adjusted for the local market and games played. The current year gradually replaces last year. Receipts shift mood targets and feed into chemistry. Ownership budgets are separate from the cap. Existing deals and minimum contracts remain protected.');
 const hint=txt=>'<p data-hint data-raw>'+txt+'</p>';
 const owner=a?'<div class="owners63"><h3>'+t('老板预算','Ownership budgets')+' · '+season(r.year)+'</h3>'+
    cash(t('球员薪资预算','Payroll budget'),a.payrollBudget)+cash(t('已有承诺','Committed'),a.committed)+
    (a.reserve?cash(t('留给补员','Roster reserve'),a.reserve):'')+cash(t('新增首年可用','New offer room'),a.offerRoom)+
    cash(t('主教练','Head coach'),a.coachBudget)+cash(t('教练团队','Coaching staff'),a.staffBudget)+cash(t('球探','Scouting'),a.scoutBudget)+'</div>':'';
 return '<section class="gate63" data-plan="gate63" data-tab-zh="收入与球迷" data-tab-en="Gate &amp; fans" data-raw data-whole38 data-local39>'+
  '<div class="receipts63"><div class="gate-top63"><h2>'+t('主场收入','Home revenue')+'</h2>'+hint(info)+'<div>'+doors+'</div></div>'+
  '<button type="button" class="jump63" data-pulse63>'+t('本地球迷支持度','Local support')+' '+r.support.toFixed(1)+'　'+t('查看老板预算','Owner budgets')+' ↓</button>'+
  periods.map(book).join('')+
  (next?'<div class="quote63"><span>'+t('下个主场 · 预估','Next home game · estimate')+'　'+esc(next.date)+'　'+esc(next.away)+' @ '+esc(w.club)+'</span><strong>'+price(next.cents/100)+' · '+num(next.sold)+t(' 人',' fans')+'</strong>'+
  '<small>'+[stage(next.round),person(next.star),reasons(next)].filter(Boolean).join(' · ')+'</small></div>':'')+'</div>'+
  '<div class="pulse63" tabindex="-1"><div class="gate-top63"><h2>'+t('本地球迷支持度','Local fan support')+'</h2>'+hint(nod)+'</div>'+
  '<div class="crowd63"><b>'+r.support.toFixed(1)+' <small>/ 100</small></b><span>'+t('较季初 ','Since opening ')+sign(r.support-r.start)+'</span></div>'+
  '<div class="track63"><i style="width:'+r.support+'%"></i></div>'+
  row(t('全明星球迷票','All-Star fan votes'),sign(r.fanPct)+'%')+row(t('收入对情绪目标','Gate → mood target'),sign(r.morale))+
  row(t('老板投入系数','Owner backing'),r.funding.toFixed(2)+'×')+owner+'</div></section>';
}
export function selectBook63(button){
 const panel=button.closest('.gate63');
 if(button.hasAttribute('data-pulse63')){
   panel.scrollTop=panel.scrollHeight;
   panel.querySelector('.pulse63').focus({preventScroll:true});
   return;
 }
 for(const el of panel.querySelectorAll('[data-year63]'))el.setAttribute('aria-pressed',String(el===button));
 for(const el of panel.querySelectorAll('[data-book63]'))el.hidden=el.dataset.book63!==button.dataset.year63;
}
