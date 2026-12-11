# Changelog

Every fix here was found by a round of deliberate attacks against the code, run after the previous round's fixes. Holes are listed only after they're fixed, and each fix comes with a test that proves it.

## Round 66 (December 2026): gift split, the fallback path

3 ways to make a donor and the program pay twice; all 3 got through before the fix and are blocked now (`test/attacks66.test.js`).

- **An error that sounds final but isn't.** If the Batch went through and the connection then said "Temporarily unavailable" or "reconnect disabled", the error check read the message as a "never applied" code (it ignored letter case), so the whole split was sent again as separate payments. Now only an exact `tem`/`tef` result code or `notSupported` allows the fallback.
- **A partly applied Batch.** If some inner payments landed and another failed (the Feb 2026 Batch amendment bug), the fallback re-sent everything. It now runs only when nothing applied; anything else stops and asks a person to settle the rest by hand.

## 0.1.0 — first release (December 2026)

The core of this add-on (atomic-split, dex-convert), after 61 rounds of attacks on the whole collection.

- Every round (what was tried, how much got through before the fix, and what now blocks it) is in [`docs/threat-model.md`](docs/threat-model.md), under "Attacks we ran, and what we fixed".
- This repository's own tests (`npm test`) are the rounds that target these blocks; the full suite (613 attacks, all blocked, plus 137 honest-use checks) is in [xrpl-building-blocks](https://github.com/Ledger-building-blocks/xrpl-building-blocks).

Future rounds are added at the top of this file.
