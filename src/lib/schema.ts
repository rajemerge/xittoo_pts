import { z } from "zod";
import { values } from "./options";

const req = (m = "यो जानकारी आवश्यक छ") => z.string().trim().min(1, m);
const opt = z.string().trim().optional().default("");
const pick = (g: Parameters<typeof values>[0]) => z.enum(values(g), { errorMap: () => ({ message: "छान्नुहोस्" }) });
const multi = (g: Parameters<typeof values>[0]) => z.array(pick(g));

export const applicationSchema = z.object({
  course: req("तालीमको विषय लेख्नुहोस्"),
  nameNp: req(),
  nameEn: req().transform((s) => s.toUpperCase()),
  municipality: req(),
  ward: req(),
  district: req(),
  citizenshipNo: req(),
  issueDate: req(),
  issueDistrict: req(),
  gender: pick("gender"),
  dob: req(),
  motherName: req(),
  fatherName: req(),
  marital: pick("marital"),
  phone: z.string().trim().regex(/^(\+977)?[-\s]?9\d{9}$|^\d{7,10}$/, "मान्य सम्पर्क नम्बर लेख्नुहोस्"),
  ethnicGroup: pick("ethnic"),
  geography: pick("geography"),
  caste: req(),
  specialStatus: multi("special").default([]),
  hasProof: z.enum(["yes", "no", ""]).optional().default(""),
  motivation: multi("motivation").min(1, "कम्तीमा एउटा छान्नुहोस्"),
  motivationOther: opt,
  education: pick("education"),
  sources: multi("sources").default([]),
  sourceOther: opt,
  prevTrainings: z
    .array(z.object({ name: opt, trade: opt, duration: opt, tested: z.enum(["tested", "not_tested", ""]).optional().default("") }))
    .max(2)
    .default([]),
  employment: pick("employment"),
  orgName: opt, position: opt, duration: opt, monthlyIncome: opt,
  familySize: req(),
  annualIncome: req(),
  incomeBand: pick("income"),
  declaration: z.literal(true, { errorMap: () => ({ message: "घोषणामा सहमति जनाउनुहोस्" }) }),
});
export type ApplicationInput = z.infer<typeof applicationSchema>;
