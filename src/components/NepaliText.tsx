"use client";
import { useRef } from "react";
import { input } from "@/lib/ui";
import type { F } from "./fields";
import { romanize, Word } from "@/lib/romanized";

export default function NepaliText({
  f,
  k,
  label,
  ph,
}: {
  f: F;
  k: string;
  label: string;
  ph?: string;
}) {
  const word = useRef<Word | null>(null);

  return (
    <label className="grid gap-1">
      <span className="font-medium">
        {label} <span className="text-err">*</span>
      </span>
      <input
        className={input(!!f.err[k])}
        placeholder={ph}
        value={f.v[k] ?? ""}
        autoCapitalize="none"
        autoCorrect="off"
        autoComplete="off"
        spellCheck={false}
        onChange={(e) => {
          const el = e.target;
          const r = romanize(
            f.v[k] ?? "",
            el.value,
            el.selectionStart ?? el.value.length,
            word.current,
          );
          word.current = r.word;
          if (r.value !== el.value) {
            el.value = r.value;
            el.setSelectionRange(r.caret, r.caret);
          }
          f.set(k, r.value);
        }}
        onBlur={() => (word.current = null)}
      />
      {f.err[k] && <span className="text-sm text-err">{f.err[k]}</span>}
    </label>
  );
}
