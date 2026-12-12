// Usage: node shoot.mjs <jobs.json>
// jobs: [{url, out, width, height, wait, js, theme}]
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const jobs = JSON.parse(readFileSync(process.argv[2], 'utf8'));
const port = 9333;
const profile = mkdtempSync(join(process.env.TMPDIR || tmpdir(), 'chrome-shoot-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--no-first-run', '--hide-scrollbars', '--lang=de-DE', 'about:blank',
], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
  try { target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); }
  catch { await sleep(200); }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
});
const send = (method, params = {}) => new Promise((res, rej) => {
  const i = ++id; pending.set(i, (m) => (m.error ? rej(new Error(method + ': ' + m.error.message)) : res(m.result)));
  ws.send(JSON.stringify({ id: i, method, params }));
});

if (process.env.SPLIDZ_LOGIN) {
  const login = JSON.parse(readFileSync(process.env.SPLIDZ_LOGIN, 'utf8'));
  const res = await fetch((process.env.SPLIDZ_API ?? 'http://localhost:4000') + '/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(login) });
  await send('Network.enable');
  for (const c of res.headers.getSetCookie()) {
    const [nv] = c.split(';'); const i = nv.indexOf('=');
    await send('Network.setCookie', { name: nv.slice(0, i), value: nv.slice(i + 1), url: process.env.SPLIDZ_WEB ?? 'http://localhost:3200', httpOnly: true });
  }
  console.log('login', res.status);
}
await send('Page.enable');
await send('Runtime.enable');
for (const j of jobs) {
  await send('Emulation.setDeviceMetricsOverride', { width: j.width ?? 1440, height: j.height ?? 900, deviceScaleFactor: j.scale ?? 2, mobile: false });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: j.theme ?? 'dark' }] });
  await send('Page.navigate', { url: j.url });
  await sleep(j.wait ?? 5000);
  if (j.js) {
    const r = await send('Runtime.evaluate', { expression: j.js, awaitPromise: true, returnByValue: true });
    if (r.result?.value !== undefined) console.log('js:', JSON.stringify(r.result.value));
    await sleep(j.after ?? 2500);
  }
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(j.out, Buffer.from(data, 'base64'));
  console.log('saved', j.out);
}
ws.close(); chrome.kill();
