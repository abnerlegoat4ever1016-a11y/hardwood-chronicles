const bundledTracks = [
  ['开球时刻', 'Tip-Off', 'tip-off.mp3'],
  ['深夜经理室', 'After Hours', 'after-hours.mp3'],
  ['全场快攻', 'Full Court', 'full-court.mp3'],
].map(([title, english, file]) => ({title, english, url: new URL('./soundtrack/' + file, import.meta.url).href}));

const $ = id => document.getElementById(id);
const audio = $('music-audio');
const toggle = $('music-toggle');
const volume = $('music-volume');
const status = $('music-status');
const files = $('music-files');
const clear = $('music-clear');
const preferenceKey = 'hardwood.music';
let preferences = {};
try { preferences = JSON.parse(localStorage.getItem(preferenceKey) ?? '{}') ?? {}; } catch {}
let wantsPlayback = preferences.play === true;
let personalFiles = [];
let personalTracks = [];
let playlist = bundledTracks;
let index = 0;
let failedTracks = new Set();
let pendingSave = Promise.resolve();

function render() {
  const track = playlist[index];
  $('music-track').textContent = document.documentElement.lang === 'en' ? track.english : track.title;
  toggle.textContent = wantsPlayback ? '暂停配乐' : '播放配乐';
  clear.hidden = !personalFiles.length;
}

function savePreference() {
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({play:wantsPlayback, volume:Number(volume.value)}));
  } catch {}
}

function setVolume() {
  audio.volume = Number(volume.value) / 100;
  audio.muted = Number(volume.value) === 0;
}

async function play() {
  if (!wantsPlayback || document.querySelector('#prologue:not([hidden])')) return;
  const source = audio.src;
  try {
    await audio.play();
  } catch (error) {
    if (audio.src !== source || !wantsPlayback) return;
    if (error.name === 'NotAllowedError') {
      wantsPlayback = false;
      status.textContent = '浏览器暂停了配乐。请点播放。';
      render();
    } else if (error.name === 'NotSupportedError') {
      skipUnavailableTrack();
    }
  }
}
document.addEventListener('prologueend', () => {
  if (audio.src && wantsPlayback) void play();
}, {once:true});

function skipUnavailableTrack() {
  if (!wantsPlayback) return;
  failedTracks.add(playlist[index].url);
  const next = playlist.findIndex((_, offset) => !failedTracks.has(playlist[(index + offset + 1) % playlist.length].url));
  if (next >= 0) {
    status.textContent = '已跳过无法播放的曲目。';
    select(index + next + 1);
  } else {
    wantsPlayback = false;
    status.textContent = '当前没有可播放的音频。';
    render();
  }
}

function select(position) {
  index = (position + playlist.length) % playlist.length;
  audio.src = playlist[index].url;
  render();
  if (wantsPlayback) void play();
}

function openLibrary() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('hardwood-soundtrack', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('library');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function localPlaylist(value) {
  const database = await openLibrary();
  try {
    return await new Promise((resolve, reject) => {
      const tx = database.transaction('library', value === undefined ? 'readonly' : 'readwrite');
      const store = tx.objectStore('library');
      const request = value === undefined ? store.get('tracks') : store.put(value, 'tracks');
      tx.oncomplete = () => resolve(request.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    database.close();
  }
}

function savePersonalTracks(tracks) {
  const save = pendingSave.then(async () => {
    const library = await Promise.all(tracks.map(async ({name, blob}) => ({
      name, type: blob.type, bytes: await blob.arrayBuffer(),
    })));
    await localPlaylist(library);
  });
  pendingSave = save.catch(() => {});
  return save;
}

function usePersonalTracks(chosen, startFirst = false) {
  const active = playlist[index].url;
  for (const track of personalTracks) URL.revokeObjectURL(track.url);
  personalFiles = chosen;
  personalTracks = chosen.map(({name, blob}) => {
    const title = name.replace(/\.[^.]+$/, '');
    return {title, english:title, url:URL.createObjectURL(blob)};
  });
  playlist = [...personalTracks, ...bundledTracks];
  failedTracks.clear();
  const current = startFirst ? 0 : Math.max(playlist.findIndex(track=>track.url===active), 0);
  select(current);
}

toggle.addEventListener('click', () => {
  wantsPlayback = !wantsPlayback;
  failedTracks.clear();
  status.textContent = '自选曲目仅保存在本机。';
  savePreference();
  if (wantsPlayback) void play();
  else audio.pause();
  render();
});
$('music-next').addEventListener('click', () => {
  failedTracks.clear();
  select(index + 1);
});
volume.addEventListener('input', () => {
  setVolume();
  savePreference();
});
audio.addEventListener('ended', () => {
  if (wantsPlayback) select(index + 1);
});
audio.addEventListener('playing', () => failedTracks.clear());
audio.addEventListener('error', () => {
  if (audio.error) skipUnavailableTrack();
});
$('music-import').addEventListener('click', () => files.click());
files.addEventListener('change', async () => {
  const picked = [...files.files].map(file => ({name: file.name, blob: file.slice(0, file.size, file.type)}));
  files.value = '';
  if (!picked.length) return;
  usePersonalTracks([...personalFiles, ...picked], true);
  status.textContent = '自选曲目仅保存在本机。';
  try {
    await savePersonalTracks(personalFiles);
  }
  catch { status.textContent = '歌曲已加入本次歌单，但无法保存到下次。'; }
});
clear.addEventListener('click', async () => {
  usePersonalTracks([]);
  try {
    await savePersonalTracks([]);
    status.textContent = '自选曲目仅保存在本机。';
  } catch {
    status.textContent = '自选歌单清空失败。';
  }
});
new MutationObserver(render).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});

volume.value = Number.isFinite(preferences.volume) ? preferences.volume : 25;
setVolume();
try {
  const library = await localPlaylist();
  if (library?.length) usePersonalTracks(library.map(({name, type, bytes}) => ({name, blob: new Blob([bytes], {type})})), true);
  else select(0);
} catch {
  select(0);
}
$('soundtrack').hidden = false;
