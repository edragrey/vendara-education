---
title: "Timeframes: same chart, different stories"
module: how-markets-work
order: 70
summary: Why one market can look like it's rising, falling and going nowhere all at the same moment, and how to choose which view to trust for your trade.
date: 2026-11-21
needs: how-to-read-a-candlestick
---

Here's something that confuses almost every beginner: two people look at the same coin at the same moment. One says it's going up. The other says it's going down. They can both be right, because they're looking at different **timeframes**.

## One word first

**Timeframe** is how much time each candle on a chart covers. On a 1-hour chart, each candle is one hour. On a daily chart, each candle is one day.

Common ones: 1 minute, 5 minutes, 15 minutes, 1 hour, 4 hours, 1 day, 1 week.

<div data-lab="time"></div>

## Same coin, three stories

> **Hypothetical example.** One made-up coin, looked at three ways on the same afternoon.

| Timeframe | What you see |
| --- | --- |
| Weekly | Down 30% over the last three months. A long fall. |
| Daily | Up 12% over the last week. A bounce. |
| 15-minute | Down 2% in the last hour. A small dip. |

None of these is "the truth". Each one answers a different question: what's happened over months, over days, over the last hour.

```viz
{
 "type": "chart",
 "padRight": 18,
 "title": "Real Bitcoin, weekly closes: May to November 2026",
 "alt": "Weekly closes of Bitcoin from the week of 11 May to the week of 23 November 2026. The price rises to about $86,500 at the end of September, then falls to about $60,000 by late November.",
 "y": {
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": "@btc-weekly-2026",
   "tone": "ink"
  }
 ],
 "caption": "On the weekly chart: a peak near $86,500 in late September, then about −31% in two months.",
 "provenance": {
  "sources": "@btc-weekly-2026",
  "note": "Close of each week (Monday to Sunday, UTC), BTC in USDT. Values are OKX's."
 }
}
```

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [
  {
   "x": 0,
   "label": "5 Dec 19:00"
  },
  {
   "x": 12,
   "label": "6 Dec 07:00"
  },
  {
   "x": 24,
   "label": "6 Dec 19:00"
  }
 ],
 "padRight": 44,
 "compact": {
  "padRight": 24,
  "xTicks": [
   {
    "x": 0,
    "label": "19:00"
   },
   {
    "x": 12,
    "label": "07:00"
   },
   {
    "x": 24,
    "label": "19:00"
   }
  ]
 },
 "title": "The same Bitcoin, hourly closes: the last 24 hours",
 "alt": "Hourly closes of Bitcoin from 19:00 UTC on 5 December to 19:00 UTC on 6 December 2026: from about $43,200 up to about $46,700, a rise of about 8%.",
 "y": {
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 43208.3],
    [1, 43234.4],
    [2, 43667.2],
    [3, 42900.0],
    [4, 43078.9],
    [5, 43124.4],
    [6, 43535.3],
    [7, 43747.1],
    [8, 44143.8],
    [9, 44038.0],
    [10, 43975.4],
    [11, 43622.6],
    [12, 44015.5],
    [13, 43966.6],
    [14, 44622.8],
    [15, 44951.5],
    [16, 44983.7],
    [17, 46490.1],
    [18, 46053.7],
    [19, 45991.1],
    [20, 46415.9],
    [21, 46693.9],
    [22, 46458.5],
    [23, 46066.8],
    [24, 46692.9]
   ],
   "tone": "blue"
  }
 ],
 "caption": "On the hourly chart, the same coin a week later: a bounce of about +8% in one day. Both charts are true. They answer different questions.",
 "provenance": {
  "sources": "@btc-hourly-2026-12-06",
  "note": "Hourly closes, UTC, BTC in USDT. Values are OKX's."
 }
}
```

## Shorter timeframes are noisier

The shorter the timeframe, the more random wobble you see. On a 1-minute chart, a lot of the movement is just individual orders bumping the price around. On a daily or weekly chart, those wobbles average out and bigger moves stand out.

Very short timeframes also mean more trades, more fees and more decisions, usually made faster and with more emotion. For beginners, that's a lot of cost for not much learning.

## Matching the timeframe to the trade

The timeframe you use should match how long you plan to hold.

- Planning to hold for **weeks**: look mostly at daily and weekly charts.
- Planning to hold for **days**: daily and 4-hour charts.
- Planning to hold for **hours**: 1-hour and 15-minute charts.

A common habit is to **check one timeframe higher** than the one you trade on. If you trade on the daily, glance at the weekly first. It tells you what bigger picture your trade sits inside.

## Timeframes and your stop

A stop placed using a 5-minute chart will usually be close to your entry (small wobbles). A stop placed using a daily chart will usually be further away (bigger swings). Neither is wrong, but your **position size must follow** the stop distance, as the position size lesson in Survive first will show.

## Common mistakes

- Looking at one timeframe and ignoring the one above it.
- Setting a stop that suits a 5-minute chart on a trade meant to last days.
- Switching timeframes until the chart says what you want.

## Go deeper

<details><summary>Multiple timeframe habit</summary><p>Many traders check a higher timeframe for direction and a lower one for timing. If the two disagree, that's information: smaller size or no trade.</p></details>

## Check yourself

<details><summary>1. A coin is up on the daily chart but down on the weekly. Which one is right?</summary><p>Both. They describe different periods. The daily shows the last days; the weekly shows the last months.</p></details>

<details><summary>2. Why are 1-minute charts hard for beginners?</summary><p>They're full of random noise, they lead to many fast decisions and lots of fees.</p></details>

<details><summary>3. You plan to hold a trade for about two weeks. Which timeframes fit best?</summary><p>Daily and weekly charts.</p></details>

<details><summary>4. Why are very short timeframes noisier?</summary><p>Small random moves fill each candle, so more of what you see is noise and less is trend.</p></details>

<details><summary>5. You plan to hold for weeks. Which chart should lead your decision?</summary><p>A daily or weekly chart, with a quick check of a higher one.</p></details>

## Try it (no real money)

Pick one market and look at it on the weekly, daily and 1-hour charts. Write one sentence for each: "Over this period, it has ___." Notice how different the three sentences are.

**Key idea:** A chart's story depends on its timeframe. Choose the one that matches how long you plan to hold, and check one level higher.
