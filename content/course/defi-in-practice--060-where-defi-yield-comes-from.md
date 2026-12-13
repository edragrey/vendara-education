---
title: How much of the advertised return do you keep?
module: defi-in-practice
order: 60
summary: Translate an annual rate into 30 days of income, then subtract the costs of getting in and out.
date: 2026-12-11
needs: lending-rates-and-liquidation, liquidity-pools-and-impermanent-loss
---

A screen offers 4% a year plus reward tokens. Would that cover $8.50 of costs in a month? Start with the dollars you could actually take home. Then check who pays them.

In this simulation the starting $2,000 keeps its value. Simple interest for 30 days is $2,000 × 0.04 × 30 ÷ 365, about $6.58. The reward is paid in a separate token. Change what you can sell that reward for.

<div data-lab="yield"></div>

## Ask who pays

| Source of return | Who pays and why | What can change |
|---|---|---|
| Lending interest | Borrowers pay to use capital. | Utilisation, rates, collateral quality and access to withdrawals. |
| Swap fees | Traders pay to exchange assets. Active liquidity receives its allocated share. | Trading activity, competition, pool composition and time in range. |
| Token incentives | A protocol distributes tokens to attract activity. | The reward schedule, token price, dilution and whether rewards can be sold at the displayed price. |
| Vault strategy | The vault deploys assets into one or more strategies and passes through the result. | Underlying returns, the vault's fees, debt or leverage, and its withdrawal rules. |

For every rate, identify its lookback window and calculation. **APR** is an annualised rate without compounding. **APY** includes a compounding assumption. Both may extrapolate a short period. A 5% APR that actually compounds daily at an unchanged rate would be about 5.13% APY. Frequent compounding can have costs.

## Estimate the return for your holding period

Suppose a fictional $2,000 position earns 4% APR in its base asset. You plan to hold for 30 days and the asset stays at its starting price. Base interest is **$2,000 × 0.04 × 30 ÷ 365 ≈ $6.58**. The platform projects another $8 in incentives, but your scenario assumes they will sell for $4. Entry, claim and exit together cost $8.50.

Your estimated net is **$6.58 + $4 − $8.50 = $2.08**, under these assumptions. Double-check whether a projected base rate has already included the reward and whether costs can increase near exit. A zero-incentive scenario under the same assumptions produces a $1.92 net loss. Neither scenario includes a change in the principal's value.

## Try it

Recompute the 30-day net if the base rate drops to 2% after you enter and the average over the whole period is 2%. Keep the other assumptions.

<details>
<summary>See the calculation</summary>

Base interest is about $3.29. After $4 of rewards and $8.50 of costs, the result is **about −$1.21**. A lower base rate can erase the small margin even with some incentives.

</details>

## Check yourself

<details>
<summary>What information does a single advertised APY leave out?</summary>

It leaves you with questions about who pays, how the rate was measured, the asset in which you are paid, the assumptions about reinvestment, your costs, and the risks to principal or exit.

</details>

## Sources

- [Aave on supply interest](https://aave.com/help/supplying/supply-tokens)
- [Uniswap on liquidity-provider risk](https://support.uniswap.org/hc/en-us/articles/37113550065549-What-are-the-risks-when-providing-liquidity)
