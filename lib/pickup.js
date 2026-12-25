// The same time slots as bingo-server/src/lib/pickup-slots.js.
// endHour uses the 24-hour clock: 15 means 3 PM.
const slots = [
  { name: "9 AM - 12 PM", endHour: 12 },
  { name: "12 PM - 3 PM", endHour: 15 },
  { name: "3 PM - 6 PM", endHour: 18 },
];

export const pickupSlots = slots.map((slot) => slot.name);

// Dhaka is always 6 hours ahead of UTC. Works on a computer in any time zone.
function getDhakaNow() {
  const shifted = new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString();
  return { date: shifted.slice(0, 10), hour: Number(shifted.slice(11, 13)) };
}

export const getToday = () => getDhakaNow().date;

export function getGreeting() {
  const { hour } = getDhakaNow();
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  return "Good evening";
}

// True when the slot has already ended. Dates like "2026-12-25" compare correctly as text.
export function isSlotOver(date, slotName) {
  const now = getDhakaNow();
  if (date !== now.date) return date < now.date;
  return now.hour >= slots.find((slot) => slot.name === slotName).endHour;
}

// SSLCommerz accepts no payment below ৳10. The same number is in
// bingo-server/src/lib/payment-limits.js: change both.
export const minPayment = 10;

// Only shows the estimate. The server calculates the fee again and saves its own result.
// Whole numbers avoid small errors like 0.1 + 0.2 = 0.30000000000000004.
export function getItemFee(weight, unitPrice) {
  return Math.round((Math.round(weight * 100) * Math.round(unitPrice * 100)) / 100) / 100;
}

export function getTotalFee(items) {
  const total = items.reduce(
    (sum, item) => sum + Math.round(item.weight * 100) * Math.round(item.unitPrice * 100),
    0
  );
  return Math.round(total / 100) / 100;
}
