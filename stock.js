function calculateRemainingStock(quantity, sold) {
  if (
    typeof quantity !== 'number' ||
    !Number.isInteger(quantity) ||
    quantity < 0
  ) {
    throw new Error('quantity must be a non-negative integer');
  }

  if (typeof sold !== 'number' || !Number.isInteger(sold) || sold < 0) {
    throw new Error('sold must be a non-negative integer');
  }

  if (sold > quantity) {
    throw new Error('sold cannot exceed quantity');
  }

  return quantity - sold;
}

module.exports = { calculateRemainingStock };
