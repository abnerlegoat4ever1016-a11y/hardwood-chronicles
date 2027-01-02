// UI-only Foley. A short contact noise excites a few damped, inharmonic
// modes. Generate each of the three wood taps once per audio context.
const taps = {
  light: [570, 0.034, 0.086],
  page: [438, 0.043, 0.098],
  action: [338, 0.055, 0.116],
};

function makeTap(ctx, kind) {
  const [frequency, length, gain] = taps[kind];
  const clip = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
  const pcm = clip.getChannelData(0);
  let seed = 7231, noise = 0;
  for (let i = 0; i < pcm.length; i++) {
    const t = i / clip.sampleRate;
    const phase = 2 * Math.PI * frequency * t;
    const decay = Math.exp(-6 * t / length);
    // Separate, deterministic noise source. Never consume the game RNG.
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    noise += 0.34 * (seed / 2147483648 - 1 - noise);
    const grain = noise * 1.26 * Math.exp(-t * 665);
    const body = 0.72 * Math.sin(phase) + decay * (0.37 * Math.sin(phase * 2.73)
      + 0.18 * Math.sin(phase * 4.17) + 0.12 * Math.sin(phase * 6.53));
    pcm[i] = gain * Math.min(1, t * 2500) * (body * decay + grain);
  }
  return clip;
}

function setup() {
  const menu = document.querySelector('#soundtrack .soundtrack-menu');
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!menu || !Context || document.getElementById('tactile-toggle')) return;
  const key = 'hardwood.tactile';
  let enabled = true;
  try { enabled = localStorage.getItem(key) !== '0'; } catch {}

  const summary = document.querySelector('#soundtrack summary');
  const row = document.createElement('div');
  row.className = 'soundtrack-volume';
  row.dataset.raw = summary.dataset.raw = '';
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'ghost';
  toggle.id = 'tactile-toggle';
  row.append(toggle);
  menu.querySelector('.soundtrack-volume').after(row);
  function paint() {
    const en = document.documentElement.lang.startsWith('en');
    summary.textContent = en ? 'Audio' : '声音';
    const name = en ? 'Button sounds' : '按钮音效';
    const state = en ? (enabled ? 'On' : 'Off') : (enabled ? '开' : '关');
    toggle.textContent = name + ' · ' + state;
    toggle.setAttribute('aria-label', name);
    toggle.setAttribute('aria-pressed', String(enabled));
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement, {attributeFilter:['lang']});

  let audio, buffers = {}, sequence = 0;
  function release() {
    const ctx = audio;
    audio = null;
    buffers = {};
    if (ctx && ctx.state !== 'closed') void ctx.close().catch(() => {});
  }
  window.addEventListener('pagehide', release);
  document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });

  function tap(kind) {
    try {
      const ctx = audio ??= new Context({latencyHint:'interactive'});
      const ticket = ++sequence;
      function play() {
        if (ctx !== audio || sequence !== ticket || ctx.state !== 'running') return;
        const node = ctx.createBufferSource();
        node.buffer = buffers[kind] ??= makeTap(ctx, kind);
        node.connect(ctx.destination);
        node.onended = () => node.disconnect();
        node.start();
      }
      if (ctx.state === 'running') play();
      else void ctx.resume().then(play).catch(() => { if (ctx === audio) release(); });
    } catch {
      // The operation itself must still succeed on devices with audio disabled.
      release();
    }
  }

  // Capture before handlers change the DOM. Native click covers touch, mouse,
  // keyboard and assistive activation. Ignore internal .click() forwarding.
  document.addEventListener('click', event => {
    if (!event.isTrusted || document.hidden) return;
    const button = event.target.closest?.('button, summary, a[href], [role="button"], [role="tab"], input:is([type="button"],[type="submit"],[type="reset"])');
    if (!button || button.closest(':disabled,[aria-disabled="true"],[inert]')) return;
    const intro = document.querySelector('#prologue:not([hidden])');
    if (intro && (!intro.contains(button) ||
      (button.id==='filmSound' ? !intro.querySelector('video')?.muted : intro.querySelector('video')?.muted))) return;
    if (button === toggle) {
      enabled = !enabled;
      try { localStorage.setItem(key, enabled ? '1' : '0'); } catch {}
      paint();
      if (!enabled) release();
    }
    if (!enabled) return;
    if (button.matches('.btn,[data-guide="next"],input[type="submit"]')) tap('action');
    else if (button.matches('.nav,[data-leaf-tab],[role="tab"],summary')) tap('page');
    else tap('light');
  }, {capture:true,passive:true});
}

setup();
