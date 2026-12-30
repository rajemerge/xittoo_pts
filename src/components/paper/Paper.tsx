import { Item, SECTIONS } from "./fields";

export type Training = { name: string; trade: string; duration: string };
export type Values = {
  data: Record<string, string>;
  multi: Record<string, string[]>;
  rows: Training[];
  photo: string;
};

const NOTES = [
  "आवेदकले आवेदन दर्ता गराउंदा मार्कशीटको प्रतिलिपी, प्रमाणपत्रको प्रतिलिपी, चारित्रिक प्रमाणपत्रको प्रतिलिपी र नागरिकता वा जन्मदर्ताको प्रमाणपत्रको प्रतिलिपी सवैमा आवेदकले सक्कल बमोजिम नक्कल ठीक छ भनी हस्ताक्षर गर्नुपर्नेछ ।",
  "छनौट भएको आवेदकहरुको स्वास्थ्य परीक्षण गरिनुका साथै १ महिनाको परीक्षण अवधि हुनेछ ।",
  "परीक्षण अवधिबाट छानिएता पनि प्रशिक्षण अवधिभर सन्तोषजनक कार्यसम्पादन र नतिजा ल्याउन नसक्नेलाई कुनै पनि समयमा प्रशिक्षणबाट हटाउन सकिनेछ ।",
  "प्रशिक्षण नि:शुल्क हुनेछ भने प्रत्येक प्रशिक्षार्थीलाई खाजा तथा यातायातको लागि तोकिएको रकम उपलब्ध गराइनेछ । खाना, बस्न र व्यक्तिगत खर्च प्रशिक्षार्थी आफैंले व्यवस्था गर्नुपर्नेछ ।",
  "प्रशिक्षण र तालीम समय प्रत्येक दिन कम्तिमा ६ घण्टाको हुनेछ भने प्रशिक्षार्थी कम्तीमा ९०% हाजिर हुनुपर्नेछ । यदि कुनै प्रशिक्षार्थी तोकिएको हाजिरी दिनभन्दा कम हाजिरी भएमा प्रशिक्षण र तालीमबाट हटेको मानिनेछ ।",
  "अन्तरवार्ताबाट छानिएका आवेदकले शिक्षालय, प्रशिक्षार्थी (संरक्षक सहित) र सम्वन्धित उद्योग वीचको त्रिपक्षीय सम्झौता पत्रमा हस्ताक्षर गर्नुपर्नेछ ।",
  "म्याद नाघी आएका तथा रित नपुगी आएका दरखास्त उपर कुनै कारवाही गरिने छैन ।",
  "आवेदकले www.ctevtexam.org.np बाट आवेदन फाराम डाउनलोड गरी प्रिन्ट गरेर भरी सम्वन्धित शिक्षण संस्थामा आवश्यक कागजातहरु सहित आवेदन फाराम बुझाउनु पर्नेछ ।",
];
const SIGNS = [
  ["आवेदकको दस्तखत :", "मिति:"],
  ["दरखास्त फाराम रुजु गर्नेको दस्तखत:", "रुजु गर्ने कर्मचारीको नाम:", "मिति:"],
  ["प्राचार्यको दस्तखत :", "प्राचार्यको नाम :", "शिक्षालयको छाप :", "मिति:"],
];

