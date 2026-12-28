// Only text explicitly identified as an explanation can move out of the reading
// flow. Keep its original (translatable) node as the accessible description.
let serial=0,installed=false;
const heading='h1,h2,h3,h4';
function anchorFor(note,root){
  for(let at=note;at&&at!==root;at=at.parentElement){
    if(note.dataset.hint){
      const match=[...at.parentElement.querySelectorAll('[data-hint-anchor]')]
        .find(x=>x.dataset.hintAnchor===note.dataset.hint);
      if(match)return match;
    }else{
      for(let prev=at.previousElementSibling;prev;prev=prev.previousElementSibling){
        if(prev.matches(heading))return prev;
        if(prev.matches('.panelhead,.directory-heading'))return prev.querySelector(heading);
      }
    }
    if(at.matches('.card,.page-head,dialog,details'))break;
  }
}
function label(button){
  if(!button.isConnected)return;
  const en=document.documentElement.lang==='en';
  const key=button.parentElement.dataset.hintAnchor==='duelScale'?
    (en?'player comparison and chart scale':'球员对比与图表刻度'):button.parentElement.textContent.trim();
  button.setAttribute('aria-label',en?'About '+key:key+'说明');
}
export function prepareHints(root){
  for(const note of root.querySelectorAll('[data-hint]:not([hidden])')){
    if(!note.textContent.trim()||note.matches('[role],[aria-live]')||
       note.querySelector('a,button,input,select,textarea,details,[role],[aria-live],[tabindex]'))continue;
    const target=anchorFor(note,root);
    if(!target||target.closest('button,a,label,summary'))continue;
    let button=target.querySelector(':scope > .rule-hint');
    if(!button){
      button=document.createElement('button');
      button.type='button';button.className='rule-hint';button.dataset.raw='';
      button.setAttribute('aria-expanded','false');
      target.append(button);
      // Translation runs in a MutationObserver after each render.
      queueMicrotask(()=>label(button));
    }
    note.id||='rule-note-'+(++serial);
    button.setAttribute('aria-describedby',[button.getAttribute('aria-describedby'),note.id].filter(Boolean).join(' '));
    note.hidden=true;
  }
}

export function installHints(){
  if(installed)return;
  installed=true;
  const bubble=document.createElement('div');
  bubble.className='rule-bubble';bubble.dataset.raw='';
  bubble.setAttribute('role','tooltip');
  let current,pinned=false,delay;
  function hide(){
    clearTimeout(delay);
    current?.setAttribute('aria-expanded','false');
    current=null;pinned=false;bubble.remove();
  }
  function show(button){
    clearTimeout(delay);
    if(button===current)return;
    hide();
    const notes=button.getAttribute('aria-describedby').split(' ').map(id=>document.getElementById(id)).filter(Boolean);
    if(!notes.length)return;
    current=button;current.setAttribute('aria-expanded','true');
    bubble.replaceChildren(...notes.map(note=>{
      const p=document.createElement('p');p.textContent=note.textContent;return p;
    }));
    // A dialog is in the browser's top layer. Mount there when necessary,
    // never in the clipped page or a scrolling table.
    (button.closest('dialog[open]')||document.body).append(bubble);
    const r=button.getBoundingClientRect(),margin=10,gap=6;
    const below=innerHeight-r.bottom-margin-gap,above=r.top-margin-gap;
    bubble.style.maxHeight=Math.max(above,below)+'px';
    const x=r.left+(r.width-bubble.offsetWidth)/2;
    bubble.style.left=Math.max(margin,Math.min(x,innerWidth-bubble.offsetWidth-margin))+'px';
    bubble.style.top=(below>=bubble.offsetHeight||below>=above?r.bottom+gap:r.top-bubble.offsetHeight-gap)+'px';
  }
  function leave(){
    if(!pinned&&document.activeElement!==current)delay=setTimeout(hide,140);
  }
  bubble.addEventListener('pointerenter',()=>clearTimeout(delay));
  bubble.addEventListener('pointerleave',leave);
  document.addEventListener('pointerover',e=>{
    if(e.pointerType==='mouse'&&e.target.matches('.rule-hint'))show(e.target);
  });
  document.addEventListener('pointerout',e=>{
    if(e.pointerType==='mouse'&&e.target===current)leave();
  });
  document.addEventListener('focusin',e=>{
    if(e.target.matches('.rule-hint'))show(e.target);
    else if(current&&!bubble.contains(e.target))hide();
  });
  document.addEventListener('focusout',e=>{
    if(e.target===current&&!pinned)delay=setTimeout(hide,140);
  });
  document.addEventListener('click',e=>{
    if(!e.target.matches('.rule-hint'))return;
    if(current===e.target&&pinned)hide();
    else {show(e.target);pinned=true;}
  });
  document.addEventListener('pointerdown',e=>{
    if(current&&e.target!==current&&!bubble.contains(e.target))hide();
  },true);
  document.addEventListener('keydown',e=>{
    if(current&&e.key==='Escape'){e.preventDefault();e.stopPropagation();hide();}
  },true);
  document.addEventListener('scroll',e=>{if(current&&e.target!==bubble)hide();},true);
  document.addEventListener('close',hide,true);
  window.addEventListener('resize',hide);
  const detail=document.getElementById('detail');
  // Some dialog content, e.g. detailed scouting, arrives asynchronously.
  if(detail)new MutationObserver(()=>{
    if(current&&!current.isConnected)hide();
    prepareHints(detail);
  }).observe(detail,{childList:true,subtree:true});
  new MutationObserver(()=>{
    hide();
    queueMicrotask(()=>document.querySelectorAll('.rule-hint').forEach(label));
  }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.addEventListener('hashchange',hide);
}
