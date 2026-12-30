"use client";
import { useEffect, useRef, useState } from "react";
import { input } from "@/lib/ui";
import type { Opt } from "@/lib/options";

export type F = {
  v: Record<string, any>;
  err: Record<string, string>;
  set: (k: string, val: any) => void;
  toggle: (k: string, o: string) => void;
};

export function Text({
  f,
  k,
  label,
  upper,
  type = "text",
  ph,
  full,
  req = true,
}: {
  f: F;
  k: string;
  label: string;
  upper?: boolean;
  type?: string;
  ph?: string;
  full?: boolean;
  req?: boolean;
}) {
  const bad = !!f.err[k];
  return (
    <label
      className={`grid gap-1.5 font-medium ${full ? "sm:col-span-2" : ""}`}
    >
      <span>
        {label}
        {req && <span className="text-err"> *</span>}
      </span>
      <input
        type={type}
        name={k}
        defaultValue={f.v[k] ?? ""}
        placeholder={ph}
        autoComplete="off"
        inputMode={type === "tel" ? "tel" : undefined}
        className={`${input(bad)} ${upper ? "uppercase" : ""}`}
        onChange={(e) =>
          f.set(k, upper ? e.target.value.toUpperCase() : e.target.value)
        }
      />
      {bad && <span className="text-sm font-normal text-err">{f.err[k]}</span>}
    </label>
  );
}

export function Pick({
  f,
  k,
  label,
  opts,
  multi,
  stack,
  fullWidth = false,
  req = true,
}: {
  f: F;
  k: string;
  label: string;
  opts: Opt[];
  multi?: boolean;
  stack?: boolean;
  fullWidth?: boolean;
  req?: boolean;
}) {
  return (
    <fieldset
      className={`grid min-w-0 gap-2 ${fullWidth ? "sm:col-span-2" : ""}`}
    >
      {" "}
      <legend className="mb-1 font-medium">
        {label}
        {req && !multi && <span className="text-err"> *</span>}
      </legend>
      <div className={stack ? "grid gap-2" : "flex flex-wrap gap-2"}>
        {opts.map((o) => (
          <label key={o.value} className="relative">
            <input
              type={multi ? "checkbox" : "radio"}
              name={k}
              className="peer absolute inset-0 cursor-pointer opacity-0"
              checked={multi ? f.v[k].includes(o.value) : f.v[k] === o.value}
              onChange={() =>
                multi ? f.toggle(k, o.value) : f.set(k, o.value)
              }
            />
            <span
              className={`block border-[1.5px] bg-white px-3.5 py-2 transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-gold ${stack ? "rounded-xl" : "rounded-full"} ${f.err[k] ? "border-err" : "border-line"}`}
            >
              <span className="block">{o.label}</span>
              {o.sub && (
                <span className="block text-sm opacity-70">{o.sub}</span>
              )}{" "}
            </span>
          </label>
        ))}
      </div>
      {f.err[k] && <span className="text-sm text-err">{f.err[k]}</span>}
    </fieldset>
  );
}

export const Sub = ({ children }: { children: React.ReactNode }) => (
  <h3 className="mt-2 border-t border-dashed border-line pt-4 font-head text-xl font-semibold first:mt-0 first:border-0 first:pt-0 sm:col-span-2">
    {children}
  </h3>
);

async function toJpeg(file: File, max = 800): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale);
  c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new Error("fail"))), "image/jpeg", 0.85),
  );
}

export function PhotoPicker({ f }: { f: F }) {
  const blob: Blob | undefined = f.v.photo;
  const [url, setUrl] = useState<string>("");
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!blob) return setUrl("");
    const u = URL.createObjectURL(blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);

  async function pick(file?: File) {
    if (!file) return;
    setMsg("");
    if (!/^image\/(jpeg|png|webp)$/.test(file.type))
      return setMsg("JPG, PNG वा WebP फोटो मात्र छान्नुहोस्।");
    try {
      f.set("photo", await toJpeg(file));
    } catch {
      setMsg("यो फोटो खोल्न सकिएन, अर्को फोटो छान्नुहोस्।");
    }
  }

  const bad = !!f.err.photo;
  return (
    <div className="flex items-center gap-5 sm:col-span-2">
      <button
        type="button"
        onClick={() => ref.current?.click()}
        aria-label="फोटो छान्नुहोस्"
        className={`grid h-44 w-36 flex-none place-items-center overflow-hidden rounded-xl border-2 border-dashed bg-paper text-center text-sm text-muted ${bad ? "border-err" : "border-line hover:border-ink"}`}
      >
        {url ? (
          <img
            src={url}
            alt="आवेदकको फोटो"
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="px-2">
            पासपोर्ट साइज
            <br />
            फोटो
          </span>
        )}
      </button>
      <div className="grid gap-1.5">
        <span className="font-medium">
          फोटो<span className="text-err"> *</span>
        </span>
        <input
          ref={ref}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            pick(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <button
          type="button"
          onClick={() => ref.current?.click()}
          className="w-max rounded-full border-2 border-ink bg-white px-5 py-2 font-semibold hover:bg-paper"
        >
          {url ? "फोटो बदल्नुहोस्" : "फोटो छान्नुहोस्"}
        </button>
        <span className="text-sm text-muted">
          JPG / PNG / WebP · अनुहार स्पष्ट देखिने
        </span>
        {(msg || f.err.photo) && (
          <span role="alert" className="text-sm text-err">
            {msg || f.err.photo}
          </span>
        )}
      </div>
    </div>
  );
}
