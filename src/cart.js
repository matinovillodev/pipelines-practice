/**
 * Computes the totals of a shopping cart.
 * @param {{ price: number, qty: number }[]} items
 * @param {{ discountPct?: number, taxPct?: number }} [options]
 */
export function calculateTotal(items, { discountPct = 0, taxPct = 21 } = {}) {
  if (!Array.isArray(items)) throw new TypeError('items must be an array');
  if (discountPct < 0 || discountPct > 100) throw new RangeError('discountPct must be between 0 and 100');

  const subtotal = items.reduce((acc, { price, qty }) => {
    if (price < 0 || qty < 0) throw new RangeError('price and qty must be non-negative');
    return acc + price * qty;
  }, 0);

  const discount = round(subtotal * (discountPct / 100));
  const taxable = subtotal - discount;
  const tax = round(taxable * (taxPct / 100));

  return { subtotal: round(subtotal), discount, tax, total: round(taxable + tax) };
}

function round(n) {
  return Math.round(n * 100) / 100;
}
