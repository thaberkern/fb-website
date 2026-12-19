// Ergänzt das Demo-Konto um Jahresziele und Körperwerte, damit die Übersicht von Splidz nicht leer ist.
import { readFileSync } from 'node:fs';
const login = JSON.parse(readFileSync(new URL('splidz-demo-login.json', import.meta.url), 'utf8'));
const API = process.env.SPLIDZ_API ?? 'http://localhost:4000';
const r = await fetch(API + '/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(login) });
const cookie = r.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');
const post = async (path, body) => {
  const res = await fetch(API + path, { method: 'POST', headers: { 'content-type': 'application/json', cookie }, body: JSON.stringify(body) });
  return res.status;
};
const year = new Date().getFullYear();
console.log('goal run', await post('/goals', { year, sport: 'run', metric: 'distance', target: 1_600_000 }));
console.log('goal bike', await post('/goals', { year, sport: 'bike', metric: 'distance', target: 2_800_000 }));
// Körperwerte: alle 3 Tage über 120 Tage, leicht fallend
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
let n = 0;
for (let d = 120; d >= 0; d -= 3) {
  const t = new Date(Date.now() - d * 864e5); t.setHours(7, 10, 0, 0);
  const weightKg = Math.round((72.8 - (120 - d) * 0.018 + (rnd() - 0.5) * 0.6) * 10) / 10;
  const bodyFatPct = Math.round((17.2 - (120 - d) * 0.012 + (rnd() - 0.5) * 0.4) * 10) / 10;
  if ((await post('/body', { measuredAt: t.toISOString(), weightKg, bodyFatPct })) === 201) n++;
}
console.log('body', n);
