import { labelOf } from "@/lib/options";
import type { Values } from "./Paper";
import { courseOf, isLongProgram, ORGS } from "@/lib/courses";

type V = Record<string, any>;

export const PAPER_KEY = "application-paper";
export type SavedPaper = Values & { regNo: string; course: string };

const GROUP: V = {
  khas_arya: "ब्राम्हण/क्षेत्री/ठकुरी/दशनामी",
  janajati: "जनजाती",
  dalit: "दलित",
  madhesi: "मधेशी",
  religious_minority: "धार्मिक अल्पसंख्यक",
};
const GEO: V = { MOUNTAIN: "हिमाल", HILL: "पहाड", TERAI: "तराई/मधेश" };
const SPECIAL: V = {
  conflict_victim: "द्वन्द्वपीडित",
  flood_earthquake_victim: "बाढी/भुकम्प पिडीत",
  disabled: "अपाङ्ग",
  freed_kamaiya: "मुक्त कमैया",
  freed_kamlari: "मुक्त कमलरी",
  freed_haliya: "मुक्त हलिया",
  hiv_infected: "एचआइभि संक्रमित",
  landless_squatter: "सुकुम्वासी",
  martyr_family: "शहीद परिवार",
};
const QUALIFICATION: V = {
  slc_see: "एसइइ/प्रवेशिका सहभागी/उत्तीर्ण",
  higher_secondary: "११-१२ कक्षा",
  bachelor_or_above: "१२ कक्षा भन्दा माथि",
};
const YES_NO: V = { yes: "छ", no: "छैन" };

const wardNo = (value: unknown) =>
  String(value ?? "").match(/[0-9०-९]+/)?.[0] ?? "";

function toLong(v: V, regNo: string, photo: string): SavedPaper {
  const s = (value: unknown) => String(value ?? "");
  const [birthYear = "", birthMonth = "", birthDay = ""] = s(v.dob).split(
    /[-/.]/,
  );
  const current = (part: string) =>
    v.sameAddress ? v[part.toLowerCase()] : v["cur" + part];
  const trainings: V[] = v.prevTrainings ?? [];
  const special: string[] = v.specialStatus ?? [];

  const org = ORGS[courseOf(v.course)?.org ?? "pts"];

  const data: Record<string, string> = {
    institute: org.name,
    instituteAddress: org.address,
    regNo,
    program: labelOf("course", v.course),
    nameNp: s(v.nameNp),
    nameEn: s(v.nameEn),
    gender: labelOf("gender", v.gender),
    birthYear,
    birthMonth,
    birthDay,
    citizenNo: s(v.citizenshipNo),
    issueDate: s(v.issueDate),
    issueDistrict: s(v.issueDistrict),
    marital: labelOf("marital", v.marital),
    caste: s(v.caste),
    group: GROUP[v.ethnicGroup] ?? "",
    geo: GEO[v.geography] ?? "",

    permProvince: s(v.province),
    permDistrict: s(v.district),
    permMunicipality: s(v.municipality),
    permWard: wardNo(v.ward),
    tempProvince: s(current("Province")),
    tempDistrict: s(current("District")),
    tempMunicipality: s(current("Municipality")),
    tempWard: wardNo(current("Ward")),

    phone: s(v.altPhone),
    mobile: s(v.phone),
    email: s(v.email),
    facebook: s(v.facebookId),
    docs: YES_NO[v.hasProof] ?? "",

    mother: s(v.motherName),
    motherMobile: s(v.motherPhone),
    father: s(v.fatherName),
    fatherMobile: s(v.fatherPhone),
    guardian: s(v.guardianName),
    relation: s(v.guardianRelation),
    guardianProvince: s(v.guardianProvince),
    guardianDistrict: s(v.guardianDistrict),
    guardianMunicipality: s(v.guardianMunicipality),
    guardianWard: wardNo(v.guardianWard),
    guardianPhone: s(v.guardianPhone),
    guardianMobile: s(v.guardianMobile),

    qualification: QUALIFICATION[v.education] ?? "",
    school: s(v.institution),
    schoolAddress: s(v.address),
    schoolType: v.category ? labelOf("school_type", v.category) : "",
    seeYear: s(v.year),
    seeGrade: s(v.grade),
    trained: trainings.some((row) => row.name || row.trade) ? "छ" : "छैन",
    recommendation: YES_NO[v.recommendation] ?? "",

    members: s(v.familySize),
    income: s(v.annualIncome),
    why: [
      ...(v.motivation ?? []).map((m: string) => labelOf("motivation", m)),
      v.motivationOther,
    ]
      .filter(Boolean)
      .join(", "),
  };

  return {
    regNo,
    course: s(v.course),
    data,
    multi: {
      special: special.length ? special.map((x) => SPECIAL[x] ?? x) : ["छैन"],
    },
    rows: [0, 1].map((i) => ({
      name: s(trainings[i]?.name),
      trade: s(trainings[i]?.trade),
      duration: s(trainings[i]?.duration),
    })),
    photo,
  };
}

