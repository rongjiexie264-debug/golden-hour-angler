# Golden Hour Angler — One Perfect Day

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/rongjiexie264-debug/golden-hour-angler/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/rongjiexie264-debug/golden-hour-angler/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

Built for [make.fun bounties](https://make.fun/bounties) by [@golden-condor-72-1249](https://make.fun/u/golden-condor-72-1249).

A complete fishing game for the desktop browser. The lake is glass, the light
is gold, and the fish are hungry: land **800g worth of fish before the sun
sets** (3:30 on the clock, and the sky really does darken as it runs down).

**One static file, fully offline.** No network requests, no external assets,
no build step: all art is drawn on Canvas and all sound is synthesised with
WebAudio.

## Play

Open `game/index.html` in any desktop browser. That's it.

| Input | Action |
|---|---|
| Mouse move / `◀` `▶` (`A`/`D`) | Aim the cast (deeper water = bigger fish) |
| **Hold** `SPACE` / mouse / touch, release | Charge cast power, throw the line |
| Press on the **!** | Set the hook (small splashes are only nibbles) |
| **Hold / release** while reeling | Keep line tension in the green SAFE ZONE |
| `L` | Catch log |
| `B` | Tackle shop (`1`/`2`/`3` or click to buy) |
| `P` / `Esc` | Pause / close panel |
| `R` | Restart the day |
| `M` | Mute / unmute |
| `H` | Help |
| `Enter` | Start / fish another day |

## How a day works

- **Cast**: aim marker on the water, oscillating power meter, arcing bobber
  with splash. Casting farther reaches deeper water, where rare fish live.
- **Bite**: nibbles tease you; the real bite flashes a big **!** with a chime
  and a short reaction window (shorter for stronger fish). Press too early
  or too late and it is gone.
- **Reeling minigame**: hold to reel, release to ease off. The fish surges
  and drags tension up on its own. Stay in the green zone to drain its
  stamina; linger in the red and the line **snaps**, go slack and it shakes
  free. Rod bend, splashes and reel clicks sell the fight.
- **10 species**, Common → Legendary, each with its own colours/markings,
  weight range, fight strength and value: Bluegill, Perch, Rainbow Trout,
  Largemouth Bass, Catfish, Northern Pike, Golden Koi, Sturgeon, Moonlit
  Carp and the legendary **Old Emberjaw** (650g base value).
- **Catch log** (`L`): every fish counted with rarity, weight and value, plus
  the running **day worth** against the 800g goal.
- **Tackle shop** (`B`): spend coins on Rod (reel speed / cast reach), Bait
  (faster bites, rarer fish) and Line (wider safe tension zone) — three
  upgrade tiers each. The clock pauses while you shop.
- **Sunset settlement**: win or lose screen with catches, escapes, day worth,
  best catch and best-day records kept in `localStorage`.
- Animated sunset lake: sinking sun, drifting clouds, birds, reeds, sun
  glitter on the water, ambient fish cruising under the surface, splash
  particles. Synthesised cast/splash/bite/reel/catch/buy/win sounds (mutable).

Deterministic scenes for screenshots/demos: append e.g.
`#seed=7&shot=catch` (also `shot=play|log|shop|title`).

## Repository layout

```
main.ts                  kit packager: copies game/ + screenshots/, writes dossier.json
vendor/makefun-game.ts   official kit library, verbatim
game/index.html          the whole game — single file, inline CSS/JS
screenshots/             4 real headless-Chromium renders (see TESTING.md)
tests/selftest.mjs       offline structural checks + main.ts end-to-end (27 checks)
tests/runtime-smoke.mjs  plays the real game script in Node, full loop (13 checks)
tests/screenshots.sh     retake screenshots with headless Chromium
LICENSE                  MIT
README.md / TESTING.md / SUBMIT-CHECKLIST.md
```

## Validate / package

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # copies game/ + screenshots/ to ./out,
                                      # writes out/dossier.json
node tests/selftest.mjs
node tests/runtime-smoke.mjs
```

`main.ts` honours `$MAKEFUN_OUTPUT_DIR`, refuses to package anything that is
not this game, and exits non-zero if the dossier caps are exceeded.

## Submission notes (make.fun fishing game)

- `vendor/makefun-game.ts` is copied verbatim from the official competition kit.
- Screenshots show the required elements: water and a line with a fish on the
  end (01, 02), the catch counted (01, HUD in all four), and the log/shop
  with the day's worth (03, 04).
- Rank/reward badges are added once the public repository name is fixed
  (see SUBMIT-CHECKLIST.md); only the bounty badge is shown for now.
