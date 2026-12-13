---
title: "FOMO: the fear of missing out"
module: the-traders-mind
order: 110
summary: Why watching a price run without you feels so painful, what it makes people do, and three simple habits that take the sting out of it.
date: 2026-11-21
needs: a-pre-trade-checklist
section: Protect yourself
---

Your watchlist shows a 35% rise. You did not buy. You feel as if you have just lost money. Before you make a decision, check what actually changed in your account.

<div data-lab="fomo"></div>

## One word first

**FOMO** (fear of missing out) is the anxious urge to jump into something because it's moving and other people seem to be making money without you.

## What it feels like

You've been watching a coin. You didn't buy. It's up 20% today, then 35%. Your feed is full of people celebrating. Something in your chest says: **now, before it's too late**.

That feeling is normal. Almost every trader knows it. The problem is what it pushes you to do.

## What FOMO makes people do

- **Buy after a big move**, often near a short-term high, because that's when the feeling is strongest.
- **Skip the plan.** No setup, no clear stop, just "get in".
- **Trade too big**, to "make up for" the gains already missed.
- **Pick a stop that's far too wide** (or none), because the price is moving so fast.

Each of those breaks a rule from the first three modules.

> **Hypothetical example.** A made-up coin, a made-up beginner.

The coin runs from $1.00 to $1.60 in two days. The beginner buys at $1.55 with no stop. Two days later it's back at $1.20. That's a −23% loss on a trade that never had a plan, made because of a feeling.

```viz
{
 "type": "chart",
 "x": "index",
 "xTicks": [],
 "padRight": 18,
 "title": "Buying the feeling",
 "alt": "Animation of the made-up coin: it runs from $1.00 to $1.60 in two days. The beginner buys at $1.55 with no stop. Two days later it is back at $1.20, a 23% loss.",
 "y": {
  "min": 0.8,
  "max": 1.8,
  "unit": "$",
  "tickDecimals": 2,
  "ticks": 6
 },
 "series": [
  {
   "kind": "line",
   "data": [
    [0, 1.0],
    [1, 1.08],
    [2, 1.15],
    [3, 1.27],
    [4, 1.36],
    [5, 1.48],
    [6, 1.6],
    [7, 1.55],
    [8, 1.47],
    [9, 1.38],
    [10, 1.33],
    [11, 1.24],
    [12, 1.2]
   ],
   "tone": "ink",
   "step": 1,
   "breaks": [7]
  }
 ],
 "marks": [
  {
   "x": 7,
   "y": 1.55,
   "dir": "down",
   "len": 12,
   "label": "Buys at $1.55, no stop",
   "anchor": "start",
   "tone": "blue",
   "step": 2
  },
  {
   "x": 12,
   "y": 1.2,
   "dir": "up",
   "len": 16,
   "label": "$1.20: −23%",
   "anchor": "end",
   "tone": "loss",
   "step": 3
  }
 ],
 "steps": [
  {
   "note": "**Two days:** $1.00 to $1.60. Everyone seems to be winning."
  },
  {
   "note": "**The feeling peaks:** the beginner buys at $1.55, no plan, no stop."
  },
  {
   "note": "**Two days later:** $1.20. **−23%** on a trade that never had a plan."
  }
 ],
 "provenance": {
  "constructed": true,
  "text": "Constructed example: the prices are made up."
 }
}
```

## Why it's so strong

Seeing a gain you didn't get can feel like a **loss**, even though you didn't lose anything. Social media makes it worse: you see the winners posting, not the people who bought late or lost. And price moves fast, which makes waiting feel risky, even though *not trading* costs nothing.

## Three habits that help

**1. Name it.** When you feel the urge, say "this is FOMO". Naming a feeling makes it easier to watch instead of obey.

**2. Run the checklist anyway** (see the pre-trade checklist lesson in Build a system). If it's a real trade, it'll pass all six gates. If you can't place a stop or the reward-to-risk is poor because the price already ran, the checklist gives you a calm "no".

**3. Remember there's always another trade.** Markets open every day. Missing one move costs you nothing. Chasing it can cost a lot.

## Common mistakes

- Buying after a big move because you can't bear to miss it.
- Skipping the stop to get in quickly.
- Sizing up to 'make up' for missed gains.

## Go deeper

<details><summary>Why social media feeds it</summary><p>Feeds show wins and hide losses. You see winners celebrating and not the many who lost, which makes missing out feel worse than it is.</p></details>

## Check yourself

<details><summary>1. A coin is up 40% today and you didn't buy. You feel you must get in now. What is that?</summary><p>FOMO. A normal feeling, but not information about whether the trade is good.</p></details>

<details><summary>2. Why does FOMO often lead to buying near a high?</summary><p>Because the urge is strongest right after a big move, which is often when a lot of the move has already happened.</p></details>

<details><summary>3. What does missing a move actually cost you?</summary><p>Nothing. You didn't lose money. It only feels like a loss.</p></details>

<details><summary>4. You missed a coin that rose 40%. How much did you lose?</summary><p>Nothing. Your money is where it was.</p></details>

<details><summary>5. What's the first of the three habits?</summary><p>Name it: 'This is FOMO.'</p></details>

## Try it (no real money)

For the next week, every time you feel the urge to jump into something because it's moving, write down: what, the price, and "FOMO". A week later, check those prices. Notice how many you're glad you didn't chase.

```practice
{
 "id": "mind-fomo-log",
 "title": "Name one urge to chase",
 "intro": "The next time you feel the urge to jump into something because it is moving, fill this in before you do anything. One week later, come back and fill in the last box.",
 "fields": [
  {
   "key": "what",
   "type": "text",
   "label": "What is moving?"
  },
  {
   "key": "price",
   "type": "number",
   "label": "Its price when I felt the urge",
   "unit": "$",
   "step": "any"
  },
  {
   "key": "feel",
   "type": "text",
   "label": "What I feel, in a few words"
  },
  {
   "key": "later",
   "type": "number",
   "label": "Its price a week later",
   "unit": "$",
   "hint": "Fill this in when you come back.",
   "step": "any"
  }
 ],
 "revisit": {
  "days": 7,
  "prompt": "Look up the price now and fill in the last box. Are you glad you did not chase it?"
 }
}
```

**Key idea:** FOMO is a feeling, not a signal. Name it, run your checklist, and remember that missing a move costs nothing.
