"use client";

import { input } from "@/lib/ui";
import type { F } from "./fields";

// B.S. new year falls around 14 April
function currentBsYear() {
  const now = new Date();
  const month = now.getMonth(); // 0 = January
  const afterNewYear = month > 3 || (month === 3 && now.getDate() >= 14);
  return now.getFullYear() + (afterNewYear ? 57 : 56);
}

const toNepali = (n: number) =>
  String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

const YEARS = Array.from({ length: 50 }, (_, i) => currentBsYear() - i);

export default function YearSelect({
  f,
  k,
  label,
  req = true,
}: {
  f: F;
  k: string;
  label: string;
  req?: boolean;
}) {
  const bad = !!f.err[k];

  return (
    <label className="grid gap-1.5 font-medium">
      <span>
        {label}
        {req && <span className="text-err"> *</span>}
      </span>

      <select
        name={k}
        value={f.v[k] ?? ""}
        onChange={(e) => f.set(k, e.target.value)}
        aria-invalid={bad}
        className={input(bad)}
      >
        <option value="">वर्ष छान्नुहोस्</option>
        {YEARS.map((year) => (
          <option key={year} value={String(year)}>
            {toNepali(year)}
          </option>
        ))}
      </select>

      {bad && <span className="text-sm font-normal text-err">{f.err[k]}</span>}
    </label>
  );
}
