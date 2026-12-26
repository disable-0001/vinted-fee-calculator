import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { FEES, fee, priceFor } from "./docs/fees.js";
assert.deepEqual(fee(100, "ES"), [5.7, 5.7]);
assert.deepEqual(fee(100, "GB"), [3.3, 8.8]);
for (const c of Object.keys(FEES)) for (const t of [3, 10, 19.99, 50, 333.33]) {
  const p = priceFor(t, c, 2), sum = (x) => Math.round((x + fee(x, c)[1] + 2) * 100) / 100;
  if (p) assert.ok(sum(p) <= t && sum(p + 0.01) > t, `${c} ${t} ${p}`);
}
const csv = readFileSync("vinted-fees.csv", "utf8").trim().split("\n");
assert.equal(csv.length, 27);
console.log("ok");
