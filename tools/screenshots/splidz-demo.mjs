// Erzeugt ein Demo-Konto und ~8 Wochen erfundene Trainingseinheiten (TCX) für Splidz auf localhost.
// Zugangsdaten werden nur in splidz-demo-login.json (nicht versioniert) abgelegt.
import { writeFileSync, existsSync, readFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';

const API = process.env.SPLIDZ_API ?? 'http://localhost:4000';
const dir = new URL('.', import.meta.url).pathname;
const loginFile = dir + 'splidz-demo-login.json';
const login = existsSync(loginFile)
  ? JSON.parse(readFileSync(loginFile, 'utf8'))
  : { email: 'demo@splidz.test', password: randomBytes(12).toString('base64url') + 'A1!' };
writeFileSync(loginFile, JSON.stringify(login));

let cookie = '';
async function call(method, path, body, isForm = false) {
  const res = await fetch(API + path, {
    method,
    headers: { ...(cookie ? { cookie } : {}), ...(body && !isForm ? { 'content-type': 'application/json' } : {}) },
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const set = res.headers.getSetCookie?.() ?? [];
  if (set.length) cookie = set.map((c) => c.split(';')[0]).join('; ');
  const text = await res.text();
  return { status: res.status, body: text };
}

let r = await call('POST', '/auth/register', { email: login.email, password: login.password, displayName: 'Alex Demo', locale: 'de' });
if (r.status >= 400) r = await call('POST', '/auth/login', { email: login.email, password: login.password });
console.log('auth', r.status, r.body.slice(0, 120));
if (r.status >= 400) process.exit(1);

// --- Zufall, reproduzierbar
let seed = 42;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Rundkurs im Park (Beispielkoordinaten, Berlin-Tiergarten)
const C = { lat: 52.5145, lon: 13.3501 };
function routePoint(t, loopMeters, variant) {
  const a = (2 * Math.PI * t) / loopMeters;
  const rx = 900 + variant * 120, ry = 520 + variant * 60;
  const dx = rx * Math.cos(a) + 60 * Math.sin(3 * a), dy = ry * Math.sin(a) + 40 * Math.cos(2 * a);
  return { lat: C.lat + dy / 111320, lon: C.lon + dx / (111320 * Math.cos((C.lat * Math.PI) / 180)) };
}

function tcx({ sport, start, segments, variant }) {
  // segments: [{sec, speed (m/s), hr, cad, watts?}]
  const pts = [];
  let dist = 0, t = 0;
  const loop = 2 * Math.PI * Math.sqrt(((900 + variant * 120) ** 2 + (520 + variant * 60) ** 2) / 2);
  for (const s of segments) {
    for (let i = 0; i < s.sec; i += 2) {
      const v = s.speed * (0.96 + rnd() * 0.08);
      dist += v * 2; t += 2;
      const hrTarget = s.hr + Math.sin(t / 90) * 3;
      const p = routePoint(dist % loop, loop, variant);
      const alt = 38 + 6 * Math.sin((dist / loop) * 2 * Math.PI * 2);
      pts.push({ time: new Date(start.getTime() + t * 1000).toISOString(), ...p, alt, dist, hr: Math.round(hrTarget + (rnd() - 0.5) * 4), cad: Math.round(s.cad + (rnd() - 0.5) * 4), watts: s.watts ? Math.round(s.watts * (0.9 + rnd() * 0.2)) : null });
    }
  }
  const tp = pts.map((p) => `<Trackpoint><Time>${p.time}</Time><Position><LatitudeDegrees>${p.lat.toFixed(6)}</LatitudeDegrees><LongitudeDegrees>${p.lon.toFixed(6)}</LongitudeDegrees></Position><AltitudeMeters>${p.alt.toFixed(1)}</AltitudeMeters><DistanceMeters>${p.dist.toFixed(1)}</DistanceMeters><HeartRateBpm><Value>${p.hr}</Value></HeartRateBpm><Cadence>${p.cad}</Cadence>${p.watts ? `<Extensions><TPX xmlns="http://www.garmin.com/xmlschemas/ActivityExtension/v2"><Watts>${p.watts}</Watts></TPX></Extensions>` : ''}</Trackpoint>`).join('');
  return `<?xml version="1.0" encoding="UTF-8"?><TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2"><Activities><Activity Sport="${sport}"><Id>${start.toISOString()}</Id><Lap StartTime="${start.toISOString()}"><TotalTimeSeconds>${t}</TotalTimeSeconds><DistanceMeters>${dist.toFixed(1)}</DistanceMeters><Intensity>Active</Intensity><TriggerMethod>Manual</TriggerMethod><Track>${tp}</Track></Lap></Activity></Activities></TrainingCenterDatabase>`;
}

const pace = (minPerKm) => 1000 / (minPerKm * 60);
const kmh = (v) => v / 3.6;
const workouts = {
  easy: () => ({ sport: 'Running', segs: [{ sec: 2400 + rnd() * 900, speed: pace(5.6), hr: 138, cad: 168 }] }),
  long: () => ({ sport: 'Running', segs: [{ sec: 5400 + rnd() * 1200, speed: pace(5.7), hr: 142, cad: 166 }] }),
  intervals: () => {
    const s = [{ sec: 900, speed: pace(5.8), hr: 132, cad: 166 }];
    for (let i = 0; i < 6; i++) s.push({ sec: 240, speed: pace(4.25), hr: 168, cad: 180 }, { sec: 120, speed: pace(6.6), hr: 145, cad: 160 });
    s.push({ sec: 600, speed: pace(6.0), hr: 135, cad: 164 });
    return { sport: 'Running', segs: s };
  },
  ride: () => ({ sport: 'Biking', segs: [{ sec: 4800 + rnd() * 2400, speed: kmh(28.5), hr: 132, cad: 88, watts: 185 }] }),
};
const plan = ['easy', 'intervals', null, 'ride', 'easy', null, 'long']; // Mo–So

// Anzahl Tage rückwärts (Standard 8 Wochen; ein ganzes Jahr füllt Jahresziele und Jahresrückblick)
const DAYS = Number(process.env.DEMO_DAYS ?? 56);
const today = new Date();
const start = new Date(today); start.setDate(start.getDate() - DAYS);
let n = 0;
for (let d = 0; d < DAYS; d++) {
  const day = new Date(start); day.setDate(start.getDate() + d);
  const kind = plan[(day.getDay() + 6) % 7];
  if (!kind || rnd() < 0.12) continue;
  const w = workouts[kind]();
  day.setHours(kind === 'long' || kind === 'ride' ? 9 : 18, Math.floor(rnd() * 50), 0, 0);
  // Leichte Formsteigerung über die Wochen
  const gain = 1 + (d / DAYS) * 0.05;
  w.segs.forEach((s) => { s.speed *= gain; s.hr = Math.round(s.hr - (d / DAYS) * 3); });
  const xml = tcx({ sport: w.sport, start: day, segments: w.segs, variant: n % 3 });
  const fd = new FormData();
  fd.append('file', new Blob([xml], { type: 'application/xml' }), `demo-${d}.tcx`);
  let up = await call('POST', '/activities/upload', fd, true);
  // Rate-Limit der API: warten und erneut versuchen
  while (up.status === 429) {
    const wait = Number(/retry in (\d+)/.exec(up.body)?.[1] ?? 30);
    await new Promise((r) => setTimeout(r, (wait + 1) * 1000));
    up = await call('POST', '/activities/upload', fd, true);
  }
  n++;
  if (up.status >= 400) console.log('upload', d, up.status, up.body.slice(0, 200));
}
console.log('uploaded', n);
