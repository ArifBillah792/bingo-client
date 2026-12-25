// 15 becomes ৳15.00
export const formatPrice = (price) => `৳${price.toFixed(2)}`;

export const formatWeight = (kg) => `${kg} kg`;

// A calendar day saved as text: "2026-12-25" becomes "25 Dec 2026"
export const formatDay = (day) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" });

// A moment in time, always shown in Dhaka time
export const formatDate = (value) =>
  new Date(value).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Asia/Dhaka" });

export const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Dhaka",
  });

const formatMonthAs = (month, options) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });

// "2026-12" becomes "Dec", or "December 2026"
export const formatShortMonth = (month) => formatMonthAs(month, { month: "short" });
export const formatMonth = (month) => formatMonthAs(month, { month: "long", year: "numeric" });
