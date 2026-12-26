const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateRemainingStock } = require('./stock');

test('returns remaining stock for valid inputs', () => {
  const remaining = calculateRemainingStock(100, 35);
  assert.strictEqual(remaining, 65);
});

test('throws an error when sold exceeds quantity', () => {
  assert.throws(
    () => calculateRemainingStock(10, 20),
    /sold cannot exceed quantity/
  );
});