// Short-term (NBPI) layout
const S_GROUP: V = {
  khas_arya: "खस आर्य",
  janajati: "जनजाति",
  dalit: "दलित",
  madhesi: "मधेशी",
  religious_minority: "धार्मिक अल्पसंख्यक",
};
// kamlari, HIV and landless have no box on this paper
const S_SPECIAL: V = {
  conflict_victim: "द्वन्द्वपीडित",
  flood_earthquake_victim: "बाढी/भूकम्प पीडित",
  disabled: "अपाङ्ग",
  martyr_family: "शहिद परिवार",
  freed_kamaiya: "मुक्त कमैया/हलिया",
  freed_haliya: "मुक्त कमैया/हलिया",
};
const S_PURPOSE: V = {
  learn_new_skill: "नयाँ सीप सिकेर रोजगारीमा जानको लागि बनाउन",
  sharpen_skill: "भएको सीपलाई तिखार्न र बनाउन",
  use_free_time: "फुर्सदको समयलाइ सदुपयोग गर्न",
  foreign_employment: "वैदेशिक रोजगारीमा जान",
};
const S_EDU: V = {
  literate: "साक्षर",
  class_8: "कक्षा ८ उत्तीर्ण",
  slc_see: "एस.एल.सी/एस.ई.ई. उत्तीर्ण",
  higher_secondary: "उच्च माध्यमिक तह उत्तीर्ण",
  bachelor_or_above: "स्नातक वा सो भन्दा माथि उत्तीर्ण",
};
const S_SOURCE: V = {
  newspaper: "पत्रपत्रिका",
  poster_pamphlet: "पोष्टर पम्प्लेट",
  fm_radio: "एफ.एम. रेडियो",
  training_institute: "तालिम दिने संस्था",
  facebook_website: "वेबसाइट",
  relatives_friends: "आफन्त साथीहरु",
  local_government: "स्थानीय निकाय",
  organizations: "विभिन्न संघ/संस्थाहरु",
};
const BAND = [
  "below_150k",
  "150k_250k",
  "250k_350k",
  "350k_450k",
  "above_450k",
];

function toShort(v: V, regNo: string, photo: string): SavedPaper {
  const s = (value: unknown) => String(value ?? "");
  const [birthYear = "", birthMonth = "", birthDay = ""] = s(v.dob).split(
    /[-/.]/,
  );
  const sources: string[] = v.sources ?? [];
  const trainings: V[] = v.prevTrainings ?? [];
  const pick = (map: V, list: string[] = []) =>
    list.map((x) => map[x]).filter(Boolean);

  return {
    regNo,
    course: s(v.course),
    photo,
    data: {
      regNo,
      subject: courseOf(v.course)?.subject ?? "",
      nameNp: s(v.nameNp),
      nameEn: s(v.nameEn),
      citizenNo: s(v.citizenshipNo),
      citizenDistrict: s(v.issueDistrict),
      issueDate: s(v.issueDate),
      district: s(v.district),
      municipality: s(v.municipality),
      ward: wardNo(v.ward),
      tole: s(v.tole),
      mobile: s(v.phone),
      contact: s(v.altPhone),
      gender: labelOf("gender", v.gender),
      birthYear,
      birthMonth,
      birthDay,
      father: s(v.fatherName),
      mother: s(v.motherName),
      marital:
        v.marital === "married"
          ? "विवाहित"
          : v.marital === "unmarried"
            ? "अविवाहित"
            : "एकल",
      group: S_GROUP[v.ethnicGroup] ?? "",
      geo: v.geography === "TERAI" ? "तराई/मधेश" : "हिमाल/पहाड",
      caste: s(v.caste),
      purposeOther: s(v.motivationOther),
      docs: YES_NO[v.hasProof] ?? "",
      edu: S_EDU[v.education] ?? "",
      sourceOther: [
        sources.includes("xittoosewa") ? "Xittoo Sewa" : "",
        v.sourceOther,
      ]
        .filter(Boolean)
        .join(", "),
      employment:
        v.employment === "employed"
          ? "रोजगार (पूर्णकालीन/पार्ट टाइम/ज्यालादारी)"
          : v.employment === "unemployed"
            ? "बेरोजगार"
            : "",
      organization: s(v.orgName),
      post: s(v.position),
      months: s(v.duration),
      salary: s(v.monthlyIncome),
      members: s(v.familySize),
      income: s(v.annualIncome),
      band: String(BAND.indexOf(v.incomeBand)),
    },
    multi: {
      special: pick(S_SPECIAL, v.specialStatus),
      purpose: [
        ...pick(S_PURPOSE, v.motivation),
        ...(v.motivationOther ? ["अन्य भए"] : []),
      ],
      source: pick(S_SOURCE, sources),
    },
    rows: [0, 1, 2, 3].map((i) => ({
      name: s(trainings[i]?.name),
      trade: s(trainings[i]?.trade),
      duration: s(trainings[i]?.duration),
    })),
  };
}

export const toPaper = (v: V, regNo: string, photo: string) =>
  isLongProgram(v.course) ? toLong(v, regNo, photo) : toShort(v, regNo, photo);

export async function savePaperCopy(v: V, regNo: string, photo: Blob) {
  try {
    const url = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(photo);
    });
    sessionStorage.setItem(PAPER_KEY, JSON.stringify(toPaper(v, regNo, url)));
  } catch (error) {
    console.error(error);
  }
}
