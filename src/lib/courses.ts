export type Program = "prediploma" | "diploma" | "short_term";
export type OrgId = "pts" | "nbpi";

export type Org = {
  name: string;
  address: string;
  council: string;
  logo?: string; // e.g. "/nbpi-logo.png" once the file is in /public
  footer?: string;
};

export const ORGS: Record<OrgId, Org> = {
  pts: {
    name: "पनौती प्राविधिक शिक्षालय",
    address: "काभ्रेपलाञ्चोक",
    council: "प्राविधिक शिक्षा तथा व्यावसायिक तालीम परिषद्",
    logo: "/image.png",
  },
  nbpi: {
    name: "नेपाल बनेपा बहुप्राविधिक शिक्षालय",
    address: "बनेपा-५, काभ्रेपलाञ्चोक",
    council: "प्राविधिक शिक्षा तथा व्यावसायिक तालीम परिषद्",
    logo: "/image.png",
    footer:
      "फोन: ०११-६६०८६७, ६६४२९० फ्याक्स: ०११-६६०६२५ इमेल:- nbpi.edu@gmail.com, वेबसाइट: www.nbpi.edu.np",
  },
};

export type Info = { items: string[]; interview?: string; venue?: string };

export type Notice = Info & {
  title?: string;
  intro?: string;
  outro?: string;
  contact?: { address: string; phone: string; website: string };
};

export type Course = {
  value: string; // saved in the database: don't rename once used
  label: string; // shown in the form
  subject: string; // printed on the paper
  program: Program;
  org: OrgId;
  info?: Info;
  successMessage?: Notice;
};

export const COURSES: Course[] = [
  {
    value: "apprenticeship",
    label: "प्रि-डिप्लोमा इन अटोमोबाइल इन्जिनियरिङ (Apprenticeship) – २४ महिना",
    subject: "अटोमोबाइल इन्जिनियरिङ",
    program: "prediploma",
    org: "pts",
    info: {
      items: [
        "कम्तीमा १६ वर्ष उमेर पूरा भएको नेपाली नागरिक हुनुपर्ने।",
        "SEE/SLC उत्तीर्ण वा SEE का सम्पूर्ण विषयको परीक्षामा सहभागी भएको हुनुपर्ने।",
        "मानसिक र शारीरिक रूपमा प्रशिक्षण लिन सक्षम हुनुपर्ने।",
        "विशेष वर्गका लागि स्थानीय निकायको सिफारिस अनिवार्य।",
        "आवश्यक कागजात: पासपोर्ट साइज फोटो, शैक्षिक प्रमाणपत्र/लब्धाङ्कपत्र, नागरिकता वा जन्मदर्ताको प्रमाणित प्रतिलिपि तथा आवश्यक परे सिफारिस।",
      ],
      interview: "२०८३ माघ ०४ गते, सोमबार, बिहान ८:०० बजे।",
      venue: "पनौती प्राविधिक शिक्षालय, काभ्रेपलाञ्चोक।",
    },
    successMessage: {
      title: "📌 महत्त्वपूर्ण सूचना:",
      intro:
        "यो पेज बन्द गर्नु अघि आफ्नो आवेदन फाराम अनिवार्य रूपमा Download गरी Print गर्नुहोस्।\nआवेदन फाराम बुझाउँदा साथमा पेस गर्नुपर्ने आवश्यक कागजातहरू:",
      items: [
        "हालसालै खिचिएको २ प्रति पासपोर्ट साइजको फोटो (35mm x 45mm)",
        "SEE वा सो सरहको परीक्षा उत्तीर्ण भएको वा सो परीक्षाका सम्पूर्ण विषयमा सहभागी भएको प्रमाण खुल्ने लब्धाङ्कपत्र/प्रमाणपत्रको प्रमाणित प्रतिलिपि।",
        "नेपाली नागरिकता वा जन्मदर्ता प्रमाणपत्रको प्रमाणित प्रतिलिपि।",
      ],
      outro:
        "संलग्न गरी पनौती प्राविधिक शिक्षालय, दलिन्चोक, पनौती, काभ्रे मा स्वयं उपस्थित भई आवेदन फाराम बुझाउनुहोस् र आफ्नो आवेदन दर्ता सुनिश्चित गर्नुहोस्।",
      interview: "२०८३ माघ ०४ गते, सोमबार, बिहान ९:०० बजे देखि।",
      venue: "पनौती प्राविधिक शिक्षालय, काभ्रे।",
      contact: {
        address: "दलिन्चोक रोड, पनौती, काभ्रे",
        phone: "०११-४४०२५०",
        website: "www.pts.edu.np",
      },
    },
  },
  {
    value: "motorcycle_service_mechanic",
    label: "मोटरसाइकल सर्भिस मेकानिक (तह १) – ६५ दिन",
    subject: "मोटरसाइकल सर्भिस मेकानिक",
    program: "short_term",
    org: "pts",
  },
  {
    value: "light_vehicle_service_mechanic",
    label: "लाइट सवारी साधन सर्भिस मेकानिक (तह १) – ६५ दिन",
    subject: "लाइट सवारी साधन सर्भिस मेकानिक",
    program: "short_term",
    org: "nbpi",
  },
];

export const courseOf = (value?: string) =>
  COURSES.find((c) => c.value === value);

// diploma and prediploma
export const isLongProgram = (value?: string) => {
  const program = courseOf(value)?.program;
  return program === "diploma" || program === "prediploma";
};
