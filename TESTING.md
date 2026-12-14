# Testing — Golden Hour Angler

Two assessment rounds, per the project rule (no one-draft submissions).
Environment: Node v24.22.1 (kit targets Node 22, standard library only),
headless Chromium via Playwright's chrome-headless-shell
(`~/.cache/ms-playwright/chromium_headless_shell-1200/.../chrome-headless-shell`;
`/opt/meta-chromium/chrome` refuses to start in this VM with
"Hatch WebGL domain policy is required for browser startup", so the shell
build — the same Chromium engine — was used for real renders).

## Round 1

Commands and results:

```sh
# JS syntax: extract the inline <script> and check it
python3 -c "...extract <script> to /tmp/fishing-game.js..."
node --check /tmp/fishing-game.js        # JS_SYNTAX_OK

diff vendor/makefun-game.ts ../../maze-submit-20261213/vendor/makefun-game.ts
                                          # VENDOR_IDENTICAL (verbatim copy)

bash tests/screenshots.sh                 # 4 real renders, 1400x900 -> JPEG q82
# 01-golden-catch-counted.jpg  99857 B    02-reeling-the-pike.jpg 107615 B
# 03-catch-log-day-worth.jpg  107722 B    04-tackle-shop.jpg      108458 B
# (all < 256 KiB dossier cap)

node tests/runtime-smoke.mjs              # 13 checks passed
node tests/selftest.mjs                   # 27 checks passed (incl. main.ts
                                          # packaging to /tmp/gha-out, dossier.json written)
```

- **runtime-smoke.mjs** executes the game's real `<script>` against a
  DOM/Canvas stub and plays the full loop: title → charge (power 0.77) →
  cast → bobber lands, fish rolled → bite window opens → hook → tension
  reeling with hold/release control → fish landed, catch counted, day worth
  and log updated → shop purchase upgrades rod → sunset settlement → best
  day saved to localStorage.
- **selftest.mjs**: title present, no external resources/network refs,
  all 10 species present, log/shop/tension/localStorage/WebAudio/`#shot=`
  features present, 4 screenshots each ≤ 256 KiB, owner.json wallet matches
  the template, `main.ts` end-to-end writes `dossier.json` and copies `game/`.
- All four screenshots were visually inspected. Required elements confirmed:
  water + line + fish on the end (01 catch, 02 reeling), catch counted
  ("Catch #5 counted ✓", HUD "Caught: 5"), log and shop showing day worth
  (344g / 800g in 03 and 04).

### Round 1 findings → fixes applied (4 changes)

1. The "Hold SPACE…" message banner bled through behind the log/shop
   panels. → Message banner now renders only on the play screen, and staged
   screenshot scenes clear it.
2. The reeling panel title ("REELING IN — … hold = reel, release = ease
   off") overflowed its panel. → Shortened to "… · hold / release".
3. The line attached to the fish's tail side in both the reeling and
   caught scenes, and the caught fish sat almost on the rod tip so the line
   was barely visible. → Line now ends at the fish's mouth; the lifted fish
   hangs farther from the rod so the line reads clearly.
4. The log screenshot showed "Best day ever: 0g" (empty-state look). →
   Staged scenes seed a believable best-day record (612g / 9 fish).

## Round 2 (re-verification after fixes)

```sh
bash tests/screenshots.sh                 # retaken after fixes
# 01-golden-catch-counted.jpg 100521 B    02-reeling-the-pike.jpg 106881 B
# 03-catch-log-day-worth.jpg  105990 B    04-tackle-shop.jpg      106529 B
node --check /tmp/fishing-game.js         # JS_SYNTAX_OK (re-extracted)
node tests/runtime-smoke.mjs              # 13 checks passed
node tests/selftest.mjs                   # 27 checks passed
diff vendor/makefun-game.ts <template>    # VENDOR_IDENTICAL
```

Screenshots 01/02 visually re-inspected: line now meets the Golden Koi's
mouth with clear air between rod and fish; reeling title fits inside its
panel; log/shop no longer show the banner behind them (03/04 retaken in the
same run). All checks pass.

## Not verified

- Real-browser interactive play by a human (mouse/touch feel, audio output)
  was not exercised in this VM; input handling is covered by the Node
  runtime smoke test through the same `press`/`release`/`update` code paths,
  and rendering by real headless-Chromium screenshots.
- Balance (800g in 3:30) is tuned by the numbers in the species/shop tables,
  not by playtesting; a Legendary Old Emberjaw nearly wins the day alone,
  which is intentional.
