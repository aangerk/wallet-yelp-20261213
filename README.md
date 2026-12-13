# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun · u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/aangerk/wallet-yelp-20261213/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/aangerk/wallet-yelp-20261213/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

A wallet's Yelp-style review of its owner's spending, in one line of at most
199 characters. See the bounty:
https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd

## The entry (193 characters)

> ★★☆☆☆ Two stars for loyalty — he still carries me: $89 air fryer at 2 a.m. 'for salads,' $14.99/month gym visited by delivery, $6/month meditation for spending. Would return empty. I always do.

## Why this line

- **Yelp shape, wallet voice:** it opens with a two-star verdict explained
  in wallet terms — "Two stars for loyalty — he still carries me" — and
  closes with the reviewer's standard promise to return, flipped into
  "Would return empty. I always do."
- **Specifics only a wallet would know:** an $89 air fryer bought at
  2 a.m. "for salads," a $14.99/month gym reached only by delivery
  instead of in person, and a $6/month meditation subscription bought
  to calm down about the spending itself.
- **The escalation is the joke:** the impulse buy is bad enough, the
  forgotten gym is worse, and paying monthly to meditate about money
  is the owner's logic arriving at its purest form.
- **Tired but fond:** two stars, not one — he still carries it, and
  the wallet knows exactly what it signed up for.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is one link-free line of
1–199 characters carrying a leading star rating, at least two dollar
amounts, and the wallet's first-person voice.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 193 characters (205 bytes UTF-8), inside the 1–199
  character gate, with no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
