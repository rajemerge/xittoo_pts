"use client";
import { useActionState } from "react";
import { loginAction } from "./actions";
import { input, btnPrimary } from "@/lib/ui";

export default function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, { error: "" });
  return (
    <form action={action} className="w-full max-w-sm rounded-2xl border border-line bg-white p-7 shadow-sm">
      <h2 className="font-head text-3xl font-semibold">साइन इन</h2>
      <p className="mb-5 text-muted">Xittoo Sewa / शिक्षालय कर्मचारी मात्र</p>
      <label className="mb-4 grid gap-1.5 font-medium">इमेल
        <input name="email" type="email" required autoComplete="username" className={input()} />
      </label>
      <label className="mb-2 grid gap-1.5 font-medium">पासवर्ड
        <input name="password" type="password" required autoComplete="current-password" className={input(!!state.error)} />
      </label>
      {state.error && <p role="alert" className="text-sm text-err">{state.error}</p>}
      <button disabled={pending} className={`${btnPrimary} mt-5 w-full`}>{pending ? "जाँच गर्दै…" : "प्रवेश गर्नुहोस्"}</button>
    </form>
  );
}
