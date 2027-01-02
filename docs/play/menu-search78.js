import {loadHistory58, menuPlayerMatches, playerSearchKey, statArchive63} from './player-search.js?v=0.9.18.88';

// Navigation and the player directory share one search field. The live world
// always wins over old archive rows and is read afresh after a save update.
export function bindMenuSearch78({input,list,groups,links,current,reveal,en,revision,world}){
  const t=(zh,english)=>en?english:zh;
  const empty=list.querySelector('[role=status]'),noMatches=empty.textContent;
  const people=document.createElement('div'),heading=document.createElement('div');
  people.className='people78';people.hidden=true;
  people.setAttribute('role','group');people.setAttribute('aria-label',t('球员','Players'));
  heading.className='people78-title';
  list.prepend(people);
  let ticket=0,timer,ready,exactPlayer=false;
  const visible=()=>[...list.querySelectorAll('button:not([hidden])')].filter(b=>b.getClientRects().length);
  function result(p){
    const button=document.createElement('button');
    button.type='button';button.className='person78';
    button.dataset.action='directoryPlayer';button.dataset.value=p.id;
    const name=document.createElement('strong'),info=document.createElement('span');
    name.textContent=p.name;
    const status=p.history79?t('历史球员','Historical player'):p.status==='retired'?t('已退役','Retired'):
      p.status==='prospect'?t('待选新秀','Prospect'):
      p.status==='free'?t('自由球员','Free agent'):p.team;
    info.textContent=[p.pos,status].filter(Boolean).join(' · ');
    button.append(name,info);
    return button;
  }
  function showPlayers(query,waiting=false,failed=false){
    const w=world();
    const rows=query?menuPlayerMatches(w.players,query,w.club):[];
    const pageMatch=links.some(link=>!link.hidden);
    // Exact player names outrank page keywords like "LeBron". Keep every
    // matching navigation link visible, including the separate career page.
    const firstPlayer=rows.length>0&&(!pageMatch||rows[0].rank<=2);
    exactPlayer=rows[0]?.rank===0;
    empty.hidden=pageMatch||rows.length>0;
    empty.textContent=waiting?t('正在查找历史球员…','Checking retired players…'):
      failed?t('历史档案暂不可用，本存档无匹配项。','History unavailable. No match in this save.'):noMatches;
    people.hidden=!rows.length;
    list.onscroll=null;
    if(!rows.length){people.replaceChildren();return;}
    if(firstPlayer)list.prepend(people);else empty.before(people);
    heading.textContent=t('球员','Players')+'  ·  '+rows.length;
    people.replaceChildren(heading);
    let count=0;
    const next=()=>{
      const end=Math.min(count+16,rows.length),fragment=document.createDocumentFragment();
      while(count<end)fragment.append(result(rows[count++].p));
      people.append(fragment);
      if(count===rows.length)list.onscroll=null;
    };
    list.onscroll=()=>{if(list.scrollTop+list.clientHeight+100>=list.scrollHeight)next();};
    next();
  }
  function filter(){
    clearTimeout(timer);
    const match=++ticket,query=input.value.trim(),terms=query.toLowerCase().split(/\s+/);
    const key=playerSearchKey(query);
    for(const link of links)link.hidden=!terms.every(word=>link.dataset.find.includes(word));
    for(const group of groups){
      group.hidden=!group.querySelector('.nav:not([hidden])');
      if(query){
        group.removeAttribute('name');
        group.open=!group.hidden;
      }else{
        group.open=group.contains(current);
        group.setAttribute('name','section51');
      }
    }
    list.scrollTop=0;
    const localPage=links.some(link=>!link.hidden);
    const historical=!!key&&!statArchive63&&(!localPage||key.length>1&&/[a-z]/.test(key));
    showPlayers(query,historical);
    if(!query)reveal(current);
    ready=undefined;
    if(!historical)return;
    // Don't delay current-world results or load archive data for each
    // character during composition. A stale request never writes to a new menu.
    let request;
    const refresh=()=>{
      if(request)return request;
      const display=failed=>{
        if(match!==ticket||!input.isConnected||input.value.trim()!==query)return;
        if(people.contains(document.activeElement))return;
        showPlayers(query,false,failed);
      };
      return request=loadHistory58().then(()=>display(false),()=>display(true));
    };
    timer=setTimeout(refresh,130);
    ready=refresh;
  }
  input.addEventListener('input',e=>{if(!e.isComposing)filter();});
  input.addEventListener('compositionend',filter);
  input.closest('#menu51').addEventListener('keydown',async event=>{
    if(event.isComposing||event.keyCode===229||!input.value.trim())return;
    if(event.key==='Escape'){
      event.preventDefault();event.stopPropagation();input.value='';filter();input.focus();
    }else if(event.key==='Enter'&&event.target===input){
      event.preventDefault();
      const before=ticket;
      if(ready&&!exactPlayer&&!links.some(link=>!link.hidden))await ready();
      if(ticket===before&&input.isConnected&&document.activeElement===input)visible()[0]?.click();
    }else if(['ArrowDown','ArrowUp'].includes(event.key)){
      event.preventDefault();
      const rows=visible();
      const i=rows.indexOf(event.target),down=event.key==='ArrowDown';
      const dest=down?rows[i+1]:rows[i<0?rows.length-1:i-1];
      if(dest){dest.focus({preventScroll:true});reveal(dest);}
      else input.focus();
    }
  });
  return updated=>{
    if(revision===updated)return;
    revision=updated;
    if(input.value.trim())filter();
  };
}
