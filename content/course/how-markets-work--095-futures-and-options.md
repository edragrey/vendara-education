---
title: "Futures and options in plain words"
module: how-markets-work
order: 95
summary: Futures and options are contracts based on a price, not the asset itself. Here is what each one is, why people use them, and why options are not for beginners.
date: 2026-11-27
needs: crypto-stocks-and-commodities, going-long-and-short
---

Imagine agreeing today to buy a barrel of oil next month for $80. Now imagine paying a small fee for the choice to buy it at that price. If oil falls to $70, the difference between a promise and a choice matters.

<div data-lab="contract"></div>

## Two words first

- **Derivative:** a contract based on the price of another asset, such as oil, a stock or a coin.
- **Contract:** an agreement with set terms. You trade the agreement, not the asset.

## Futures

A **future** is an agreement to buy or sell something at a set price on a set date. You don't need to take delivery; most traders close the contract before it ends and keep the profit or loss.

> **Hypothetical example.** An oil future says "buy 1,000 barrels at $80 on the last day of next month". If oil rises to $90, the contract has gained $10 per barrel, or $10,000. If oil falls to $70, it has lost the same. Both sides are **obliged** to settle.

Why use them?
- **Hedging:** a farmer can lock in a price for the crop; an airline can lock in a fuel price.
- **Speculation:** traders bet on price going up or down, often with leverage.

In crypto, the common version is the **perpetual future**, which has no end date. It has funding payments and liquidation risks, which are explained in the leverage lessons.

## Options

An **option** gives you the **right, but not the obligation**, to buy or sell at a set price before a set date.

- A **call** is the right to buy.
- A **put** is the right to sell.
- You pay a fee called the **premium** to get that right.

> **Hypothetical example.** A call costs $2 per share and lets you buy at $50. At expiry, if the stock is $60, the right is worth $10 per share. Subtract the $2 premium for a net gain of $8. At $50 or less the call expires worthless and the buyer loses the $2 premium. We ignore fees.

Selling options is a different story: the seller takes the premium but can face very large losses.

```viz
{
 "type": "chart",
 "x": "index",
 "padRight": 18,
 "xTicks": [
  {
   "x": 45,
   "label": "$45"
  },
  {
   "x": 50,
   "label": "$50"
  },
  {
   "x": 55,
   "label": "$55"
  },
  {
   "x": 60,
   "label": "$60"
  }
 ],
 "xLabel": "Stock price when the option ends",
 "title": "The $2 call at $50, when it ends",
 "alt": "Profit or loss of the hypothetical call option at expiry. Below $50 it loses the $2 premium. It breaks even at $52 and gains $8 at $60.",
 "y": {
  "min": -4,
  "max": 12,
  "unit": "$",
  "ticks": 5
 },
 "levels": [
  {
   "y": 0,
   "tone": "muted",
   "dash": false
  },
  {
   "y": -2,
   "tone": "loss",
   "label": "Most you can lose: −$2, the premium",
   "align": "left",
   "below": true
  }
 ],
 "series": [
  {
   "kind": "line",
   "data": [
    [45, -2],
    [50, -2],
    [60, 8]
   ],
   "tone": "blue"
  }
 ],
 "marks": [
  {
   "x": 52,
   "y": 0,
   "dir": "down",
   "len": 22,
   "label": "Break-even: $52",
   "anchor": "end"
  },
  {
   "x": 60,
   "y": 8,
   "dir": "down",
   "len": 20,
   "tone": "gain",
   "label": "+$8 at $60",
   "anchor": "end"
  }
 ],
 "caption": "Buying the call: the loss is capped at the premium, but the stock has to move far enough, in time.",
 "provenance": {
  "math": true
 }
}
```

## Why options are not for beginners

- They depend on price, time **and** volatility, so they are hard to value.
- Most options expire worthless, because the move you need often doesn't happen in time.
- Selling them can lose far more than you put in.

You don't need options to be a good trader. Learn spot and simple trades well first.

## Common mistakes

- Buying cheap, short-dated options as "lottery tickets" and calling it a plan.
- Selling options for the premium without understanding the loss risk.
- Treating a future like owning the asset. It can be liquidated, and it can end.

## Go deeper

<details><summary>Why do futures prices differ from spot?</summary><p>A future for a later date often trades slightly above or below the spot price. The gap reflects things like interest and storage costs. You don't need the details yet, only to know the two prices are linked but not identical.</p></details>

## Check yourself

<details><summary>1. What is a derivative?</summary><p>A contract whose value comes from the price of another asset.</p></details>

<details><summary>2. What is the difference between a future and an option?</summary><p>A future is an obligation to trade at a set price on a date. An option is a right, not an obligation.</p></details>

<details><summary>3. What is the most you can lose when buying an option?</summary><p>The premium you paid.</p></details>

<details><summary>4. What is a call, and what is a put?</summary><p>A call is the right to buy at a set price; a put is the right to sell.</p></details>

<details><summary>5. Why is selling options dangerous for beginners?</summary><p>You collect a small premium but can face very large losses.</p></details>

## Try it (no real money)

Look up an option chain for a well-known stock on a free site. Find one call and one put. Write down the premium, the set price and the expiry date, and the move needed for the call buyer to break even.

**Key idea:** Futures are obligations tied to a price; options are rights you pay for. Both are tools for experienced traders, and neither is needed to start.
