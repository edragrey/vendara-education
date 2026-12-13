---
title: "What a stock index is (the S&P 500)"
module: the-big-markets
order: 10
summary: An index is a calculation, not something you can buy. How the S&P 500 is built, why big companies count more, and what that means when you read "the market is up".
date: 2026-12-07
section: Stocks
needs: crypto-stocks-and-commodities
---

A headline says stocks rose. Two of the three companies you follow fell. Could the headline still be right? Try combining three companies into one number.

<div data-lab="index"></div>

## Two words first

A **stock** is a small piece of ownership in a company.

A **stock index** is a list of stocks plus a rule for turning their prices into one number. The index is only that calculation. You cannot buy "the index" itself. You can buy products that follow it, such as index funds or ETFs (see [What an ETF is](/course/start-here/what-an-etf-is/)).

## The S&P 500

The **S&P 500** follows 500 large companies listed in the United States. The firm that runs it, S&P Dow Jones Indices, picks the companies by published rules.

It is **weighted by market value**. A company's **market value** (or market cap) is its share price times the number of its shares. In the S&P 500 the count only includes shares that are available to ordinary investors, not shares locked away by founders or governments. So a company worth ten times more than another has about ten times the effect on the index.

**Why it is built this way:** the index tries to describe what a dollar invested across the big US companies would have done. A dollar in a huge company is a bigger bet than a dollar in a small one, so the huge company counts for more.

## What this means for you

The index is **not** 500 equal votes, and it is **not** the whole economy. A few very large companies can move it a lot.

> **Hypothetical example.** An index holds three companies. A is worth $600, B is worth $300 and C is worth $100 (a total of $1,000). In one day A rises 2%, B falls 1% and C falls 3%. The index changes by 60% × 2% + 30% × (−1%) + 10% × (−3%) = **+0.6%**. Yet two of the three companies fell, and the simple average of the three moves is −0.7%.

```viz
{
 "type": "bars",
 "unit": "%",
 "dec": 1,
 "signed": true,
 "title": "One big winner lifts the index while most stocks fall",
 "alt": "Bar chart of the hypothetical example. Company A (60% of the index) gains 2.0%, B (30%) loses 1.0%, C (10%) loses 3.0%. The index gains 0.6% while the plain average of the three companies is down 0.7%.",
 "rows": [
  {"label": "A: 60% of the index", "value": 2, "tone": "gain"},
  {"label": "B: 30% of the index", "value": -1},
  {"label": "C: 10% of the index", "value": -3},
  {"label": "The index (weighted by size)", "value": 0.6, "tone": "gain"},
  {"label": "Plain average of the three", "value": -0.7}
 ],
 "caption": "Weights decide whose move counts. Market breadth shows how many stocks are really taking part.",
 "provenance": {"math": true, "text": "Arithmetic on a made-up example."}
}
```

## Common mistakes

- Thinking "the index is up" means most stocks are up. It may only mean the biggest ones are.
- Thinking you can trade the index directly. You trade a fund, a future or an option that follows it. Each has its own costs and risks.
- Treating the S&P 500 as the whole economy. It leaves out small companies, private companies and other countries.

## Key takeaway

An index is a weighted calculation. Always ask: who has the biggest weight, and what did the rest do?
