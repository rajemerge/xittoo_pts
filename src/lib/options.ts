import { COURSES, ORGS } from "./courses";

export type Opt = { value: string; label: string; sub?: string };
const o = (value: string, label: string, sub?: string): Opt => ({
  value,
  label,
  sub,
});

export const OPTIONS = {
  course: COURSES.map((c) => o(c.value, c.label, ORGS[c.org].name)),
  gender: [o("female", "महिला"), o("male", "पुरुष"), o("other", "अन्य")],
  marital: [
    o("unmarried", "अविवाहित"),
    o("married", "विवाहित"),
    o("separated", "छुट्टिएका"),
    o("divorced", "पारपाचुके"),
    o("widowed", "बिदुर/विधवा"),
  ],
  ethnic: [
    o("khas_arya", "खस आर्य"),
    o("janajati", "जनजाती"),
    o("dalit", "दलित"),
    o("madhesi", "मधेसी"),
    o("religious_minority", "धार्मिक अल्पसंख्यक"),
  ],
  geography: [o("MOUNTAIN", "हिमाल"), o("HILL", "पहाड"), o("TERAI", "तराई")],
  special: [
    o("conflict_victim", "द्वन्द पीडित"),
    o("flood_earthquake_victim", "बाढी/भुकम्प पीडित"),
    o("disabled", "अपाङ्ग"),
    o("freed_kamaiya", "मुक्त कमैया"),
    o("freed_kamlari", "मुक्त कमलरी"),
    o("freed_haliya", "मुक्त हलिया"),
    o("hiv_infected", "एचआइभि संक्रमित"),
    o("landless_squatter", "सुकुम्वासी"),
    o("martyr_family", "सहिद परिवार"),
  ],
  proof: [o("yes", "छ"), o("no", "छैन")],
  motivation: [
    o("learn_new_skill", "नयाँ सीप सिकेर रोजगारमा जानको लागी"),
    o("sharpen_skill", "भएको सीपलाई तिखार्न र बढाउन"),
    o("use_free_time", "फुर्सदको समयलाई सदुपयोग गर्न"),
    o("foreign_employment", "वैदेशिक रोजगारमा जान"),
  ],
  education: [
    o("literate", "साक्षर"),
    o("class_8", "कक्षा ८ उत्तीर्ण"),
    o("slc_see", "एस.एल.सी. / एस.ई.ई. उत्तीर्ण"),
    o("higher_secondary", "उच्च माध्यमिक तह / १२ कक्षा उत्तीर्ण"),
    o("bachelor_or_above", "स्नातक तह वा सो भन्दा माथि"),
  ],
  school_type: [
    o("community", "सामुदायिक"),
    o("government", "सरकारी"),
    o("private", "निजी"),
    o("other", "अन्य"),
  ],
  has_industry_recommendation: [o("yes", "छ"), o("no", "छैन")],
  sources: [
    o("newspaper", "पत्र पत्रिका"),
    o("poster_pamphlet", "पोष्टर पम्प्लेट"),
    o("fm_radio", "एफ.एम. रेडियो"),
    o("training_institute", "तालीम दिने संस्था"),
    o("facebook_website", "फेसबुक/वेबसाइट"),
    o("local_government", "स्थानीय तह/कार्यालयहरु"),
    o("relatives_friends", "आफन्त साथीहरु"),
    o("organizations", "विभिन्न संघ संस्थाहरु"),
    o("xittoosewa", "Xittoo Sewa"),
  ],
  employment: [
    o("employed", "रोजगार (पूर्णकालीन/पार्ट टाइम/ज्यालादारी)"),
    o("self_employed", "स्वरोजगार"),
    o("unemployed", "बेरोजगार"),
  ],
  income: [
    o("below_150k", "रु. १,५०,०००/- भन्दा कम"),
    o("150k_250k", "रु. १,५०,०००/- देखि २,५०,०००/- सम्म"),
    o("250k_350k", "रु. २,५०,०००/- देखि ३,५०,०००/- सम्म"),
    o("350k_450k", "रु. ३,५०,०००/- देखि ४,५०,०००/- सम्म"),
    o("above_450k", "रु. ४,५०,०००/- भन्दा बढी"),
  ],
  tested: [o("tested", "भएको"), o("not_tested", "नभएको")],
} satisfies Record<string, Opt[]>;

export type Group = keyof typeof OPTIONS;
export const values = (g: Group) =>
  OPTIONS[g].map((x) => x.value) as [string, ...string[]];
export const labelOf = (g: Group, v?: string | null) =>
  OPTIONS[g].find((x) => x.value === v)?.label ?? v ?? "";
export const labelsOf = (g: Group, vs: unknown) =>
  Array.isArray(vs) ? vs.map((v) => labelOf(g, v)).join(", ") : "";
