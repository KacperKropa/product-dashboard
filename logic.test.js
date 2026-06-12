const test = require('node:test');
const assert = require('node:assert');
const { add, isPositive, calculateDiscount } = require('./logic');
const { add, isPositive, calculateDiscount, subtract } = require('./logic');

test('add() should return sum of two numbers', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('isPositive() should return true for positive numbers', () => {
  assert.strictEqual(isPositive(10), true);
  assert.strictEqual(isPositive(-5), false);
});

test('calculateDiscount() should calculate price correctly', () => {
  assert.strictEqual(calculateDiscount(100, 20), 80);
});

test('subtract() should return difference', () => {
  assert.strictEqual(subtract(10, 4), 6);
});