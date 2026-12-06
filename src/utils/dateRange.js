// Rentang tanggal untuk filter Log
const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const endOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const RANGE_PRESETS = [
  ["today", "Today"],
  ["yesterday", "Yesterday"],
  ["last7", "Last 7 days"],
  ["last30", "Last 30 days"],
  ["thisMonth", "This month"],
  ["lastMonth", "Last month"],
  ["custom", "Custom range"],
];

export function presetRange(id, now = new Date()) {
  const today = startOfDay(now);
  switch (id) {
    case "today": return { from: today, to: endOfDay(today) };
    case "yesterday": return { from: addDays(today, -1), to: endOfDay(addDays(today, -1)) };
    case "last7": return { from: addDays(today, -6), to: endOfDay(today) };
    case "thisMonth": return { from: new Date(now.getFullYear(), now.getMonth(), 1), to: endOfDay(today) };
    case "lastMonth":
      return { from: new Date(now.getFullYear(), now.getMonth() - 1, 1), to: endOfDay(new Date(now.getFullYear(), now.getMonth(), 0)) };
    default: return { from: addDays(today, -29), to: endOfDay(today) };
  }
}

const fmt = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const rangeLabel = ({ from, to }) => `${fmt(from)} – ${fmt(to)}`;

export const toInputDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const fromInputDate = (text) => {
  const [y, m, d] = text.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export { endOfDay };
