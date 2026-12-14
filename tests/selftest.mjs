// Offline structural checks + main.ts packaging end-to-end.
import { readFileSync, existsSync, statSync, readdirSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert';
const root = new URL('..', import.meta.url).pathname;
const html = readFileSync(root + 'game/index.html', 'utf8');
let n = 0; const ok = (c, m) => { assert(c, m); n++; console.log('ok -', m); };
ok(html.includes('Golden Hour Angler'), 'game title present');
ok(!/https?:\/\/|<script src|<link|@import/.test(html), 'no external resources / network refs');
for (const s of ['Bluegill','Perch','Rainbow Trout','Largemouth Bass','Catfish','Northern Pike',
  'Golden Koi','Sturgeon','Moonlit Carp','Old Emberjaw'])
  ok(html.includes(s), 'species: ' + s);
for (const f of ['Catch Log','Tackle Shop','SAFE ZONE','localStorage','AudioContext','shot'])
  ok(html.includes(f), 'feature present: ' + f);
const shots = readdirSync(root + 'screenshots').filter(f => !f.startsWith('.'));
ok(shots.length >= 3 && shots.length <= 4, shots.length + ' screenshots');
for (const s of shots) ok(statSync(root + 'screenshots/' + s).size <= 262144,
  s + ' <= 256KiB (' + statSync(root + 'screenshots/' + s).size + ' B)');
ok(readFileSync(root + '.makefun/owner.json', 'utf8').includes('C1F6RnwedEsTtFDtGy55PibbWD3pTfjDEvUzPYaUz75V'),
  'owner.json wallet matches template');
const out = '/tmp/gha-out'; rmSync(out, { recursive: true, force: true });
execFileSync('node', ['main.ts'], { cwd: root, env: { ...process.env, MAKEFUN_OUTPUT_DIR: out } });
ok(existsSync(out + '/dossier.json'), 'main.ts wrote dossier.json');
ok(existsSync(out + '/game/index.html'), 'main.ts copied game/');
const dossier = JSON.parse(readFileSync(out + '/dossier.json', 'utf8'));
ok(JSON.stringify(dossier).includes('Golden Hour Angler'), 'dossier carries the game');
console.log(`selftest: ${n} checks passed`);