export default function Paper({ data, multi, rows, photo }: Values) {
  const item = (it: Item, i: number) => {
    if (typeof it === "string") return <small key={i}>{it}</small>;
    if ("o" in it) {
      const on = (v: string) =>
        it.m ? multi[it.k]?.includes(v) : data[it.k] === v;
      return [
        it.b ? <b key="q">{it.q}</b> : <span key="q">{it.q}</span>,
        ...it.o.map((v) => (
          <span className="opt" key={v}>
            {v}
            <i className={on(v) ? "box on" : "box"}>{on(v) ? "✔" : ""}</i>
          </span>
        )),
      ];
    }
    return [
      <span key={it.k + "l"}>{it.l}</span>,
      <span
        key={it.k}
        className={it.g === 0 ? "v fixed" : "v"}
        style={{ flex: it.g }}
      >
        {data[it.k]}
      </span>,
    ];
  };

  return (
    <div className="paper">
      <section className="pg">
        <header>
          <div className="note">
            फोटोको पछाडी SLC/SEE को Symbol No. र नाम उल्लेख गरी एक प्रति फोटो
            क्लिप गरी राख्नुहोला
          </div>
          <img src="/image.png" alt="लोगो" />
          <div className="head">
            <div>प्राविधिक शिक्षा तथा व्यावसायिक तालीम परिषद्</div>
            <h2>परीक्षा नियन्त्रण कार्यालय</h2>
            <div>सानोठिमी, भक्तपुर</div>
          </div>
          {/* <div className="note">
            {photo ? (
              <img src={photo} alt="फोटो" />
            ) : (
              "हालसालै खिचिएको पासपोर्ट साइज (35mmx45mm) को रंगीन फोटो टाँसी फोटो र फाराममा पर्ने गरी परीक्षार्थी र प्राचार्यले सही गर्ने"
            )}
          </div> */}
          <div className="note" style={{ width: "35mm", height: "45mm" }}>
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
        </header>
        <div className="r">
          शिक्षालयको नाम :<span className="v">{data.institute}</span>
        </div>
        <div className="r">
          ठेगाना :<span className="v">{data.instituteAddress}</span>
        </div>
        <h1>औद्योगिक प्रशिक्षण कार्यक्रम (डिप्लोमा/प्रि-डिप्लोमा तह)</h1>
        <p className="sub">प्रशिक्षार्थी आवेदन फाराम (२०८३)</p>
        {SECTIONS.map((s) => (
          <div key={s.title}>
            {s.title && <h3>{s.title}</h3>}
            {s.rows.map((row, i) => (
              <div className="r" key={i}>
                {row.map(item)}
              </div>
            ))}
          </div>
        ))}
      </section>

      <section className="pg">
        <h3>सीप सम्वन्धी तालीम लिएको भए,</h3>
        <table>
          <thead>
            <tr>
              <th>तालीमको नाम</th>
              <th>कार्यक्रम र ट्रेड</th>
              <th>तालीम अवधि</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((x, i) => (
              <tr key={i}>
                <td>
                  {(i + 1).toLocaleString("ne-NP")}. {x.name}
                </td>
                <td>{x.trade}</td>
                <td>{x.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h3>आर्थिक स्थिति :</h3>
        <div className="r">
          परिवारको सदस्य संख्या :<span className="v">{data.members}</span>
          परिवारको बार्षिक आम्दानी (सबै स्रोतबाट):
          <span className="v">{data.income}</span>
        </div>
        <div className="r">
          तपाई किन यस कार्यक्रममा सहभागी हुन चाहनुहुन्छ ?
          <span className="v">{data.why}</span>
        </div>
        <p>
          यस फाराममा उल्लेखित सवै विवरण सांचो हो, झुट्टो ठहरिएमा प्रशिक्षणको
          लागि अयोग्य ठहरिनेछु ।
        </p>
        <div className="signs">
          {SIGNS.map((col) => (
            <div key={col[0]}>
              {col.map((l) => (
                <div className="r" key={l}>
                  {l}
                  <span className="v" />
                </div>
              ))}
            </div>
          ))}
        </div>
        <h3>प्रशिक्षण सम्वन्धी सामान्य जानकारी :</h3>
        <ol>
          {NOTES.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ol>
        <h3>नोट :</h3>
        <p>
          आवेदन फाराम नियमानुसार रुजु गरी CTEVT ITMS Online मा तोकिएको समयावधी
          भित्र Online Entry गर्ने जिम्मेवारी सम्वन्धित शिक्षण संस्थाको हुनेछ ।
        </p>
      </section>
    </div>
  );
}
