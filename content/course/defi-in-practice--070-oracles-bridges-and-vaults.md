---
title: The app shows $1,000. Can you withdraw it?
module: defi-in-practice
order: 70
summary: Trace a withdrawal from the balance on your screen to a price someone will pay.
date: 2026-12-11
needs: where-defi-yield-comes-from, lending-rates-and-liquidation
---

A **vault** is a program that puts deposits to work using a strategy. You might receive a receipt for your share. To get cash out, you first need to exchange that receipt for the underlying tokens. Then you need a way to sell them.

A **bridge** lets value move between networks. An **oracle** supplies information such as a price to a contract. Imagine the bridge is paused, the oracle reports $1, and a local buyer offers $0.92. Which parts of the route still work?

<div data-lab="route"></div>

## Follow the withdrawal one step at a time

A protocol can use another protocol as a building block. A vault might deposit a bridged stablecoin into a lending market and hold a receipt that represents its claim. You see one balance, but each layer answers a different question.

| Layer | Question to investigate |
|---|---|
| Token | What backs it? Can the version on this chain be redeemed, and by whom? |
| Bridge | How does it verify messages or maintain the connection to the underlying asset? What happens if transfers are delayed or paused? |
| Lending market | Where is unused liquidity? Which settings, prices and access controls govern withdrawals and liquidation? |
| Vault | What strategy, fees, limits, upgrade authority and withdrawal path apply? |

A review of one protocol does not cover every layer. An audit describes a review with a scope and date. Check which contracts and version it covered, and whether the position relies on anything outside that scope.

## Understand the price a contract sees

An **oracle** supplies data to a contract. A lender may use its oracle price to calculate borrowing capacity or liquidation eligibility. Your sell quote comes from a venue with its own liquidity. Those prices can differ for a time. For example, some feeds update when a price moves past a specified change or after a maximum update interval. Look up the feed for the exact asset and network, its timestamp, and the protocol's policy when the feed is stale or unavailable.

An oracle can still report a valid reference price while your specific exit quote is poor. A bridge may be delayed while a local swap remains possible. Evaluate each route separately.

## Try it

A fictional vault shows 1,000 units of a bridged stablecoin. The official redemption route pauses. A local DEX quotes $0.92 per unit at your size, and the lending market's oracle still shows $1. What numbers can you use in a stress note?

<details>
<summary>Compare your answer</summary>

The vault balance is 1,000 token units. The estimated local exit is $920 before other costs, assuming the vault can withdraw. The oracle is still reporting $1. Check its timestamp and the lender's feed policy. Record separately whether the vault can redeem its receipt and whether the bridge lets the token reach its original chain.

</details>

## Check yourself

<details>
<summary>Does a new chart price tell you whether a vault can pay withdrawals?</summary>

It helps value the inventory at that venue. Withdrawal depends on the vault, the underlying market and the route the position uses.

</details>

## Sources

- [Ethereum bridge models and risks](https://ethereum.org/developers/docs/bridges/)
- [Chainlink on feed update triggers](https://docs.chain.link/docs/historical-price-data)
- [Aave protocol risk documentation](https://aave.com/docs/resources/risks)
