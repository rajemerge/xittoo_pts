import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export default function FormCard({
  icon: Icon,
  title,
  hint,
  children,
}: {
  icon: LucideIcon;
  title: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm sm:col-span-2">
      <header className="flex items-center gap-3 border-b border-line bg-paper px-5 py-3.5">
        <span className="grid size-10 flex-none place-items-center rounded-xl bg-ink text-white">
          <Icon aria-hidden className="size-5" />
        </span>
        <div className="leading-snug">
          <h3 className="font-head text-xl font-semibold">{title}</h3>
          {hint && <p className="text-sm text-muted">{hint}</p>}
        </div>
      </header>
      <div className="grid gap-x-4 gap-y-4 p-5 sm:grid-cols-2">{children}</div>
    </section>
  );
}

/** A titled group inside a card, e.g. mother, father, guardian. */
export function Group({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="grid gap-4 rounded-xl border border-line p-4 pt-2 sm:col-span-2 sm:grid-cols-2">
      <legend className="px-2 font-semibold text-ink2">{title}</legend>
      {children}
    </fieldset>
  );
}
