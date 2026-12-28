const aliases={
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
  return Object.values(players).filter(p=>playerNameMatches(p,key)).sort((a,b)=>rank(a)-rank(b)||a.name.localeCompare(b.name));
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
    const pool=Object.values(players()).filter(eligibleForComparison);
    const results=term?findDirectoryPlayers(pool,term):pool.sort((a,b)=>a.name.localeCompare(b.name));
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
        item.textContent=[p.name,p.pos,p.team].filter(Boolean).join(' · ');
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
    if(item)choose(item.closest('.duel-picker').querySelector(field).dataset.duelSearch,item.dataset.person);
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
    if(event.key==='Enter')choose(input.dataset.duelSearch,current.dataset.person);
    else highlight(input,[...list.children].indexOf(current)+(event.key==='ArrowUp'?-1:1));
  });
}
export const eligibleForComparison=p=>p.currentOverall!=null&&p.status!=='prospect';

