import type { ReactNode } from "react";

export function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0 rounded-xl border border-line px-4 pb-5 pt-2 sm:col-span-2 sm:px-5">
      <legend className="px-2 text-lg font-semibold text-ink">{title}</legend>
      {note && <p className="mb-3 text-sm text-muted">{note}</p>}
      <div className="grid gap-x-4 gap-y-4 pt-1 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function Row({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-4 border-t border-line pt-4 first:border-0 first:pt-0 sm:col-span-2 sm:grid-cols-2">
      <h4 className="font-semibold text-ink2 sm:col-span-2">{title}</h4>
      {children}
    </div>
  );
}
