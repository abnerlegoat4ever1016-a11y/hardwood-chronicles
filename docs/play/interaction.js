import {btn,card,esc} from './views.js?v=0.9.18.88';
import {terms} from './frontoffice.js?v=0.9.18.88';

const labels={gm:'总经理',coach:'主教练',player:'球员',agent:'经纪人',league:'联盟官员'};
export const ballots={yes:'赞成',no:'反对',abstain:'弃权'};
const routes={coachRequest:['战术与轮换','nav','coaching'],gmRequest:['球队阵容','nav','roster'],agentRequest:['合同及财政','nav','finance'],
  pause:['处理','nav','inbox'],draft:['查看顺位','nav','draft'],option:['查看球队选项','nav','draft'],
  roster:['进入自由市场','nav','market'],rookie:['审阅合同','offer'],request:['查看球员','player'],injury:['查看球员','player'],
  playoffs:['查看季后赛','nav','playoffs']};
const option=(id,label,selected)=>'<option value="'+esc(id)+'" '+(selected?'selected':'')+'>'+esc(label)+'</option>';
const reasons={offlineSelected:'已选择离线模式',settingsUnreadable:'无法读取模型设置',missingCredential:'缺少所选服务的密钥',
  credentialVault:'本机密钥库不可用',settingsWrite:'无法记录模型预算',inputBudget:'本次输入超出预算',dailyTokens:'已达到每日令牌预算',
  dailySpend:'已达到每日估算支出限额',authentication:'服务拒绝密钥或权限',modelUnavailable:'模型不可用',
  rateLimit:'服务请求频率受限',incompatibleModel:'模型拒绝请求格式',providerHttp:'服务返回错误',timeout:'模型请求超时',
  network:'无法连接模型服务',outputBudget:'回复达到输出预算',invalidResponse:'服务回复格式无效',ungroundedResponse:'回复未通过事实与权限校验',
  rulesReview:'由模拟规则审查',informationBoundary:'超出角色可见信息'};
