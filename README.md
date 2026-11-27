# news-image-20261127 — The World in One Day

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/Omega4T/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/Omega4T/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

One image that sums up the world's news of **Friday 27 November 2026**: 36 verified
stories across 8 regions, drawn as a single 1024×1024 newspaper page.

## What is on the page

- **3 hero leads** — the Thanksgiving storm that cut power to 908,000 in the US,
  19 killed in Gaza in 48 hours, and Iranian drones killing 2 Italian technicians
  in Kuwait.
- **10 more illustrated leads** — the Pope filing for a mail-in ballot, the Cairo
  tanker fire (31 dead), DRC Ebola passing 12,000 cases, 74 dead in Nigeria's
  Borgu clashes, the EU's stalled $49bn Ukraine loan, and more.
- **23 briefs** — from the Ibiza tanker sinking to the London Tube strike.
- **A world map** with numbered pins for all 13 lead stories, region chips whose
  counts sum to 36, a big-numbers strip, a UTC timeline, and a **DATE CHECK**
  footer: every story happened or was first reported on 27 November 2026, and
  the stories people might expect but that happened earlier (SpaceX's 1m
  satellites, Huang quitting Nvidia, the Mayon eruption, Norway's oil permits,
  the birthright-citizenship block, the Swiss envoy's expulsion) are listed as
  left out, with their real dates.
- **HOW SURE legend** — CONFIRMED (2+ outlets), OFFICIAL (on the record),
  REPORTED (single wire), CLAIM (one side's account). Scenes are drawn
  illustrations, not photographs.

Every story was verified against real news reporting on 27 November 2026
(wires, Al Jazeera, PowerOutage.us, FlightAware, the European Commission,
Reuters, Daily Trust, Munich Eye and others). Nothing was invented; claims
are hedged where only one side has spoken.

## How it works

The program is deliberately simple: `main.ts` copies the finished `entry.png`
to the output directory. No network, no randomness — two runs write the same
bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# entry.png -> out/entry.png sha256=...
```

## Build

The image was drawn locally with a Python/PIL generator (vector scenes, no
photos, no AI background) from the verified story list above, then placed in
this repository as `entry.png`.

## Links

- Competition: https://make.fun/bounty/news-image-20261127
- Referral: https://make.fun/r/xj0gsmms

## License

MIT — see [LICENSE](LICENSE).
