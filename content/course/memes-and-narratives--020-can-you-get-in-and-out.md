---
title: Can you get in and out?
module: memes-and-narratives
order: 20
summary: Read buy and sell quotes, account for execution costs and spot missing information.
date: 2026-12-11
needs: volume-and-liquidity
---

You spend $100 on a token. The chart has barely moved. Selling immediately would bring back $93.50 before network costs. Where did the difference come from?

<div data-lab="exit"></div>

## Start with the exit quote

The last price on a chart came from a trade that already happened. To estimate what you could sell for, get a quote for the amount you would hold. A small order and a large order can get very different average prices. A token's market capitalization gives no direct estimate of how much you can sell into its pool.

**Price impact** is the change in price caused by your own order. **Slippage** is the difference between the price you were quoted and the price you actually got. Make sure you know which fees are already in a quote and which are charged separately. [Uniswap Labs on price impact and slippage](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)

## Check the token and the holders

Tokens can share a name or ticker. Match the chain and contract address against a credible source before using a chart or quote. Check if the supply is concentrated. A pool address, an exchange wallet and a single holder can all look like large addresses on an explorer, so keep any uncertain labels in your notes. Holder counts alone cannot tell you who controls the supply.

## Work the numbers

Here is a hypothetical round trip with **no change in the market** between quotes.

| Quote | Amount |
|---|---:|
| Spend to buy 94 tokens, pool fees included | $100.00 |
| Sell quote for all 94 tokens, pool fees included | $93.50 |
| Separate network cost per transaction | $0.65 |

If both quotes held, the buy would cost **$100.65** and the sale would return **$92.85** after the second network fee. The round trip would cost **$7.80** before any adverse move. A quote is an estimate at a point in time.

## Check yourself

<details>
<summary>If the chart is flat, how could this round trip still lose $7.80?</summary>

The quoted buy and sell prices already reflect trade size and pool fees. The separate network costs add to the difference. A flat chart does not make the entry and exit equally priced.

</details>

<details>
<summary>What changes if the sell route shows an error?</summary>

The exercise has no usable exit quote. Mark the estimate as unknown and leave the trade as a pass while you investigate.

</details>
