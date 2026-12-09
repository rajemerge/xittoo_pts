import { notFound } from "next/navigation";
import { Fragment } from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/session";
import { setStatusAction } from "../actions";
import { Masthead, Footer } from "@/components/Brand";
import { btnGold, btnGhost } from "@/lib/ui";
import { labelOf, labelsOf } from "@/lib/options";
import PrintButton from "./PrintButton";

export const dynamic = "force-dynamic";
const STATUS = { PENDING: "पर्खाइमा", APPROVED: "स्वीकृत", REJECTED: "अस्वीकृत" } as const;

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const r = await prisma.application.findUnique({ where: { id: Number((await params).id) } });
  if (!r) notFound();
  const trainings = (r.prevTrainings as any[]).filter((t) => t.name || t.trade);
  const rows: [string, string][] = [
    ["तालीम विषय", r.course], ["नाम", r.nameNp], ["Name", r.nameEn],
    ["स्थायी ठेगाना", `${r.municipality}-${r.ward}, ${r.district}`],
    ["नागरिकता नं.", `${r.citizenshipNo} (${r.issueDate}, ${r.issueDistrict})`],
    ["लिङ्ग / जन्म मिति", `${labelOf("gender", r.gender)} / ${r.dob}`], ["आमा / बाबु", `${r.motherName} / ${r.fatherName}`],
    ["वैवाहिक अवस्था", labelOf("marital", r.marital)], ["सम्पर्क", r.phone],
    ["जात/जाति समूह", `${labelOf("ethnic", r.ethnicGroup)} (${r.caste})`], ["भौगोलिक", labelOf("geography", r.geography)],
    ["विशेष अवस्था", `${labelsOf("special", r.specialStatus) || "—"} · कागजात: ${labelOf("proof", r.hasProof) || "—"}`],
    ["सहभागी हुने कारण", `${labelsOf("motivation", r.motivation)} ${r.motivationOther ?? ""}`],
    ["शैक्षिक विवरण", labelOf("education", r.education)], ["जानकारी स्रोत", `${labelsOf("sources", r.sources)} ${r.sourceOther ?? ""}`],
    ["अघिल्लो तालीम", trainings.map((t) => `${t.name} / ${t.trade} / ${t.duration} / ${labelOf("tested", t.tested)}`).join(" | ") || "—"],
    ["रोजगार", `${labelOf("employment", r.employment)} ${[r.orgName, r.position, r.duration, r.monthlyIncome].filter(Boolean).join(" · ")}`],
    ["परिवार सदस्य", r.familySize], ["वार्षिक आम्दानी", `रु. ${r.annualIncome} — ${labelOf("income", r.incomeBand)}`],
  ];
  return (
    <>
      <Masthead admin loggedIn />
      <main className="mx-auto max-w-4xl px-5 py-6">
        <div className="rounded-2xl border border-line bg-white p-6 print:border-0 print:p-0">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-head text-3xl font-semibold">{r.regNo} · {r.nameNp}</h2>
              <p className="text-muted">पनौती प्राविधिक शिक्षालय · तालीम आवेदन २०८३ · {r.createdAt.toLocaleString("en-GB")} · अवस्था: {STATUS[r.status]}</p>
            </div>
            {r.photo && <img src={`/api/photos/${r.photo}`} alt={r.nameNp} className="h-40 w-32 flex-none rounded-lg border border-line object-cover" />}
          </div>
          <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[220px_1fr]">
            {rows.map(([k, val]) => (
              <Fragment key={k}><dt className="text-muted">{k}</dt><dd className="font-medium">{val}</dd></Fragment>
            ))}
          </dl>
          <div className="noprint mt-7 flex flex-wrap justify-between gap-3 border-t border-line pt-5">
            <form action={setStatusAction} className="flex gap-2">
              <input type="hidden" name="id" value={r.id} />
              <button name="status" value="APPROVED" className={btnGold}>स्वीकृत गर्नुहोस्</button>
              <button name="status" value="REJECTED" className={btnGhost}>अस्वीकृत गर्नुहोस्</button>
            </form>
            <PrintButton />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
