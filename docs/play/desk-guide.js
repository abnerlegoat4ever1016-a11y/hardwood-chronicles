const preferenceKey = 'hardwood.guide.manager.v1';
const filmGuideKey = 'hardwood.guide.afterFilm.v1';

const steps = [
  {
    title: ['从管理中心开始', 'Start at the front office'],
    copy: [
      '接下来会带你打开常用页面。你可以在每一步查看界面，也可以随时关闭。以后从顶栏的「游戏引导」重新开始。',
      'This guide opens the pages managers use most. Explore each page or close the guide anytime. Use Game Guide in the top bar to reopen it.',
    ],
  },
  {
    route: 'roster',
    title: ['球队阵容', 'Roster'],
    copy: [
      '在「我的球队」打开「球队阵容」，查看队员的位置、能力和合同。接下来到「战术与轮换」调整谁上场和打多久。',
      'Open My Team › Roster to check positions, ratings and contracts. Game Plan & Rotation is where you set who plays and how long.',
    ],
  },
  {
    route: 'coaching',
    tab: 'rotation',
    title: ['调整首发和分钟', 'Set starters and minutes'],
    copy: [
      '打开「战术与轮换」的轮换页，调整首发、替补和目标分钟。五个位置合计 240 分钟。保存轮换后，改动才会生效。',
      'On the Rotation tab, assign starters, reserves and target minutes. The five positions share 240 minutes. Save the rotation to apply your changes.',
    ],
  },
  {
    route: 'trade',
    tab: 'deals',
    title: ['预览一笔交易', 'Preview a trade'],
    copy: [
      '在「阵容运作」里打开「交易中心」。选对手和双方资产，再点「审阅交易」检查工资和报价。确认提交前可以退出。',
      'Open Front Office › Trade Center. Choose a partner and assets, then select Review trade to check salary and the offer before confirming.',
    ],
  },
  {
    route: 'standings',
    title: ['查看球队战绩', 'Check team records'],
    copy: [
      '在「比赛与排名」打开「联盟排名」，查看球队胜负和分区位置。要推进日历或查单场战报，可去「比赛中心」。',
      'Open Games & Standings › Standings for your team’s wins, losses and position. Use Game Center to play or review individual games.',
    ],
  },
  {
    route: 'stats',
    tab: 'league',
    title: ['查看球员和球队数据', 'Find player and team stats'],
    copy: [
      '在「球员与数据」打开「深度数据」。有比赛后，切换球员和球队标签，按得分、篮板、助攻等指标排序。',
      'Open Players & Stats › League Leaders. After games have been played, switch between player and team stats and sort by a metric.',
    ],
  },
  {
    route: 'history',
    tab: 'honors',
    title: ['查找历季荣誉', 'Find season awards'],
    copy: [
      '在「联盟动态」打开历史档案，进入赛季总览并选择赛季，在「赛季奖项」查看已经公布的荣誉。长期历史排名可在「GOAT 追逐」查看。',
      'Open the history archive under League & News. In the season overview, pick a season and open Awards to see published results. GOAT Chase tracks all-time rankings.',
    ],
  },
];

const labels = {
  guide: ['游戏引导', 'Game Guide'],
  back: ['上一步', 'Back'],
  start: ['开始引导', 'Start Guide'],
  next: ['下一步', 'Next'],
  finish: ['完成', 'Done'],
  skip: ['关闭引导', 'Close Guide'],
  visit: ['打开此页', 'Open Page'],
};

