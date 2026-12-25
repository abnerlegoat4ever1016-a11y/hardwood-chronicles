const engine = new Worker(new URL('./game-worker.js?v=0.9.18.23', import.meta.url), { type: 'module' });
const pending = new Map();
let requestId = 0;
let failed;

engine.onmessage = ({data}) => {
  const callback = pending.get(data.id);
  if (!callback) return;
  pending.delete(data.id);
  callback.resolve(new Response(data.body, { status: data.status }));
};
engine.onerror = () => {
  failed = new Error('游戏引擎未能加载。请刷新网页，或用更新的浏览器重试。');
  for (const callback of pending.values()) callback.reject(failed);
  pending.clear();
};

export function browserRequest(path, body) {
  if (failed) return Promise.reject(failed);
  const id = ++requestId;
  return new Promise((resolve, reject) => {
    pending.set(id, {resolve, reject});
    engine.postMessage({id, path, body});
  });
}

document.addEventListener('click', async event => {
  const link = event.target.closest('a[data-web-csv]');
  if (!link) return;
  event.preventDefault();
  try {
    const response = await browserRequest(link.dataset.webCsv);
    if (!response.ok) throw new Error((await response.json()).error);
    const url = URL.createObjectURL(new Blob([await response.text()], {type:'text/csv'}));
    const download = Object.assign(document.createElement('a'), {href:url,download:'league-games.csv'});
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    window.alert(error.message);
  }
});
