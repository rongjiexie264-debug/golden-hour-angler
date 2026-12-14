// Executes the real game script in Node against a DOM/Canvas stub and plays a full loop:
// title -> charge -> cast -> wait -> bite -> hook -> tension reeling -> catch counted ->
// shop purchase -> log -> sunset settlement. No browser needed.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
const js = html.match(/<script>([\s\S]*)<\/script>/)[1];
const grad = { addColorStop() {} };
const ctxStub = new Proxy({}, { get: (t, k) => k === 'createLinearGradient' || k === 'createRadialGradient'
  ? () => grad : (typeof k === 'string' ? () => {} : undefined), set: () => true });
const listeners = {};
globalThis.document = { getElementById: () => ({ getContext: () => ctxStub,
  addEventListener: (n, f) => listeners['cv:' + n] = f,
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }) }) };
globalThis.window = globalThis;
globalThis.location = { hash: '' };
globalThis.localStorage = { _d: {}, getItem(k) { return this._d[k] ?? null; },
  setItem(k, v) { this._d[k] = String(v); } };
globalThis.addEventListener = (n, f) => listeners[n] = f;
let rafCb = null;
globalThis.requestAnimationFrame = cb => { rafCb = cb; };
globalThis.performance = { now: () => 0 };
eval(js);
const G = globalThis.__GHA__, S = () => G.state();
let checks = 0; const ok = (c, m) => { assert(c, m); checks++; console.log('ok -', m); };
ok(S().screen === 'title', 'boots to title screen');
G.startDay(); ok(S().screen === 'play' && S().phase === 'idle', 'startDay enters play/idle');
G.press(); ok(S().phase === 'charging', 'press starts charging');
for (let i = 0; i < 40; i++) G.update(1 / 60);
ok(S().power > 0.4, 'power charges up (' + S().power.toFixed(2) + ')');
G.release(); ok(S().phase === 'casting', 'release casts the line');
for (let i = 0; i < 90 && S().phase === 'casting'; i++) G.update(1 / 60);
ok(S().phase === 'waiting' && S().fish, 'bobber lands, a fish is rolled: ' + S().fish.sp.name);
S().fish.sp = { ...S().fish.sp, fight: 0.5 }; // tame fish so the smoke reel is deterministic
for (let i = 0; i < 60 * 12 && S().biteT <= 0; i++) G.update(1 / 60);
ok(S().biteT > 0, 'bite window opens (!)');
G.press(); ok(S().phase === 'reeling', 'press on ! hooks the fish');
for (let i = 0; i < 60 * 40 && S().phase === 'reeling'; i++) {
  S().holding = S().tension < 56; G.update(1 / 60);
}
ok(S().phase === 'caught' && S().caught === 1, 'tension reeling lands the fish, catch counted');
ok(S().worth > 0 && S().log.length === 1, 'day worth + log updated (' + S().worth + 'g)');
S().coins = 500; const before = S().up.rod; G.buy(0);
ok(S().up.rod === before + 1, 'shop purchase upgrades the rod');
S().day = 0.01; G.update(1 / 30);
ok(S().screen === 'end', 'sunset triggers win/lose settlement');
ok(+globalThis.localStorage.getItem('gha-best') === S().worth, 'best day saved to localStorage');
console.log(`runtime-smoke: ${checks} checks passed`);