export function setupDeskGuide({ context, isEnglish, navigate, canNavigate }) {
  const toggle = document.getElementById('deskGuideToggle');
  const panel = document.getElementById('deskGuide');
  const title = document.getElementById('deskGuideTitle');
  const read = action => panel.querySelector('[data-guide="' + action + '"]');
  const next = read('next');
  const back = read('back');
  const skip = read('skip');
  const visit = read('visit');
  const progress = document.getElementById('deskGuideProgress');
  const copy = document.getElementById('deskGuideCopy');
  let step = 0;
  let page;
  let live = false;
  let opened = false;
  let offered = false;
  let dismissed = false;
  let highlighted;
  try { dismissed = localStorage.getItem(preferenceKey) === 'dismissed'; } catch {}

  const phrase = pair => pair[isEnglish() ? 1 : 0];
  function decoratePage() {
    highlighted?.removeAttribute('data-guide-highlight');
    highlighted = opened && !live && steps[step].route === page ? document.querySelector('.route-head') : null;
    highlighted?.setAttribute('data-guide-highlight', '');
  }
  function arrival() {
    const now = context?.();
    if (!now) return steps[0];
    const {world:w,brand} = now;
    const atDraft = w.phase === 'draft';
    const first = atDraft && Array.isArray(w.pickOwners)
      ? w.pickOwners.findIndex((id,i) => id === w.club && i >= (w.draft?.length || 0)) + 1 : 0;
    const team=brand.short;
    const beforeDraft = w.draftStage === 'management' || (!w.draftStage && !w.draft?.length);
    const chapter = [w.year+'  /  '+(atDraft?(beforeDraft?'选秀前夜':'选秀进行中'):'球队管理'), w.year+'  /  '+(atDraft?(beforeDraft?'DRAFT EVE':'DRAFT'):'FRONT OFFICE')];
    const title = [team+'，由你掌舵', 'Take charge of the '+brand.name];
    const record=w.teams?.[w.club];
    const prior=record?.priorWins+record?.priorLosses>0;
    const copy = first && prior && beforeDraft
      ? ['上季 '+record.priorWins+' 胜 '+record.priorLosses+' 负。第 '+first+' 顺位，你会补上眼前的短板，还是押注未来？','Last season, '+record.priorWins+'–'+record.priorLosses+'. With pick No. '+first+', fill a gap now or bet on the future?']
      : first
      ? ['第 '+first+' 顺位在你手里。先看阵容找缺口，或进选秀室考察新秀。确认选人之前，故事由你决定。','You hold pick No. '+first+'. Review the roster or scout this class in the draft room. You decide who joins the team.']
      : atDraft
      ? ['你手里已经没有待选的签位了。看看阵容里还缺谁，再决定要不要交易。','You have no picks left in this draft. Check the roster for gaps before deciding whether to trade.']
      : ['谁该首发，谁值得再给一个赛季？先看看阵容，再决定自己排轮换，还是交给教练。','Who starts and who gets another season? Check the roster, then set the rotation yourself or leave it to your coach.'];
    return {chapter,title,copy,canDraft:Boolean(first)};
  }
  function goToDraft() {
    if (live || !canNavigate() || !arrival().canDraft) return;
    close();
    navigate('draft');
  }

  function paint() {
    const current = step === 0 ? arrival() : steps[step];
    toggle.hidden = !page;
    toggle.disabled = live;
    toggle.textContent = phrase(labels.guide);
    toggle.setAttribute('aria-expanded', String(opened && !live));
    panel.hidden = !opened || live;
    panel.toggleAttribute('data-arrival',step===0);
    title.textContent = phrase(current.title);
    copy.textContent = phrase(current.copy);
    progress.textContent = step === 0 ? phrase(current.chapter || labels.guide) : step + ' / ' + (steps.length - 1);
    back.hidden = step === 0;
    back.textContent = phrase(labels.back);
    visit.hidden = step===1&&arrival().canDraft ? false : step === 0 ? !current.canDraft || page === 'draft' : !current.route || current.route === page;
    visit.textContent = phrase(step === 0 || step===1&&arrival().canDraft ? ['进选秀室','Draft room'] : labels.visit);
    skip.textContent = phrase(step === 0 ? ['自己探索','Explore on my own'] : labels.skip);
    next.textContent = phrase(step === 0 ? ['先看阵容','Review roster'] : step === steps.length - 1 ? (arrival().canDraft ? ['进选秀室','Draft room'] : labels.finish) : labels.next);
    decoratePage();
  }
  function close() {
    const returnFocus = panel.contains(document.activeElement);
    opened = false;
    dismissed = true;
    try { localStorage.setItem(preferenceKey, 'dismissed'); } catch {}
    paint();
    if (returnFocus && !toggle.disabled) toggle.focus();
  }
  function open(moveFocus = false) {
    opened = true;
    offered = true;
    step = 0;
    paint();
    if (moveFocus) title.focus();
  }
  function showPage(index) {
    if (live || !canNavigate()) return;
    step = index;
    const target = steps[step];
    if (target.route) navigate(target.route, target.tab);
    paint();
    title.focus();
  }
  toggle.addEventListener('click', () => {
    if (opened) close();
    else if (!live && canNavigate()) open(true);
  });
  back.addEventListener('click', () => showPage(step - 1));
  skip.addEventListener('click', close);
  visit.addEventListener('click', () => step === 0 || step===1&&arrival().canDraft ? goToDraft() : showPage(step));
  next.addEventListener('click', () => {
    if (step === steps.length - 1) { if (arrival().canDraft) goToDraft(); else close(); }
    else showPage(step + 1);
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
    }
  });
  document.getElementById('language').addEventListener('click', paint);

  return {
    afterFilm(newOpening=false) {
      if (!page || live || document.querySelector('dialog[open]')) return;
      try {
        if (!newOpening && localStorage.getItem(filmGuideKey)) return;
        localStorage.setItem(filmGuideKey, '1');
      } catch {}
      if (dismissed && !newOpening) return;
      open(true);
    },
    update(nextPage, playing) {
      page = nextPage;
      live = Boolean(playing);
      if (!offered && !dismissed && !live && !document.querySelector('dialog[open]')) open();
      else paint();
    },
  };
}
