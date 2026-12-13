---
title: Why does a bigger swap cost more per token?
module: defi-in-practice
order: 20
summary: Change the order size and compare the starting price with what you actually pay.
date: 2026-12-11
needs: wallets-approvals-and-signatures
---

## Why does the price change with the amount?

Suppose a pool has 100 tokens A and 10,000 tokens USD-A. In this fictional example one USD-A is worth $1. The starting price is $100 per A. You have $1,000. Would you get exactly 10 A?

As you take A out, fewer are left for the next part of your order. In this pool each additional A costs a little more. Try a small trade and a large one with the same starting balances. The model leaves out fees.

<div data-lab="swap"></div>

## Where the quote comes from

The **quote** is the amount you expect to receive. The program that sets the price is called an automated market maker, or AMM. This one keeps the two balances multiplied together constant. Other pools use different rules.

<details>
<summary>Follow the $1,000 swap one calculation at a time</summary>

1. Multiply the starting balances. 100 × 10,000 gives 1,000,000.
2. Add your 1,000 USD-A. The pool now has 11,000 USD-A.
3. Divide 1,000,000 by 11,000. About 90.91 A must stay in the pool.
4. Subtract that from the original 100 A. You get about 9.09 A.
5. Divide your $1,000 by the amount received. The average price is $110 per A.

</details>

## Read four numbers

| Quote field | What it tells you |
|---|---|
| Expected amount out | An estimate using the route and pool state at quote time. |
| Price impact | How much the trade itself moves execution away from the pre-trade price. Checking two sizes reveals how quickly the quote deteriorates. |
| Minimum received | The output floor the transaction will accept. A 1.5% tolerance on a 9.09 A quote sets a floor near 8.954 A. |
| Network fee | What it costs to submit on-chain. The swap fee may already be included in the quote. A reverted transaction can still cost gas. |

Slippage is the change between the quoted and realised execution. If 9.09 A was quoted and 9.00 arrived, the shortfall is about **0.99%**. Your size caused the impact already present in the quote. Changes in the pool before inclusion can cause the later shortfall. A wider tolerance permits a worse fill before the transaction reverts.

## Try it

Imagine swapping 100 USD-A in the same pool. Ignoring fees, what arrives and what is the average price? Compare it with the larger swap.

<details>
<summary>See the calculation</summary>

The stablecoin reserve becomes 10,100. The token reserve becomes about 99.0099 A. You receive 0.9901 A at an average of about 101 USD-A per A. The cost per token moved much less than in the 1,000 USD-A example.

</details>

## Check yourself

<details>
<summary>Does the minimum received include a prediction of what you will get?</summary>

It defines the least the transaction can accept under that constraint. Use expected output for the quote and minimum received for the worst allowed output.

</details>

## Sources

- [Uniswap v2 pricing](https://developers.uniswap.org/docs/protocols/v2/concepts/pricing)
- [Uniswap on price impact and slippage](https://support.uniswap.org/hc/en-us/articles/8643794102669-Price-Impact-vs-Price-Slippage)
