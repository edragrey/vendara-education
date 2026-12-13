---
title: "Case study: the March 2020 dash for cash"
module: going-further
order: 10
summary: In March 2020 almost everything fell at once, even assets thought of as safe. What happened, and what it teaches about correlation and liquidity.
date: 2026-11-22
needs: volume-and-liquidity
---

Imagine you need cash by tomorrow. You own two things. One has buyers waiting. The other might take a month to sell. Which one would probably go first? Keep that question in mind as you read about March 2020.

<div data-lab="cash"></div>

## What happened

In early 2020 the COVID-19 pandemic caused sweeping disruption and "unprecedented uncertainty", as a Treasury advisory committee later described it. Business and government lockdowns arrived in March. Volatility jumped, credit spreads widened, and share prices fell fast.

Then something less expected happened. Official reports describe a **"dash for cash"**: a broad range of investors tried to raise cash at the same time, and sold even very safe assets to do it. A US Treasury staff report says that in March 2020 the market for US government bonds, normally the deepest and safest in the world, was **significantly disrupted**, and that market liquidity deteriorated as selling pressure rose.

On **March 18, 2020** the Federal Reserve, with the approval of the Treasury Secretary, stepped in with emergency support, according to a report of the President's Working Group on Financial Markets.

```viz
{
 "type": "chart",
 "padRight": 18,
 "compact": {
  "padLeft": 52,
  "marks": [
   {
    "x": "2020-02-19",
    "y": 3386,
    "dir": "down",
    "len": 12,
    "label": "19 Feb: record 3,386",
    "anchor": "start",
    "step": 1
   },
   {
    "x": "2020-03-23",
    "y": 2237,
    "dir": "up",
    "len": 16,
    "label": "23 Mar: 2,237 (−33.9%)",
    "anchor": "start",
    "tone": "loss",
    "step": 2
   }
  ]
 },
 "title": "The real S&P 500, February to May 2020",
 "alt": "S&P 500 daily closes from 3 February to 29 May 2020. A record close of 3,386 on 19 February, a fall to 2,237 on 23 March, 33.9% lower, then a partial recovery to about 3,044 by 29 May.",
 "yLabel": "Index points",
 "y": {
  "min": 2000,
  "max": 3600,
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    ["2020-02-03", 3249],
    ["2020-02-04", 3298],
    ["2020-02-05", 3335],
    ["2020-02-06", 3346],
    ["2020-02-07", 3328],
    ["2020-02-10", 3352],
    ["2020-02-11", 3358],
    ["2020-02-12", 3379],
    ["2020-02-13", 3374],
    ["2020-02-14", 3380],
    ["2020-02-18", 3370],
    ["2020-02-19", 3386],
    ["2020-02-20", 3373],
    ["2020-02-21", 3338],
    ["2020-02-24", 3226],
    ["2020-02-25", 3128],
    ["2020-02-26", 3116],
    ["2020-02-27", 2979],
    ["2020-02-28", 2954],
    ["2020-03-02", 3090],
    ["2020-03-03", 3003],
    ["2020-03-04", 3130],
    ["2020-03-05", 3024],
    ["2020-03-06", 2972],
    ["2020-03-09", 2747],
    ["2020-03-10", 2882],
    ["2020-03-11", 2741],
    ["2020-03-12", 2481],
    ["2020-03-13", 2711],
    ["2020-03-16", 2386],
    ["2020-03-17", 2529],
    ["2020-03-18", 2398],
    ["2020-03-19", 2409],
    ["2020-03-20", 2305],
    ["2020-03-23", 2237],
    ["2020-03-24", 2447],
    ["2020-03-25", 2476],
    ["2020-03-26", 2630],
    ["2020-03-27", 2541],
    ["2020-03-30", 2627],
    ["2020-03-31", 2585],
    ["2020-04-01", 2470],
    ["2020-04-02", 2527],
    ["2020-04-03", 2489],
    ["2020-04-06", 2664],
    ["2020-04-07", 2659],
    ["2020-04-08", 2750],
    ["2020-04-09", 2790],
    ["2020-04-13", 2762],
    ["2020-04-14", 2846],
    ["2020-04-15", 2783],
    ["2020-04-16", 2800],
    ["2020-04-17", 2875],
    ["2020-04-20", 2823],
    ["2020-04-21", 2737],
    ["2020-04-22", 2799],
    ["2020-04-23", 2798],
    ["2020-04-24", 2837],
    ["2020-04-27", 2878],
    ["2020-04-28", 2863],
    ["2020-04-29", 2940],
    ["2020-04-30", 2912],
    ["2020-05-01", 2831],
    ["2020-05-04", 2843],
    ["2020-05-05", 2868],
    ["2020-05-06", 2848],
    ["2020-05-07", 2881],
    ["2020-05-08", 2930],
    ["2020-05-11", 2930],
    ["2020-05-12", 2870],
    ["2020-05-13", 2820],
    ["2020-05-14", 2852],
    ["2020-05-15", 2864],
    ["2020-05-18", 2954],
    ["2020-05-19", 2923],
    ["2020-05-20", 2972],
    ["2020-05-21", 2949],
    ["2020-05-22", 2955],
    ["2020-05-26", 2992],
    ["2020-05-27", 3036],
    ["2020-05-28", 3030],
    ["2020-05-29", 3044]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [11, 34]
  }
 ],
 "marks": [
  {
   "x": "2020-02-19",
   "y": 3386,
   "dir": "down",
   "len": 12,
   "label": "19 Feb: record 3,386",
   "anchor": "start",
   "step": 1
  },
  {
   "x": "2020-03-18",
   "y": 2398,
   "dir": "up",
   "len": 44,
   "label": "18 Mar: Fed steps in",
   "anchor": "end",
   "tone": "blue",
   "step": 2
  },
  {
   "x": "2020-03-23",
   "y": 2237,
   "dir": "up",
   "len": 16,
   "label": "23 Mar: 2,237 (−33.9%)",
   "anchor": "start",
   "tone": "loss",
   "step": 2
  }
 ],
 "steps": [
  {
   "note": "**19 February 2020:** the index closes at a record, 3,386."
  },
  {
   "note": "**23 trading days later**, on 23 March, it closes at 2,237: **−33.9%**."
  },
  {
   "note": "By 29 May it is back near 3,044, still below the February record."
  }
 ],
 "caption": "Nobody had this fall on a calendar. A trader with small size and a loss limit could sit through it. A leveraged trader could be forced to sell near the bottom.",
 "provenance": {
  "sources": "@sp500-daily-2020",
  "note": "Daily closes, rounded."
 }
}
```

