"use client";
import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { NepaliDatePicker, getTodayBs, type BsDate } from "@usemiti/date-react";
import "@usemiti/date-react/styles.css";
import { input } from "@/lib/ui";
import { maskDate, parseBs } from "@/lib/bs-date";
import type { F } from "./fields";

const pad = (n: number) => String(n).padStart(2, "0");

export default function NepaliDateField({
  f,
  k,
  label,
}: {
  f: F;
  k: string;
  label: string;
}) {
  const text: string = f.v[k] ?? "";
  const [touched, setTouched] = useState(false);
  const value = parseBs(text);
  const error =
    f.err[k] ||
    (!value && (text.length === 10 || (touched && text))
      ? "मिति मिलेन (दिन/महिना/साल)"
      : "");

  return (
    <div className="grid gap-1">
      <label htmlFor={k} className="font-medium">
        {label} <span className="text-err">*</span>
      </label>
      <div className="relative">
        <input
          id={k}
          className={`${input(!!error)} pr-11`}
          inputMode="numeric"
          placeholder="DD/MM/YYYY"
          value={text}
          onChange={(e) => f.set(k, maskDate(e.target.value))}
          onBlur={() => setTouched(true)}
        />
        <div className="absolute inset-y-0 right-0 w-11 [&_.nepali-date-picker]:left-auto! [&_.nepali-date-picker]:right-0! [&_.usemiti-datepicker-root]:h-full [&_.usemiti-datepicker-root]:w-full">
          <CalendarDays
            aria-hidden
            className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted"
          />
          <NepaliDatePicker
            key={value ? text : "empty"} // opens on the typed month
            value={value}
            language="en"
            maxDate={getTodayBs()}
            showEquivalent={false}
            placeholder=""
            inputClassName="h-full w-full cursor-pointer opacity-0"
            onChange={(date) => {
              const b = date as BsDate | null;
              f.set(
                k,
                b ? `${pad(b.bsDate)}/${pad(b.bsMonth)}/${b.bsYear}` : "",
              );
            }}
          />
        </div>
      </div>
      {error && <span className="text-sm text-err">{error}</span>}
    </div>
  );
}
