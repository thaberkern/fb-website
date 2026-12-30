// Füllt die Mokka-Demo-Instanz (mokka-compose.yaml) mit erfundenen Daten.
// Aufruf: node mokka-demo.mjs <Ordner mit JPEGs aus mokka-photo.html>
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const API = process.env.MOKKA_API ?? 'http://localhost:8190';
const AUTH = 'Basic ' + Buffer.from('alex:demo-only-pass').toString('base64');
const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);

async function call(method, path, body, headers = {}) {
  const raw = body === undefined || typeof body === 'string' || Buffer.isBuffer(body);
  const res = await fetch(API + path, { method, headers: { authorization: AUTH, ...(raw ? {} : { 'content-type': 'application/json' }), ...headers }, body: raw ? body : JSON.stringify(body) });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${path}: ${res.status} ${text.slice(0, 200)}`);
  try { return JSON.parse(text); } catch { return text; }
}
const dav = (p) => '/remote.php/dav/files/alex/' + p.split('/').map(encodeURIComponent).join('/');

for (const d of ['Documents', 'Photos', 'Projects', 'Recipes', 'Photos/Mountains', 'Photos/City']) await call('MKCOL', dav(d));
await call('PUT', dav('Cold-brew.txt'), '80 g coffee, 1 l water, 16 hours in the fridge.\n');
await call('PUT', dav('Documents/Packing list.md'), '# Packing list\n\n- [x] Map\n- [ ] Rain jacket\n');

await call('PUT', dav('Meeting-notes.md'), '# Meeting notes\n\n- New coffee machine\n- Beans for the team\n');
await call('PUT', dav('Budget.csv'), 'item,amount\ncoffee,120\nmilk,35\n');
for (const [name, color] of [['Team', '#2f7de1'], ['Marketing', '#e07a3f']]) await call('POST', '/api/spaces', { name, color });

const ages = [0, 0, 0, 0, 1, 1, 1, 1, 1, 9, 9, 9, 9, 40, 40, 40, 75, 75, 75, 75, 130, 130, 200, 200, 320, 320];
const photos = readdirSync(process.argv[2]).filter((f) => f.endsWith('.jpg')).sort();
await Promise.all(photos.map((f, i) => call('PUT', dav(`Photos/IMG_${2100 + i}.jpg`), readFileSync(join(process.argv[2], f)), {
  'content-type': 'image/jpeg', 'x-oc-mtime': String(Math.floor(Date.now() / 1000) - ages[i % ages.length] * 86400 - i * 700),
})));

const list = async (name, color) => { const l = await call('POST', '/api/tasks/lists', { name, color }); return l.id ?? l.list.id; };
const [trip, home, cafe] = [await list('Alpine tour', '#2f7de1'), await list('Home', '#e07a3f'), await list('Coffee corner', '#2fae7f')];
const tasks = [
  [trip, 'Book the mountain hut for two nights', 'high', 0, ['travel'], 'Call before noon. Ask about the half-board option and the drying room.'],
  [trip, 'Check the weather forecast', 'medium', 1, ['travel']], [trip, 'Wax the hiking boots', 'low', 3, ['gear']],
  [trip, 'Print the route map', 'none', 5, ['travel', 'gear']], [trip, 'Share photos with the group', 'none', 12, []],
  [home, 'Water the plants', 'medium', 0, []], [home, 'Descale the kettle', 'low', -1, []], [cafe, 'Order beans from the roastery', 'high', 2, ['shopping']],
  [cafe, 'Try the new cold brew recipe', 'none', 4, []],
];
for (const [list_id, title, priority, due, tags, description = ''] of tasks) await call('POST', '/api/tasks', { list_id, title, priority, due_date: day(due), tags, description });

const folder = async (name) => { const f = await call('POST', '/api/notes/folders', { name }); return f.id ?? f.folder.id; };
const [travel, recipes] = [await folder('Travel'), await folder('Recipes')];
const notes = [
  [recipes, '# Espresso basics\n\nStart with 18 g in, 36 g out in about 28 seconds.\n\n#coffee', false],
  [recipes, '# Cold brew\n\n80 g coarse coffee, 1 l water, 16 hours in the fridge.\n\n#coffee #summer', false],
  [travel, '# Ideas for spring\n\n- Lake loop by bike\n- Night train to the coast\n\n#travel', false],
  [travel, '# Alpine tour\n\nThree days, two huts, one summit. Meeting point is the **valley station at 8:30**.\n\n## Packing\n\n- [x] Boots and rain jacket\n- [x] Map and compass\n- [ ] Head torch with fresh batteries\n- [ ] Coffee for the hut\n\n## Route\n\n1. Valley station to the lower hut\n2. Summit and ridge walk\n3. Descent past the lake\n\n> Turn back at noon if clouds build up.\n\n#travel #mountains', true],
];
for (const [folder_id, content, pinned] of notes) await call('POST', '/api/notes', { folder_id, content, pinned });
console.log(`fertig: ${photos.length} Fotos, ${tasks.length} Aufgaben, ${notes.length} Notizen`);
