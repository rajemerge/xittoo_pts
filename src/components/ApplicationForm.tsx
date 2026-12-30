"use client";

import { useState, type ReactNode } from "react";
import NepaliText from "./NepaliText";
import NepaliDateField from "./NepaliDate";
import { useRouter } from "next/navigation";
import { OPTIONS as O } from "@/lib/options";
import { btnGhost, btnGold, btnPrimary, input } from "@/lib/ui";
import { Text, Pick, Sub, PhotoPicker, type F } from "./fields";
import AddressFields from "./AddressFields";
import DistrictSearch from "./DistrictSearch";
import YearSelect from "./YearSelect";
import { savePaperCopy } from "@/components/paper/applicationPaper";
import { courseOf, isLongProgram } from "@/lib/courses";

type V = Record<string, any>;

const EXTENDED_COURSES = ["apprenticeship"];

const requiresExtendedDetails = (course?: string) => isLongProgram(course);
const STEPS = [
  "व्यक्तिगत विवरण",
  "सामाजिक विवरण",
  "शिक्षा र तालीम",
  "रोजगार र आर्थिक",
];

const NUM = ["१", "२", "३", "४"];

const ADDRESS_PARTS = ["Province", "District", "Municipality", "Ward", "Tole"];

const CURRENT_ADDRESS = [
  "curProvince",
  "curDistrict",
  "curMunicipality",
  "curWard",
];

const GUARDIAN_ADDRESS = [
  { value: "permanent", label: "स्थायी ठेगाना" },
  { value: "contact", label: "सम्पर्क ठेगाना" },
  { value: "other", label: "अन्य ठेगाना" },
];

const grid = "grid gap-x-5 gap-y-5 sm:grid-cols-2";

const empty = (value: any) =>
  Array.isArray(value)
    ? value.length === 0
    : value === undefined ||
      value === null ||
      (typeof value === "string" && value.trim() === "");

const REQUIRED: string[][] = [
  [
    "photo",
    "course",
    "nameNp",
    "nameEn",
    "province",
    "district",
    "municipality",
    "ward",
    "citizenshipNo",
    "issueDate",
    "issueDistrict",
    "gender",
    "dob",
    "motherName",
    "fatherName",
    "marital",
    "phone",
    "email",
  ],
  ["ethnicGroup", "geography", "caste"],
  ["motivation", "education"],
  ["employment", "familySize", "annualIncome", "incomeBand", "declaration"],
];

function addressLine(v: V, prefix: "" | "cur") {
  const [tole, municipality, ward, district, province] = [
    "Tole",
    "Municipality",
    "Ward",
    "District",
    "Province",
  ].map((part) => (prefix ? v[prefix + part] : v[part.toLowerCase()]));

  return [
    tole,
    municipality && (ward ? `${municipality}-${ward}` : municipality),
    district,
    province,
  ]
    .filter(Boolean)
    .join(", ");
}

function withGuardianAddress(v: V): V {
  const out: V = { ...v };
  const type = v.guardianAddressType;

  if (!type || type === "other") return out;

  for (const part of ADDRESS_PARTS) {
    const source =
      type === "contact" && !v.sameAddress
        ? v["cur" + part]
        : v[part.toLowerCase()];

    out["guardian" + part] = source ?? "";
  }

  return out;
}

