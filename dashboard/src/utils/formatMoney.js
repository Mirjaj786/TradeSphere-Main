/**
 * Utility function to format numbers into standard currency string representation
 * @param {number|string} amount
 * @returns {string} Formatted number with 2 decimal places (e.g., "50,000.00")
 */
export const formatMoney = (amount) => {
  const num = Number(amount);
  if (isNaN(num)) return "0.00";
  return num.toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export default formatMoney;
