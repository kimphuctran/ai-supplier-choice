const model = require('./model.js');
const assert = require('node:assert/strict');
const near = (x, y) => assert.ok(Math.abs(x - y) < 1e-9, x + ' differs from ' + y);
const cards = r => r.metrics.map(([, v]) => Number(v));
assert.deepEqual(model.controls.map(c => c[5]), model.presets[0][1]);
const [joint, cheap, costly] = model.presets.map(([, args]) => model.run(args));
assert.deepEqual(cards(joint), [2.65, 1.69, 4.94]);
assert.deepEqual(cards(cheap), [4, 2, 18]);
assert.deepEqual(cards(costly), [0, 0, 0]);
near(joint.lines[1][1][10], 0);
near(cheap.lines[1][1][2], 2);
assert.deepEqual(cards(model.run([15, 15, 0, 0])), [0, 0, 0]);
assert.deepEqual(cards(model.run([3, 3, 0, 18])), [3, 3, 9]);
assert.deepEqual(cards(model.run([15, 15, 15, 18])), [0, 0, 0]);
// A binding budget, a slack budget, and a positive return below 0.005.
assert.deepEqual(cards(model.run([15, 15, 3, 2])), [1, 1, 11]);
assert.deepEqual(cards(model.run([15, 15, 3, 18])), [6, 6, 36]);
assert.ok(cards(model.run([8, 15, 6.5, 18]))[2] > 0);

for (const a of [3, 4, 8, 15]) for (const b of [3, 7, 12, 15]) {
  for (const B of [0, 0.5, 5, 18]) {
    const r = model.run([a, b, 3, B]);
    const swap = model.run([b, a, 3, B]);
    const [both, one] = r.lines.map(([, values]) => values);
    for (const [i, p] of r.labels.entries()) {
      near(both[i], swap.lines[0][1][i]);
      assert.ok(both[i] >= one[i] - 1e-9 && one[i] >= 0);
      if (i) assert.ok(both[i] <= both[i - 1] + 1e-9);
      const jointOnly = B > 0 && p >= 3 && (a - 3) * (b - 3) > (p - 3) * (a + b - 6);
      assert.equal(both[i] > 1e-9 && one[i] === 0, jointOnly);
      // Check the analytical optimum against every feasible quarter-unit pair.
      for (let x = 0; x <= B; x += 0.25) for (let y = 0; x + y <= B; y += 0.25) {
        const cost = p * (x + y) + (x * x + y * y) / 2;
        const net = Math.min(a * x + 3 * y, 3 * x + b * y) - cost;
        assert.ok(net <= both[i] + 1e-9);
        if (x === 0 || y === 0) assert.ok(net <= one[i] + 1e-9);
      }
    }
  }
}
console.log('Joint acquisition, break-even prices, budgets and source symmetry passed.');
