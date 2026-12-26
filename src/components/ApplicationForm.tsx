"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { OPTIONS as O } from "@/lib/options";
import { btnGhost, btnGold, btnPrimary, input } from "@/lib/ui";
import { Text, Pick, Sub, PhotoPicker, type F } from "./fields";

type V = Record<string, any>;
const STEPS = [
  "व्यक्तिगत विवरण",
  "सामाजिक विवरण",
  "शिक्षा र तालीम",
  "रोजगार र आर्थिक",
];
const NUM = ["१", "२", "३", "४"];
const REQUIRED: string[][] = [
  [
    "photo",
    "course",
    "nameNp",
    "nameEn",
    "municipality",
    "ward",
    "district",
    "citizenshipNo",
    "issueDate",
    "issueDistrict",
    "gender",
    "dob",
    "motherName",
    "fatherName",
    "marital",
    "phone",
  ],
  ["ethnicGroup", "geography", "caste"],
  ["motivation", "education"],
  ["employment", "familySize", "annualIncome", "incomeBand", "declaration"],
];
const empty = (x: any) => (Array.isArray(x) ? x.length === 0 : !x);
const grid = "grid gap-x-5 gap-y-5 sm:grid-cols-2";

export default function ApplicationForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);
  const [v, setV] = useState<V>({
    specialStatus: [],
    motivation: [],
    sources: [],
    prevTrainings: [{}, {}],
  });
  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [top, setTop] = useState("");

  const set = (k: string, val: any) => {
    setV((p) => ({ ...p, [k]: val }));
    setErr((p) => (p[k] ? { ...p, [k]: "" } : p));
  };
  const toggle = (k: string, o: string) =>
    setV((p) => ({
      ...p,
      [k]: p[k].includes(o)
        ? p[k].filter((x: string) => x !== o)
        : [...p[k], o],
    }));
  const f: F = { v, err, set, toggle };

  const check = (s: number) => {
    const e: Record<string, string> = {};
    REQUIRED[s].forEach((k) => {
      if (empty(v[k]))
        e[k] =
          k === "declaration"
            ? "घोषणामा सहमति जनाउनुहोस्"
            : k === "photo"
              ? "फोटो अपलोड गर्नुहोस्"
              : "यो जानकारी आवश्यक छ";
    });
    setErr((p) => ({ ...p, ...e }));
    return !Object.keys(e).length;
  };
  const go = (s: number) => {
    setStep(s);
    setMaxStep((m) => Math.max(m, s));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  async function submit() {
    if (!check(3)) return;
    setBusy(true);
    setTop("");
    const { photo, ...rest } = v;
    const body = new FormData();
    body.append("data", JSON.stringify(rest));
    body.append("photo", photo, "photo.jpg");
    const res = await fetch("/api/applications", {
      method: "POST",
      body,
    }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok)
      return router.push(`/success?reg=${encodeURIComponent(data.regNo)}`);
    if (res?.status === 422) {
      const e: Record<string, string> = {};
      Object.entries<string[]>(data.errors).forEach(([k, m]) => (e[k] = m[0]));
      setErr(e);
      const first = REQUIRED.findIndex((r) => r.some((k) => e[k]));
      if (first >= 0) go(first);
      setTop("केही जानकारी मिलेन। रातो सूचना भएको ठाउँ सच्याउनुहोस्।");
    } else
      setTop(
        data?.message ?? "इन्टरनेट वा सर्भर समस्या। पुनः प्रयास गर्नुहोस्।",
      );
    setBusy(false);
  }

  const setPrev = (i: number, key: string, val: string) =>
    set(
      "prevTrainings",
      v.prevTrainings.map((r: V, j: number) =>
        j === i ? { ...r, [key]: val } : r,
      ),
    );

  const panels = [
    <div className={grid} key="0">
      <PhotoPicker f={f} />
      <Sub>१. तालीम</Sub>

      <Pick f={f} k="course" label="तालीम लिन चाहेको विषय" opts={O.course} />

      {v.course === "apprenticeship" && (
        <div className="rounded-xl bg-goldsoft p-4 sm:col-span-2">
          <b>आवश्यक योग्यता तथा अन्तर्वार्ता सम्बन्धी जानकारी</b>

          <ul className="list-disc pl-5 mt-2 space-y-1 text-sm leading-relaxed">
            <li>कम्तीमा १६ वर्ष उमेर पूरा भएको नेपाली नागरिक हुनुपर्ने।</li>
            <li>
              SEE/SLC उत्तीर्ण वा SEE का सम्पूर्ण विषयको परीक्षामा सहभागी भएको
              हुनुपर्ने।
            </li>
            <li>मानसिक र शारीरिक रूपमा प्रशिक्षण लिन सक्षम हुनुपर्ने।</li>
            <li>
              विशेष वर्ग (दलित, जनजाति, अपाङ्गता, मुस्लिम, मधेसी, दुर्गम क्षेत्र
              तथा विपन्न) का लागि स्थानीय निकायको सिफारिस अनिवार्य।
            </li>
            <li>
              <b>आवश्यक कागजात:</b> पासपोर्ट साइज फोटो २ प्रति (35mm × 45mm),
              शैक्षिक प्रमाणपत्र/लब्धाङ्कपत्र वा परीक्षामा सहभागी भएको प्रमाण,
              नागरिकता वा जन्मदर्ताको प्रमाणित प्रतिलिपि तथा आवश्यक परे स्थानीय
              निकायको सिफारिस।
            </li>
            <li>
              <b>अन्तर्वार्ता:</b> २०८३ माघ ०४ गते, सोमबार, बिहान ८:०० बजे।
            </li>
            <li>
              <b>स्थान:</b> पनौती प्राविधिक शिक्षालय, काभ्रेपलाञ्चोक।
            </li>
          </ul>
        </div>
      )}

      <Sub>२. आवेदकको व्यक्तिगत जानकारी</Sub>
      <Text f={f} k="nameNp" label="नाम (देवनागरीमा)" ph="राम बहादुर तामाङ" />
      <Text
        f={f}
        k="nameEn"
        label="Name in English (BLOCK LETTER)"
        upper
        ph="RAM BAHADUR TAMANG"
      />
      <Text f={f} k="municipality" label="स्थायी ठेगाना: पालिका" />
      <Text f={f} k="ward" label="वडा नं." />
      <Text f={f} k="district" label="जिल्ला" />
      <Text f={f} k="phone" label="सम्पर्क नम्बर" type="tel" ph="98XXXXXXXX" />
      <Text f={f} k="citizenshipNo" label="नागरिकता नं." />
      <Text f={f} k="issueDate" label="जारी मिति (वि.सं.)" ph="2075/01/15" />
      <Text f={f} k="issueDistrict" label="जारी जिल्ला" />
      <Text f={f} k="dob" label="जन्म मिति (वि.सं.)" ph="2060/05/10" />
      <Text f={f} k="motherName" label="आमाको नाम" />
      <Text f={f} k="fatherName" label="बुबाको नाम" />
      <Pick f={f} k="gender" label="लिङ्ग" opts={O.gender} />
      <Pick f={f} k="marital" label="वैवाहिक अवस्था" opts={O.marital} />
    </div>,

    <div className={grid} key="1">
      <Pick f={f} k="ethnicGroup" label="३. जात/जाति समूह" opts={O.ethnic} />
      <Pick
        f={f}
        k="geography"
        label="४. भौगोलिक प्रतिनिधित्व"
        opts={O.geography}
      />
      <Text
        f={f}
        k="caste"
        label="५. जात/जाति"
        full
        ph="जस्तै: नेवार, ठकुरी, कामी, यादव, बर्गर, सन्यासी / Newar, Thakuri ..."
      />
      <Pick
        f={f}
        k="specialStatus"
        label="६. विशेष अवस्था (लागू हुने सबै छान्नुहोस्)"
        opts={O.special}
        multi
      />
      <Pick
        f={f}
        k="hasProof"
        label="७. विशेष अवस्था सम्बन्धी आधिकारिक कागजात"
        opts={O.proof}
        req={false}
      />
    </div>,

    <div className={grid} key="2">
      <Pick
        f={f}
        k="motivation"
        label="८. तपाईं किन यस कार्यक्रममा सहभागी हुन चाहनुहुन्छ?"
        opts={O.motivation}
        multi
        stack
      />
      <Text
        f={f}
        k="motivationOther"
        label="अन्य भए खुलाउनुहोस्"
        full
        req={false}
      />
      <Pick
        f={f}
        k="education"
        label="९. शैक्षिक विवरण"
        opts={O.education}
        stack
      />
      <Pick
        f={f}
        k="sources"
        label="१०. तपाईंले यो तालीमको जानकारी कसरी थाहा पाउनुभयो?"
        opts={O.sources}
        multi
      />
      <Text f={f} k="sourceOther" label="अन्य" full req={false} />
      <Sub>११. यो भन्दा पहिले लिएको सीप सम्बन्धी तालीम</Sub>
      <div className="overflow-x-auto sm:col-span-2">
        <table className="w-full min-w-140 border-separate border-spacing-x-0 border-spacing-y-2 text-left">
          <thead className="text-sm font-medium text-muted">
            <tr>
              <th>तालीमको नाम</th>
              <th>विषय र ट्रेड</th>
              <th>अवधि (घण्टा/दिन)</th>
              <th>सीप परीक्षण</th>
            </tr>
          </thead>
          <tbody>
            {v.prevTrainings.map((r: V, i: number) => (
              <tr key={i}>
                {["name", "trade", "duration"].map((c) => (
                  <td key={c} className="pr-2">
                    <input
                      aria-label={`तालीम ${i + 1} ${c}`}
                      className={input()}
                      defaultValue={r[c] ?? ""}
                      onChange={(e) => setPrev(i, c, e.target.value)}
                    />
                  </td>
                ))}
                <td>
                  <select
                    aria-label="सीप परीक्षण"
                    className={input()}
                    value={r.tested ?? ""}
                    onChange={(e) => setPrev(i, "tested", e.target.value)}
                  >
                    <option value="">—</option>
                    {O.tested.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>,

    <div className={grid} key="3">
      <Pick
        f={f}
        k="employment"
        label="१२. रोजगारको अवस्था"
        opts={O.employment}
        stack
      />
      {v.employment === "employed" && (
        <>
          <Text f={f} k="orgName" label="संस्थाको नाम" req={false} />
          <Text f={f} k="position" label="पद" req={false} />
          <Text f={f} k="duration" label="अवधि (महिना)" req={false} />
          <Text
            f={f}
            k="monthlyIncome"
            label="मासिक औसत आम्दानी (रु.)"
            req={false}
          />
        </>
      )}
      <Sub>१३. आर्थिक स्थिति</Sub>
      <Text f={f} k="familySize" label="परिवारको सदस्य संख्या" />
      <Text
        f={f}
        k="annualIncome"
        label="परिवारको वार्षिक आम्दानी, सबै स्रोतबाट (रु.)"
      />
      <Pick
        f={f}
        k="incomeBand"
        label="वार्षिक आम्दानी अनुसारको औसत समूह"
        opts={O.income}
        stack
      />
      <label className="flex items-start gap-3 rounded-xl bg-goldsoft p-4 sm:col-span-2">
        <input
          type="checkbox"
          className="mt-1.5 size-5 accent-ink"
          checked={!!v.declaration}
          onChange={(e) => set("declaration", e.target.checked)}
        />
        <span>
          यस फाराममा उल्लेखित सबै विवरण साँचो हो। झुट्टा ठहरिएमा म प्रशिक्षणको
          लागि अयोग्य ठहरिनेछु।
          {err.declaration && (
            <span className="block text-sm text-err">{err.declaration}</span>
          )}
        </span>
      </label>
    </div>,
  ];

  return (
    <div className="mx-auto grid max-w-6xl gap-4 px-5 pb-20 pt-7 md:grid-cols-[240px_1fr] md:gap-8">
      <ol
        aria-label="चरणहरू"
        className="grid auto-cols-fr grid-flow-col gap-1.5 md:sticky md:top-5 md:grid-flow-row md:self-start"
      >
        {STEPS.map((s, i) => {
          const on = i === step,
            done = i < step;
          return (
            <li key={s}>
              <button
                type="button"
                disabled={i > maxStep}
                onClick={() => go(i)}
                aria-current={on ? "step" : undefined}
                className={`flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[13px] disabled:cursor-not-allowed md:flex-row md:gap-3 md:px-3 md:py-2.5 md:text-left md:text-base ${on ? "bg-white text-ink shadow-[inset_3px_0_0_var(--color-gold)]" : "text-muted"}`}
              >
                <span
                  className={`grid size-8 flex-none place-items-center rounded-full border-2 font-semibold ${on ? "border-ink bg-ink text-white" : done ? "border-ok bg-ok text-white" : "border-line bg-white"}`}
                >
                  {done ? "✓" : NUM[i]}
                </span>
                {s}
              </button>
            </li>
          );
        })}
      </ol>

      <section className="rounded-2xl border border-line bg-white p-5 sm:p-7">
        <h2 className="font-head text-3xl font-semibold">{STEPS[step]}</h2>
        <p className="mb-5 text-muted">
          <span className="text-err">*</span> चिन्ह भएका ठाउँ अनिवार्य छन्।
        </p>
        {top && (
          <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-err">
            {top}
          </p>
        )}
        {panels[step]}
        <div className="mt-7 flex justify-between gap-3 border-t border-line pt-5">
          <button
            type="button"
            className={btnGhost}
            disabled={step === 0}
            onClick={() => go(step - 1)}
          >
            अघिल्लो
          </button>
          {step < 3 ? (
            <button
              type="button"
              className={btnPrimary}
              onClick={() => check(step) && go(step + 1)}
            >
              अर्को
            </button>
          ) : (
            <button
              type="button"
              className={btnGold}
              disabled={busy}
              onClick={submit}
            >
              {busy ? "बुझाउँदै…" : "आवेदन बुझाउनुहोस्"}
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
