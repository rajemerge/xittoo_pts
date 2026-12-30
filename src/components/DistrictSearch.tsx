"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { getDistricts } from "@itzsa/nepal-geo-data";
import { input } from "@/lib/ui";
import type { F } from "./fields";

const DISTRICTS = getDistricts()
  .map((d) => ({
    value: d.nameEn as string,
    label: `${d.nameNe} (${d.nameEn})`,
  }))
  .sort((a, b) => a.value.localeCompare(b.value));

export default function DistrictSearch({
  f,
  k,
  label,
}: {
  f: F;
  k: string;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const selected = DISTRICTS.find((d) => d.value === f.v[k]);
  const list = DISTRICTS.filter((d) =>
    d.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const show = () => {
    setOpen(true);
    setQuery("");
    setActive(0);
  };
  const pick = (value: string) => {
    f.set(k, value);
    setOpen(false);
  };
  const move = (i: number) => {
    setActive(i);
    document.getElementById(`${k}-${i}`)?.scrollIntoView({ block: "nearest" });
  };

  return (
    <div className="relative grid content-start gap-1">
      <label htmlFor={k} className="font-medium">
        {label} <span className="text-err">*</span>
      </label>
      <div className="relative">
        <input
          id={k}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${k}-list`}
          aria-activedescendant={
            open && list[active] ? `${k}-${active}` : undefined
          }
          autoComplete="off"
          className={`${input(!!f.err[k])} w-full pr-10`}
          placeholder={selected?.label ?? "जिल्ला खोज्नुहोस्"}
          value={open ? query : (selected?.label ?? "")}
          onFocus={show}
          onClick={() => !open && show()}
          onBlur={() => setOpen(false)}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              move(Math.min(active + 1, list.length - 1));
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              move(Math.max(active - 1, 0));
            }
            if (e.key === "Enter" && open && list[active]) {
              e.preventDefault();
              pick(list[active].value);
            }
            if (e.key === "Escape") setOpen(false);
          }}
        />
        <ChevronDown
          aria-hidden
          className={`pointer-events-none absolute right-3 top-1/2 size-5 -translate-y-1/2 text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </div>
      {open && (
        <ul
          id={`${k}-list`}
          role="listbox"
          className="absolute inset-x-0 top-full z-20 mt-1 max-h-60 overflow-y-auto rounded-xl border border-line bg-white py-1 shadow-lg"
        >
          {list.map((d, i) => (
            <li
              key={d.value}
              id={`${k}-${i}`}
              role="option"
              aria-selected={d.value === f.v[k]}
              className={`cursor-pointer px-3 py-2 ${i === active ? "bg-goldsoft" : ""}`}
              onMouseDown={(e) => e.preventDefault()} // keep focus until the click lands
              onClick={() => pick(d.value)}
              onMouseEnter={() => setActive(i)}
            >
              {d.label}
            </li>
          ))}
          {!list.length && (
            <li className="px-3 py-2 text-muted">जिल्ला भेटिएन</li>
          )}
        </ul>
      )}
      {f.err[k] && <span className="text-sm text-err">{f.err[k]}</span>}
    </div>
  );
}
