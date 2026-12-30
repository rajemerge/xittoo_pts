// import { z } from "zod";
// import { values } from "./options";

// const req = (m = "यो जानकारी आवश्यक छ") => z.string().trim().min(1, m);
// const opt = z.string().trim().optional().default("");
// const pick = (g: Parameters<typeof values>[0]) => z.enum(values(g), { errorMap: () => ({ message: "छान्नुहोस्" }) });
// const multi = (g: Parameters<typeof values>[0]) => z.array(pick(g));

// export const applicationSchema = z.object({
//   course: req("तालीमको विषय लेख्नुहोस्"),
//   nameNp: req(),
//   nameEn: req().transform((s) => s.toUpperCase()),
//   municipality: req(),
//   ward: req(),
//   district: req(),
//   citizenshipNo: req(),
//   issueDate: req(),
//   issueDistrict: req(),
//   gender: pick("gender"),
//   dob: req(),
//   motherName: req(),
//   fatherName: req(),
//   marital: pick("marital"),
//   phone: z.string().trim().regex(/^(\+977)?[-\s]?9\d{9}$|^\d{7,10}$/, "मान्य सम्पर्क नम्बर लेख्नुहोस्"),
//   ethnicGroup: pick("ethnic"),
//   geography: pick("geography"),
//   caste: req(),
//   specialStatus: multi("special").default([]),
//   hasProof: z.enum(["yes", "no", ""]).optional().default(""),
//   motivation: multi("motivation").min(1, "कम्तीमा एउटा छान्नुहोस्"),
//   motivationOther: opt,
//   education: pick("education"),
//   sources: multi("sources").default([]),
//   sourceOther: opt,
//   prevTrainings: z
//     .array(z.object({ name: opt, trade: opt, duration: opt, tested: z.enum(["tested", "not_tested", ""]).optional().default("") }))
//     .max(2)
//     .default([]),
//   employment: pick("employment"),
//   orgName: opt, position: opt, duration: opt, monthlyIncome: opt,
//   familySize: req(),
//   annualIncome: req(),
//   incomeBand: pick("income"),
//   declaration: z.literal(true, { errorMap: () => ({ message: "घोषणामा सहमति जनाउनुहोस्" }) }),
// });
// export type ApplicationInput = z.infer<typeof applicationSchema>;

import { z } from "zod";
import { values } from "./options";
import { isLongProgram } from "./courses";

const req = (message = "यो जानकारी आवश्यक छ") =>
  z.string().trim().min(1, message);

const opt = z.string().trim().optional().default("");

const pick = (group: Parameters<typeof values>[0]) =>
  z.enum(values(group), {
    errorMap: () => ({ message: "मान्य विकल्प छान्नुहोस्" }),
  });

const multi = (group: Parameters<typeof values>[0]) => z.array(pick(group));

const phone = z
  .string()
  .trim()
  .regex(/^(\+977)?[-\s]?9\d{9}$|^\d{7,10}$/, "मान्य सम्पर्क नम्बर लेख्नुहोस्");

const guardianAddressType = z.enum(["permanent", "contact", "other"], {
  errorMap: () => ({
    message: "संरक्षकको ठेगाना छान्नुहोस्",
  }),
});

const previousTrainingSchema = z.object({
  name: opt,
  trade: opt,
  duration: opt,
  tested: z.enum(["tested", "not_tested", ""]).optional().default(""),
});

