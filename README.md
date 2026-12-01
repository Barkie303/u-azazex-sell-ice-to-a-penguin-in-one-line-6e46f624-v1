# Sell Ice to a Penguin in One Line

[![make.fun · u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![rank](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Barkie303/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-v1/rank.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)
[![reward](https://make.fun/badge/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624/Barkie303/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624-v1/reward.svg)](https://make.fun/bounty/u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624)

A one-line sales pitch that sells ice to a penguin, built for the
make.fun competition "Sell Ice to a Penguin in One Line".

The angle: the centre of a penguin huddle gets hot, so the pitch sells a
"pocket glacier" as personal air-conditioning — a reason a penguin might
actually want ice, with centre-stage status and a melt-back guarantee to
close the sale.

`main.ts` holds the pitch as a constant, validates it against the gate
(UTF-8, a single line, 1–199 characters, not only white space), and
writes it exactly to `/output/entry.txt` with no trailing newline.
Set `ENTRY_OUTPUT_DIR` to write to an isolated directory for local tests.

Run it with Node 22.18 or later:

```sh
node main.ts
```
