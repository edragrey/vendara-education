---
title: What moves a price
module: read-the-market
order: 10
summary: Prices move when buyers or sellers become more eager. Here are the main things that change how eager they are, and why nobody can know all of them in advance.
date: 2026-11-21
section: The chart
needs: what-a-price-is
---

Imagine one buyer wants four shares. Two sellers offer one each at $10. Another offers two at $11. The buyer wants all four immediately and accepts those prices.

<div data-lab="book"></div>

## Why the last price moved

One buyer was enough to move the last trade from $10 to $11. What mattered was how many shares were available at each price and which prices the buyer accepted. Every completed trade has a buyer and a seller. Counting people alone misses the size of their orders.

## The main forces

**1. News and new information.** A company reports earnings, a central bank changes interest rates, an exchange gets hacked. New information makes people change their minds about what something is worth.

**2. Money flowing in or out.** When lots of new money arrives (for example, big funds starting to buy), prices tend to rise. When money leaves, they tend to fall. Interest rates matter here: when safe savings pay more, some money leaves riskier things.

**3. Supply.** In crypto especially, new coins being released (unlocks, rewards) adds sellers. Companies issuing new shares does the same for stocks. More supply needs more buyers just to hold the price steady.

**4. Liquidity.** How much is waiting in the order book. In a thin market a small order can move the price a lot. In a deep one it barely moves.

**5. Forced buying and selling.** Remember liquidations? When many leveraged traders get closed out together, the exchange sells (or buys) for them, which pushes the price further and can trigger the next wave.

**6. Sentiment.** How people feel. Fear makes people sell quickly; excitement makes them buy quickly. Stories and hype (see narratives and hype cycles later in this module) work through this.

## A hypothetical day

> **Hypothetical example.** A made-up coin on a made-up day.

1. Morning: quiet. Few orders, small moves.
2. News: a big exchange says it will list the coin. Lots of buyers arrive. Price jumps 15%.
3. Afternoon: early buyers take profits. More sellers. Price gives back half.
4. Evening: a sharp dip triggers a wave of liquidations on leveraged longs. Price drops a further 8% in minutes, then steadies.

Four different forces in one day. Only one of them was "news".

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "One hypothetical day, four forces",
 "alt": "Animation of the hypothetical day: a quiet morning around $100, a jump of 15% to $115 on listing news, profit-taking back to about $107.50, then a liquidation wave down about 8% to about $99.",
 "y": {
  "min": 94,
  "max": 120,
  "unit": "$",
  "ticks": 5
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 100],
    [1, 100.4],
    [2, 99.8],
    [3, 100.2],
    [4, 100.1],
    [5, 108],
    [6, 113],
    [7, 115],
    [8, 112],
    [9, 109.5],
    [10, 107.5],
    [11, 108],
    [12, 107.5],
    [13, 104],
    [14, 99.5],
    [15, 99.2],
    [16, 99.6]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [4, 7, 12]
  }
 ],
 "steps": [
  {
   "note": "**Morning:** few orders, small moves."
  },
  {
   "note": "**News:** a big exchange will list the coin. Buyers arrive: **+15%**."
  },
  {
   "note": "**Afternoon:** early buyers take profits. Half the jump is given back."
  },
  {
   "note": "**Evening:** a dip triggers liquidations on leveraged longs: **−8%** in minutes."
  }
 ],
 "provenance": {
  "constructed": true
 }
}
```

## The honest part: nobody sees all of it

You will never know every reason a price moved. Big funds don't announce their orders. Forced selling isn't on the news. Often, explanations in headlines are written **after** the move, to fit it.

That's why this course never tells you where a price will go. What you **can** do is understand the forces, notice which ones are active, and size your trades (Survive first) so that being wrong is affordable.

## Common mistakes

- Looking for one cause of every move.
- Assuming the news you see is the news the market already knew.
- Treating a good explanation after the fact as a prediction.

## Go deeper

<details><summary>Expectations are priced in</summary><p>Prices often move when reality differs from what the market expected, not when something merely good or bad happens. That's why 'good news, price down' occurs.</p></details>

## Check yourself

<details><summary>1. A price rises sharply with no news at all. Is that possible?</summary><p>Yes. A large buyer, a thin order book, or forced buying from leveraged traders can all move prices without any headline.</p></details>

<details><summary>2. Why might lots of new coins being released push a price down?</summary><p>More supply means more potential sellers. It takes more buyers just to keep the price where it is.</p></details>

<details><summary>3. You read a headline explaining exactly why the market fell. Should you trust it completely?</summary><p>Treat it as one possible reason. Many explanations are written after the move, and some forces, like big orders or liquidations, rarely make the news.</p></details>

<details><summary>4. Name two forces that move prices.</summary><p>For example news, scheduled data, supply and demand, sentiment, and large orders.</p></details>

<details><summary>5. Why plan for being wrong?</summary><p>You can never see all the forces, so every trade needs a stop and a size you can live with.</p></details>

## Try it (no real money)

Next time you see a big daily move in any market, write down which of the six forces you think played a part. Then look for at least two sources explaining it. Do they agree?

**Key idea:** Prices move when buyers or sellers become more eager. You can learn the forces, but you'll never see all of them, so plan for being wrong.
