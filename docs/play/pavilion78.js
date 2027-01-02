import {clubDisplay,clubMark,team} from './team-brand.js?v=0.9.18.88';

const cities={
  ATL:'亚特兰大', BOS:'波士顿', CHI:'芝加哥', CLE:'克利夫兰', DAL:'达拉斯', DEN:'丹佛', DET:'底特律',
  GSW:'金州', HOU:'休斯敦', IND:'印第安纳', LAC:'洛杉矶', LAL:'洛杉矶', MEM:'孟菲斯', MIA:'迈阿密',
  MIL:'密尔沃基', MIN:'明尼苏达', NJN:'新泽西', NOH:'新奥尔良', NYK:'纽约', ORL:'奥兰多',
  PHI:'费城', PHO:'菲尼克斯', POR:'波特兰', SAC:'萨克拉门托', SAS:'圣安东尼奥', SEA:'西雅图',
  CHA:'夏洛特', TOR:'多伦多', UTA:'犹他', WAS:'华盛顿'
};
const divisionNames={Central:'中部赛区',Atlantic:'大西洋赛区',Midwest:'中西部赛区',Pacific:'太平洋赛区',Southwest:'西南赛区',Southeast:'东南赛区',Northwest:'西北赛区'};
// Editorial prompts only. The league, roster, draft order and past results
// come from the opening pack, never from the currently selected save.
const stories={
  ATL:['特里和拉希姆身边，还缺一个怎样的搭档？','Who complements Jason Terry and Shareef Abdur-Rahim?'],
  BOS:['两张首轮签，围绕皮尔斯添两名帮手，还是打包向前？','Two first-round picks. Add depth around Pierce or trade up?'],
  CHI:['钱德勒还在成长。第七顺位能为芝加哥带来新的领袖吗？','Chandler is still developing. Can pick seven bring Chicago a leader?'],
  CLE:['状元签就在你手中。明晚，你还会写下那个名字吗？','You hold the first pick. Will you still write down that name tomorrow?'],
  DAL:['赢了六十场。你会怎样帮诺维茨基和纳什再进一步？','Sixty wins. What takes Nowitzki and Nash one step further?'],
  DEN:['第三顺位，丹佛的重建会从谁开始？','With the third pick, who starts a new era in Denver?'],
  DET:['一支五十胜的球队，手里却握着榜眼签。你会选谁？','Fifty wins and the second pick. Who joins this rotation?'],
  GSW:['阿里纳斯和贾米森之间，你会把进攻交给谁？','Arenas or Jamison. Who gets the ball when it matters?'],
  HOU:['姚明即将迎来第二季。没有首轮签，你如何补强？','Yao enters his second year. How do you add help without a first-round pick?'],
  IND:['米勒与小奥尼尔之间，谁来接过关键一投？','Miller or Jermaine O’Neal. Who takes the last shot?'],
  LAC:['布兰德镇守内线。第六顺位能带来怎样的外线搭档？','Brand anchors the paint. Can pick six give him a partner on the perimeter?'],
  LAL:['科比与奥尼尔还在一起。你能把他们再送上巅峰吗？','Kobe and Shaq are still together. Can you take them back to the top?'],
  MEM:['围绕加索尔建队，你会怎样用好两张首轮签？','You have two first-round picks. How do you build around Gasol?'],
  MIA:['第五顺位，谁能让迈阿密重返季后赛？','Who at number five can lead Miami back to the playoffs?'],
  MIL:['里德逐渐崭露头角。第八顺位，补后场还是补内线？','Redd is emerging. At number eight, do you look inside or out?'],
  MIN:['加内特需要更多帮手。谁能在关键时刻分担球权？','Garnett needs help. Who else can create a shot late in the game?'],
  NJN:['基德掌控着节奏。你会给这支篮网再添一件什么武器？','Kidd sets the pace. What do these Nets still need?'],
  NOH:['戴维斯和马什本领衔。怎样在东部更进一步？','Davis and Mashburn lead the way. How far can you take them in the East?'],
  NYK:['纽约握有四张选秀签。你会留多少个位置给新人？','Four picks in New York. How many roster spots go to rookies?'],
  ORL:['当麦迪被包夹，谁来完成下一次进攻？','When McGrady draws two defenders, who makes the next play?'],
  PHI:['只有一张次轮签。你会怎样替艾弗森分担得分压力？','One second-round pick. Where do you find another scorer for Iverson?'],
  PHO:['斯塔德迈尔刚打完新秀年。你想让这支太阳跑多快？','Stoudemire has finished his rookie year. How fast can these Suns play?'],
  POR:['五十胜之后，是保留老班底，还是为新秀腾出时间？','After fifty wins, do you keep the veterans or make room for youth?'],
  SAC:['离六十胜只差一场。手里没有签，你会主动交易吗？','One win short of sixty. With no draft picks, do you make a deal?'],
  SAS:['邓肯与帕克坐镇，你能把六十胜的阵容留住吗？','Duncan and Parker are in place. How do you keep San Antonio winning?'],
  SEA:['两张乐透签。雷·阿伦身边的下一位搭档会是谁？','Two lottery picks. Who will share the floor with Ray Allen?'],
  TOR:['第四顺位，谁能与卡特一起点燃多伦多？','Who at number four can light up Toronto alongside Carter?'],
  UTA:['马龙之后的犹他，下一代内线会是谁？','Who leads Utah’s frontcourt into the era after Malone?'],
  WAS:['第十顺位，华盛顿的下一章从这里开始。','The tenth pick is yours. Who opens Washington’s next chapter?']
};
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const court='<svg viewBox="0 0 46 29" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><rect x="1" y="1" width="44" height="27" rx="2"/><path d="M23 1v27M1 10h7v9H1m44-9h-7v9h7M1 4a10.5 10.5 0 0 1 0 21M45 4a10.5 10.5 0 0 0 0 21"/><circle cx="23" cy="14.5" r="5"/></svg>';
const arrow='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>';
const optionsIcon='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" aria-hidden="true"><path d="M2 7h5m5 0h10M2 17h11m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/></svg>';

