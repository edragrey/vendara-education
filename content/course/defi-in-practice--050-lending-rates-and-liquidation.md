---
title: What happens when the asset backing a loan falls?
module: defi-in-practice
order: 50
summary: Follow one borrower and one lender. Find the price at which the borrower could lose some of their deposit.
date: 2026-12-11
needs: stablecoin-pegs-and-redemption
---

One person supplies tokens and earns interest. Someone else borrows those tokens and pays the interest. Why would anyone lend to a stranger? In many DeFi markets the borrower first locks up an asset worth more than the loan. That asset is **collateral**.

Suppose you lock up 2 ETH worth $2,000 each and borrow $2,500. The debt stays fixed in this exercise. If 80% of the collateral value drops below your debt, someone can repay part of the loan in exchange for collateral. This is called **liquidation**. The 80% is a rule of this example.

<div data-lab="loan"></div>

## Where lending interest comes from

The more tokens are already on loan, the fewer are available to withdraw right away. If borrowers have taken 8 out of 10 tokens, 80% of the supply is in use. Lenders call that **utilisation**.

<details>
<summary>Optional calculation for the lender’s rate</summary>

A lending market pools supply and can lend a portion to borrowers. Utilisation measures how much of that supply is borrowed. In a simplified market that has lent $2 million of $2.5 million in supply, utilisation is **80%**. That leaves $500,000 unborrowed in this snapshot. Available withdrawals can change with borrowing, repayments and other withdrawals.

Variable rates typically rise as borrowing uses more of the pool. Rate models can rise more steeply beyond a target utilisation. In a simplified pool with a 10% borrow rate, 80% utilisation, and 10% of interest retained by the protocol, suppliers would earn approximately **10% × 80% × 90% = 7.2% annualised** before incentives. Every input can change after you enter.

</details>

## Read two settings before borrowing

The **loan-to-value limit**, or LTV, determines how much the market initially allows you to borrow against collateral. The **liquidation threshold** is the separate limit used to test positions after prices and interest change. In Aave's health factor model, divide collateral value weighted by the liquidation threshold by total debt value. A result below 1 makes the position eligible for liquidation.

In this hypothetical single-collateral example, you supply 2 ETH at $2,000 each and borrow $2,500. The LTV is 70%, so the initial limit is $2,800. The liquidation threshold is 80%. Health factor begins at **$4,000 × 0.80 ÷ $2,500 = 1.28**. With the debt value fixed, the boundary is **$2,500 ÷ (2 × 0.80) = $1,562.50 per ETH**. At $1,500 the health factor is 0.96. A liquidator can repay debt and receive collateral under the protocol's rules.

## Try it

The borrowed units stay near $1, but interest raises the debt to $2,550. Where is the boundary now? Which way did it move?

<details>
<summary>See the calculation</summary>

The threshold is $2,550 ÷ 1.60, or **$1,593.75 per ETH**. It moved closer to the starting price. Debt growth can narrow the margin even if the collateral price has yet to move.

</details>

## Check yourself

<details>
<summary>What if the borrowed token rises in dollar value?</summary>

The same number of borrowed units represents more debt in dollars. Recalculate the health factor using current values for both sides.

</details>

## Sources

- [Aave on health factor and liquidations](https://aave.com/help/borrowing/liquidations)
- [Aave V3 reserve settings and interest rate model](https://aave.com/docs/aave-v3/concepts/reserve)