function GuardianAddressChoice({ f }: { f: F }) {
  const preview: Record<string, string> = {
    permanent: addressLine(f.v, "") || "माथि स्थायी ठेगाना भर्नुहोस्",
    contact:
      addressLine(f.v, f.v.sameAddress ? "" : "cur") ||
      "माथि सम्पर्क ठेगाना भर्नुहोस्",
    other: "छुट्टै ठेगाना भर्नुहोस्",
  };

  const options = GUARDIAN_ADDRESS.filter(
    (option) => !(f.v.sameAddress && option.value === "contact"),
  );

  const selected =
    f.v.sameAddress && f.v.guardianAddressType === "contact"
      ? "permanent"
      : f.v.guardianAddressType;

  return (
    <div
      role="radiogroup"
      aria-label="संरक्षकको ठेगाना"
      className={`grid gap-x-6 gap-y-3 sm:col-span-2 ${
        options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {options.map((option) => (
        <label
          key={option.value}
          className="flex cursor-pointer items-start gap-2.5 pb-2.5"
        >
          <input
            type="radio"
            name="guardianAddressType"
            className="mt-1.5 size-4 accent-ink"
            checked={selected === option.value}
            onChange={() => f.set("guardianAddressType", option.value)}
          />
          <span>
            <span className="block font-semibold">{option.label}</span>
            <span className="block text-sm text-muted">
              {preview[option.value]}
            </span>
          </span>
        </label>
      ))}
      {f.err.guardianAddressType && (
        <p className="text-sm text-err sm:col-span-2">
          {f.err.guardianAddressType}
        </p>
      )}
    </div>
  );
}

function Section({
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

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="grid gap-4 border-t border-line pt-4 first:border-0 first:pt-0 sm:col-span-2 sm:grid-cols-2">
      <h4 className="font-semibold text-ink2 sm:col-span-2">{title}</h4>
      {children}
    </div>
  );
}

function PersonalDetails({ f }: { f: F }) {
  const extended = requiresExtendedDetails(f.v.course);

  return (
    <>
      <Section title="आवेदकको विवरण">
        <NepaliText
          f={f}
          k="nameNp"
          label="नाम (देवनागरीमा)"
          ph="राम बहादुर तामाङ"
        />
        <Text
          f={f}
          k="nameEn"
          label="Name in English (BLOCK LETTER)"
          upper
          ph="RAM BAHADUR TAMANG"
        />
        <Pick f={f} k="gender" label="लिङ्ग" opts={O.gender} />
        <NepaliDateField f={f} k="dob" label="जन्म मिति (वि.सं.)" />
        <Pick
          f={f}
          k="marital"
          label="वैवाहिक अवस्था"
          opts={O.marital}
          fullWidth
        />
      </Section>

      <Section title="सम्पर्क">
        <Text f={f} k="phone" label="मोबाइल नं." type="tel" ph="98XXXXXXXX" />
        <Text f={f} k="email" label="इमेल" type="email" req />
        {extended && (
          <>
            <Text f={f} k="altPhone" label="फोन नं." type="tel" req={false} />
            <Text f={f} k="facebookId" label="फेसबुक आइ.डी." req={false} />
          </>
        )}
      </Section>

      <Section title="नागरिकता">
        <Text f={f} k="citizenshipNo" label="नागरिकता नं." full />
        <DistrictSearch f={f} k="issueDistrict" label="जारी जिल्ला" />
        <NepaliDateField f={f} k="issueDate" label="जारी मिति (वि.सं.)" />
      </Section>

      <Section title="स्थायी ठेगाना">
        <AddressFields f={f} />
      </Section>

      {extended && (
        <Section title="सम्पर्क ठेगाना">
          <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
            <input
              type="checkbox"
              className="size-5 accent-ink"
              checked={!!f.v.sameAddress}
              onChange={(e) => {
                f.set("sameAddress", e.target.checked);

                if (e.target.checked) {
                  CURRENT_ADDRESS.forEach((key) => f.set(key, ""));
                  f.set("curTole", "");
                }

                if (e.target.checked && f.v.guardianAddressType === "contact") {
                  f.set("guardianAddressType", "permanent");
                }
              }}
            />
            स्थायी ठेगाना नै सम्पर्क ठेगाना हो
          </label>

          {!f.v.sameAddress && <AddressFields f={f} prefix="cur" />}
        </Section>
      )}

      <Section title="अभिभावकहरू">
        <Text f={f} k="motherName" label="आमाको नाम" />
        {extended && (
          <Text
            f={f}
            k="motherPhone"
            label="आमाको मोबाइल नं."
            type="tel"
            req={false}
          />
        )}
        <Text f={f} k="fatherName" label="बुबाको नाम" />
        {extended && (
          <Text
            f={f}
            k="fatherPhone"
            label="बुबाको मोबाइल नं."
            type="tel"
            req={false}
          />
        )}
      </Section>

      {extended && (
        <Section
          title="संरक्षक"
          note="संरक्षकको विवरण अनिवार्य रूपमा भर्नुहोस्।"
        >
          <Text f={f} k="guardianName" label="संरक्षकको नाम" />
          <Text
            f={f}
            k="guardianRelation"
            label="संरक्षकसँगको नाता"
            ph="जस्तै: काका, दिदी"
          />
          <Text
            f={f}
            k="guardianPhone"
            label="फोन नं."
            type="tel"
            req={false}
          />
          <Text f={f} k="guardianMobile" label="मोबाइल नं." type="tel" />

          <Row title="संरक्षकको ठेगाना">
            <GuardianAddressChoice f={f} />

            {f.v.guardianAddressType === "other" && (
              <div className="grid gap-4 pt-2 sm:col-span-2">
                <AddressFields f={f} prefix="guardian" req />
              </div>
            )}
          </Row>
        </Section>
      )}
    </>
  );
}

export default function ApplicationForm() {
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [maxStep, setMaxStep] = useState(0);

  const [v, setV] = useState<V>({
    sameAddress: true,
    specialStatus: [],
    motivation: [],
    sources: [],
    prevTrainings: [{}, {}],
  });

  const [err, setErr] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [top, setTop] = useState("");

  const extended = requiresExtendedDetails(v.course);

  const set = (key: string, value: any) => {
    setV((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErr((previous) => {
      const next = { ...previous };

      delete next[key];

      if (key === "guardianAddressType" && value !== "other") {
        delete next.guardianProvince;
        delete next.guardianDistrict;
        delete next.guardianMunicipality;
        delete next.guardianWard;
        delete next.guardianTole;
      }

      if (key === "sameAddress" && value === true) {
        delete next.curProvince;
        delete next.curDistrict;
        delete next.curMunicipality;
        delete next.curWard;
        delete next.curTole;

        if (v.guardianAddressType === "contact") {
          delete next.guardianAddressType;
        }
      }

      return next;
    });
  };

  const toggle = (key: string, option: string) => {
    setV((previous) => {
      const current = Array.isArray(previous[key]) ? previous[key] : [];

      return {
        ...previous,
        [key]: current.includes(option)
          ? current.filter((item: string) => item !== option)
          : [...current, option],
      };
    });

    setErr((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const f: F = { v, err, set, toggle };

  const validateStep = (currentStep: number) => {
    const errors: Record<string, string> = {};

    const addRequired = (key: string) => {
      if (empty(v[key])) {
        errors[key] =
          key === "declaration"
            ? "घोषणामा सहमति जनाउनुहोस्"
            : key === "photo"
              ? "फोटो अपलोड गर्नुहोस्"
              : "यो जानकारी आवश्यक छ";
      }
    };

    REQUIRED[currentStep].forEach(addRequired);

    // An unchecked box is `false`, which empty() does not catch
    if (currentStep === 3 && !v.declaration) {
      errors.declaration = "घोषणामा सहमति जनाउनुहोस्";
    }

    if (currentStep === 0 && extended) {
      if (!v.sameAddress) {
        CURRENT_ADDRESS.forEach(addRequired);
      }

      [
        "guardianName",
        "guardianRelation",
        "guardianMobile",
        "guardianAddressType",
      ].forEach(addRequired);

      if (v.guardianAddressType === "other") {
        [
          "guardianProvince",
          "guardianDistrict",
          "guardianMunicipality",
          "guardianWard",
        ].forEach(addRequired);
      }
    }

    if (currentStep === 2 && extended) {
      ["institution", "address", "category", "year", "grade"].forEach(
        addRequired,
      );
    }

    if (currentStep === 3 && v.employment === "employed") {
      ["orgName", "position", "duration", "monthlyIncome"].forEach(addRequired);
    }

    setErr((previous) => {
      const next = { ...previous };

      const stepKeys = [...REQUIRED[currentStep]];

      if (currentStep === 0) {
        stepKeys.push(
          ...CURRENT_ADDRESS,
          "guardianName",
          "guardianRelation",
          "guardianPhone",
          "guardianMobile",
          "guardianAddressType",
          "guardianProvince",
          "guardianDistrict",
          "guardianMunicipality",
          "guardianWard",
        );
      }

      if (currentStep === 2) {
        stepKeys.push("institution", "address", "category", "year", "grade");
      }

      if (currentStep === 3) {
        stepKeys.push("orgName", "position", "duration", "monthlyIncome");
      }

      stepKeys.forEach((key) => delete next[key]);

      return { ...next, ...errors };
    });

    return Object.keys(errors).length === 0;
  };

  const go = (nextStep: number) => {
    setStep(nextStep);
    setMaxStep((previous) => Math.max(previous, nextStep));

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const setPrev = (index: number, key: string, value: string) => {
    set(
      "prevTrainings",
      v.prevTrainings.map((row: V, rowIndex: number) =>
        rowIndex === index ? { ...row, [key]: value } : row,
      ),
    );
  };

  async function submit() {
    if (busy) return;
    if (!validateStep(3)) return;

    setBusy(true);
    setTop("");

    try {
      const { photo, ...rest } = withGuardianAddress(v);

      const body = new FormData();

      const submission = extended
        ? rest
        : {
            ...rest,
            sameAddress: true,
            guardianAddressType: "",
            guardianName: "",
            guardianRelation: "",
            guardianPhone: "",
            guardianMobile: "",
            guardianProvince: "",
            guardianDistrict: "",
            guardianMunicipality: "",
            guardianWard: "",
            guardianTole: "",
          };

      body.append("data", JSON.stringify(submission));

      if (photo instanceof Blob) {
        body.append("photo", photo, "photo.jpg");
      } else {
        setErr((previous) => ({
          ...previous,
          photo: "फोटो अपलोड गर्नुहोस्",
        }));
        setStep(0);
        return;
      }

      const response = await fetch("/api/applications", {
        method: "POST",
        body,
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        await savePaperCopy(submission, data.regNo, photo);
        router.push(`/success?reg=${encodeURIComponent(data.regNo)}`);
        return;
      }

      if (response.status === 422) {
        const errors: Record<string, string> = {};

        Object.entries(data.errors ?? {}).forEach(([key, messages]) => {
          if (Array.isArray(messages) && messages.length) {
            errors[key] = String(messages[0]);
          }
        });

        setErr(errors);

        const stepKeys = [
          [
            ...REQUIRED[0],
            ...CURRENT_ADDRESS,
            "guardianName",
            "guardianRelation",
            "guardianPhone",
            "guardianMobile",
            "guardianAddressType",
            "guardianProvince",
            "guardianDistrict",
            "guardianMunicipality",
            "guardianWard",
            "email",
          ],
          REQUIRED[1],
          [
            ...REQUIRED[2],
            "institution",
            "address",
            "category",
            "year",
            "grade",
          ],
          [...REQUIRED[3], "orgName", "position", "duration", "monthlyIncome"],
        ];

        const firstStep = stepKeys.findIndex((keys) =>
          keys.some((key) => errors[key]),
        );

        if (firstStep >= 0) {
          go(firstStep);
        }

        setTop("केही जानकारी मिलेन। रातो सूचना भएको ठाउँ सच्याउनुहोस्।");
      } else {
        setTop(
          data.message ?? "इन्टरनेट वा सर्भर समस्या। पुनः प्रयास गर्नुहोस्।",
        );
      }
    } catch {
      setTop("आवेदन बुझाउन सकिएन। इन्टरनेट जाँच गरी पुनः प्रयास गर्नुहोस्।");
    } finally {
      setBusy(false);
    }
  }

  const panels = [
    <div className={grid} key="0">
      <PhotoPicker f={f} />

      <Sub>१. तालीम</Sub>

      <Pick
        f={f}
        k="course"
        label="तालीम लिन चाहेको विषय"
        opts={O.course}
        stack
        fullWidth
      />
      {courseOf(v.course)?.info && (
        <div className="rounded-xl bg-goldsoft p-4 sm:col-span-2">
          <p className="font-semibold">
            आवश्यक योग्यता तथा अन्तर्वार्ता सम्बन्धी जानकारी
          </p>

          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed">
            {courseOf(v.course)!.info!.items.map((item) => (
              <li key={item}>{item}</li>
            ))}

            {courseOf(v.course)!.info!.interview && (
              <li>
                <b>अन्तर्वार्ता:</b> {courseOf(v.course)!.info!.interview}
              </li>
            )}

            {courseOf(v.course)!.info!.venue && (
              <li>
                <b>स्थान:</b> {courseOf(v.course)!.info!.venue}
              </li>
            )}
          </ul>
        </div>
      )}

      <PersonalDetails f={f} />
    </div>,

    <div className={grid} key="1">
      <Pick
        f={f}
        k="ethnicGroup"
        label="जात/जाति समूह"
        opts={O.ethnic}
        fullWidth
      />
      <Pick
        f={f}
        k="geography"
        label="भौगोलिक प्रतिनिधित्व"
        opts={O.geography}
        fullWidth
      />
      <Text
        f={f}
        k="caste"
        label="जात/जाति"
        full
        ph="जस्तै: नेवार, ठकुरी, कामी, यादव..."
      />
      <Pick
        f={f}
        k="specialStatus"
        label="विशेष अवस्था (लागू हुने सबै छान्नुहोस्)"
        opts={O.special}
        multi
        fullWidth
        req={false}
      />
      <Pick
        f={f}
        k="hasProof"
        label="विशेष अवस्था सम्बन्धी आधिकारिक कागजात"
        opts={O.proof}
        req={false}
        fullWidth
      />
    </div>,

    <div className={grid} key="2">
      <Pick
        f={f}
        k="education"
        label="शैक्षिक विवरण"
        opts={O.education}
        stack
        fullWidth
      />
      <Text
        f={f}
        k="institution"
        label="अध्ययन गरेको शिक्षण संस्थाको नाम"
        full
        req={extended}
      />
      <Text f={f} k="address" label="ठेगाना" req={extended} />
      <Pick
        f={f}
        k="category"
        label="शिक्षण संस्थाको प्रकार"
        opts={O.school_type}
        req={extended}
      />
      <YearSelect
        f={f}
        k="year"
        label="एस.एल.सी/एस.ई.ई परीक्षा दिएको साल वर्ष"
        req={extended}
      />
      <Text
        f={f}
        k="grade"
        label="एस.एल.सी/एस.ई.ई मा प्राप्त श्रेणी/ग्रेड"
        req={extended}
      />
      <Pick
        f={f}
        k="recommendation"
        label="उद्योग/व्यावसायको सिफारिस पत्र संलग्न छ ?"
        opts={O.has_industry_recommendation}
        req={false}
      />

      <Sub>सीप सम्बन्धी तालीम लिएको भए</Sub>

      <div className="english-input overflow-x-auto sm:col-span-2">
        <table className="w-full min-w-140 text-left">
          <thead className="text-sm font-medium text-muted">
            <tr>
              <th>तालीमको नाम</th>
              <th>विषय र ट्रेड</th>
              <th>अवधि (घण्टा/दिन)</th>
              <th>सीप परीक्षण</th>
            </tr>
          </thead>

          <tbody>
            {(v.prevTrainings ?? []).map((row: V, index: number) => (
              <tr key={index}>
                {["name", "trade", "duration"].map((column) => (
                  <td key={column} className="pr-2">
                    <input
                      aria-label={`तालीम ${index + 1} ${column}`}
                      className={input()}
                      value={row[column] ?? ""}
                      onChange={(event) =>
                        setPrev(index, column, event.target.value)
                      }
                    />
                  </td>
                ))}

                <td>
                  <select
                    aria-label="सीप परीक्षण"
                    className={input()}
                    value={row.tested ?? ""}
                    onChange={(event) =>
                      setPrev(index, "tested", event.target.value)
                    }
                  >
                    <option value="">—</option>
                    {O.tested.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pick
        f={f}
        k="motivation"
        label="तपाईं किन यस कार्यक्रममा सहभागी हुन चाहनुहुन्छ?"
        opts={O.motivation}
        multi
        stack
        fullWidth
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
        k="sources"
        label="तपाईंले यो तालीमको जानकारी कसरी थाहा पाउनुभयो?"
        opts={O.sources}
        multi
        fullWidth
        req={false}
      />
      <Text f={f} k="sourceOther" label="अन्य" full req={false} />
    </div>,

    <div className={grid} key="3">
      <Pick
        f={f}
        k="employment"
        label="रोजगारको अवस्था"
        opts={O.employment}
        stack
        fullWidth
      />

      {v.employment === "employed" && (
        <Section title="संस्थागत विवरण">
          <Text f={f} k="orgName" label="संस्थाको नाम" />
          <Text f={f} k="position" label="पद" />
          <Text f={f} k="duration" label="अवधि (महिना)" />
          <Text f={f} k="monthlyIncome" label="मासिक औसत आम्दानी (रु.)" />
        </Section>
      )}

      <Sub>आर्थिक स्थिति</Sub>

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
        fullWidth
      />

      <label className="flex items-start gap-3 rounded-xl bg-goldsoft p-4 sm:col-span-2">
        <input
          type="checkbox"
          className="mt-1.5 size-5 accent-ink"
          checked={!!v.declaration}
          onChange={(event) => set("declaration", event.target.checked)}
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
        {STEPS.map((title, index) => {
          const active = index === step;
          const done = index < step;

          return (
            <li key={title}>
              <button
                type="button"
                disabled={index > maxStep}
                onClick={() => go(index)}
                aria-current={active ? "step" : undefined}
                className={`flex w-full flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[13px] disabled:cursor-not-allowed md:flex-row md:gap-3 md:px-3 md:py-2.5 md:text-left md:text-base ${
                  active
                    ? "bg-white text-ink shadow-[inset_3px_0_0_var(--color-gold)]"
                    : "text-muted"
                }`}
              >
                <span
                  className={`grid size-8 flex-none place-items-center rounded-full border-2 font-semibold ${
                    active
                      ? "border-ink bg-ink text-white"
                      : done
                        ? "border-ok bg-ok text-white"
                        : "border-line bg-white"
                  }`}
                >
                  {done ? "✓" : NUM[index]}
                </span>
                {title}
              </button>
            </li>
          );
        })}
      </ol>

      <section className="rounded-xl border border-line bg-white p-5 sm:p-8">
        <h2 className="font-head text-2xl font-semibold">{STEPS[step]}</h2>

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
            disabled={step === 0 || busy}
            onClick={() => go(step - 1)}
          >
            अघिल्लो
          </button>

          {step < 3 ? (
            <button
              type="button"
              className={btnPrimary}
              disabled={busy}
              onClick={() => {
                if (validateStep(step)) {
                  go(step + 1);
                }
              }}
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
