import {esc,btn,money,player} from './views.js?v=0.9.18.88';

const labels=t=>({
  assistant:t('助理教练','Assistant coach'),advisor:t('球队建议师','Team advisor'),
  attack:t('进攻','Offense'),defense:t('防守','Defense'),teaching:t('培养','Development'),
  analysis:t('数据分析','Analytics'),chemistry:t('化学反应','Chemistry'),contracts:t('合同财政','Cap management'),
  people:t('沟通','Communication'),adjust:t('临场调整','Adjustments'),
  budget:t('超出预算','Over budget'),paused:t('暂停聘用','Hiring paused'),return:t('解约未满 60 天','60-day waiting period')
});
const link=(k,choice,text,on=false)=>btn(text,'bench44',k+'|staff|'+choice,on?'btn':'alt');
const signed=x=>(x>0?'+':'')+Number(x.toFixed(2));

export function staffChanges75(w,id,t){
  const record=w.staffSkills75?.[id];
  if(!record)return '';
  const l=labels(t),{year,teams,change}=record;
  const summary=Object.entries(change).filter(([,delta])=>delta)
    .map(([skill,delta])=>l[skill]+' '+signed(delta)).join(' · ');
  const teamGames=Object.entries(teams).map(([club,n])=>esc(club)+' '+n+t(' 场',' games')).join(' · ');
  return '<details class="note44"><summary>'+year+'–'+String(year+1).slice(-2)+' · '+
    t('能力变化','Rating changes')+' · '+teamGames+'</summary><p>'+(summary||t('各项持平','All skills steady'))+'</p><p>'+
    t('按实际在任场次评估，每季总决赛后更新。参考攻防效率、临场表现、培养、团队氛围和薪资使用，各岗位侧重不同。',
      'Updated after the Finals for games served. Each role weighs efficiency, close games, development, chemistry and payroll use differently.')+
    '</p></details>';
}

function staffCard(w,p,t,note,action){
  const l=labels(t);
  return '<section class="staff45"><header><span>'+l[p.role]+' · '+(p.acting80?t('临时接任','Interim'):t('模拟职员','Simulated staff'))+
    '</span><span>'+t('总评','OVR')+' <b>'+p.overall+'</b></span></header><h3>'+esc(p.name)+'</h3>'+
    '<div class="metrics45">'+Object.entries(p.ratings).map(([key,value])=>
      '<div class="rate44"><span>'+l[key]+'</span><b>'+value+'</b><i style="--rating:'+value+'%"></i></div>').join('')+
    '</div>'+staffChanges75(w,p.id,t)+'<p>'+note+'</p><footer><b>'+t('年薪','Salary')+' '+money(p.wage)+'</b>'+action+'</footer></section>';
}

