---
title: What is DeFi? Try your first swap
module: defi-in-practice
order: 10
summary: Use a simulated wallet to swap two tokens. Find out who supplies them and what the first click allows.
date: 2026-12-11
---

## Who gives you the other token?

A **token** is a digital unit you can hold or transfer. Imagine you have 100 units of token A. You want to trade 20 of them for token B. On a centralised exchange, a company keeps track of your account and matches orders. What if you could make that exchange through software that anyone can inspect?

**DeFi** is short for **decentralised finance**. People use programs on a shared network to do things like exchange tokens, lend or borrow. A **blockchain** is the shared record of balances and transactions. A **smart contract** is a program on that network that follows rules written in code.

For this trade, other people have put both kinds of token into a shared supply called a **pool**. You send one kind in and get the other kind out. This exchange is called a **swap**. The contract calculates how many tokens the pool will give you. You rely on that code to work correctly. A bug or a malicious instruction can still cost you money.

## The first click

The website shows a quote of 10 B for 20 A. Your **wallet** is the tool you use to sign instructions with your private key. Your balances are recorded on the network. Imagine the wallet asks how many A the swap contract may spend.

In this simulation the contract is known, the quote stays fixed and we ignore fees. The two tokens are fictional. You can repeat the exercise with a different spending limit.

<div data-lab="wallet"></div>

## What did you agree to?

An **approval** gives a particular address permission to spend a particular token up to a limit. A **swap** actually exchanges the tokens. In this example, granting permission alone leaves your 100 A untouched.

After the swap you have **80 A and 10 B**. A limit of 20 A leaves no unused permission. A limit of 100 A leaves permission for another 80 A. Both choices produce exactly the same balances. Closing the website leaves any remaining permission in place.

## When would you stop?

Suppose you expect to exchange 20 A. The request names an address you cannot verify and asks for unlimited access. What would you check before doing anything else?

<details>
<summary>Compare your reasoning</summary>

Leave it unsigned. Check the network, the token's contract address and the address allowed to spend it against the project's official documentation. A familiar symbol or logo can appear on a different token. Even a small limit gives the wrong address some authority.

</details>

<details>
<summary>Optional detail for Ethereum wallets</summary>

Many tokens on Ethereum follow rules called ERC-20. The remaining spending limit is called an allowance. Some tokens support a signed message called a permit (ERC-2612). Someone else can submit that signature later to set an allowance. Read message requests as carefully as transaction requests, including any deadline. Revoking an active allowance can stop future spending under it. It cannot undo a completed transfer.

</details>

## Check yourself

<details>
<summary>You approve 50 A, swap 20 A and disconnect. Under these rules, how much permission remains?</summary>

30 A. Subtract the 20 A spent from the limit of 50 A. Your balance, if you started with 100 A, is 80 A. Balance and permission answer different questions.

</details>

Next, change the size of your swap and see why doubling what you send can give you less than twice as much back.

## Sources

- [Ethereum introduction to DeFi](https://ethereum.org/en/defi/)
- [Ethereum ERC-20 token standard](https://eips.ethereum.org/EIPS/eip-20)
- [Ethereum ERC-2612 signed approvals](https://eips.ethereum.org/EIPS/eip-2612)
- [Ethereum guide to reviewing and revoking token access](https://ethereum.org/guides/how-to-revoke-token-access/)
