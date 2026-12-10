# BTC Tomorrow: The Sharpest One-Line Call

[![make.fun · u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![rank](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/vansouthrace/btc-tomorrow-one-line-call/rank.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)
[![reward](https://make.fun/badge/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76/vansouthrace/btc-tomorrow-one-line-call/reward.svg)](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76)

My entry for the [BTC Tomorrow: The Sharpest One-Line Call](https://make.fun/bounty/u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76) bounty on make.fun: one sentence, one exact BTC/USD closing price for Friday 11 December 2026, and the single catalyst behind it.

## How it works

`main.ts` holds the call as a text constant, validates that it is between 1 and 160 characters, then writes it to `/output/entry.txt`.

The call is grounded in a live price check on 10 December 2026: BTC was trading around $50,100-50,400, up about 6% in 24 hours, having reclaimed $50,000 after the Federal Reserve raised rates 25bp to 4.25% on 9 December (daily closes: 5 Dec $43,079, 8 Dec $47,328, 9 Dec $50,306). The $51,850 target is a measured continuation of that post-hike momentum above the $51,000 trigger level — a single named catalyst, an exact level, an unambiguous direction, and no hedge.

## Run

```sh
node main.ts
```

This writes the call to `/output/entry.txt`.