const connections={connected:'连接成功',offline:'离线',failed:'连接或回复失败',untested:'尚未测试',limited:'预算已限制'};
export const deliveryReason=delivery=>reasons[delivery?.reason];
function providerStatus(s,usage=false){
  if(!s)return '';
  const test=s.connection??{},name={offline:'离线',openai:'OpenAI',anthropic:'Anthropic',local:'本地兼容模型'}[s.provider];
  const counters=usage?'<p class="sub">今日已预留 '+s.reserved+' / '+s.dailyLimit+' · 服务报告输入 '+s.reportedInput+' / 输出 '+s.reportedOutput+
    ' · 估算支出 $'+(s.estimatedSpend/1e6).toFixed(4)+'</p>':'';
  return '<p class="sub" role="status">'+esc(name)+(s.provider!=='offline'&&s.model?' · '+esc(s.model):'')+
    (test.status?' · '+esc(connections[test.status]??''):'')+(test.reason?' · '+esc(reasons[test.reason]??''):'')+'</p>'+counters;
}
export function availablePlayers(w,role){
  return Object.values(w.players).filter(p=>
    p.team===w.club&&['active','rights','held'].includes(p.status)||role==='agent'&&p.status==='free'
  ).sort((a,b)=>a.name.localeCompare(b.name));
}
export function voteBanner(w){
  if(!w.ballot)return '';
  const b=w.ballot;
  return card('联盟理事会待表决','<p>'+esc(b.kind==='expansion'?'扩军 · '+b.city:b.kind==='rebrand'?'更名 · '+b.name:'迁址 · '+b.team+' → '+b.city)+'</p>'+
    '<p class="sub">通过需要 '+b.needed+' 张赞成票。</p><div class="controls">'+
    Object.entries(ballots).map(([id,label])=>btn(label,'reviewVote',id)).join('')+'</div>');
}
export function briefing(w,items=[]){
  if(!items.length)return '';
  return card('管理简报',items.map(item=>{
    let action='';
    if(item.kind==='vote')action=btn('查看议案','nav','inbox');
    else if(item.kind==='retirement')action=btn('查看生涯档案','careerArchive',item.detail);
    else if(item.kind==='offer'){
      const {team,give,receive,date}=item.detail;
      action=btn('审阅报价','rivalOffer',JSON.stringify({type:'trade',team,give,receive,date}));
    }else if(routes[item.kind]){
      const [label,verb,fixed]=routes[item.kind];action=btn(label,verb,fixed??item.detail??'');
    }
    const detail=item.kind==='offer'?terms(w,item.detail):'';
    return '<div class="listrow"><div><strong>'+esc(item.text)+'</strong>'+detail+'</div>'+action+'</div>';
  }).join(''));
}
export function dialogue(w,state,briefs=[],en=false){
  const pick=['player','agent'].includes(state.role);
  const people=pick?availablePlayers(w,state.role):[];
  const tr=(zh,english)=>en?english:zh;
  const transcript=state.turns.map(t=>'<div class="line54'+(t.speaker==='老板'?' owner54':'')+'"><div><strong>'+esc(t.speaker)+'</strong>'+
    (t.mode?'<small>'+(t.mode==='provider'?'模型对话':'离线会谈')+(reasons[t.reason]?' · '+esc(reasons[t.reason]):'')+
      (t.date?' · '+esc(t.date):'')+'</small>':'')+'</div><p data-raw>'+esc(t.text)+'</p></div>').join('');
  const speaker='<div class="who54"><label>对话对象<select form="dialogueForm" id="speakerRole" name="role">'+
    Object.entries(labels).map(([id,label])=>option(id,label,id===state.role)).join('')+'</select></label>'+
    (pick?'<label>球员<select form="dialogueForm" id="speakerPerson" name="person">'+people.map(p=>option(p.id,p.name,p.id===state.person)).join('')+'</select></label>':'')+
    '<label>对话方式<select form="dialogueForm" name="mode" id="dialogueMode">'+option('offline','本地规则（无需模型）',state.mode!=='configured')+
    option('configured','使用已配置的模型',state.mode==='configured')+'</select></label></div>';
  const form='<form id="dialogueForm"><textarea aria-label="'+tr('消息','Message')+'" placeholder="'+tr('也可以直接输入消息，回车发送','Or type a message and press Enter')+'" name="message" maxlength="650" rows="2" required></textarea>'+
    '<button class="btn" '+(pick&&!people.length?'disabled':'')+'>发送</button></form>';
  const v=state.proposal;
  const proposal=v?card('待确认决定','<strong>'+esc(v.title)+'</strong><p>'+esc(v.detail)+'</p><div class="controls">'+
    btn('确认提交','confirmDialogue','','btn')+btn('取消','discardDialogue')+'</div>'):'';
  const status={active:'进行中',fulfilled:'已兑现',missed:'未兑现',unmeasured:'尚无法评估',closed:'已关闭',agreed:'长期生效',expired:'期限结束',renewed:'已续订',released:'已解除',lapsed:'已失效'};
  const commitments=state.commitments?.length?card('承诺记录',state.commitments.slice().reverse().map(c=>'<div class="listrow"><div>'+
    (c.kind==='agreement'?'长期角色 · ':'')+esc(c.goal)+' · '+esc(status[c.status]??c.status)+'<small>'+esc(c.since)+' · '+esc(c.resolved??c.deadline??'')+'</small>'+
    (c.lastReview?'<small>比赛复核 '+esc(c.lastReview.date)+' · '+c.lastReview.games+' 场 · '+(c.lastReview.met?'达到目标':'低于目标')+'</small>':
      c.games?'<small>已评估 '+c.games+' 场'+(c.observed?' · '+c.observed.count+' / '+c.observed.total+' 次相关回合':'')+'</small>':'')+'</div></div>').join('')):'';
  const examples={gm:'Draft LeBron James · Scout Chris Bosh · 进入下一季',coach:'Run motion offense · 节奏 慢 · 训练 恢复',
    player:w.engine==='0.9.9'?'你对当前上场角色满意吗？ · Keep this role long term':'你对当前上场角色满意吗？',agent:'一年合同的报价要求是多少？',league:'理事会正在审议什么？ · Vote yes'};
  const prompts={coach:[['训练设置','训练和负荷有什么区别？'],['职责重叠','两个第二组织点会冲突吗？'],['恢复训练','训练 恢复']],
    gm:[['看阵容','我们目前阵容有多少人？'],['看薪资','现在有多少帽下空间？'],['查占位','谁占了帽下空间？'],['看税线','我们超税线多少？'],['签人办法','还能怎么签人？'],['球探预算','能签什么级别的球探？']],
    player:[['谈上场时间','你对现在的上场时间满意吗？']],agent:[['问合同','你对合同有什么要求？']],league:[['查议案','理事会正在审议什么？']]};
  if(state.mode!=='configured'&&['coach','player','gm'].includes(state.role)){
    const personal=state.role==='player',first=Object.values(w.players).find(p=>p.team===w.club&&p.status==='active');
    prompts[state.role].push(['近况',(personal?'你':first?.name??'')+'最近表现怎么样？'],['追问','为什么？'],['出手效率',personal?'我的三分占比和效率呢？':'他的三分占比和效率呢？'],
      ['专项训练',personal?'你觉得自己该练什么？':'那他该练什么？'],personal?['鼓励','我相信你，加油！']:['补强','我们现在缺什么？']);
    examples[state.role]='本地会谈无需模型或外部接口。支持点名、追问近况、体力和训练。执行决定仍需确认。';
  }
  const reel=state.role==='player'&&w.players[state.person]&&state.turns.some(line=>/退役|告别赛季|挂靴|retir|farewell/i.test(line.text))?
    '<div data-raw>'+btn(tr('生涯回望 · 一起看看走过的赛季','Career reel · Look back together'),'reel69',state.person,'link')+'</div>':'';
  const news=briefing(w,briefs)||card('管理简报','<p class="sub">暂无待处理事项。</p>');
  const englishPrompts={
    coach:[['Training','How do training and workload differ?'],['Roles','How should we stagger two playmakers?'],['Schedule','Who do we play next?']],
    gm:[['Roster','How many players are on our roster?'],['Cap space','How much cap room is left?'],['Needs','Where could we improve?']],
    player:[['Minutes','Are you happy with your minutes?'],['Stats','How are you playing this year?']],
    agent:[['Contract','What contract terms are you looking for?']],league:[['Vote','What is on the ballot?']]
  };
  const quick=(en?englishPrompts:prompts)[state.role].map(([label,text])=>btn(label,'dialoguePrompt',text)).join('');
  const menu=state.mode!=='configured'&&!state.proposal&&state.menu54;
  const follow=menu&&!state.restart54&&menu.next.length>0;
  const choices=menu?'<div class="choices54" data-raw><div class="label54"><b>'+
    (follow?tr('继续追问','Follow up'):tr('情景会谈','Conversation starters'))+'</b>'+
    (menu.next.length?btn(follow?tr('换个话题','Change topic'):tr('回到追问','Back to follow-ups'),'restart54','','link'):'')+
    '</div><div class="options54">'+(follow?menu.next:menu.roots).map(opt=>btn(en?opt.en:opt.zh,'scene54',opt.id)).join('')+'</div></div>':'';
  const extras=menu?'<details class="quick54"><summary>'+tr('更多提问','More prompts')+'</summary><div class="controls">'+quick+'</div></details>':
    '<div class="controls">'+quick+'</div>';
  return '<div class="page-head"><h1 class="page-title">管理层对话</h1><div class="sub" data-hint>本地规则可读取队内记录、合同和战术范围。决定须经核对与确认。</div></div>'+
    '<div class="front-office39"><div class="chat39">'+
    card('会谈',speaker+(state.mode==='configured'?providerStatus(state.provider):'')+(state.transient?'<p role="status" data-raw>'+esc(state.transient)+'</p>':'')+
      '<div class="dialogue-transcript" role="log" aria-live="polite">'+transcript+'</div>'+reel+choices+form+extras+
      (!menu&&!en?'<p class="sub" data-hint>'+esc(examples[state.role])+'</p>':''))+proposal+commitments+
      '</div><div class="briefing39">'+news+'</div></div>';
}
export function providerForm(s){
  const list=[['offline','离线'],['openai','OpenAI'],['anthropic','Anthropic'],['local','本地兼容模型']];
  const number=(name,label,value,min,max,step=1)=>'<label>'+label+'<input type="number" name="'+name+'" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'" required></label>';
  return '<h2>模型服务</h2><p>启用在线服务后，当前消息、近期会谈和角色可见的事实将发送到所选服务。</p>'+
    providerStatus(s,true)+'<details><summary>模型设置说明</summary><p>选择 OpenAI 或 Anthropic 后填写该服务的模型 ID 和密钥。已运行本地模型时，选择本地兼容模型并填写环回地址和模型 ID。保存后可测试连接。</p>'+
    '<p>在线测试会发送一条无存档数据的短请求，服务可能计费。令牌和支出限额按 UTC 日期重置。支出使用自填单价和令牌估算。</p></details>'+
    '<form id="providerForm"><div class="controls"><label>服务<select name="provider">'+list.map(([id,label])=>option(id,label,s.provider===id)).join('')+
    '</select></label><label>模型 ID<input name="model" value="'+esc(s.model)+'" maxlength="90"></label></div>'+
    '<label class="field">本地服务地址<input name="localEndpoint" value="'+esc(s.localEndpoint)+'" maxlength="128"></label>'+
    '<label class="field">API 密钥<input name="apiKey" type="password" autocomplete="new-password" maxlength="512" placeholder="'+
    (s.keyStored?'已保存在本机':'用于选定服务')+'"></label>'+
    '<div class="controls">'+number('inputLimit','单次输入',s.inputLimit,600,12000)+number('outputLimit','单次输出',s.outputLimit,32,1600)+
    number('contextTurns','上下文轮数',s.contextTurns,2,16)+number('dailyLimit','每日令牌预算',s.dailyLimit,1000,500000)+'</div>'+
    '<div class="controls">'+number('inputPrice','输入美元／百万令牌',s.inputPrice,0,10000,.0001)+
    number('outputPrice','输出美元／百万令牌',s.outputPrice,0,10000,.0001)+number('spendLimit','每日美元限额',s.spendLimit,0,10000,.0001)+'</div>'+
    '<p class="sub">每日美元限额为零时仅使用令牌预算。</p><div class="controls"><button class="btn">保存设置</button>'+
    (s.provider!=='offline'?btn('测试已保存的连接','testProvider',s.provider):'')+btn('清除密钥并离线','forgetProvider')+'</div></form>';
}

