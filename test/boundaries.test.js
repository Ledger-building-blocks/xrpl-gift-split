import assert from "node:assert/strict";
import { splitAmounts } from "../blocks/atomic-split.js";
for (const cents of [1, 2, 3, 99, 100, 101]) {
  const {aid, reserve, ops} = splitAmounts(cents / 100, { reserve: 0.5, ops: 0.5 });
  assert.equal(Math.round(aid * 100), cents % 2);
  assert.equal(Math.round((reserve + ops + aid) * 100), cents);
}
