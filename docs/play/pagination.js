// One viewport for the main desk. A page turn changes only what is shown,
// never the controls in a coach's form or the selection in a table.
export function packPages(height, total, blocks, rows, breaks=[]) {
  const pages=[];
  if(!(height>0))return pages;
  let from=0;
  do {
    const continued=rows.get(from);
    const header=continued?.height??0;
    const end=Math.min(total,from+Math.max(1,height-header),breaks.find(x=>x>from)??Infinity);
    let to=end;
    if(end<total){
      // Find the nearest break before a row or a group of controls. For
      // over-height elements, contiguous slices still expose the whole item.
      // Walk back so an earlier item in the neighbouring column can
      // also move the break. Ignore containers taller than a page.
      for(let k=blocks.length-1;k>=0;k--){
        const b=blocks[k];
        if(b.top<=from)break;
        if(b.top>=to||b.bottom<=to||b.bottom-b.top>height-header)continue;
        if(b.top-from<height*.18&&!b.atomic)continue;
        to=b.top;
      }
    }
    pages.push({from,to,continued});
    from=to;
  }while(from<total);
  return pages;
}

export function createPager(main,english) {
  const t=(zh,en)=>english()?en:zh;
  const find=key=>main.querySelector(key);
  const memo=new Map();
  // Each column can span a page boundary independently. Round just the exposed
  // portion of a continuing card without changing the measured row heights.
  const panelBounds=[];
  function roundEdges(start,end){
    for(const {el,top,bottom} of panelBounds){
      const a=Math.max(0,start-top),b=Math.max(0,bottom-end);
      if(bottom>start&&top<end&&(a||b))el.style.clipPath='inset('+a+'px 0 '+b+'px 0 round var(--corner39))';
      else el.style.removeProperty('clip-path');
    }
  }
  let key='', section='', record, area, clip, paper, strip, pages=[], rowPage, frame, lastTop=0;
  const book=key=>memo.get(key)??{at:0,tab:''};
  const act=(id,label,disabled=false)=>'<button type="button" class="alt" data-turn="'+id+'"'+(disabled?' disabled':'')+'>'+label+'</button>';
  const number=(n)=>Math.max(0,Math.min(n,pages.length-1));
  const localScroll='[data-local39],[data-scroll39],.pd-sheet,.duel-picker,.unit39,.pd-years';
  function wideTables(){
    const box=clip.getBoundingClientRect();
    return [...paper.querySelectorAll('.tablewrap,.table-wrap')].filter(el=>{
      if(el.closest(localScroll)||!el.clientWidth||el.scrollWidth<=el.clientWidth+1||el.closest('details:not([open])>:not(summary),[hidden]'))return false;
      const r=el.getBoundingClientRect();
      return r.top<box.bottom&&r.bottom>box.top;
    });
  }
  // Keep player names pinned and land on whole column boundaries. A
  // small trailing space lets the final group start at a readable heading.
  function alignLeaders(grid,nameColumn=1){
    const table=grid.querySelector('table'),head=table?.tHead?.rows[0];
    if(!head)return;
    const rect=table.getBoundingClientRect(), width=grid.clientWidth;
    if(head.cells.length<=nameColumn+1)return;
    const name=head.cells[nameColumn].getBoundingClientRect().width;
    const left=[...head.cells].slice(nameColumn+1).map(c=>Math.round(c.getBoundingClientRect().left-rect.left-name));
    const end=left.find(px=>px>=Math.ceil(rect.width-width))??Math.ceil(rect.width-width);
    grid.style.setProperty('--column-end',rect.width>width?Math.max(0,end+width-1)+'px':'0px');
    const stops=[0];
    const step=Math.max(75,width-name-85);
    while(stops.at(-1)<end&&rect.width>width){
      const x=stops.at(-1);
      const next=left.filter(px=>px>x&&px<=x+step).at(-1)??left.find(px=>px>x)??end;
      stops.push(Math.min(end,next));
    }
    grid.columnStops=stops;
    if(nameColumn===0){
      // Clip only the trailing partial column. The next stop starts on a complete stat.
      const ends=[...head.cells].slice(1).map(c=>c.getBoundingClientRect().right-rect.left);
      const cleanEdge=()=>{
        const last=ends.filter(x=>x<=width+grid.scrollLeft+.9).at(-1);
        const crop=last&&last<ends.at(-1)?width+grid.scrollLeft-last:0;
        grid.style.clipPath=crop>1&&crop<width-name?'inset(0 '+Math.floor(crop)+'px 0 0)':'';
      };
      grid.onscroll=cleanEdge;
      cleanEdge();
    }
    if(grid.scrollLeft>0)grid.scrollLeft=stops.reduce((a,b)=>Math.abs(a-grid.scrollLeft)<Math.abs(b-grid.scrollLeft)?a:b);
  }
  function show(n){
    const i=number(n), spread=pages[i];
    if(!spread)return;
    const {from,to,continued}=spread;
    let range='';
    record.at=i;
    if(rowPage){
      const {tbody,size}=rowPage, start=i*size;
      range=(start+1)+'–'+Math.min(rowPage.total,start+size)+' / '+rowPage.total;
      if(tbody.dataset.rows!==start+'/'+size){
        tbody.innerHTML=rowPage.rows(start,size).join('');
        tbody.dataset.rows=start+'/'+size;
      }
      alignLeaders(tbody.closest('.league-ranking'));
    }else{
      const head=paper.querySelector('.repeat-head');
      if(head){head.classList.remove('repeat-head');head.style.removeProperty('transform');}
      if(continued){
        continued.el.classList.add('repeat-head');
        continued.el.style.transform='translateY('+(from-continued.height-continued.top)+'px)';
      }
    }
    const inset=continued?.height??0;
    lastTop=from-inset;
    clip.style.height=(rowPage?area.clientHeight:Math.min(area.clientHeight,to-from+inset))+'px';
    paper.style.top=-lastTop+'px';
    roundEdges(lastTop,to);
    const hasColumns=wideTables().length>0;
    // A ResizeObserver pass can run while the next button is down or the
    // page picker is open. Keep the existing controls when nothing changed.
    const layout=[i,pages.length,hasColumns,english()].join('/');
    if(strip.firstChild&&strip.dataset.layout===layout){
      const label=strip.querySelector('.leaf-range');
      if(label.textContent!==range)label.textContent=range;
      return;
    }
    strip.dataset.layout=layout;
    const focused=strip.contains(document.activeElement)?document.activeElement.dataset.turn:'';
    strip.innerHTML='<span class="leaf-range">'+range+'</span>'+
      act('first','«',i===0)+act('prev',t('上一页','Previous'),i===0)+
      '<select aria-label="'+t('跳转页码','Go to page')+'" data-turn="page">'+
        pages.map((p,k)=>'<option value="'+k+'"'+(i===k?' selected':'')+'>'+(k+1)+' / '+pages.length+'</option>').join('')+'</select>'+
      act('next',t('下一页','Next'),i===pages.length-1)+act('last','»',i===pages.length-1);
    if(hasColumns){
      strip.insertAdjacentHTML('beforeend','<span class="leaf-columns">'+act('left','←')+'<span>'+t('列','Columns')+'</span>'+act('right','→')+'</span>');
      strip.querySelector('[data-turn=left]').ariaLabel=t('显示左侧列','Show columns to the left');
      strip.querySelector('[data-turn=right]').ariaLabel=t('显示右侧列','Show columns to the right');
    }
    strip.querySelector('[data-turn=first]').ariaLabel=t('首页','First page');
    strip.querySelector('[data-turn=last]').ariaLabel=t('末页','Last page');
    if(focused)strip.querySelector('[data-turn="'+focused+'"]')?.focus({preventScroll:true});
  }
  const bounds=(node,y)=>{
    const r=node.getBoundingClientRect();
    return {top:Math.round(r.top-y),bottom:Math.round(r.bottom-y)};
  };
  function measure(){
    if(section==='goat45'||section==='forecast'||section==='legacy'||!area?.isConnected||!area.clientHeight)return;
    for(const {el} of panelBounds)el.style.removeProperty('clip-path');
    panelBounds.length=0;
    const adaptive=!['legacy','playoffs'].includes(section);
    const old=paper.querySelector('.repeat-head');
    if(old){old.classList.remove('repeat-head');old.style.removeProperty('transform');}
    // Try a full-height page first. Show a footer only if there is content to turn.
    if(adaptive)strip.classList.add('single-sheet');
    function sizePaper(){
      const h=area.clientHeight;
      paper.style.setProperty('--desk-room',Math.max(0,h-8)+'px');
      return h;
    }
    const hidden=el=>el.closest('details:not([open])>:not(summary),[hidden],'+localScroll);
    let H=sizePaper();
    rowPage=null;
    if(adaptive&&section!=='stats'&&!record.leaders?.total&&paper.getBoundingClientRect().height<=H+.5&&
      ![...paper.querySelectorAll('.tablewrap,.table-wrap')].some(e=>!hidden(e)&&e.clientWidth&&e.scrollWidth>e.clientWidth+1)){
      // Fixed desks already fit. Do not measure every cell or re-create an unused pager.
      pages=[{from:0,to:H}];record.at=0;lastTop=0;
      paper.style.top='0px';clip.style.height=H+'px';strip.replaceChildren();return;
    }
    if(adaptive){
      const long=paper.getBoundingClientRect().height>H+0.5;
      if(long||paper.querySelector('.league-ranking')?.clientWidth||[...paper.querySelectorAll('.tablewrap,.table-wrap')].some(e=>!hidden(e)&&e.clientWidth&&e.scrollWidth>e.clientWidth+1)){
        strip.classList.remove('single-sheet');H=sizePaper();
      }
    }
    const y=paper.getBoundingClientRect().top;
    if(section==='stats'&&record.tab==='club'){
      const teamGrid=paper.querySelector('[data-plan="club"] .card > :is(.tablewrap,.table-wrap)');
      if(teamGrid)alignLeaders(teamGrid,0);
    }
    const grid=paper.querySelector('.league-ranking');
    rowPage=null;
    if((section==='ratings'||section==='stats'&&record.tab==='league')&&grid&&record.leaders?.total){
      const tbody=grid.querySelector('tbody');
      const h=tbody.rows[0]?.getBoundingClientRect().height;
      // Player names can make the horizontal scrollbar appear on one page
      // but not the next. Budget for the platform's actual scrollbar on
      // every page, including those with short names, to keep ranks contiguous.
      const overflow=grid.style.overflowX;
      grid.style.overflowX='scroll';
      const gutter=grid.offsetHeight-grid.clientHeight;
      grid.style.overflowX=overflow;
      const room=H-(tbody.getBoundingClientRect().top-y)-gutter-22;
      if(h>0&&room>=h){
        const size=Math.max(1,Math.floor(room/h));
        rowPage={...record.leaders,tbody,size};
        pages=Array.from({length:Math.ceil(rowPage.total/size)},()=>({from:0,to:H}));
        // Keep the selected page when the available height or a row changes.
        // Deriving it from the old first rank could send page two back to one.
        show(record.at);return;
      }
      // A very short window or expanded custom column controls can fill a
      // whole page. Let the ordinary section pager handle all remaining rows.
      if(tbody.dataset.rows!=='full'){
        tbody.innerHTML=record.leaders.rows(0,record.leaders.total).join('');
        tbody.dataset.rows='full';
      }
    }
    const rows=new Map(),blocks=[],breaks=[];
    if(adaptive)for(const el of paper.querySelectorAll('[data-chunk38]')){
      if(el.offsetHeight&&!hidden(el)){
        const top=bounds(el,y).top;
        if(top>20)breaks.push(top);
      }
    }
    for(const table of paper.querySelectorAll('table')){
      if(hidden(table)||!table.offsetHeight||!table.tBodies.length)continue;
      const header=table.tHead, rect=header?bounds(header,y):{top:0,bottom:0};
      const h=rect.bottom-rect.top;
      const data=[...table.tBodies[0].rows].filter(r=>r.offsetHeight);
      data.forEach((row,i)=>{
        const b=bounds(row,y);
        b.atomic=b.row=true;
        if(i>0&&h>0&&h<H*.45)rows.set(b.top,{el:header,height:h,top:rect.top});
        if(!i&&h>0&&b.bottom-rect.top<=H)b.top=rect.top;
        blocks.push(b);
      });
    }
    for(const el of paper.querySelectorAll('.panelhead,.page-head,h1,h2,h3,h4,summary,.controls,.metrics,.listrow,.camp-card,.gym-grid>section,.directory-heading,.log-row,.player-result,.duel-row,.inj-group>summary,.score,.note,.season-grid,.playbook,.hero,.sub,button,label,p,img,svg,textarea,input,select,.news-story,.log-tabs,.card,.whole38,[data-whole38],.po-line38')){
      if(hidden(el)||!el.offsetHeight||el.closest('table'))continue;
      const b=bounds(el,y);
      b.atomic=el.matches('button,input,select,textarea,summary,h1,h2,h3,h4,p');
      if(el.matches('.card')){
        panelBounds.push({el,top:b.top,bottom:b.bottom});
        if(b.bottom-b.top>H*(adaptive?1:.75))continue;
      }
      if(adaptive&&el.matches('.card,.news-story,.whole38,[data-whole38],.camp-card,.season-grid,.log-row,.listrow'))b.atomic=true;
      if(adaptive&&el.matches('h2,h3,h4,.panelhead')&&el.nextElementSibling){
        const next=el.nextElementSibling;
        const first=next.querySelector('tbody tr,button,p')??next;
        if(first.offsetHeight)b.bottom=Math.max(b.bottom,Math.min(bounds(first,y).bottom,b.bottom+82));
      }
      if(b.bottom-b.top<=H)blocks.push(b);
    }
    blocks.sort((a,b)=>a.top-b.top||b.bottom-a.bottom);
    const total=Math.ceil(paper.getBoundingClientRect().height);
    // A nested panel close to the page height can pull a break back to
    // the outer margin. Drop that grouping, keeping controls and rows intact.
    const plan=items=>packPages(H,total,items,rows,breaks.sort((a,b)=>a-b));
    pages=plan(blocks);
    if(adaptive&&pages.slice(0,-1).some(p=>p.to-p.from<Math.min(82,H*.15))){
      pages=plan(blocks.filter(b=>b.bottom-b.top<=H*.7||b.row));
      if(pages.slice(0,-1).some(p=>p.to-p.from<Math.min(60,H*.12))){
        pages=plan(blocks.filter(b=>b.row||b.atomic&&b.bottom-b.top<=H*.32));
      }
    }
    // Do not dedicate a last page to a panel's border or bottom padding.
    const last=pages.at(-1);
    if(pages.length>1&&total-last.from<=(adaptive?36:20)&&!blocks.some(b=>b.bottom>last.from)){
      pages.pop();
    }
    if(adaptive&&pages.length===1&&!wideTables().length){
      strip.classList.add('single-sheet');sizePaper();
      pages[0].to=Math.min(area.clientHeight,Math.ceil(paper.getBoundingClientRect().height));
    }
    show(record.at);
  }
  function schedule(){
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(measure);
  }
  const observer=new ResizeObserver(schedule);
  function select(tab){
    record.tab=tab;
    for(const button of main.querySelectorAll('[data-leaf-tab]'))button.setAttribute('aria-pressed',String(tab===button.dataset.leafTab));
    for(const pane of paper.querySelectorAll('[data-plan]'))pane.hidden=pane.dataset.plan!==tab;
    const card=find('#coachForm')?.closest('.card');
    if(card)card.hidden=tab==='minutes';
    schedule();
  }
  function reset(){if(record)record.at=0;}
  function mount(id,name,leaders,backLabel){
    observer.disconnect();cancelAnimationFrame(frame);
    if(!key.startsWith(id+'/'))memo.clear();
    key=id+'/'+name;section=name;
    record=book(key);memo.set(key,record);record.leaders=leaders;
    const heading=find('.route-head');
    area=document.createElement('div');area.className='leaf-area';
    clip=document.createElement('div');clip.className='leaf-clip';
    paper=document.createElement('div');paper.className='leaf-paper';
    for(const node of [...main.childNodes])if(node!==heading)paper.append(node);
    clip.append(paper);area.append(clip);
    strip=document.createElement('div');strip.className='leaf-controls';strip.dataset.raw='';
    const toolbar=document.createElement('div');toolbar.className='leaf-tools';toolbar.dataset.raw='';
    if(backLabel){
      const back=document.createElement('button');
      back.className='alt trail';back.type='button';back.dataset.action='backFromPlayer';back.textContent='‹  '+backLabel;
      const x=document.createElement('button');
      x.type='button';x.dataset.action='backFromPlayer';x.ariaLabel=backLabel;x.className='alt trail-close';x.textContent='×';
      toolbar.append(back,x);
    }
    const tabs=name==='stats'?[['league','球员','Players'],['club','球队','Teams']]:
      name==='coaching'?[['overview','进攻与战术','Game plan'],['rotation','轮换','Rotation'],['match','防守对位','Matchups'],['defense','防守与收官','Defense & closing'],['minutes','分钟复盘','Minutes review']]:[];
    for(const pane of paper.querySelectorAll('[data-plan][data-tab-zh]')){
      const {plan,tabZh,tabEn}=pane.dataset;
      if(!tabs.some(([key])=>key===plan))tabs.push([plan,tabZh,tabEn||tabZh]);
    }
    const available=tabs.filter(([id])=>paper.querySelector('[data-plan="'+id+'"]'));
    for(const [id,cn,en] of available){
      const tab=document.createElement('button');
      tab.type='button';tab.dataset.leafTab=id;tab.textContent=t(cn,en);
      toolbar.append(tab);
    }
    main.dataset.route=name;
    if(toolbar.childElementCount)(heading??main).append(toolbar);
    main.append(area,strip);
    if(name==='goat45'||name==='forecast'||name==='legacy'){strip.hidden=true;pages=[];record=null;rowPage=null;return;}
    if(available.length){
      const active=available.find(([id])=>record.tab===id);
      if(!active)reset();
      select((active??available[0])[0]);
    }
    observer.observe(area);observer.observe(paper);
    schedule();
  }
  main.addEventListener('click',e=>{
    const tab=e.target.closest('[data-leaf-tab]');
    if(tab){reset();select(tab.dataset.leafTab);return;}
    const nav=e.target.closest('button[data-turn]');
    if(!nav)return;
    if(['left','right'].includes(nav.dataset.turn)){
      const right=nav.dataset.turn==='right';
      for(const el of wideTables()){
        if(el.columnStops?.length>1){
          const pos=el.scrollLeft;
          el.scrollLeft=right?el.columnStops.find(x=>x>pos+1)??el.columnStops.at(-1):
            el.columnStops.filter(x=>x<pos-1).at(-1)??0;
        }else el.scrollLeft+=(right?1:-1)*Math.max(80,el.clientWidth-185);
      }
      return;
    }
    const n=record.at;
    show(({first:0,prev:n-1,next:n+1,last:pages.length-1})[nav.dataset.turn]);
  });
  main.addEventListener('change',e=>{
    if(e.target.matches('select[data-turn]'))show(Number(e.target.value));
  });
  main.addEventListener('focusin',e=>{
    if(!paper?.contains(e.target)||rowPage||pages.length<=1||e.target.closest(localScroll))return;
    const pos=bounds(e.target,paper.getBoundingClientRect().top);
    const p=pages[record.at];
    if(!p||pos.top>=p.from&&pos.bottom<=p.to)return;
    const index=pages.findIndex(p=>pos.top>=p.from&&pos.top<p.to);
    if(index!==-1)show(index);
  });
  document.addEventListener('keydown',e=>{
    if(!['PageDown','PageUp'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,dialog,'+localScroll)||document.querySelector('dialog[open]')||!record)return;
    e.preventDefault();show(record.at+(e.key==='PageDown'?1:-1));
  });
  function reveal(el){
    if(!paper?.contains(el))return;
    measure();
    const y=bounds(el,paper.getBoundingClientRect().top).top;
    const index=pages.findIndex(p=>p.from<=y&&p.to>y);
    if(index!==-1)show(index);
    el.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  }
  return {mount,reset,schedule,reveal,
    target(name,tab){const k=key.slice(0,key.lastIndexOf('/')+1)+name;memo.set(k,{at:0,tab});},
    start(name){memo.delete(key.slice(0,key.lastIndexOf('/')+1)+name);},openTab(tab){reset();record.tab=tab;},resetAll(){memo.clear();}};
}
