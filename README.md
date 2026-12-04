# Starward Survey

[![make.fun](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/laithzz21/best-space-exploration-game-20261204-1200/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)
[![reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/laithzz21/best-space-exploration-game-20261204-1200/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200?utm_source=github&utm_medium=readme&utm_campaign=best-space-exploration-game-20261204-1200)

An original space exploration game for the desktop browser. You pilot the survey
ship **Meridian** across the Veyra Reach, a hand-charted star map with eight
uncharted sites — jungle and ocean worlds, a volcanic planet, a ringed reef, a
golden gas giant and the silent Vesper Gate. Scan every site, log each
discovery, recover crystal shards, and bring the data home to Port Meridian.

The game is a single self-contained page (`game/index.html`, inline CSS and
JavaScript, no libraries and no network requests), so it plays offline from
`file://` or any static host. Just open `game/index.html` in a browser.

## How to play

- **Goal:** survey all 8 sites, then return to Port Meridian to complete the chart.
- Fly to a site marked ◆ and **hold E** to scan it. Each discovery is written
  into the on-screen discovery log and pays survey data and crystals.
- **Fuel** drains while you thrust. Refuel at Port Meridian, or slowly in orbit
  of any site you have already surveyed. Run dry away from help and you drift.
- **Hull** takes damage from asteroid impacts and radiation zones. Port
  Meridian repairs you while you dock.
- The minimap (top right) charts the whole Reach; a gold arrow points to the
  nearest unsurveyed site, and the objective line tracks your progress.

## Controls

| Input | Action |
| --- | --- |
| Mouse | Aim the Meridian |
| W / ↑ | Thrust |
| A · D / ← · → | Strafe |
| S / ↓ | Brake and reverse |
| Click | Set a course (autopilot flies there) |
| Hold E | Scan a site in range |
| P | Pause |
| M | Mute |
| R | Restart |
| Enter / click | Launch from the title screen |

## Handing in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
into the output directory and writes `dossier.json` with the vendored make.fun
library in `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Screenshots live in `screenshots/` (the first by name is the cover);
`shots.json` lists them with the `?shot=` poses that reproduce each scene in
the game itself (`start`, `play`, `scan`, `end`).

## License

MIT — see [LICENSE](LICENSE).
