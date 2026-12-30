import {coachNotice59} from './coach-honor59.js?v=0.9.18.59';

// Old saves contain dated text only. Use a recorded category when available and
// classify the original, untranslated text otherwise. Keep every event once.
const groups=[
 ['injury','伤病','Injuries',/受伤|伤病|伤退|伤停|伤势|复出|康复|伤愈|医疗|扭伤|骨折|缺席|赛季报销|恢复出场/],
 ['trade','交易','Trades',/交易|换来|送出|还价|回报不足|拒绝报价|转让选秀权/],
 ['award','成就','Milestones',/生涯.*达到|里程碑|荣誉|奖项|入选|最佳|当选|获选|获奖|全明星阵容|得分王|最有价值球员|MVP|纪录|退役球衣|总冠军/],
 ['draft','选秀与球探','Draft & scouting',/顺位|选秀|落选|球探|新秀签约|提前观察|考察|乐透|抽签/],
 ['contract','签约与离队','Roster moves',/签下|签约|招募|报价单|匹配|接受.*报价|续约|合同|选项|裁掉|裁员|自由球员|薪资|底薪|退役|放弃.*权利|买断|认领|资质报价/],
 ['team','球队管理','Team decisions',/战术|轮换|管理层|理事会|扩军|老板|接管|角色|教练|总经理|训练|加练|球队目标|授权|执教|解雇|上场时间/],
 ['game','赛程与赛果','Games & playoffs',/全明星投票|赛程|战胜|惜败|击败|不敌|赛季结束|常规赛|季后赛|赢得|分区冠军|晋级|淘汰|种子|系列赛|附加赛|赛季.*开幕/],
 ['other','其他','Other',/.*/]
];
export function eventGroup(e){
  return (groups.find(([id])=>id===e.category)??groups.find(g=>g[3].test(e.text))??groups.at(-1))[0];
}
export function eventSlice(events,{kind='all',year='',page=0}={}) {
  const years=[...new Set(events.map(e=>e.date.slice(0,4)))].sort().reverse();
  if(!years.includes(year))year='';
  if(!groups.some(g=>g[0]===kind))kind='all';
  const counts={all:0},matched=[];
  for(let i=events.length-1;i>=0;i--){
    const e=events[i];if(year&&!e.date.startsWith(year))continue;
    const group=eventGroup(e);
    counts.all++;counts[group]=(counts[group]??0)+1;
    if(kind==='all'||group===kind)matched.push({e,group});
  }
  const pages=Math.max(1,Math.ceil(matched.length/20));
  page=Math.min(pages-1,Math.max(0,Math.floor(Number(page)||0)));
  return {years,year,kind,counts,n:matched.length,page,pages,rows:matched.slice(page*20,page*20+20)};
}
export function eventPanel(w,filters,english,esc){
 const {years,year,kind,counts,n,page,pages,rows}=eventSlice(w.events,filters);
 // Historical schedule creation never certifies that a particular roster is ready.
 const describe=e=>coachNotice59(w,e.text,e.date,english).replace(/赛程已生成，球队可以进入常规赛。$/,english?'schedule generated.':'赛程已生成。');
 const label=([,zh,en])=>english?en:zh;
 const pick=(id,text,active=false,disabled=false)=>'<button type="button" class="log-tab" data-action="logType" data-value="'+id+'" aria-pressed="'+active+'"'+(disabled?' disabled':'')+'>'+text+'<span>'+(counts[id]??0)+'</span></button>';
 const nav=(delta,text,disabled)=>'<button class="ghost" type="button" data-action="logPage" data-value="'+(page+delta)+'"'+(disabled?' disabled':'')+'>'+text+'</button>';
 const title=english?'Event log':'事件记录';
 const yearField='<label>'+(english?'Calendar year ':'年份 ')+'<select id="logYear"><option value="">'+(english?'All years':'全部年份')+'</option>'+years.map(y=>'<option value="'+esc(y)+'"'+(y===year?' selected':'')+'>'+esc(y)+'</option>').join('')+'</select></label>';
 const tabs=pick('all',english?'All':'全部',kind==='all')+groups.map(g=>pick(g[0],label(g),kind===g[0],!counts[g[0]]&&kind!==g[0])).join('');
 const paging=nav(-1,english?'Previous':'上一页',page===0)+'<span aria-live="polite">'+(page+1)+' / '+pages+'</span>'+nav(1,english?'Next':'下一页',page+1>=pages);
 return '<section id="eventLog" class="card"><div class="panelhead" data-raw><h2>'+title+'</h2>'+yearField+
   '<button type="button" class="link" data-action="leagueHeadlines">'+(english?'League headlines':'查看联盟新闻')+' →</button></div>'+
   '<div class="log-tabs" role="group" data-raw aria-label="'+title+'">'+tabs+'</div>'+
   '<div class="log-rows" role="region" tabindex="0" aria-label="'+title+'">'+
   (rows.map(({e,group})=>'<div class="log-row"><time>'+esc(e.date)+'</time><span data-raw class="log-tag log-'+group+'">'+label(groups.find(g=>g[0]===group))+'</span><span>'+esc(describe(e))+'</span></div>').join('')||
    '<p class="sub" data-raw>'+(english?'No events for these filters.':'当前条件下暂无记录。')+'</p>')+
   '</div><div class="log-pager" data-raw><span>'+n+(english?' events':' 条记录')+'</span>'+paging+'</div></section>';
}
