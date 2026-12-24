# XRPL Gift Split

[![tests](https://github.com/Ledger-building-blocks/xrpl-gift-split/actions/workflows/test.yml/badge.svg)](https://github.com/Ledger-building-blocks/xrpl-gift-split/actions/workflows/test.yml)

> **Status: Testnet only. Not audited.** These blocks have been attacked on purpose, many times, and every hole found was fixed and written up in the changelog. That is not a security audit, and no outside auditor has reviewed this code yet. Don't put real money through it.

A gift and its whole split land together or not at all.

## Why this exists

When a gift is divided (say most to programs, some to a reserve, some to running costs), sending it as separate payments means one can succeed while another fails, and the books stop matching the promise. XRPL's Batch transactions let all of it settle as one all-or-nothing unit. This add-on does that safely, and lets a giver pay in XRP while the organization receives a stablecoin in the same payment.

## What's inside

| File | What it does |
|---|---|
| `blocks/atomic-split.js` | Settles a gift and its split as one all-or-nothing Batch, confirming every inner payment on the ledger. A co-signer checks exactly what it's signing first: no extra payouts, partial-payment tricks, wrong assets or other accounts riding along. Rounding can only ever favour the main share. |
| `blocks/dex-convert.js` | A giver pays XRP; the organization receives a stablecoin in the same payment. The most the giver can pay must sit within a small margin of a live order-book price (`costFor`), so nobody trading just ahead of them can skim the difference. |

## Quick start

```js
import { settleGift } from "./blocks/atomic-split.js";

const r = await settleGift(client, { source: giver, program, reserveAddr, opsAddr, amount: 100,
  shares: { reserve: 0.10, ops: 0.10 }, makeAmount: v => String(Math.round(v * 1e6)) });
console.log(r.batched ? "one all-or-nothing Batch" : "separate payments", r.hash);
```

## How it's been tested

`npm test`: **140 attacks, all blocked**, and 22 honest checks: a copy of the 2026 Batch amendment bug, a supply-chain check on the xrpl library, and double-payment attempts through the fallback path (an error that sounds final but isn't, a partly applied Batch). The full suite adds rounding attacks, partial payments, token look-alikes and random-input stress tests.

## Where this can go next

- Recurring gifts.
- Splits that change with volume.
- Multi-currency gifts.
- Payroll and revenue-sharing uses beyond giving.

## Part of XRPL Building Blocks

This add-on is one piece of [XRPL Building Blocks](https://github.com/Ledger-building-blocks/xrpl-building-blocks), open tools for putting real-world money flows on the XRP Ledger so anyone can follow a dollar. That repository has every add-on together, the full attack suite, a live Testnet demo, a Testnet test page and the threat model. The watchdog that reads the ledger for warning signs is [Ledger Watch](https://github.com/Ledger-watch/ledger-watch).

**Status:** this is the core, not the finished building. It's tested hard but not yet audited by an outside firm. Use it on Testnet first. Ideas, issues and forks are welcome.

## How this was built

This project was built with AI assistance: the code, tests and attack rounds were written with Anthropic's Claude, directed and reviewed by the maintainer. Every claim in this README is backed by a test you can run yourself with `npm test`. That's the point: you shouldn't have to trust who wrote it, only what the tests show.

## License

Apache-2.0. See `LICENSE`.
