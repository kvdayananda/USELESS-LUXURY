/**
 * Formatting helpers for luxury pricing, edition numbers, and non-utility metrics.
 */

export function formatPrice(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatEdition(index, total = 99) {
  const paddedIndex = String(index).padStart(2, "0");
  const paddedTotal = String(total).padStart(2, "0");
  return `NO. ${paddedIndex} / ${paddedTotal}`;
}

export function formatUselessness(score) {
  return `${Number(score).toFixed(1)}% NON-UTILITY`;
}
