import { readFileSync } from 'node:fs';
const login = JSON.parse(readFileSync(new URL('splidz-demo-login.json', import.meta.url), 'utf8'));
const API = process.env.SPLIDZ_API ?? 'http://localhost:4000';
const r = await fetch(API + '/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(login) });
const cookie = r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const from = new Date(Date.now() - 400 * 864e5).toISOString().slice(0, 10);
for (const body of [
  { sport: 'run', validFrom: from, lthr: 168, maxHr: 188, thresholdPaceSecPerKm: 280 },
  { sport: 'bike', validFrom: from, lthr: 162, maxHr: 185, ftpWatts: 235 },
]) {
  const res = await fetch(API + '/me/thresholds', { method: 'PUT', headers: { 'content-type': 'application/json', cookie }, body: JSON.stringify(body) });
  console.log(body.sport, res.status, (await res.text()).slice(0, 100));
}
