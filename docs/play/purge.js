import {isEnglish} from './locale.js?v=0.9.18.37';

// Preferences and cached dialog transcripts are separate from the save.
// Always match the exact timeline ID, never another team's global settings.
export function removeBranchPreferences(storage,id){
  const keys=[];
  for(let n=0;n<storage.length;n++){
    const key=storage.key(n);
    if(key?.startsWith('hardwood.talk.'+id+'.')||
      (key?.startsWith('hardwood.')&&!key.startsWith('hardwood.talk.')&&key.endsWith('.'+id)))keys.push(key);
  }
  for(const key of keys)storage.removeItem(key);
}

export async function reviewPurge(target,currentId,{api,show,V}){
  const en=isEnglish();
  const branch=await api('purge-preview',{...target,currentId,language:en?'en':'zh'});
  const {id,revision,code}=branch;
  const warning=en?
    'This permanently deletes the timeline, game logs, commands, conversations and history index. You cannot undo this. Other timelines and exported backups stay intact.':
    '将永久清除这条分支的存档、比赛记录、操作记录、会谈和历史索引，无法恢复。其他时间线和已导出的备份不受影响。';
  show('<section id="purgeReview"><h2>'+(en?'Delete this timeline permanently?':'彻底删除这条时间线？')+'</h2>'+
    '<p><strong data-raw>'+V.esc(branch.name)+'</strong> · '+V.esc(branch.club??'—')+' · '+V.esc(branch.date)+' · '+
    (en?'Games played ':'比赛记录 ')+branch.games+' · ID '+V.esc(id.slice(0,8))+'</p><p class="note">'+warning+'</p>'+
    '<label for="purgeCode">'+(en?'Type the code to confirm within 5 minutes.':'请在 5 分钟内输入确认码')+' <strong data-raw>'+V.esc(code)+'</strong></label>'+
    '<div class="controls"><input id="purgeCode" maxlength="6" size="10" autocomplete="off" spellcheck="false" autocapitalize="characters">'+
    V.btn(en?'Cancel':'取消','showBranchTrash',String(target.page))+
    '<button type="button" class="alt branch-delete" data-action="commitPurge" disabled>'+(en?'Delete all data for this branch':'彻底删除本分支全部数据')+'</button></div>'+
    '<p role="alert"></p></section>','purge');
  const field=document.getElementById('purgeCode'),button=document.querySelector('#purgeReview [data-action="commitPurge"]');
  button.dataset.value=JSON.stringify({id,revision,page:target.page});
  field.addEventListener('input',()=>{button.disabled=field.value.toUpperCase()!==code;});
  field.focus();
}

export async function commitPurge(button,currentId,{api,show,V}){
  const review=button.closest('#purgeReview');
  if(!review?.isConnected||button.disabled)return;
  const en=isEnglish(),target=JSON.parse(button.dataset.value);
  const code=review.querySelector('#purgeCode').value.toUpperCase();
  const message=review.querySelector('[role="alert"]');
  button.disabled=true;
  message.textContent=en?'Deleting this timeline…':'正在清理这条分支…';
  let result;
  try{
    result=await api('purge',{...target,currentId,code,language:en?'en':'zh'});
  }catch(error){
    message.textContent=error.message;
    return;
  }
  let text=en?'Timeline deleted permanently.':'已彻底删除该分支。';
  if(result.compacted)text+=en?' The browser save was compacted.':'浏览器存档已压缩。';
  else if(result.reusableBytes>0){
    const n=(result.reusableBytes/1048576).toFixed(2);
    text+=en?' '+n+' MiB freed for reuse in this library. The file may stay the same size.':'存档库新增 '+n+' MiB 可复用空间，文件大小可能保持不变。';
  }
  try{removeBranchPreferences(localStorage,target.id);}
  catch{text+=en?' Some local preferences could not be cleared.':'本地偏好设置未能完全清理。';}
  if(review.isConnected)show('<h2>'+(en?'Deleted Timelines':'分支回收站')+'</h2><p role="status">'+V.esc(text)+'</p>'+
    V.btn(en?'Back to trash':'返回回收站','showBranchTrash',String(target.page)));
}