function briefing(w,k,t){
  const a=w.teams[k].office.staff45.advisor,labels45=labels(t);
  const {stats:s,room:r,ledger:f}=w.staff45.report;
  const he=(key,title)=>'<section class="memo45"><header><b>'+title+'</b><span>'+labels45[key]+' '+a.ratings[key]+'</span></header>';
  const member=id=>w.players[id]?player(w.players[id]):esc(id);
  const line=x=>x==null?'—':x.toFixed(1);
  const advice={
    sample:t('常规赛未满 5 场，先观察轮换，暂缓调整打法。','Wait for five regular-season games before changing the rotation.'),
    steady:t('得失分均未明显落后联盟，先保持现有战术。','Scoring and defense are close to or ahead of the league. Stick with the game plan.'),
    attack:t('场均得分落后更明显，优先检查球权分配。','Scoring is the bigger gap. Review shot distribution first.'),
    defense:t('场均失分偏多，先检查主力对位和替补护框。','Points allowed are the bigger concern. Review matchups and bench rim protection.')
  };
  let html='<div class="meta44"><b data-hint-anchor="advice52">'+esc(a.name)+' · '+t('球队建议师','Team advisor')+'</b><span>'+esc(w.date)+'</span>'+
    link(k,'advisor',t('更换建议师','Change advisor'))+'</div>';
  html+=he('analysis',t('常规赛 · ','Regular season · ')+s.games+t(' 场',' games'))+
    '<div>'+t('场均得分','PPG')+' '+line(s.offense)+'　'+t('场均失分','Opp. PPG')+' '+line(s.allowed)+'　'+
    t('联盟均分','League PPG')+' '+line(s.league)+'</div><p>'+advice[s.focus]+'</p>';
  if(s.shooters.length){
    html+='<div>'+t('队内真实命中率领先','Top scorers by TS%')+' · '+t('本季含转队前，至少 5 场、50 次出手','All teams this season, min. 5 games and 50 FGA')+'</div>'+
      s.shooters.map(x=>'<div>'+member(x.id)+'　'+(x.ts*100).toFixed(1)+'% · '+x.fga+' FGA</div>').join('');
  }
  html+='</section>'+he('chemistry',t('更衣室','Locker room'))+
    '<div>'+t('团队默契','Team chemistry')+' '+line(r.chemistry)+'　'+t('值得沟通','Follow-ups')+' '+r.count+'</div><p>'+
    (r.count?t('优先处理交易诉求，再与低认可度球员沟通角色。','Address trade requests first, then discuss roles with players who have low coach approval.'):
      r.chemistry<50?t('团队默契偏低，先稳定轮换和战术职责。','Chemistry is low. Stabilize roles and the rotation.'):
      t('暂无明确诉求或低认可度记录，保持轮换沟通。','No requests or low approval recorded. Keep players informed about their roles.'))+'</p>'+
    r.concerns.map(c=>'<div>'+member(c.id)+'　'+(c.request==='trade'?t('请求交易','Trade request'):c.request?t('调整角色','Role request'):'')+
      (c.approval!=null?' · '+t('教练认可度','Coach approval')+' '+line(c.approval):'')+'</div>').join('')+'</section>';
  if(f){
    const cash=x=>x==null?t('待核验','Unverified'):money(x);
    const tax=f.taxStatus==='inactive'?t('当季不征收','Inactive'):f.taxStatus==='unknown'?t('税线未知','Threshold unknown'):cash(f.tax);
    const tip=f.unknown?t('仍有未核定薪资，确认占位后再报价。','Resolve unverified cap charges before making offers.'):
      f.capSpace>0?t('还有帽下空间，先预留续约预算再补强。','Reserve room for returning players before using cap space.'):
      f.tax>0?t('已触发奢侈税，评估续约时一并考虑税费。','Include the projected tax bill when pricing extensions.'):
      t('没有帽下空间，检查可用特例与续约权。','No cap room. Review available exceptions and re-signing rights.');
    html+=he('contracts',f.fiscal+'–'+(f.fiscal+1)+t(' 财年',' cap year'))+
      '<div>'+t('已核计','Counted')+' '+cash(f.counted)+' / '+cash(f.ceiling)+'　'+t('帽下','Room')+' '+cash(f.capSpace)+'　'+
      t('预计税额','Projected tax')+' '+tax+'</div><p>'+tip+'</p><div>'+t('现有合同最后列薪年','Last listed salary year')+' · '+f.due+
      t(' 人，含可能带选项的合同',' players, options may apply')+'</div>'+
      f.review.map(x=>'<div>'+member(x.id)+'　'+cash(x.salary)+'</div>').join('')+'</section>';
  }
  return html+'<p class="note44" data-hint="advice52">'+t('各项能力独立决定报告深度。70 分起增加个人数据和合同追踪，82 分起扩大名单。建议仅供决策参考。','Each skill controls report depth. Ratings of 70 unlock deeper player and contract coverage, and 82 expand the watchlist. Advice never executes transactions.')+'</p>';
}

