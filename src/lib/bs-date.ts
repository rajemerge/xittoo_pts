import {
  compareBsDates,
  getTodayBs,
  isValidBsDate,
} from "@usemiti/nepali-date-picker";

export function parseBs(s: string) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (!match) return null;
  const [bsDate, bsMonth, bsYear] = match.slice(1).map(Number);
  if (!isValidBsDate(bsYear, bsMonth, bsDate)) return null;
  const date = { bsYear, bsMonth, bsDate };
  return compareBsDates(date, getTodayBs()) > 0 ? null : date;
}

export function maskDate(text: string) {
  const n = text
    .replace(/[०-९]/g, (c) => String("०१२३४५६७८९".indexOf(c)))
    .replace(/\D/g, "")
    .slice(0, 8);
  return [n.slice(0, 2), n.slice(2, 4), n.slice(4)].filter(Boolean).join("/");
}
