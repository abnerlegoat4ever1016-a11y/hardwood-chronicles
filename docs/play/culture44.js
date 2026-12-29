import {staffPanel45} from './staff45.js?v=0.9.18.46';
import {esc,btn,clubMark,clubDisplay,money,player} from './views.js?v=0.9.18.46';

const translator=en=>(a,b)=>en?b:a;
const role=(k,t)=>({HC:t('主教练','Head coach'),AC:t('助教','Assistant'),player:t('球员','Player'),GM:t('总经理','GM'),video:t('录像分析','Video analyst'),analyst:t('分析师','Analyst'),scout:t('球探','Scout')})[k]??esc(k);
const style=(k,t)=>({inside:t('内线主导','Post offense'),balanced:t('均衡进攻','Balanced'),defense:t('防守优先','Defense first'),spaced:t('拉开空间','Floor spacing')})[k];
const personality=(m,t)=>m.temper>=65?t('激情型','Fiery'):m.temper>=51?t('投入型','Engaged'):t('沉稳型','Steady');
const contacts=(w,t)=>t.room44.contacts.filter(x=>w.office?.free[x.id]&&Date.parse(w.date)-Date.parse(x.date)<28*86400000);
const button=(text,id,on=false)=>btn(text,'bench44',id,on?'btn':'alt');
const link=(url,text)=>url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(text)+'</a>':esc(text);
const meter=(name,n)=>'<div class="rate44"><span>'+name+'</span><b>'+Math.round(n)+'</b><i style="--rating:'+Math.round(n)+'%"></i></div>';
globalThis.document?.addEventListener('error',event=>{
 const img=event.target;
 if(!img.matches?.('img[data-coachremote]'))return;
 if(img.dataset.fallback){img.src=img.dataset.fallback;delete img.dataset.fallback;return}
 img.remove();
},true);
const playing=(w,k)=>w.live?.culture44?.teams.find(x=>x.code===k);
export function benchButton44(w,page,en,code){
 const t=translator(en),k=w.teams[code]?code:w.club,club=w.teams[k],live=page==='game'&&w.live?.culture44;
 const n=k===w.club?contacts(w,club).length:0;
 return '<span data-raw class="launch44">'+button(live?t('场上情绪','Momentum'):
  (page==='market'?t('经纪人接洽','Agent calls'):t('教练与更衣室','Coaching staff')+' · '+Math.round(club.room44.chemistry))+(n?'  ('+n+')':''),
  live?(w.live.culture44.teams.find(x=>x.code===w.club)?.code??w.live.home)+'|live':k+'|'+(page==='market'?'room':'home'))+'</span>';
}
export function mindLine44(w,p,en){
 if(!w.bench44||!p.mind44||!p.team||p.status!=='active')return '';
 const m=p.mind44,t=translator(en);
 return '<div class="mind44" data-raw>'+button(personality(m,t)+' · '+t('更衣室','Locker room'),p.team+'|room')+
  meter(t('情绪','Mood'),w.live?.culture44?.players[p.id]?.mood??m.mood)+meter(t('情绪敏感度','Reactivity'),m.temper)+meter(t('教练认可度','Coach approval'),m.approval)+'</div>';
}
function photo(c,t,id){
 return c.photo?'<img class="photo44" src="./'+esc(c.photo)+'" alt="'+esc(c.name)+'">':
  '<span class="photo44 remote44">'+link(c.photoSource,t('官网照片 ↗','Official portrait ↗'))+(c.remotePhoto?'<img data-coachremote alt="'+esc(c.name)+'" referrerpolicy="no-referrer" style="object-position:'+Number(c.photoX??50)+'% 0%" src="'+esc(c.remotePhoto)+'" data-fallback="'+esc(c.originalPhoto)+'">':'')+'</span>';
}
function bio44(w,id,t){
 const c=w.bench44.catalog[id],entries=c.history.map(a=>[a.years,a.league,a.team,role(a.role,t)]);
 const honors=c.honors.map(a=>[a.years,a.league,t(a.zh,a.title),role(a.role,t)]);
 const resume=w.agency.staffHistory.filter(x=>x.key44===id).map(x=>[x.start+' – '+x.date,x.team,x.record.join('–'),money(x.wage)]);
 for(const x of w.agency.coachAwards44??[])if(x.key===id)resume.push([x.year,x.team,x.title==='champion'?t('总冠军','NBA Champion'):t('年度最佳教练','Coach of the Year'),'']);
 const list=(label,rows)=>'<h3>'+label+'</h3>'+(rows.length?'<div class="career44">'+rows.map(row=>'<div>'+row.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div>').join('')+'</div>':'<p>'+t('暂无收录','No entries on file')+'</p>');
 return list(t('执教履历节选 · 开局前','Selected roles before opening night'),entries)+
  list(t('过往荣誉 · 开局前','Selected honors before opening night'),honors)+
  (resume.length?list(t('本宇宙 · 历任球队与荣誉','This universe · Former teams and awards'),resume):'')+
  '<p class="note44">'+link(c.source,t('履历来源 ↗','Biography ↗'))+'　'+t('照片','Photo')+' · '+link(c.photoSource,c.credit||c.name)+'　'+link(c.terms,c.license||'')+
  ' · '+t('照片年代可能与模拟年份不同。','Photos may be from a different season.')+'</p>';
}
function ratings44(pro,t){
 const r=pro.ratings;
 return '<div class="skills44">'+[t('进攻','Offense'),t('防守','Defense'),t('培养','Development'),t('沟通','Communication'),t('临场调整','Adjustments'),t('执教强度','Demand level')].map((x,i)=>meter(x,[r.attack,r.defense,r.teaching,r.people,r.adjust,r.demand][i])).join('')+'</div>';
}
function room44(w,k,t,live){
 const team=w.teams[k],g=live?w.live:null;
 const roster=Object.values(w.players).filter(p=>p.team===k&&p.mind44).sort((a,b)=>a.mind44.approval-b.mind44.approval);
 const list=contacts(w,team);
 let header='';
 if(live){
  const lines=g.culture44.events.slice(-6).reverse().map(x=>'Q'+x.period+' · '+Math.floor(x.clock/60)+':'+String(x.clock%60).padStart(2,'0')+'　'+esc(g.culture44.teams[x.side].code)+'　'+({lead:t('拉开至 18 分','18-point lead'),run:t('连得至少 10 分','10–0 run'),rally:t('三分钟追回至少 10 分','10-point rally in 3 min')})[x.kind]+'　'+x.score.join('–')).join('<br>');
  const other=g.culture44.teams.find(x=>x.code!==k);
  header='<div class="calls44">'+button(t('查看对手','Opponent')+' · '+other.code,other.code+'|live')+'<span>'+(lines||t('尚无明显势头变化','No major swings yet'))+'</span></div>';
 }else if(k===w.club){
  header='<div class="calls44"><b>'+t('经纪人主动接洽','Agent calls')+'</b>'+(list.length?list.map(x=>x.date+' · '+player(w.players[x.id])+'　'+t('看好球队氛围和胜率','Drawn by team chemistry and a winning record')+
  (['contracts','regular'].includes(w.phase)&&!w.live&&w.date>=w.calendar.sign?btn(t('谈合同','Negotiate'),'freeOffer',x.id):'')).join(' '):t('目前没有待回复的邀约','No active inquiries'))+'</div>';
 }
 const columns=[t('球员','Player'),t('性格','Personality'),t('敏感度','Reactivity'),live?t('场上情绪','Live mood'):t('情绪','Mood'),t('认可度','Approval'),t('体系契合','Fit'),live?t('临场状态','Form'):t('执教强度','Coach demands'),t('诉求','Request')];
 return header+'<div class="room44"><table><thead><tr>'+columns.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+roster.map(p=>{
  const m=p.mind44,now=g?.culture44.players[p.id];
  const demand=m.intensityGap>18?t('偏严','Too strict'):m.intensityGap< -18?t('偏松','Too lenient'):t('适合','Good fit');
  const form=g?.discipline44?.ejected?.[p.id]?t('被驱逐','Ejected'):g?.medical?.unavailableAtTip?.[p.id]||g?.medical?.out[p.id]||!now?t('缺席','Out'):
   now.mood>=60?t('手感提升','In rhythm'):now.mood<=40?t('容易急躁','Frustrated'):t('平稳','Steady');
  const request=p.request44==='trade'?'<strong>'+t('交易','Trade')+'</strong>':p.request44==='role'?t('调整角色','Role'):'—';
  return '<tr>'+[player(p),personality(m,t),m.temper,Math.round(now?.mood??m.mood),Math.round(m.approval),m.fit,live?form:demand,request]
   .map((value,i)=>'<td data-label="'+columns[i]+'">'+value+'</td>').join('')+'</tr>';
 }).join('')+'</tbody></table></div><p class="note44">'+t('性格是模拟设定。连败、上场机会不足或执教方式不合会降低认可度。情绪高涨时投篮和控球更稳，急躁时更容易犯规。','Personality is simulated. Losing streaks, limited minutes and a poor coaching fit lower approval. High spirits help shooting and ball security. Frustration raises foul risk.')+'</p>';
}
export function benchPanel44(w,route,en){
 const t=translator(en),[team,tab='home',choice]=route.split('|');
 const k=w.teams[team]?team:w.club,club=w.teams[k],c=club.office.coach,own=k===w.club;
 const q=own&&w.bench44.pool.find(x=>x.id===choice);
 const id=q?q.id:c.key44,card=w.bench44.catalog[id],pro=w.bench44.profiles[id],room=club.room44;
 const tabs=[['home',t('主教练','Head coach')],['room',t('更衣室','Locker room')],['bio',t('生涯档案','Résumé')]];
 if(w.staff45){
  tabs.push(['staff',t('助教与建议师','Support staff')]);
  if(own)tabs.push(['advice',t('球队建议','Team report')]);
 }
 if(own)tabs.push(['hire',t('聘任市场','Coach market')]);
 if(playing(w,k))tabs.push(['live',t('场上情绪','Live mood')]);
 const select='<select id="teamSwitch44" aria-label="'+t('球队','Team')+'">'+Object.keys(w.teams).sort().map(code=>'<option value="'+esc(code)+'" '+(code===k?'selected':'')+'>'+esc(code+' · '+(en?w.teams[code].name:clubDisplay(w,code).nickname))+'</option>').join('')+'</select>';
 const head='<article data-raw class="bench44"><div class="tabs44">'+select+tabs.map(([key,label])=>button(label,k+'|'+key,tab===key)).join('')+'</div>';
 if(w.staff45&&(tab==='staff'||own&&tab==='advice'))return head+staffPanel45(w,k,tab,choice,t)+'</article>';
 const status='<section class="coach44">'+photo(card,t,id)+'<div><small>'+esc(k)+'　/　'+t(q?'候选教练':'主教练',q?'CANDIDATE':'HEAD COACH')+'　·　'+t(card.born+' 年生','Born '+card.born)+'</small><h2>'+esc(card.name)+'</h2><b>'+t(pro.zh,pro.en)+'</b><p>'+t('当前侧重','Current focus')+' · '+style(q?q.style:c.style,t)+'</p></div><div class="score44">'+
  (q?t('综合评分','Overall'):t('球队化学反应','Team chemistry'))+'<b>'+Math.round(q?pro.grade:room.chemistry)+'</b><span>'+t('模拟年薪','Salary')+'　'+money(q?q.wage:c.wage44)+'</span></div></section>';
 const disabled=w.live||['complete','leagueVote'].includes(w.phase);
 let body;
 if(tab==='room'||tab==='live')body=room44(w,k,t,tab==='live'&&!!playing(w,k));
 else if(q){
  const reason=disabled?t('当前阶段无法更换','Unavailable in this phase'):q.blocked==='budget'?t('超出教练预算','Over budget'):q.blocked?t('离任未满 60 天','Left within 60 days'):'';
  body=ratings44(pro,t)+'<div class="quote44">'+t('基准年薪','Market rate')+' '+money(q.base)+'　'+t('加盟让利','Discount')+' '+money(q.base-q.wage)+'　'+t('解约金','Buyout')+' '+money(q.buyout)+'　'+t('剩余教练预算','Remaining budget')+' '+money(q.budget)+'</div>'+
   '<div class="calls44">'+button(t('返回市场','Back to market'),k+'|hire')+
   (reason|| (tab==='confirm'?t('将解雇 ','Release ')+esc(c.name)+t('，球队声誉和磨合度将下降。','. Reputation and continuity will drop.')+btn(t('确认签约','Confirm hire'),'sign44',id,'btn'):button(t('审阅聘任','Review hire'),k+'|confirm|'+id,true)))+'</div>'+bio44(w,id,t);
 }else if(tab==='hire'&&own){
  body='<p class="note44">'+t('薪资为模拟估价。胜率、声誉和球队氛围可能带来折扣。解约金和首年工资共用教练预算，独立于球员工资帽。','Salary estimates reflect record, reputation and morale. Buyout and first-year pay share a coaching budget, separate from the player cap.')+'</p><div class="pool44">'+w.bench44.pool.map(x=>{
   const next=w.bench44.catalog[x.id],p=w.bench44.profiles[x.id];
   return '<button data-action="bench44" data-value="'+k+'|hire|'+x.id+'">'+photo(next,t,x.id)+'<span><b>'+esc(next.name)+'</b><small>'+t(p.zh,p.en)+' · '+style(x.style,t)+'</small>'+money(x.wage)+'　'+(x.blocked?t('受限','Restricted'):'OVR '+p.grade)+'</span></button>';
  }).join('')+'</div>';
 }else if(tab==='bio')body=bio44(w,id,t);
 else body='<div class="meta44">'+[t('综合评分','Overall')+'　'+pro.grade,t('体系磨合','Familiarity')+'　'+Math.round(c.familiarity44),t('上任','Hired')+'　'+c.since44,t('执教战绩','Record')+'　'+c.record44.join('–')].map(v=>'<span>'+v+'</span>').join('')+'</div>'+
  ratings44(pro,t)+(c.study44?'<p>'+t('正在试验','Testing')+' · '+style(c.study44.style,t)+'</p>':'')+
  '<p class="note44">'+t('评分、体系和年薪为模拟设定。教练会根据阵容与联盟趋势调整侧重。执教强度代表要求高低，球员偏好各异。','Ratings, schemes and salaries are simulated. Coaches adapt to their roster and league trends. Players respond differently to demanding coaches.')+'</p>'+
  '<div class="calls44">'+button(t('查看球员反馈','Player feedback'),k+'|room')+button(t('履历、荣誉与照片来源','History, honors and credits'),k+'|bio')+'</div>';
 return head+status+body+'</article>';
}
