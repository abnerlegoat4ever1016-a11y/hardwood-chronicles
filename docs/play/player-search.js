// Historical records are separate from the saved world and never enter a
// lineup, contract, valuation, or the simulation. Fetch the ledger only when
// a reader visits either search surface or opens a historical player.
import {opening56} from './compare-history56.js?v=0.9.18.59';
import {team} from './team-brand.js?v=0.9.18.59';
let history58=null,inFlight=null;
export let statArchive63=null;
export function loadHistory58(){
  if(!inFlight)inFlight=Promise.all([import('./archive58.js?v=0.9.18.59'),import('./stat-archive63.js?v=0.9.18.59')]).then(([archive,stats])=>{
    statArchive63=stats;
    return history58=archive.historicalPlayers58;
  }).catch(error=>{
    inFlight=null;
    throw error;
  });
  return inFlight;
}
export const historicalPlayer=id=>history58&&Object.hasOwn(history58,id)?history58[id]:null;
export const directoryPlayer=(players,id)=>players[id]??historicalPlayer(id);
export const directoryPool=players=>history58?
  [...Object.values(players),...Object.values(history58).filter(p=>!Object.hasOwn(players,p.id))]:Object.values(players);
const aliases={
  jordami01:'乔丹 乔登 喬丹 迈克尔乔丹 飞人 MJ Michael Jeffrey Jordan',
  mikange01:'乔治麦肯 乔治迈肯 麦肯 迈肯',russebi01:'比尔拉塞尔 比尔罗素 指环王',
  chambwi01:'威尔特张伯伦 张伯伦 大帅',abdulka01:'卡里姆阿卜杜勒贾巴尔 贾巴尔 天勾 LewAlcindor',
  johnsma02:'魔术师约翰逊 魔术师 埃尔文约翰逊 EarvinJohnson',birdla01:'拉里伯德 大鸟',
  roberos01:'奥斯卡罗伯特森 大O',westje01:'杰里韦斯特 logo男',olajuha01:'哈基姆奥拉朱旺 大梦',
  cousybo01:'鲍勃库西',sharmbi01:'比尔沙曼',pettibo01:'鲍勃佩蒂特',schaydo01:'多尔夫谢伊斯',
  bayloel01:'埃尔金贝勒',havlijo01:'约翰哈夫利切克',barryri01:'里克巴里',fraziwa01:'沃尔特弗雷泽',
  maravpe01:'皮特马拉维奇 手枪',waltobi01:'比尔沃顿',ervinju01:'朱利叶斯欧文 J博士 DrJ',
  gervige01:'乔治格文 冰人',malonmo01:'摩西马龙 摩西马隆',thomais01:'伊赛亚托马斯 微笑刺客',
  drexlcl01:'克莱德德雷克斯勒 滑翔机',barklch01:'查尔斯巴克利 大嘴',stockjo01:'约翰斯托克顿',
  ewingpa01:'帕特里克尤因',rodmade01:'丹尼斯罗德曼 大虫',pippesc01:'斯科蒂皮蓬',robinda01:'大卫罗宾逊 海军上将',
  malonka01:'卡尔马龙 卡尔马隆 邮差',wilkido01:'多米尼克威尔金斯',worthja01:'詹姆斯沃西',
  duranke01:'凯文杜兰特 KD',westbru01:'拉塞尔威斯布鲁克 威少',
  wadedw01:'韦德 闪电侠',boshch01:'波什 龙王',piercpa01:'皮尔斯',garneke01:'加内特 狼王',
  nowitdi01:'诺维茨基 德克',nashst01:'纳什',allenra02:'雷阿伦',cartevi01:'卡特',
  billuch01:'比卢普斯',wallabe01:'本华莱士 大本',hamilri01:'汉密尔顿',paulch01:'保罗 克里斯保罗',
  mcgratr01:'麦迪 麥迪 特雷西麦克格雷迪 tmac t-mac',
  jamesle01:'勒布朗 詹姆斯 勒布朗詹姆斯',
  bryanko01:'科比 布莱恩特',duncati01:'邓肯 鄧肯',
  onealsh01:'沙奎尔 奥尼尔 大鲨鱼',iversal01:'艾弗森 艾佛森',
  curryst01:'斯蒂芬 库里 庫里',anthoca01:'卡梅隆 安东尼 卡梅隆安东尼',
  korveky01:'凯尔 科沃尔 凯尔科沃尔',mingya01:'姚明',
  kiddja01:'贾森 基德 杰森基德',palacmi01:'米尔特 帕拉西奥'
};
export const playerSearchKey=text=>String(text).normalize('NFKD').toLowerCase().replace(/\p{Mark}|[^\p{Letter}\p{Number}]+/gu,'');
const keys=new WeakMap();
function searchTerms(player){
  let item=keys.get(player);
  if(!item||item.name!==player.name||item.id!==player.id){
    item={name:player.name,id:player.id,full:playerSearchKey(player.name),code:playerSearchKey(player.id),
      aliases:(aliases[player.id]??'').split(' ').filter(Boolean).map(playerSearchKey)};
    keys.set(player,item);
  }
  return item;
}
export function playerNameMatches(player,key){
  if(!key)return false;
  const item=searchTerms(player);
  return item.full.includes(key)||item.code===key||item.aliases.some(alias=>alias.includes(key));
}
export function findDirectoryPlayers(players,query){
  const key=playerSearchKey(query);
  if(!key)return [];
  const rank=p=>{
    const item=searchTerms(p);
    return item.full===key||item.code===key||item.aliases.includes(key)?0:item.full.startsWith(key)?1:2;
  };
  return (Array.isArray(players)?players:directoryPool(players)).filter(p=>playerNameMatches(p,key)).sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name));
}
// A season and a team select players, not team-specific splits. A player
// traded mid-season still shows all teams and their full season totals.
const oldClubs63={MNL:'湖人',PHW:'勇士',SFW:'勇士',CHH:'黄蜂',VAN:'灰熊',NYN:'篮网',WSB:'子弹',
  CAP:'子弹',BAL:'子弹',BLB:'子弹',NOJ:'爵士',FTW:'活塞',STL:'老鹰',SDC:'快船',SDR:'火箭',
  KCK:'国王',KCO:'国王',SYR:'民族',CIN:'皇家',ROC:'皇家',BUF:'勇敢者'};