export const applicationSchema = z
  .object({
    course: pick("course"),

    nameNp: req(),
    nameEn: req().transform((value) => value.toUpperCase()),

    gender: pick("gender"),
    dob: req(),

    marital: pick("marital"),

    phone,

    email: z.union([
      z.string().trim().email("मान्य इमेल लेख्नुहोस्"),
      z.literal(""),
    ]),
    altPhone: z
      .union([phone, z.literal("")])
      .optional()
      .default(""),

    facebookId: opt,

    citizenshipNo: req(),
    issueDate: req(),
    issueDistrict: req(),

    province: req(),
    district: req(),
    municipality: req(),
    ward: req(),

    tole: opt,

    sameAddress: z.boolean().optional().default(true),

    curProvince: opt,
    curDistrict: opt,
    curMunicipality: opt,

    curWard: opt,

    curTole: opt,

    motherName: req(),
    motherPhone: opt,

    fatherName: req(),
    fatherPhone: opt,

    guardianName: opt,
    guardianRelation: opt,
    guardianPhone: opt,
    guardianMobile: opt,

    guardianAddressType: z
      .union([guardianAddressType, z.literal("")])
      .optional()
      .default(""),

    guardianProvince: opt,
    guardianDistrict: opt,
    guardianMunicipality: opt,

    guardianWard: opt,

    guardianTole: opt,

    ethnicGroup: pick("ethnic"),
    geography: pick("geography"),
    caste: req(),

    specialStatus: multi("special").default([]),

    hasProof: z.enum(["yes", "no", ""]).optional().default(""),

    motivation: multi("motivation").min(1, "कम्तीमा एउटा छान्नुहोस्"),

    motivationOther: opt,

    education: pick("education"),

    institution: opt,
    address: opt,
    category: z
      .union([pick("school_type"), z.literal("")])
      .optional()
      .default(""),

    year: opt,
    grade: opt,

    recommendation: z
      .union([pick("has_industry_recommendation"), z.literal("")])
      .optional()
      .default(""),

    sources: multi("sources").default([]),

    sourceOther: opt,

    prevTrainings: z.array(previousTrainingSchema).max(2).default([]),

    employment: pick("employment"),

    orgName: opt,
    position: opt,
    duration: opt,
    monthlyIncome: opt,

    familySize: req(),
    annualIncome: req(),
    incomeBand: pick("income"),

    declaration: z.literal(true, {
      errorMap: () => ({
        message: "घोषणामा सहमति जनाउनुहोस्",
      }),
    }),
  })
  .superRefine((data, ctx) => {
    const requiresExtendedDetails = isLongProgram(data.course);
    const addError = (field: string, message = "यो जानकारी आवश्यक छ") => {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: [field],
        message,
      });
    };

    if (requiresExtendedDetails && !data.sameAddress) {
      if (!data.curProvince) addError("curProvince");
      if (!data.curDistrict) addError("curDistrict");
      if (!data.curMunicipality) addError("curMunicipality");

      if (!data.curWard) {
        addError("curWard");
      }
    }

    if (requiresExtendedDetails) {
      if (!data.guardianName) addError("guardianName");
      if (!data.guardianRelation) addError("guardianRelation");

      // if (!data.guardianPhone) {
      //   addError("guardianPhone");
      // } else if (
      //   !/^(\+977)?[-\s]?9\d{9}$|^\d{7,10}$/.test(data.guardianPhone)
      // ) {
      //   addError("guardianPhone", "मान्य फोन नम्बर लेख्नुहोस्");
      // }

      if (!data.guardianMobile) {
        addError("guardianMobile");
      } else if (
        !/^(\+977)?[-\s]?9\d{9}$|^\d{7,10}$/.test(data.guardianMobile)
      ) {
        addError("guardianMobile", "मान्य मोबाइल नम्बर लेख्नुहोस्");
      }

      if (!data.guardianAddressType) {
        addError("guardianAddressType");
      }

      if (data.guardianAddressType === "other") {
        if (!data.guardianProvince) addError("guardianProvince");
        if (!data.guardianDistrict) addError("guardianDistrict");
        if (!data.guardianMunicipality) {
          addError("guardianMunicipality");
        }

        if (!data.guardianWard) {
          addError("guardianWard", "संरक्षकको वडा नम्बर छान्नुहोस्");
        }
      }
    }

    if (requiresExtendedDetails) {
      if (!data.institution) addError("institution");
      if (!data.address) addError("address");
      if (!data.category) addError("category");
      if (!data.year) addError("year");
      if (!data.grade) addError("grade");
    }

    if (data.employment === "employed") {
      if (!data.orgName) addError("orgName");
      if (!data.position) addError("position");
      if (!data.duration) addError("duration");
      if (!data.monthlyIncome) addError("monthlyIncome");
    }
  });

export type ApplicationInput = z.infer<typeof applicationSchema>;
