const aliases={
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
