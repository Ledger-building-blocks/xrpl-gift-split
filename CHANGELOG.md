# Changelog

Every fix here was found by a round of deliberate attacks against the code, run after the previous round's fixes. Holes are listed only after they're fixed, and each fix comes with a test that proves it.

## Round 76 (December 2026): the build and publish setup

The code can be perfect and still be poisoned on its way to users (the April 2025 xrpl.js package backdoor is exactly this). The setup was already right, but nothing checked it, so 7 kinds of tampering would have gone unnoticed. A new check (`test/attacks76.test.js`, also in every add-on repository) now runs with every test and fails on any of them:

- a dependency not pinned to one exact version, or an install script in package.json;
- a lockfile entry without an integrity hash, or downloaded from anywhere but the npm registry;
- a test workflow that isn't read-only, uses secrets, runs on `pull_request_target`, installs with scripts on, keeps the checkout token, or uses a third-party action.

Also this round: every repository now runs its full test suite automatically on each push (read-only), and GitHub's dependency alerts, secret scanning with push protection and private vulnerability reporting are on.

## Round 75 (December 2026): fee spikes and unknown outcomes

4 attacks on how transactions are sent; all 4 got through before the fix and are blocked now (`test/attacks75.test.js`).

- **Fee spikes.** Every block let the server fill in the fee and paid it, however high, so a congested network or a lying server could charge 1.9 XRP for a transaction that normally costs 0.00001 XRP. Every block now refuses a fee above 0.5 XRP (`MAX_FEE_DROPS`).
- **Unknown outcomes.** If the connection dropped right after a transaction was sent, the error looked like an ordinary failure, so an app could retry and pay or lock money twice. The error is now marked `unknownOutcome: true` and carries the transaction's `hash`, so the app can look it up before trying again. Definite refusals (tem/tef/tel codes, an expired transaction) are not marked.

## Round 68 (December 2026): a review of the least-attacked blocks

This round started from a read-through of the blocks with the fewest attack rounds so far. It found 8 ways in; all 8 got through before the fix and are blocked now (`test/attacks68.test.js`).

- **Proofs that drop out of sight.** Reading an organization's proofs only got the first page (about 100), and a proof that was burned or given away disappeared entirely, so an old photo could be reused without matching. Every page is read now, and `readProofHistory` lists every proof ever minted, including burned and transferred ones.
- **"Independently confirmed" was only a label.** The organization could type a confirmation type into the proof, or list one confirmation several times. A confirmation now counts only when the caller's own check verifies it, and each kind counts once. Payouts were already safe (they always required a separate real check), but ratings and reviews that trusted the label weren't.
- **Broken photo input** given as bad hex was quietly hashed as something else. It's refused now.
- **Loose price caps on conversions.** The most a donor could pay was whatever number the page passed in, so anyone trading just ahead of them (a "sandwich" trade) could take the difference. The cap must now sit within 2% (adjustable) of a live order-book quote from the new `costFor`.

**Upgrading:** `buildProofRecord` takes `verifyConfirmation`, and `payXrpReceiveToken` needs `quotedXrp` (or `acceptAnyPrice: true`).

## Round 66 (December 2026): gift split, the fallback path

3 ways to make a donor and the program pay twice; all 3 got through before the fix and are blocked now (`test/attacks66.test.js`).

- **An error that sounds final but isn't.** If the Batch went through and the connection then said "Temporarily unavailable" or "reconnect disabled", the error check read the message as a "never applied" code (it ignored letter case), so the whole split was sent again as separate payments. Now only an exact `tem`/`tef` result code or `notSupported` allows the fallback.
- **A partly applied Batch.** If some inner payments landed and another failed (the Feb 2026 Batch amendment bug), the fallback re-sent everything. It now runs only when nothing applied; anything else stops and asks a person to settle the rest by hand.

## 0.1.0 — first release (December 2026)

The core of this add-on (atomic-split, dex-convert), after 61 rounds of attacks on the whole collection.

- Every round (what was tried, how much got through before the fix, and what now blocks it) is in [`docs/threat-model.md`](docs/threat-model.md), under "Attacks we ran, and what we fixed".
- This repository's own tests (`npm test`) are the rounds that target these blocks; the full suite (613 attacks, all blocked, plus 137 honest-use checks) is in [xrpl-building-blocks](https://github.com/Ledger-building-blocks/xrpl-building-blocks).

Future rounds are added at the top of this file.
