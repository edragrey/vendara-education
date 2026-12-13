---
title: A correct forecast can still lose you money
module: survive-first
order: 10
summary: A made-up example with exact numbers, plus a real one from 2020, showing why survival comes before finding the perfect trade.
date: 2026-11-19
needs: what-a-price-is
---

Imagine buying one share for $100. It falls to $65 and you sell. Two months later the share reaches $150. Your forecast came true. What happened to your money?

<div data-lab="recovery"></div>

## A simple example

> **Hypothetical example.** This stock is made up, but the arithmetic is exact.

1. You buy a stock at **$100**, because you think it's going to **$150**.
2. First, it falls. All the way to **$65**.
3. You get nervous, and you sell. That's a **35% loss** ($100 to $65).
4. Then the stock recovers and climbs to exactly **$150**.

| | Your forecast | Your trade |
| --- | --- | --- |
| What happened | The price reached $150 | You sold at $65 |
| Result | Right | **−35%** |

Your forecast was right. Your trade lost money.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 96,
 "compact": {
  "padRight": 84,
  "padLeft": 48
 },
 "title": "Right forecast, losing trade",
 "alt": "Animation of the hypothetical example: you buy at $100 aiming for $150. The price falls to $65 and you sell, a loss of 35%. Then a dashed line shows the price climbing all the way to $150 without you.",
 "y": {
  "min": 40,
  "max": 160,
  "unit": "$",
  "ticks": 4
 },
 "levels": [
  {
   "y": 100,
   "tone": "blue",
   "label": "You buy: $100",
   "align": "left"
  },
  {
   "y": 150,
   "tone": "gain",
   "label": "Your forecast: $150",
   "align": "left"
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 100],
    [1, 97],
    [2, 93],
    [3, 90],
    [4, 86],
    [5, 82],
    [6, 78],
    [7, 74],
    [8, 70],
    [9, 67],
    [10, 65]
   ],
   "tone": "ink",
   "step": 1
  },
  {
   "kind": "line",
   "data": [
    [10, 65],
    [11, 70],
    [12, 77],
    [13, 85],
    [14, 93],
    [15, 101],
    [16, 110],
    [17, 118],
    [18, 126],
    [19, 133],
    [20, 140],
    [21, 146],
    [22, 150]
   ],
   "tone": "muted",
   "dash": true,
   "step": 3,
   "end": "$150",
   "endTone": "gain"
  }
 ],
 "marks": [
  {
   "x": 10,
   "y": 65,
   "dir": "up",
   "len": 22,
   "tone": "loss",
   "step": 2,
   "label": "You sell at $65: −35%"
  }
 ],
 "steps": [
  {
   "note": "You buy at **$100**. The price falls instead."
  },
  {
   "note": "At **$65** you get nervous and sell: **−35%**."
  },
  {
   "note": "The price then climbs to **$150**. Your forecast was right; your trade was already closed."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## Why getting back is harder than it looks

Losses and gains are not symmetrical. If you lose 35%, you have $65 left. To get back to $100, those $65 must grow by $35, which is about **54%**.

The rule is: **gain needed = loss ÷ (1 − loss)**. For a 35% loss, that's 0.35 ÷ 0.65 ≈ 0.54.

| If you lose | You need to gain |
| --- | --- |
| 10% | about 11% |
| 25% | about 33% |
| 35% | about 54% |
| 50% | 100% |

<div class="calc" data-calc="loss-gain">
  <label for="loss-input">Try it: if I lose <input id="loss-input" type="number" min="1" max="99" value="35" inputmode="numeric">%</label>
  <p class="calc-out">…I need a gain of about <strong data-out>54%</strong> to break even.</p>
</div>

The bigger the loss, the faster the climb back gets steep. That's why careful traders care so much about keeping losses small.

## This isn't only theory

In 2020, the S&P 500 (an index of 500 large US companies) fell from 3,386.15 on 19 February to 2,237.40 on 23 March. That's about **−34% in five weeks**.

By 18 August 2020 it closed at a new record high (3,389.78). Someone who sold in March and stayed out missed a rebound of about **+51.5%**.

*Source: S&P Dow Jones Indices via FRED (series SP500). Price index, excludes dividends.*

## What this means for you

- A good forecast doesn't protect you on its own. **Timing, the size of your losses, and your emotions** matter just as much.
- A big loss can push you out of the market at the worst moment.
- That's why this module starts with surviving: keeping losses small enough that you can stay in the game.

## Common mistakes

- Judging a trade only by whether your forecast came true.
- Selling in a panic after a fall, then watching the forecast play out.
- Ignoring how a big loss makes the climb back steeper.

## Go deeper

<details><summary>Why drawdowns are asymmetrical</summary><p>A loss of x% needs a gain of x ÷ (1 - x) to recover. At 10% that's about 11%, at 50% it's 100%, at 80% it's 400%. The deeper the hole, the more the maths works against you.</p></details>

## Check yourself

<details><summary>1. You buy at $100, sell in a panic at $80, and the price later reaches your $130 target. Was your forecast right? Was your trade?</summary><p>The forecast was right. The trade lost 20%. Being right and making money are different things.</p></details>

<details><summary>2. After a 50% loss, what gain do you need to get back to where you started?</summary><p>100%. Half your money has to double.</p></details>

<details><summary>3. Why does this module start with surviving rather than with finding good trades?</summary><p>Because big losses are hard to recover from and can push you out at the worst moment. Keeping losses small keeps you in the game.</p></details>

<details><summary>4. A 20% loss needs what gain to get back to even?</summary><p>25%. 100 falls to 80, and 80 must rise by 20 to return to 100, which is 25% of 80.</p></details>

<details><summary>5. Can you be right about direction and still lose money?</summary><p>Yes. Entry, size, stop and timing decide the result as well as the forecast.</p></details>

## Try it (no real money)

Use the calculator above to find the gain you'd need after a 10%, 30% and 60% loss. Write the three answers down. Notice how fast the numbers climb.

**Key idea:** Being right isn't the same as making money. Survival comes first.