## Why this matters to a trader

1. **Correlations jump in a crisis.** Things that usually move differently fell together, because everyone wanted cash. Diversification helped less than people expected (see the diversification lesson).
2. **Liquidity can vanish.** Even a huge, safe market became hard to trade for a while. In a thinner market, spreads widen and slippage grows (see the order types and volume lessons).
3. **"Safe" is relative.** Cash and short-term government bills were what people reached for. Almost everything else was sold for them.
4. **Fast moves cut through stops.** In extreme days, prices can gap past your stop.
5. **Scheduled and unscheduled events both matter.** Nobody had this one on a calendar.

## What was done well, and badly

Traders with small size and a loss limit lived to trade again. Those who were leveraged, or who held positions they couldn't explain, were the ones forced to sell at the worst time.

## Questions to ask yourself

- If everything I hold fell together next week, how much would I lose?
- What would I do if I couldn't exit at my stop?
- Do I know what I own, and why?

## What this case can't tell you

It doesn't say crashes can be predicted, or that every crash recovers the way this one did. Later events differ. It simply shows how much correlation and liquidity matter when stress arrives.

## Sources

- US Treasury, *Recent Disruptions and Potential Reforms in the U.S. Treasury Market: A Staff Progress Report* (home.treasury.gov).
- President's Working Group on Financial Markets, *Report on Options for Money Market Funds*, Dec 2020 (home.treasury.gov).
- Treasury Borrowing Advisory Committee presentation on stress in the Treasury markets (home.treasury.gov).

## Check yourself

<details><summary>1. What is a "dash for cash"?</summary><p>A broad rush by investors to raise cash, selling even very safe assets to do so.</p></details>

<details><summary>2. Why did diversification help less than expected?</summary><p>Many assets were sold at once, so correlations rose.</p></details>

<details><summary>3. What happened to liquidity in the Treasury market?</summary><p>It deteriorated, and the market was significantly disrupted.</p></details>

<details><summary>4. Why do leveraged traders suffer most in events like this?</summary><p>They can be forced to sell at bad prices when margins are called.</p></details>

<details><summary>5. Does this case show crashes can be predicted?</summary><p>No. It shows how to be less fragile when one arrives.</p></details>

## Try it (no real money)

Write a one-paragraph "stress plan": what you would do if all your positions fell together in one day, and how much you could lose.

**Key idea:** In a real crisis, correlations jump and liquidity dries up. Small size and no leverage are what keep you in the game.
