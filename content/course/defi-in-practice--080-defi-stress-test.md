---
title: Can either position pass your $25 loss limit?
module: defi-in-practice
order: 80
summary: Make a decision, change the price of one stablecoin and check the result against your rule.
date: 2026-12-11
needs: stablecoin-pegs-and-redemption, liquidity-pools-and-impermanent-loss, oracles-bridges-and-vaults
---

## Read the case before opening the stress scenario

Everything in this exercise is fictional. USD-A and USD-B both trade at $1 today. You have a simulated $2,000 and are comparing two 30-day positions. Your exercise rule caps the loss in a stress scenario at **$25** relative to holding USD-A. Assume USD-A holds $1 in both scenarios.

| Position | Assumptions |
|---|---|
| Lend USD-B | Supply 2,000 USD-B at 6% annual simple interest, paid in USD-B. Total entry and exit costs are $6. |
| Provide liquidity | Supply 1,000 USD-A and 1,000 USD-B to a full-range constant-product pool. Assume $10 in fees for this toy model and $8 in total entry and exit costs. |
| Keep USD-A | Remain in the exercise's $2,000 comparison position. |

At $1 for both coins, the lending position would end near **$2,003.86** after costs. The LP position would end at **$2,002** after fees and costs. Write down what could make the trade rules fail and one piece of evidence about redemption you would need before proceeding.

<div data-lab="stress"></div>

<details>
<summary>Check the assumptions behind the 30-day scenario</summary>

USD-B ends at $0.90. The withdrawal paths are open in this fictional scenario. You can sell at that price. Keep the same interest, fee and cost assumptions. The pool has rebalanced to the new price. Estimate what each position would return and whether the $25 rule holds.

</details>

<details>
<summary>See the worked comparison</summary>

The lender receives about 2,009.863 USD-B, worth about $1,808.88 before costs and **$1,802.88** after costs. Loss versus the baseline is about $197.12.

The pool reserve product starts at 1,000,000. At the new price, the USD-A reserve equals 0.90 times the USD-B reserve. This implies about 948.68 USD-A and 1,054.09 USD-B, worth **$1,897.37** before fees. Adding $10 and subtracting $8 gives about **$1,899.37**. Loss versus the baseline is about $100.63.

Holding the two original pool assets would be worth $1,900. The much larger loss versus the all-USD-A baseline comes mostly from exposure to USD-B. Both positions fail the $25 rule under the stated scenario. Passing both positions fits the rule. Waiting also fits if you specify what new evidence would change your assumptions.

</details>

## Write the review

Record what your comparison included, how much either return depends on the peg and what changes would warrant a new analysis.

## Check yourself

<details>
<summary>Why compare the LP with both holding USD-A and holding the original two assets?</summary>

The all-USD-A baseline shows the choice you were considering. The two-asset hold isolates how pooling changed your inventory relative to owning the same tokens outright. The two comparisons answer different questions.

</details>
