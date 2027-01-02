const pending = new Map();
let requestId = 0;
let engine, failed;

function connect() {
  const next = new Worker(new URL('./game-worker.js?v=0.9.18.87', import.meta.url), { type: 'module' });
  engine = next;
  failed = undefined;
  function disconnect() {
    if (engine !== next) return;
    next.terminate();
    engine = undefined;
    failed = new Error('游戏引擎暂时不可用，请点击刷新重试。');
    for (const callback of pending.values()) callback.reject(failed);
    pending.clear();
  }
  next.onmessage = ({data}) => {
    const callback = pending.get(data.id);
    if (!callback) return;
    if(data.progress64){ callback.onProgress?.(data.progress64); return; }
    pending.delete(data.id);
    callback.resolve(new Response(data.body, { status: data.status }));
    if (data.restart) disconnect();
  };
  next.onerror = disconnect;
  next.onmessageerror = disconnect;
}

export async function browserRequest(path, body, onProgress) {
  // Retry from disk on the next explicit refresh or load. Never replay a
  // mutation after an interrupted write or a concurrent-tab conflict.
  if (failed && path !== 'list' && !path.startsWith('list?')) throw failed;
  if (!engine) connect();
  const id = ++requestId;
  return new Promise((resolve, reject) => {
    pending.set(id, {resolve, reject, onProgress});
    try { engine.postMessage({id, path, body}); }
    catch (error) { pending.delete(id); reject(error); }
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
