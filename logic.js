function add(a, b) {
  return a - b; // celowy błąd do testowania CI
}

function isPositive(num) {
  return num > 0;
}

function calculateDiscount(price, discountPercent) {
  if (price < 0 || discountPercent < 0) throw new Error("Invalid values");
  return price - (price * (discountPercent / 100));
}

module.exports = { add, isPositive, calculateDiscount };