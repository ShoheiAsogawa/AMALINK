// 使い方: npm run build → npm start（ポート4000）→ 別の端末で node scripts/check-about-overflow.mjs
// 本番確認: BASE_URL=https://amalink.co.jp node scripts/check-about-overflow.mjs
// Linux では CHROME_PATH=/usr/bin/google-chrome を指定します。Node 24 と Google Chrome が必要です。
import { spawn } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const chrome = process.env.CHROME_PATH ?? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 9300 + Math.floor(Math.random() * 1000);
const profile = await mkdtemp(join(tmpdir(), 'about-overflow-'));
const proc = spawn(chrome, ['--headless=new', `--remote-debugging-port=${port}`, '--remote-allow-origins=*', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let ws;
let passed = true;
try {
  let page;
  for (let i = 0; i < 50; i++) {
    try { page = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(); break; } catch { await delay(200); }
  }
  if (!page) throw new Error('Chrome DevTools に接続できません');
  ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let id = 0;
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const n = ++id;
    const handler = e => { const d = JSON.parse(e.data); if (d.id !== n) return; ws.removeEventListener('message', handler); d.error ? reject(new Error(d.error.message)) : resolve(d.result); };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id: n, method, params }));
  });
  const url = `${(process.env.BASE_URL ?? 'http://localhost:4000').replace(/\/$/, '')}/about`;
  await call('Network.enable');
  for (const width of [360, 390, 430]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height: 844, deviceScaleFactor: 1, mobile: true });
    await call('Emulation.setTouchEmulationEnabled', { enabled: true });
    await call('Network.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
    await call('Page.navigate', { url });
    const ready = await call('Runtime.evaluate', { expression: `new Promise(resolve=>{const end=Date.now()+10000;const check=()=>{if(document.readyState==='complete'&&document.fonts.status==='loaded')resolve(true);else if(Date.now()>=end)resolve(false);else setTimeout(check,100)};check()})`, awaitPromise: true, returnByValue: true });
    if (!ready.result.value) console.warn(`幅=${width}: 読み込み待ちが10秒でタイムアウトしました`);
    const { result } = await call('Runtime.evaluate', { expression: `({scrollWidth:document.documentElement.scrollWidth, rect:(()=>{const r=document.querySelector('.amalink-hamburger')?.getBoundingClientRect();return r?{left:r.left,right:r.right}:null})()})`, returnByValue: true });
    const { scrollWidth, rect } = result.value;
    console.log(`幅=${width} scrollWidth=${scrollWidth} menu.left=${rect?.left} menu.right=${rect?.right}`);
    if (scrollWidth > width || !rect || rect.left < 0 || rect.right > width) passed = false;
  }
} catch (error) {
  console.error(error.message);
  passed = false;
} finally {
  ws?.close();
  if (proc.exitCode === null && proc.signalCode === null) {
    proc.kill();
    await Promise.race([new Promise(resolve => proc.once('exit', resolve)), delay(5000)]);
  }
  try {
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch {
    console.warn(`警告: Chrome プロファイルを削除できませんでした: ${profile}`);
  }
}
console.log(`結果: ${passed ? '合格' : '不合格'}`);
process.exitCode = passed ? 0 : 1;
