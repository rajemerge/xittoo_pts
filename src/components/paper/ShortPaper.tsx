import { Org } from "@/lib/courses";
import type { Values } from "./Paper";
import "./short.css";

export const BANDS = [
  "रु.१,५०,०००।- भन्दा कम",
  "रु.१,५०,०००।- देखि रु.२,५०,०००।- सम्म",
  "रु.२,५०,०००।- देखि रु.३,५०,०००।- सम्म",
  "रु.३,५०,०००।- देखि रु.४,५०,०००।- सम्म",
  "रु.४,५०,०००।- भन्दा धेरै",
];

export default function ShortPaper({
  data,
  multi,
  rows,
  photo,
  org,
}: Values & { org: Org }) {
  const f = (name: string, grow = 1, className = "") => (
    <span
      className={`line ${className}`}
      style={grow ? { flex: grow } : undefined}
    >
      {data[name]}
    </span>
  );
  const box = (on: boolean) => (
    <i className={on ? "tick on" : "tick"}>{on ? "✔" : ""}</i>
  );
  const radio = (name: string, v: string) => box(data[name] === v);
  const check = (name: string, v: string) => box(!!multi[name]?.includes(v));
  const before = (name: string, list: string[], input = radio) =>
    list.map((v) => (
      <label key={v}>
        {input(name, v)} {v}
      </label>
    ));
  const after = (name: string, list: string[], input = radio) =>
    list.map((v) => (
      <label key={v}>
        {v} {input(name, v)}
      </label>
    ));
  const footer = org.footer ? <footer>{org.footer}</footer> : null;

  return (
    <div className="nbpi">
      <section className="pg">
        <header>
          {org.logo ? (
            <img src={org.logo} alt="लोगो" />
          ) : (
            <div className="logo-box" />
          )}
          <div className="title">
            <h3>{org.council}</h3>
            <h1>{org.name}</h1>
            <p>{org.address}</p>
            <h2>छोटो अवधि तालिमको आवेदन फाराम</h2>
          </div>
        </header>
        {/* <div className="photo">
          {photo ? (
            <img src={photo} alt="आवेदकको फोटो" />
          ) : (
            <span>आवेदकको फोटो</span>
          )}
        </div> */}

        <div
          className="photo"
          style={{
            width: "35mm",
            height: "45mm",
            textAlign: "center",
            padding: "1mm",
          }}
        >
          <div>
            <div style={{ fontSize: "7pt" }}>
              अनलाइन दर्ता नं.
              <br />
              <b>{data.onlineRegNo}</b>
            </div>
            <div style={{ marginTop: "4mm" }}>
              पासपोर्ट साइजको फोटो यहाँ मात्र टाँस्नुहोस्
            </div>
          </div>
        </div>
        <div className="r">दर्ता नं.{f("regNo", 0, "short")}</div>
        <div className="r">१. तालिम लिन चाहेको</div>
        <div className="r">विषय:{f("subject")}</div>
        <div className="r">२. आवेदकको व्यक्तिगत जानकारी :{f("info")}</div>
        <div className="r">नाम (देवनागरीमा) :{f("nameNp")}</div>
        <div className="r">
          नाम (अंग्रेजी ठूलो अक्षरमा) :{f("nameEn", 1, "up")}
        </div>
        <div className="r">
          नागरिकता नं.:{f("citizenNo")}नागरिकता लिएको जिल्ला :
          {f("citizenDistrict")}जारी मिति{f("issueDate")}
        </div>
        <div className="r">
          स्थायी ठेगाना जिल्ला{f("district", 2)}गा.वि.स./गा.पा./न.पा
          {f("municipality", 2)}वडा{f("ward", 0.6)}टोल{f("tole")}
        </div>
        <div className="r">
          मोवाइल नं.:{f("mobile")}सम्पर्क नं.{f("contact")}
          <i style={{ flex: 1 }} />
        </div>
        <div className="r">
          लिङ्ग:{after("gender", ["महिला", "पुरुष", "अन्य"])}
          जन्म मिति :{f("birthYear")}साल
          {f("birthMonth")}महिना{f("birthDay")}गते
        </div>
        <div className="r">बुवाको नाम थर :{f("father")}</div>
        <div className="r">आमाको नाम थर :{f("mother")}</div>
        <div className="r g">
          ३. वैवाहिक अवस्था:{before("marital", ["विवाहित", "अविवाहित", "एकल"])}
        </div>
        <div className="r g">
          ४. जात/जाति समूह:{after("group", ["खस आर्य", "जनजाति"])}
          <span>धार्मिक अल्पसंख्यक</span>
        </div>
        <div className="r g in">
          {radio("group", "धार्मिक अल्पसंख्यक")}
          {after("group", ["दलित", "मधेशी"])}
        </div>
        <div className="r g">
          ५. भौगोलिक प्रतिनिधित्व:{after("geo", ["हिमाल/पहाड", "तराई/मधेश"])}
        </div>
        <div className="r">
          ६. जात/जाति :{f("caste")}(आफ्नो जात/जाती लेख्नुहोस्, जस्तै ठकुरी,
          कामी, यादव, नेवार, शिख, मुसहर, नुनिया आदि)
        </div>
        <div className="r g">
          ७. विशेष अवस्था:
          {after(
            "special",
            ["द्वन्द्वपीडित", "बाढी/भूकम्प पीडित", "अपाङ्ग", "शहिद परिवार"],
            check,
          )}
        </div>
        <div className="r g in">
          {after("special", ["मुक्त कमैया/हलिया", "सुविधा वञ्चित समूह"], check)}
        </div>
        <div className="r g">
          ८. विशेष अवस्था सम्बन्धी आधिकारिक कागजात: :
          {after(
            "purpose",
            [
              "नयाँ सीप सिकेर रोजगारीमा जानको लागि बनाउन",
              "भएको सीपलाई तिखार्न र बनाउन",
              "फुर्सदको समयलाइ सदुपयोग गर्न",
              "वैदेशिक रोजगारीमा जान",
            ],
            check,
          )}
        </div>
        <div className="r in">
          {after("purpose", ["अन्य भए"], check)}खुलाउनुहोस:
          {f("purposeOther", 0, "mid")}
        </div>
        {footer}
      </section>

      <section className="pg">
        <div className="r g">
          ९. विशेष अवस्था सम्बन्धी आधिकारिक कागजात: :
          {after("docs", ["छ", "छैन"])}
        </div>
        <div className="r">
          १०. शैक्षिक विवरणको लागि तलको उपर्युक्त कोठामा (✔) चिन्ह लगाउनुहोस ।
        </div>
        <div className="r g in">
          {before("edu", [
            "साक्षर",
            "एस.एल.सी/एस.ई.ई. उत्तीर्ण",
            "कक्षा ८ उत्तीर्ण",
            "उच्च माध्यमिक तह उत्तीर्ण",
            "स्नातक वा सो भन्दा माथि उत्तीर्ण",
          ])}
        </div>
        <div className="r">
          ११. तपाईंले यो तालिमको बारेमा कसरी जानकारी पाउनुभयो ?
        </div>
        <div className="r g in">
          {before(
            "source",
            [
              "पत्रपत्रिका",
              "पोष्टर पम्प्लेट",
              "एफ.एम. रेडियो",
              "तालिम दिने संस्था",
            ],
            check,
          )}
        </div>
        <div className="r g in">
          {after(
            "source",
            [
              "वेबसाइट",
              "आफन्त साथीहरु",
              "स्थानीय निकाय",
              "विभिन्न संघ/संस्थाहरु",
            ],
            check,
          )}
        </div>
        <div className="r in">अन्य{f("sourceOther", 0, "mid")}</div>
        <div className="r">
          १२. तपाईंले यो भन्दा पहिले कुनै सीप सम्बन्धी तालिम लिएको भए,
        </div>
        <table>
          <thead>
            <tr>
              <th>क्र.सं.</th>
              <th>तालिमको नाम</th>
              <th>विषय र ट्रेड</th>
              <th>तालिम अवधि</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td>{(i + 1).toLocaleString("ne-NP")}.</td>
                <td>{row.name}</td>
                <td>{row.trade}</td>
                <td>{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="r g">
          १३. हालको रोजगारीको अवस्था :
          {before("employment", ["रोजगार (पूर्णकालीन/पार्ट टाइम/ज्यालादारी)"])}
          {after("employment", ["बेरोजगार"])}
        </div>
        <div className="r">
          यदि रोजगारीमा (पूर्णकालीन/पार्ट टाइम/ज्यालादारी) भए,
        </div>
        <div className="r">
          संस्थाको नाम:{f("organization", 3)}पद:{f("post", 2)}अवधि (
        </div>
        <div className="r">
          महिना){f("months")}मासिक औसत आम्दानी रु.{f("salary", 3)}
        </div>
        <div className="r">१४.आर्थिक स्थिति:</div>
        <div className="r">
          परिवारको सदस्य संख्या :{f("members")}परिवारको वार्षिक कूल आम्दानी (सबै
          स्रोतबाट रु.{f("income", 2)}
        </div>
        <div className="r">
          वार्षिक आम्दानी अनुसार तलको औसत आम्दानीमा (✔) चिन्ह लगाउनुहोस् ।
        </div>
        {BANDS.map((t, i) => (
          <div className="r in" key={t}>
            <label>
              {box(data.band === String(i))} पारिवारिक वार्षिक औसत आम्दानी {t}
            </label>
          </div>
        ))}
        <div className="r">
          यस फाराममा उल्लेखित सबै विवरण साँचो हो, झुट्टा ठहरिएमा प्रशिक्षणको
          लागि अयोग्य ठहरिनेछु ।
        </div>
        <div className="r">
          निवेदकको सही{f("applicantSign")}
          <i style={{ flex: 0.5 }} />
          दरखास्त फाराम रुजु गर्नेको सही{f("verifierSign")}
        </div>
        {footer}
      </section>
    </div>
  );
}