export function teamSeason63(pool,term){
  const match=/^(.*?)(19\d\d|200[0-2])(?:\s*[-–—/]\s*(\d{4}|\d{2}))?(.*)$/.exec(term);
  if(!match)return;
  const year=Number(match[2]),club=playerSearchKey(match[1]+match[4]).replace(/赛季|年|队$/gu,'');
  if(!club||year<1946||match[3]&&!String(year+1).endsWith(match[3]))return;
  const results=[];
  for(const p of pool){
    const seasons=opening56[p.id]??p.rows;
    if(!Array.isArray(seasons))continue;
    const row=seasons.find(s=>s[0]===year);
    if(row?.[1].some(id=>id.toLowerCase()===club||(oldClubs63[id]??team(id))===club))results.push(p);
  }
  return {year,results:results.sort((a,b)=>a.name.localeCompare(b.name))};
}
// Both card selectors use the directory's name normalization, including aliases.
// Searching only replaces the local suggestions, keeping statistics and filters intact.
export function installComparisonSearch(players,choose,english){
  const field='input[data-duel-search]';
  const listFor=input=>document.getElementById(input.getAttribute('aria-controls'));
  const close=input=>{
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
    const list=listFor(input);
    if(list){list.onscroll=null;list.hidden=true;list.replaceChildren();}
  };
  function highlight(input,index){
    const list=listFor(input),item=list.children[index];
    if(!item||!item.dataset.person)return;
    list.querySelector('[aria-selected=true]')?.setAttribute('aria-selected','false');
    input.setAttribute('aria-activedescendant',item.id);
    item.setAttribute('aria-selected','true');
    if(item.offsetTop<list.scrollTop)list.scrollTop=item.offsetTop;
    else if(item.offsetTop+item.offsetHeight>list.scrollTop+list.clientHeight)
      list.scrollTop=item.offsetTop+item.offsetHeight-list.clientHeight;
  }
  function suggest(input){
    const list=listFor(input);
    if(!list)return;
    const term=input.value.trim();
    const pool=directoryPool(players()).filter(eligibleForComparison);
    if(!history58){
      const typed=input.value;
      loadHistory58().then(()=>{
        if(input.isConnected&&document.activeElement===input&&input.value===typed&&!list.hidden)suggest(input);
      }).catch(()=>{if(input.isConnected&&!list.hidden)list.append(english()?' · Historical archive unavailable':' · 历史档案暂不可用');});
    }
    const season=teamSeason63(pool,term);
    const results=season?season.results:term?findDirectoryPlayers(pool,term):pool.sort((a,b)=>a.name.localeCompare(b.name));
    list.hidden=false;
    list.replaceChildren();
    list.onscroll=null;
    input.setAttribute('aria-expanded','true');
    input.removeAttribute('aria-activedescendant');
    if(!results.length){
      list.textContent=english()?'No matching players':'未找到球员';
      return;
    }
    let shown=0;
    function more(){
      const end=Math.min(results.length,shown+40),fragment=document.createDocumentFragment();
      for(;shown<end;shown++){
        const p=results[shown],item=document.createElement('span');
        item.setAttribute('role','option');
        item.setAttribute('aria-selected','false');
        item.id=list.id+'-'+shown;
        item.dataset.person=p.id;
        if(season)item.dataset.year=String(season.year);
        item.textContent=season?[p.name,p.pos,(opening56[p.id]??p.rows).find(s=>s[0]===season.year)[1].join(' / '),season.year+'–'+String(season.year+1).slice(2)].filter(Boolean).join(' · '):[p.name,p.pos,p.team,p.status==='retired'?(english()?'Retired':'已退役'):null].filter(Boolean).join(' · ');
        fragment.append(item);
      }
      list.append(fragment);
    }
    more();
    list.scrollTop=0;
    list.onscroll=()=>{if(list.scrollHeight-list.scrollTop-list.clientHeight<60)more();};
    highlight(input,0);
  }
  document.addEventListener('focusin',event=>{if(event.target.matches(field))suggest(event.target)});
  document.addEventListener('input',event=>{if(event.target.matches(field)&&!event.isComposing)suggest(event.target)});
  document.addEventListener('compositionend',event=>{if(event.target.matches(field))suggest(event.target)});
  document.addEventListener('focusout',event=>{if(event.target.matches(field))close(event.target)});
  document.addEventListener('mousedown',event=>{if(event.target.closest('.duel-picker [role=listbox]'))event.preventDefault()});
  document.addEventListener('click',event=>{
    const item=event.target.closest('.duel-picker [data-person]');
    if(item)choose(item.closest('.duel-picker').querySelector(field).dataset.duelSearch,item.dataset.person,item.dataset.year);
    else if(event.target.matches(field)&&listFor(event.target)?.hidden)suggest(event.target);
  });
  document.addEventListener('keydown',event=>{
    const input=event.target;
    if(!input.matches(field)||event.isComposing||event.keyCode===229)return;
    if(event.key==='Escape'){event.preventDefault();close(input);return;}
    if(!['Enter','ArrowUp','ArrowDown'].includes(event.key))return;
    event.preventDefault();
    const list=listFor(input);
    if(list.hidden){suggest(input);if(event.key!=='Enter')return;}
    const current=list.querySelector('[aria-selected=true]');
    if(!current)return;
    if(event.key==='Enter')choose(input.dataset.duelSearch,current.dataset.person,current.dataset.year);
    else highlight(input,[...list.children].indexOf(current)+(event.key==='ArrowUp'?-1:1));
  });
}
export const eligibleForComparison=p=>p.status==='retired'||p.currentOverall!=null&&p.status!=='prospect';

