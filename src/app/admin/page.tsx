import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { Masthead, Footer } from "@/components/Brand";
import { input, btnPrimary } from "@/lib/ui";

export const dynamic = "force-dynamic";
export const LBL = { PENDING: "पर्खाइमा", APPROVED: "स्वीकृत", REJECTED: "अस्वीकृत" } as const;
export const PILL = { PENDING: "bg-goldsoft text-ink", APPROVED: "bg-green-100 text-ok", REJECTED: "bg-red-100 text-err" } as const;

export default async function Admin({ searchParams }: { searchParams: Promise<{ s?: string; q?: string }> }) {
  await requireAdmin();
  const { s, q } = await searchParams;
  const rows = await prisma.application.findMany({
    where: {
      ...(s && s in LBL ? { status: s as keyof typeof LBL } : {}),
      ...(q ? { OR: [{ nameNp: { contains: q } }, { nameEn: { contains: q } }, { phone: { contains: q } }, { regNo: { contains: q } }] } : {}),
    },
    orderBy: { createdAt: "desc" },
    take: 200,
  });
  return (
    <>
      <Masthead admin loggedIn />
      <main className="mx-auto max-w-6xl px-5 py-6">
        <form className="mb-4 flex flex-wrap gap-2.5">
          <input name="q" defaultValue={q} placeholder="नाम, फोन वा दर्ता नं." className={`${input()} max-w-xs`} />
          <select name="s" defaultValue={s ?? ""} className={`${input()} max-w-44`}>
            <option value="">सबै अवस्था</option>
            {Object.entries(LBL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <button className={btnPrimary}>खोज्नुहोस्</button>
        </form>
        <div className="overflow-x-auto rounded-xl border border-line bg-white">
          <table className="w-full text-left text-[15px]">
            <thead className="bg-[#EEF1F8]"><tr>{["दर्ता नं.", "नाम", "तालीम", "फोन", "मिति", "अवस्था"].map((h) => <th key={h} className="px-3 py-2.5 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-line">
                  <td className="px-3 py-2.5"><Link className="font-semibold text-ink2 underline" href={`/admin/${r.id}`}>{r.regNo}</Link></td>
                  <td className="flex items-center gap-2.5 px-3 py-2.5">{r.photo && <img src={`/api/photos/${r.photo}`} alt="" className="size-9 rounded-full object-cover" />}{r.nameNp}</td><td className="px-3 py-2.5">{r.course}</td><td className="px-3 py-2.5">{r.phone}</td>
                  <td className="px-3 py-2.5">{r.createdAt.toLocaleDateString("en-GB")}</td>
                  <td className="px-3 py-2.5"><span className={`rounded-full px-2.5 py-0.5 text-[13px] font-semibold ${PILL[r.status]}`}>{LBL[r.status]}</span></td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={6} className="px-3 py-6 text-center text-muted">कुनै आवेदन भेटिएन।</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  );
}
