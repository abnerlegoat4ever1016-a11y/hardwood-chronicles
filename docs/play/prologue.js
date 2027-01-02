// Only a fresh launch should open the film. Wait for the desk to check for a
// live game or a pending decision before starting playback.
function setup() {
  const entry = performance.getEntriesByType('navigation')[0];
  if (entry && entry.type !== 'navigate' || location.hash ||
      new URL(location.href).searchParams.has('universe')) return;
  const film = document.getElementById('prologue');
  const video = film.querySelector('video');
  const skip = document.getElementById('filmSkip');
  const sound = document.getElementById('filmSound');
  const language = document.getElementById('filmLanguage');
  const track = film.querySelector('.film-track');
  const shell = document.querySelector('.shell');
  const abort = new AbortController();
  const bind = (target, event, handler) => target.addEventListener(event, handler, {signal: abort.signal});
  let english = /^en\b/i.test(navigator.language), skipped = false, onFinish, timer;
  try {
    english = (localStorage.getItem('hardwood.language')??(english?'en':'zh')) === 'en';
    video.muted = localStorage.getItem('hardwood.prologue.muted') === '1';
  } catch {}
  // Inline autoplay is allowed without a gesture only while muted on many phones.
  if(matchMedia('(pointer: coarse)').matches)video.muted=true;
  video.volume = 0.72;
  function paintSound() {
    sound.setAttribute('aria-pressed', String(!video.muted));
    sound.querySelector('span').textContent = video.muted
      ? (english ? 'Unmute' : '开启声音') : (english ? 'Mute' : '静音');
  }
  function finish() {
    if (abort.signal.aborted) return;
    abort.abort();
    clearTimeout(timer);
    video.pause();
    video.removeAttribute('src');
    video.load();
    film.hidden = true;
    shell.inert = !!document.querySelector('#pavilion78:not([hidden])');
    document.dispatchEvent(new Event('prologueend'));
    onFinish?.();
  }
  function skipFilm() {
    skipped = true;
    finish();
  }
  function resetTimeout() {
    if(film.classList.contains('signoff'))return;
    clearTimeout(timer);
    timer = setTimeout(finish, 9000);
  }
  async function play() {
    try {
      await video.play();
    } catch (error) {
      if (abort.signal.aborted) return;
      if(error.name !== 'NotAllowedError')return finish();
      if(video.muted)return offerPlay();
      // Chromium may allow only silent autoplay before the first interaction.
      video.muted = true;
      paintSound();
      try { await video.play(); } catch(e) { if(e.name==='NotAllowedError')offerPlay();else finish(); }
    }
  }
  const trigger=document.createElement('button');
  trigger.hidden=true;
  trigger.className='play88';
  trigger.type='button';
  film.append(trigger);
  function offerPlay(){
    if(abort.signal.aborted)return;
    clearTimeout(timer);
    trigger.hidden=false;
  }
  bind(trigger,'click',()=>{resetTimeout();void play()});
  function paintLanguage(){
    trigger.textContent=english?'Play intro':'播放片头';
    const title=film.classList.contains('signoff');
    skip.querySelector('span').textContent=title?(english?'Enter':'进入游戏'):(english?'Skip intro':'跳过片头');
    language.textContent=english?'中文':'English';
    film.querySelector('.invitation').classList.toggle('english',english);
    paintSound();
  }
  paintLanguage();
  bind(language,'click',()=>document.getElementById('language').click());
  bind(document,'hardwood-language',()=>{
    english=document.documentElement.lang==='en';
    paintLanguage();
  });
  skip.title = 'Esc';
  paintSound();
  film.hidden = false;
  shell.inert = true;
  film.focus({preventScroll:true});
  bind(skip, 'click', skipFilm);
  bind(sound, 'click', () => {
    video.muted = !video.muted;
    paintSound();
    try { localStorage.setItem('hardwood.prologue.muted', video.muted ? '1' : '0'); } catch {}
    if (video.paused && video.hasAttribute('src')) void play();
  });
  bind(window, 'keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      skipFilm();
    }
  });
  bind(window, 'pagehide', finish);
  bind(window, 'hashchange', finish);
  bind(video, 'ended', () => {
    if(abort.signal.aborted || film.classList.contains('signoff'))return;
    clearTimeout(timer);
    const invitation = film.querySelector('.invitation');
    invitation.hidden=false;
    invitation.classList.toggle('english',english);
    film.classList.add('signoff');
    if(document.activeElement===sound)skip.focus({preventScroll:true});
    sound.hidden=true;
    skip.querySelector('span').textContent=english?'Enter':'进入游戏';
    const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    timer=setTimeout(() => {
      if(still)return finish();
      film.classList.add('revealing');
      timer=setTimeout(finish,410);
    },still ? 1550 : 1930);
  });
  bind(film, 'keydown', event => {
    if(film.classList.contains('signoff') && event.target===film && (event.key==='Enter'||event.key===' ')){
      event.preventDefault();
      skipFilm();
    }
  });

  bind(video, 'error', finish);
  bind(video, 'playing', () => {
    trigger.hidden=true;
    film.classList.add('playing');
    resetTimeout();
  });
  bind(video, 'timeupdate', () => {
    resetTimeout();
    if (video.duration > 0) track.style.transform = 'scaleX(' + video.currentTime / video.duration + ')';
  });
  return {
    start(done) {
      if (skipped||abort.signal.aborted) return done?.();
      onFinish = done;
      video.src = './film88.mp4';
      resetTimeout();
      void play();
    },
    bypass: finish,
  };
}
export const prologue = setup();
