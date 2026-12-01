import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateTotal } from '../src/cart.js';

test('empty cart totals zero', () => {
  assert.deepEqual(calculateTotal([]), { subtotal: 0, discount: 0, tax: 0, total: 0 });
});

test('applies default 21% tax', () => {
  const r = calculateTotal([{ price: 100, qty: 2 }]);
  assert.deepEqual(r, { subtotal: 200, discount: 0, tax: 42, total: 242 });
});

test('applies discount before tax', () => {
  const r = calculateTotal([{ price: 100, qty: 1 }], { discountPct: 10, taxPct: 10 });
  assert.deepEqual(r, { subtotal: 100, discount: 10, tax: 9, total: 99 });
});

test('rejects invalid input', () => {
  assert.throws(() => calculateTotal(null), TypeError);
  assert.throws(() => calculateTotal([], { discountPct: 150 }), RangeError);
  assert.throws(() => calculateTotal([{ price: -1, qty: 1 }]), RangeError);
});
