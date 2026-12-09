export const input = (bad = false) =>
  `w-full rounded-lg border-[1.5px] ${bad ? "border-err" : "border-line"} bg-white px-3 py-2.5 text-ink focus:border-ink focus:outline-none focus:ring-4 focus:ring-goldsoft`;
const btn = "inline-block cursor-pointer rounded-full border-2 px-6 py-2.5 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ";
export const btnGhost = btn + "border-ink bg-white text-ink hover:bg-paper";
export const btnPrimary = btn + "border-ink bg-ink text-white hover:bg-ink2";
export const btnGold = btn + "border-gold bg-gold text-ink hover:brightness-95";