export function staffPanel45(w,k,tab,choice,t){
  if(tab==='advice'&&k===w.club)return briefing(w,k,t);
  const {pool,budget:b}=w.staff45,s=w.teams[k].office.staff45,own=k===w.club,l=labels(t);
  const roles=['assistant','advisor'],q=own&&[...pool.assistant,...pool.advisor].find(x=>x.id===choice);
  const selected=own&&(q?.role??(roles.includes(choice)?choice:null));
  const budget=own?'<div class="meta44"><b>'+t('两岗开支 / 预算','Staff costs / budget')+'　'+money(b.spent)+' / '+money(b.ceiling)+
    '</b><span>'+t('含已付解约金','Includes severance')+' '+money(b.fees)+'</span></div>':'';
  const note=p=>p.role==='assistant'?t('比赛攻防准备修正','Game prep adjustment')+'　'+l.attack+' '+signed((p.ratings.attack-72)/4)+' · '+
    l.defense+' '+signed((p.ratings.defense-72)/4)+'<br>'+t('培养能力影响休赛期成长和专项负荷。','Development affects offseason growth and workout load.'):
    t('依据战绩、认可度与合同台账出具建议。能力越高，可跟进的球员越多。','Reviews performance, player approval and contracts. Higher ratings extend player coverage.');
  const card=(p,action)=>staffCard(w,p,t,note(p),action);
  if(!selected){
    const active=roles.map(role=>card(s[role],own?link(k,role,t('寻找替代','Find replacement')):'')).join('');
    const exits=s.history.filter(h=>h.reason==='retired').reverse();
    const history=exits.length?'<details class="note44"><summary>'+t('教练组退休记录','Staff retirements')+' · '+exits.length+'</summary>'+exits.map(x=>'<p>'+esc(x.date)+' · '+l[x.role]+' '+esc(x.name)+' · '+x.age+t(' 岁',' yrs')+' · '+
      (x.cause==='chemistry'?t('长期磨合不佳','Poor chemistry over time'):t('年龄因素','Age'))+'</p>').join('')+'</details>':'';
    return budget+'<div class="pair45">'+active+'</div>'+history+'<div class="meta44"><span>'+t('职员使用独立预算，不占球员工资帽。','Staff have a separate budget outside the player salary cap.')+'</span>'+
      (own?btn(t('查看球队建议','View team report'),'bench44',k+'|advice','btn'):'')+'</div>';
  }
  const nav='<div class="nav45">'+link(k,'',t('在职团队','Current staff'))+roles.map(role=>link(k,role,l[role],selected===role)).join('')+'</div>';
  if(q){
    return budget+nav+'<div class="pair45">'+card(s[selected],t('现任','Incumbent'))+card(q,t('候选','Candidate'))+
      '</div><div class="meta44"><span>'+t('本次解约金','Severance')+' '+money(q.buyout)+'　'+t('更换后总开支','Projected costs')+' '+money(q.projected)+'</span>'+
      (q.blocked?'<strong>'+l[q.blocked]+'</strong>':btn(t('确认更换','Confirm hire'),'sign45',selected+'|'+q.id,'btn'))+'</div>'+
      '<p class="note44">'+t('确认后立即生效，原职员 60 天内不能回聘。职员解约金占用预算 365 天。','Effective immediately. A departing staff member cannot return for 60 days. Severance counts against the budget for 365 days.')+'</p>';
  }
  const keys=Object.keys(s[selected].ratings);
  return budget+nav+'<div class="market45">'+pool[selected].map(p=>'<section><div><b>'+esc(p.name)+' · '+p.overall+'</b><small>'+
    keys.map(key=>l[key]+' '+p.ratings[key]).join(' · ')+'</small></div><b>'+money(p.wage)+'</b>'+
    link(k,p.id,p.blocked?l[p.blocked]:t('比较','Compare'))+'</section>').join('')+'</div>';
}