// These labels identify draft classes only. Selection, destination and career
// are deliberately left open when the clock starts.
const classes79=[
 ['詹姆斯 · 韦德','James · Wade'],['霍华德 · 伊戈达拉','Howard · Iguodala'],['保罗 · 德隆','Paul · Williams'],
 ['阿尔德里奇 · 罗伊','Aldridge · Roy'],['杜兰特 · 霍福德','Durant · Horford'],['罗斯 · 威斯布鲁克','Rose · Westbrook'],
 ['库里 · 哈登','Curry · Harden'],['沃尔 · 乔治','Wall · George'],['欧文 · 伦纳德','Irving · Leonard'],
 ['戴维斯 · 利拉德','Davis · Lillard'],['阿德托昆博 · 戈贝尔','Antetokounmpo · Gobert'],['恩比德 · 约基奇','Embiid · Jokić'],
 ['唐斯 · 布克','Towns · Booker'],['西蒙斯 · 布朗','Simmons · Brown'],['塔图姆 · 米切尔','Tatum · Mitchell'],
 ['东契奇 · 亚历山大','Dončić · Gilgeous-Alexander'],['威廉森 · 莫兰特','Williamson · Morant'],['爱德华兹 · 鲍尔','Edwards · Ball'],
 ['坎宁安 · 莫布利','Cunningham · Mobley'],['班凯罗 · 霍姆格伦','Banchero · Holmgren'],['文班亚马 · 米勒','Wembanyama · Miller'],
 ['里萨谢 · 萨尔','Risacher · Sarr'],['弗拉格 · 哈珀','Flagg · Harper'],['迪班萨 · 彼得森','Dybantsa · Peterson']
];
export function setupPavilion({isEnglish,create,enter,ready,loadSeasons}){
  const stage=document.getElementById('pavilion78');
  const shell=document.querySelector('.shell');
  const select=s=>stage.querySelector(s);
  const t=(zh,en)=>isEnglish()?en:zh;
  let clubs,world,choice,starting,settings,saving,created,previous,tab,remembered;
  let years,season,request,loadingError,requested,actual=false;
  const nickname=c=>clubDisplay(world,c.id).nickname.replace(/^(夏洛特|布鲁克林)/,'');
  const name=c=>t((c.name==='Oklahoma City Thunder'?'俄克拉荷马城':c.name==='Brooklyn Nets'?'布鲁克林':cities[c.id]??'')+nickname(c),c.name);
  function changeYear(year){
    if(saving||created||!years?.some(s=>s.year===year))return;
    readOptions();
    const prev=season;
    season=years.find(s=>s.year===year);
    if(settings.seed===prev.date.replaceAll('-',''))settings.seed=season.date.replaceAll('-','');
    clubs=season.teams;
    world={year,teams:Object.fromEntries(clubs.map(c=>[c.id,c]))};
    remembered={};
    choice=clubs.find(c=>c.id===choice.id)??clubs.find(c=>c.picks.includes(1))??clubs[0];
    tab=choice.conf;
    paint();
  }
  function loadYears(){
    if(request||!loadSeasons)return;
    loadingError=false;
    request=loadSeasons().then(result=>{
      if(result?.length!==24)throw Error();
      years=result;
      if(stage.hidden||!clubs||saving||created)return;
      if(requested){
        const jump=requested;
        requested=null;
        changeYear(jump.year);
        choice=clubs.find(c=>c.id===jump.club||clubDisplay(world,c.id).code===jump.club)??clubs.find(c=>c.picks.includes(1))??choice;
        tab=choice.conf;paint();return;
      }
      readOptions();
      season=years.find(y=>y.year===season.year);
      paint();
    }).catch(()=>{
      request=null;loadingError=true;
      if(!stage.hidden&&!saving){readOptions();paint();}
    });
  }
  stage.addEventListener('change',e=>{
    if(e.target.id==='rookie87'&&!saving&&!created){
      const player=season.historicalPicks87.find(r=>r.id===e.target.value);
      const next=clubs.find(c=>c.id===player?.team);
      if(!next)return;
      readOptions();choice=next;tab=choice.conf;paint();
      select('#rookie87').value=player.id;
      select('#rookie87').focus({preventScroll:true});
      return;
    }
    if(e.target.id!=='draftYear79')return;
    changeYear(+e.target.value);
    select('#draftYear79').focus({preventScroll:true});
  });
  document.addEventListener('hardwood-language',()=>{
    if(stage.hidden||saving)return;
    readOptions();paint();
  });
  const englishShort=c=>c.id==='MIN'?'Wolves':c.name.split(' ').at(-1);
  const conference=conf=>conf==='E'?t('东部','East'):t('西部','West');
  function focus(){
    if(!stage.hidden){
      stage.inert=false;
      select('[aria-pressed=true][data-club]')?.focus({preventScroll:true});
    }
  }
  function open(rows,initial=false,jump=null){
    if(!rows?.length || !stage.hidden)return;
    previous=document.activeElement;
    requested=jump;
    actual=!!jump?.actual;
    season=years?.[0]??{year:2003,date:'2003-06-25',teams:rows};
    clubs=rows;
    world={teams:Object.fromEntries(rows.map(c=>[c.id,c]))};
    remembered={};
    starting=initial;
    settings={name:'',seed:'20030625',stories:true,estimates:false,visible:false};
    choice=rows.find(c=>c.picks?.includes(1))||rows[0];
    tab=choice.conf;
    saving=false; created=null;
    shell.inert=true;
    stage.inert=!document.getElementById('prologue').hidden;
    stage.hidden=false;
    paint();
    stage.scrollTop=0;
    loadYears();
    if(!stage.inert)focus();
  }
  function dismiss(){
    stage.hidden=true;
    shell.inert=false;
    stage.replaceChildren();
  }
  function cancel(){
    if(starting||saving)return;
    dismiss();
    if(previous?.isConnected)previous.focus({preventScroll:true});
  }
  function paint(){
    const {date,year,title}=season;
    const champion=title?.champion&&world.teams[title.champion];
    const runner=title?.runnerUp&&world.teams[title.runnerUp];
    const label=t('选择选秀年份','Choose draft year');
    const optionLabel=t('开档设置','Game settings');
    stage.innerHTML=`<div class="p78-layout">
      <div class="p78-top">
        <div class="p78-wordmark">${court}<span>HARDWOOD <b>CHRONICLES</b></span></div>
        <div class="p78-tools">
          ${starting?'':'<button type="button" data-return>'+t('返回原存档','Back to save')+'</button>'}
          <button type="button" data-options aria-controls="p78Options" aria-expanded="${settings.visible}" aria-label="${optionLabel}">${optionsIcon}<span>${optionLabel}</span></button>
          <button type="button" data-locale>${t('English','中文')}</button>
        </div>
      </div>
      <div class="p78-main">
        <div class="p78-board">
          <div class="p78-kicker"><span>NBA</span> ${actual?t('选秀结束后','AFTER THE DRAFT'):t('选秀前夜','DRAFT EVE')} <i></i> ${actual?year:date.replaceAll('-',' · ')}</div>
          <h1 id="p78Heading">${t('选择你的球队','Choose your team')}</h1>
          <div class="year79">
            <button type="button" data-year="-1" aria-label="${t('上一年','Previous year')}">‹</button>
            <label><strong>${year}</strong><small>${t('选秀','DRAFT')}</small><b>${t(...classes79[year-2003])}</b>
              <select aria-label="${label}" id="draftYear79">${(years??[season]).map(y=>`<option value="${y.year}" ${year===y.year?'selected':''}>${y.year}　${t(...classes79[y.year-2003])}</option>`).join('')}</select>
            </label>
            <button type="button" data-year="1" aria-label="${t('下一年','Next year')}">›</button>
          </div>
          ${loadingError?`<button type="button" data-retry>${t('重新载入其他年份','Retry loading years')}</button>`:''}
          <div class="mode87" role="group" aria-label="${t('从哪里开始','Starting point')}">
            <button type="button" data-mode87="free" aria-pressed="${!actual}">${t('自由选秀','Open draft')}</button>
            <button type="button" data-mode87="real" aria-pressed="${actual}">${t('真实选秀后接手','Real draft results')}</button>
          </div>
          ${actual&&season.historicalPicks87?`<select id="rookie87" aria-label="${t('按新秀找球队','Find a rookie’s team')}">
            <option value="">${t('按新秀找球队…','Find a rookie’s team…')}</option>
            ${season.historicalPicks87.map(r=>`<option value="${esc(r.id)}">#${r.pick}　${esc(r.name)} · ${esc(clubDisplay(world,r.team).code)}</option>`).join('')}
          </select>`:''}
          <div class="p78-tabs" role="group" aria-label="${t('联盟分区','Conference')}">
            ${['E','W'].map(x=>`<button type="button" data-side="${x}" aria-pressed="${tab===x}">${conference(x)} <small>${clubs.filter(r=>r.conf===x).length}</small></button>`).join('')}
            <time datetime="${date}">${champion&&runner?esc(t('总决赛　'+nickname(champion)+' '+title.finalScore+' '+nickname(runner),'Finals　'+englishShort(champion)+' '+title.finalScore+' '+englishShort(runner))):''}</time>
          </div>
          <div id="p78Teams" role="group" aria-label="${conference(tab)}">
            ${clubs.filter(r=>r.conf===tab).map(r=>`<button type="button" data-club="${r.id}" title="${esc(name(r))}" aria-label="${esc(name(r))}" aria-pressed="${r===choice}">
             ${clubMark(world,r.id)}<span>${esc(t(nickname(r),englishShort(r)))}</span></button>`).join('')}
          </div>
        </div>
        <div class="p78-feature">
          <div id="p78Report" aria-live="polite" aria-atomic="true"></div>
          <div class="p78-action">
           <button type="button" data-confirm><span></span>${arrow}</button>
           ${actual?`<div class="note79">${t('按真实顺位和选秀夜签约权归属开档。合同与签约按游戏规则生成，其他休赛期交易由你和联盟决定。','Real picks and draft-night rights. Contracts and signings follow game rules. Other offseason moves are open.')}</div>`:year>2003?`<div class="note79">${t('此前赛果按历史归档。阵容按出场记录重建，合同、教练配置与未来签权为模拟设定。','Past results are archived. Rosters are reconstructed. Contracts, staff and future picks are modeled.')}</div>`:''}
           <p class="p78-notice" role="alert" hidden></p>
          </div>
        </div>
      </div>
      <div id="p78Options" ${settings.visible?'':'hidden'}>
        <div class="p78-row"><strong>${optionLabel}</strong><button type="button" data-done aria-label="${t('完成','Done')}">×</button></div>
        <label>${t('存档名称','Save name')}<input id="p78Name" maxlength="64" autocomplete="off" value="${esc(settings.name)}" placeholder="${esc(defaultName())}"></label>
        <label>${t('随机种子','Random seed')}<input id="p78Seed" type="number" required min="0" max="4294967295" value="${esc(settings.seed)}"></label>
        <label><input type="checkbox" id="p78Stories" ${settings.stories?'checked':''}>${t('启用球队变迁故事','Franchise relocation stories')}</label>
        <label ${year>2003?'hidden':''}><input type="checkbox" id="p78Est" ${settings.estimates?'checked':''}>${t('使用估算薪资（测试）','Estimated salaries (testing)')}</label>
        <button data-done type="button" class="p78-apply">${t('完成','Done')}</button>
      </div>
    </div>`;
    describe();
    lock();
  }
  function defaultName(){return name(choice)+' · '+season.year+(actual?t(' · 选秀后',' · Post-draft'):'');}
  function describe(){
    const c=choice;
    const {colors,code}=clubDisplay(world,c.id);
    const {year}=season;
    const record=c.priorWins===0&&c.priorLosses===0?t('扩军','Expansion'):c.priorWins+' – '+(c.priorLosses??82-c.priorWins);
    const story=year===2003?t(...stories[c.id]):c.anchor?
      t('围绕 '+c.anchor+' 补强，还是选一位未来的核心？','Build around '+c.anchor+', or draft the face of a new era?'):
      t('今夏，你会把球队交给哪位新人？','Who will shape this franchise?');
    for(const [i,v] of ['--cloth','--trim','--shade'].entries())stage.style.setProperty(v,colors[i]);
    const taken=season.historicalPicks87?.filter(r=>r.team===c.id)??[];
    const numbers=actual?taken.map(r=>r.pick):c.picks;
    const picks=numbers.length?numbers.map(n=>'#'+n).join('  '):t('无签位','No picks');
    const arrivals=taken.length?taken.map(r=>r.name).join(' · '):t('这支球队在选秀夜没有获得新秀签约权。','This team acquired no rookie rights on draft night.');
    if(select('#rookie87'))select('#rookie87').value='';
    const div=t(divisionNames[c.division]??c.division,c.division+' Division');
    select('#p78Report').innerHTML=`
      <div class="p78-hanging" aria-hidden="true">
        <div class="p78-cloth"><div class="p78-crest">${clubMark(world,c.id)}</div></div>
        <div class="p78-pole"></div>
      </div>
      <div class="p78-profile">
        <div class="p78-division">${code} <i></i> ${conference(c.conf)} · ${esc(div)}</div>
        <h2>${esc(name(c))}</h2>
        <div class="p78-facts">
          <div><small>${t('上赛季战绩','Last season')}</small><b>${record}</b></div>
          <div><small>${actual?t('新秀签约权','Rookie rights'):t('本届选秀权','Draft picks')}</small><b>${picks}</b></div>
        </div>
      </div>
      <p class="p78-story">${esc(actual?arrivals:story)}</p>`;
    select('#p78Name').placeholder=defaultName();
    select('[data-confirm] span').textContent=created?t('重新进入','Retry loading'):t('执掌'+nickname(c),'Take charge');
  }
  function readOptions(){
    settings={name:select('#p78Name').value,seed:select('#p78Seed').value,
      stories:select('#p78Stories').checked,estimates:select('#p78Est').checked,visible:!select('#p78Options').hidden};
  }
  function options(visible){
    settings.visible=visible;
    select('#p78Options').hidden=!visible;
    select('[data-options]').setAttribute('aria-expanded',String(visible));
    if(visible)select('#p78Name').focus();
    else select('[data-options]').focus({preventScroll:true});
  }
  function lock(){
    for(const b of stage.querySelectorAll('button,input,select'))b.disabled=saving||Boolean(created&&!b.matches('[data-confirm],[data-return]'));
    if(requested&&!years&&!loadingError)select('[data-confirm]').disabled=true;
    for(const b of stage.querySelectorAll('[data-year]'))b.disabled||=!years||season.year+Number(b.dataset.year)<2003||season.year+Number(b.dataset.year)>2026;
    select('#draftYear79').disabled||=!years;
    select('[data-mode87=real]').disabled||=!season.historicalPicks87?.length;
    if(actual&&!season.historicalPicks87?.length)select('[data-confirm]').disabled=true;
    stage.setAttribute('aria-busy',String(saving));
  }
  async function confirm(){
    if(saving || stage.hidden)return;
    readOptions();
    if(!select('#p78Seed').validity.valid){
      options(true);select('#p78Seed').reportValidity();return;
    }
    options(false);
    saving=true;lock();
    select('[data-confirm] span').textContent=t('正在接手…','Loading…');
    select('.p78-notice').hidden=true;
    try{
      if(!created)created=(await create({club:choice.id,openingYear:season.year,name:settings.name.trim()||defaultName(),seed:Number(settings.seed),
        franchiseStories:settings.stories,estimatedContracts:settings.estimates,historicalDraft87:actual})).id;
      await enter(created);
    }catch(e){
      saving=false;lock();describe();
      const error=select('.p78-notice');
      error.textContent=t('未能进入球队，请重试。','Could not open this team. Please retry. ')+(e.message||'');
      error.hidden=false; return;
    }
    saving=false;
    dismiss();
    ready();
  }
  stage.addEventListener('click',e=>{
    if(saving||stage.inert)return;
    const b=e.target.closest('button');
    if(settings.visible && !e.target.closest('#p78Options,[data-options]')){readOptions();options(false);return;}
    if(!b||b.disabled)return;
    readOptions();
    if(b.hasAttribute('data-retry')){loadYears();return;}
    if(b.dataset.mode87){
      actual=b.dataset.mode87==='real';paint();
      select('[data-mode87="'+b.dataset.mode87+'"]').focus({preventScroll:true});
    }else if(b.dataset.year){
      changeYear(season.year+Number(b.dataset.year));
      const btn=select('[data-year="'+b.dataset.year+'"]');
      (btn.disabled?select('#draftYear79'):btn).focus({preventScroll:true});
    }else if(b.dataset.club){
      const next=clubs.find(c=>c.id===b.dataset.club);
      if(!next||choice===next)return;
      select('#p78Teams [aria-pressed=true]').setAttribute('aria-pressed','false');
      b.setAttribute('aria-pressed','true');
      choice=next;describe();
    }else if(b.dataset.side){
      remembered[tab]=choice;tab=b.dataset.side;
      choice=remembered[tab]||clubs.filter(c=>c.conf===tab).sort((a,b)=>(a.picks[0]??100)-(b.picks[0]??100))[0];
      paint();select('[data-side="'+tab+'"]').focus({preventScroll:true});
    }else if(b.hasAttribute('data-locale')){
      document.getElementById('language').click();select('[data-locale]').focus();
    }else if(b.hasAttribute('data-return'))cancel();
    else if(b.hasAttribute('data-options'))options(!settings.visible);
    else if(b.hasAttribute('data-done')){
      if(select('#p78Seed').reportValidity())options(false);
    }else if(b.hasAttribute('data-confirm'))void confirm();
  });
  stage.addEventListener('keydown',e=>{
    if(saving||stage.inert)return;
    if(e.key==='Escape'){
      e.stopPropagation();e.preventDefault();
      if(settings.visible){readOptions();options(false);}else cancel();
    }
    if(e.key==='Tab'&&settings.visible){
      const controls=[...select('#p78Options').querySelectorAll('button,input')];
      if(e.shiftKey&&e.target===controls[0]){e.preventDefault();controls.at(-1).focus();}
      else if(!e.shiftKey&&e.target===controls.at(-1)){e.preventDefault();controls[0].focus();}
    }
    const jump={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key];
    if(!jump||!e.target.closest('[data-club]'))return;
    e.preventDefault();
    const list=[...stage.querySelectorAll('[data-club]')];
    const target=list[list.indexOf(e.target.closest('[data-club]'))+jump];
    if(target){target.focus();target.click();}
  });
  return {open,focus};
}
