import {btn,esc} from './views.js?v=0.9.18.61';

// Rarity is a design tier, not a made-up global completion percentage.
const rarity=[['珍藏','Collectible'],['稀有','Rare'],['史诗','Epic'],['传奇','Legendary']];
const badges={
  triple:[0,'III','全场接管','Triple Threat','得分、篮板、助攻、抢断和盖帽中有三项上双。','Reach double digits in three of the five major stats.'],
  bricks:[0,'Ø','篮筐加了盖','Lid on the Rim','运动战至少出手 10 次，一球未进。','Miss every field goal on at least 10 attempts.'],
  twenty:[1,'20','双份盛宴','Double Feast','五项基础数据中有两项达到 20。','Reach 20 in any two major stats.'],
  clean:[1,'0','滴水不漏','No Loose Ends','拿下三双，整场没有失误。','Post a triple-double with no turnovers.'],
  revenge:[1,'↶','这次轮到我','Settling the Score','在季后赛淘汰上一次系列赛交手时淘汰本队的对手。','Knock out the team that eliminated you in your previous playoff meeting.'],
  turnovers:[1,'?!','礼尚往来','Return to Sender','失误上双，另有两项基础数据上双。失误不计入正式三双。','Reach 10 turnovers and double digits in two major stats. Turnovers never count toward official triple-doubles.'],
  forty:[2,'40','火力全开','Full Throttle','单场至少 40 分并拿下三双。','Score at least 40 in a triple-double.'],
  rally13:[2,'1–3','悬崖边上','Back from the Brink','季后赛 1–3 落后，连胜三场晋级。','Win a playoff series after trailing 1–3.'],
  empty:[2,'…','人在场，表很空','The Invisible Man','出场超过 20 分钟，基础数据、出手、罚球、犯规及失误全部为零。','Play over 20 minutes with zero stats, including attempts, fouls and turnovers.'],
  five:[2,'5×5','五路出击','Five by Five','得分、篮板、助攻、抢断和盖帽全部达到 5。','Record at least five in every major stat.'],
  speed:[2,'◷','抢在时间前面','Beat the Clock','刷新这条时间线开始追踪后的全联盟最快三双纪录。按比赛计时，不扣除休息时间。','Break the fastest verified triple-double since tracking began. Game time includes minutes on the bench.'],
  fifty:[3,'50','一人一座城','One-Man Show','单场至少 50 分并拿下三双。','Score at least 50 in a triple-double.'],
  quad:[3,'IV','四维空间','Fourth Dimension','五项基础数据中有四项上双。','Reach double digits in four major stats.'],
  rally03:[3,'0–3','绝境四连胜','Against All Odds','季后赛从 0–3 到 4–3，连胜四场晋级。','Win four straight to overturn a 0–3 playoff deficit.']
};
const clock=sec=>Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
const shelf=w=>w.badges57?.clubs?.[w.club]??{};
export function hiddenCount57(w){
  const keys=Object.keys(badges);
  return [keys.filter(key=>shelf(w)[key]).length,keys.length];
}

// Locked cards never expose the symbol, criteria or name, even to the
// accessibility tree. The individual medal shape also conveys its tier.
const shapes=[
  'M32 5a27 27 0 1 1 0 54 27 27 0 1 1 0-54Z',
  'M32 3 57 15V42L32 61 7 42V15Z',
  'M32 1 62 32 32 63 2 32Z',
  'M32 3 43 13 60 7 57 37 48 51 32 62 16 51 7 37 4 7 21 13Z'
];
function medal(tier,symbol){
  const face=symbol?'<text x="32" y="38" text-anchor="middle" font-size="'+(symbol.length>2?15:19)+'">'+symbol+'</text>':
    '<path d="M25 31v-5a7 7 0 0 1 14 0v5 M23 30h18v14H23Z M32 35v4" fill="none" stroke="currentColor" stroke-width="2.5"/>';
  return '<svg class="medal57" viewBox="0 0 64 64" aria-hidden="true"><path d="'+shapes[tier]+'" fill="currentColor"/>'+
    '<path d="'+shapes[tier]+'" transform="translate(4.8 4.8) scale(.85)" fill="none" stroke="white" opacity=".62"/>'+face+'</svg>';
}
function evidence(row,en){
  const t=(zh,eng)=>en?eng:zh;
  if(row.prior)return row.prior+'–'+String(row.prior+1).slice(-2)+t(' 负于 ',' lost to ')+row.rival;
  if(row.rival)return row.rival+t(' · 抢七胜出',' · Game 7 win');
  if(row.previous)return clock(row.previous)+' → '+clock(row.seconds);
  if(row.fga)return '0 / '+row.fga+t(' 投篮',' FG');
  if(row.sec)return clock(row.sec)+t(' 出场',' MIN');
  return row.stats.map((n,i)=>n+t(['分','板','助','断','帽'][i],[' PTS',' REB',' AST',' STL',' BLK'][i])).join(' · ')+
    (row.tov?' · '+row.tov+t('失误',' TOV'):'');
}
export function hiddenShelf57(w,en){
  const t=(zh,eng)=>en?eng:zh;
  const book=w.badges57,club=shelf(w),[count,total]=hiddenCount57(w);
  const record=book?.fastest;
  const cards=Object.keys(badges).map((key,i)=>{
    const [tier,symbol,zh,eng,rule,englishRule]=badges[key],entry=club[key];
    const label=rarity[tier][en?1:0],idx=String(i+1).padStart(2,'0');
    const icon=medal(tier,entry?symbol:null);
    if(!entry)return '<div class="trophy57 sealed57">'+icon+'<div><small>'+idx+' · '+label+'</small><strong>'+t('隐藏成就','Hidden badge')+'</strong></div></div>';
    const x=entry.latest;
    return '<details name="trophy57" class="trophy57 rarity57-'+tier+'"><summary>'+icon+'<span><small>'+idx+' · '+label+' × '+entry.count+'</small><strong>'+
      t(zh,eng)+'</strong><small>'+esc(x.name??w.club)+' · '+esc(x.date)+'</small></span></summary><div>'+
      '<b>'+esc(evidence(x,en))+'</b><p>'+t(rule,englishRule)+'</p>'+
      (entry.count>1?'<small>'+t('首次达成 ','First earned ')+esc(entry.first.date)+' · '+esc(entry.first.name??w.club)+'</small>':'')+
      btn(t('查看本场 · 对 ','Box score · vs ')+x.opponent,'box',x.game,'name')+'</div></details>';
  });
  return '<h2>'+t('隐藏成就','Hidden Badges')+' · '+count+' / '+total+'</h2><p>'+
    t('本队常规赛和季后赛自动结算，无需接取。点击已解锁徽章查看战报。稀有度按达成难度分级。',
      'Automatic for your team in the regular season and playoffs. Select an earned medal to inspect its box score. Tiers reflect difficulty.')+
    (book?' '+esc(book.since)+t(' 起记录。',' onwards.'):'')+'</p>'+
    (record?'<p class="record57">'+t('联盟最快三双','Fastest tracked triple-double')+' · '+esc(record.name)+' · '+esc(record.team)+' · '+clock(record.seconds)+' · '+esc(record.date)+'</p>':'')+
    '<div class="collection57">'+cards.join('')+'</div>'+btn(t('返回成就记录','Back to badges'),'challenge43','records');
}
