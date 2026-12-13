---
title: Can you sell a one-dollar token for a dollar?
module: defi-in-practice
order: 40
summary: Separate a stablecoin’s target price from what a buyer will actually pay.
date: 2026-12-11
needs: swap-pricing-and-execution
---

A **stablecoin** is a token designed to track a reference value. For a dollar stablecoin the target, or **peg**, is $1. Imagine you hold 1,000 tokens. The only buyer available offers $0.94 each. How much can you get today?

Selling to a buyer and asking the issuer to exchange tokens for dollars are different ways out. The second is called **redemption**. There may be conditions on who can do it, for how much and how quickly.

<div data-lab="peg"></div>

## Look for the mechanism

What would happen if many holders wanted to leave at once?

| Design | What may support the peg | What to look up |
|---|---|---|
| Fiat reserve-backed | Eligible participants can mint or redeem through an issuer with reserve assets. | Reserve composition and reporting, custody, redemption eligibility, limits and timing. |
| Crypto-backed | Collateral and liquidation rules support outstanding tokens. Some systems also offer redemption or conversion. | Collateral quality and concentration, who sets prices, and what happens during a sudden sell-off. |
| Algorithmic or incentive-based | Supply changes, conversions or incentives attempt to steer the price. Designs can combine mechanisms. | What value can actually be redeemed, who bears a shortfall, and whether the mechanism still functions when confidence drops. |

## Separate the redemption route from the exit quote

An advertised redemption value is a statement about a mechanism and its terms. The executable market price depends on the network, venue, available liquidity and trade size. If a token trades at $0.94, a trader who can buy and redeem for $1 might close part of the gap. That depends on fees, settlement time, access and confidence in redemption. A token arriving through a bridge can add a separate redemption dependency.

A drop below the target is a **depeg**. It can be short-lived or persistent. Look up the price for the exact token contract, the timestamp and size of the quote, and whether you can reach the redemption route during stress.

## Try it

A fictional stablecoin lending deposit of 1,000 units earns 6% annual simple interest for 30 days. At exit the token trades at $0.94. Interest is paid in the same token. What is the position worth before withdrawal costs?

<details>
<summary>See the calculation</summary>

Interest is about 4.93 units. The 1,004.932 units are worth **about $944.64**. The rate describes extra units of the token. The exit price determines their dollar value.

</details>

## Check yourself

<details>
<summary>What would you check if two tokens use the same ticker on different chains?</summary>

Identify both contract addresses and how each version was issued. Check who can redeem it, whether a bridge stands in the redemption path, and the sell quote on your chain.

</details>

## Sources

- [Ethereum overview of stablecoin mechanisms](https://ethereum.org/stablecoins/)
- [Circle reserve disclosures, an example of issuer reporting](https://www.circle.com/transparency)
