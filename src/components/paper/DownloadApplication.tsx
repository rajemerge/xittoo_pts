"use client";

import { useEffect, useRef, useState } from "react";
import { btnPrimary } from "@/lib/ui";
import Paper from "./Paper";
import ShortPaper from "./ShortPaper";
import { PAPER_KEY, type SavedPaper } from "./applicationPaper";
import { downloadPdf } from "./downloadPdf";
import "./paper.css";
import { courseOf, isLongProgram, ORGS } from "@/lib/courses";

export default function DownloadApplication({ reg }: { reg?: string }) {
  const [saved, setSaved] = useState<SavedPaper | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const value = JSON.parse(sessionStorage.getItem(PAPER_KEY) ?? "null");
      if (value && value.regNo === reg) setSaved(value);
    } catch {}
  }, [reg]);

  if (!saved) return null;

  async function download() {
    setBusy(true);
    setError("");
    try {
      await downloadPdf(`application-${saved!.regNo}.pdf`, sheet.current!);
    } catch (e) {
      console.error(e);
      setError("PDF बनाउन सकिएन। पुनः प्रयास गर्नुहोस्।");
    } finally {
      setBusy(false);
    }
  }

  const message = courseOf(saved.course)?.successMessage; // add this

  return (
    <div className="mb-5">
      <button
        type="button"
        className={btnPrimary}
        onClick={download}
        disabled={busy}
      >
        {busy ? "तयार हुँदैछ…" : "आवेदन PDF डाउनलोड"}
      </button>
      {/* <p className="mt-2 text-sm text-muted">
        यो पेज बन्द गर्नु अघि डाउनलोड गर्नुहोस्।
      </p> */}
      {error && (
        <p role="alert" className="text-sm text-err">
          {error}
        </p>
      )}

      {message && (
        <div className="mt-4 space-y-3 rounded-xl border-2 border-gold bg-goldsoft p-4 text-left text-sm leading-relaxed">
          {message.title && (
            <h3 className="text-lg font-bold">{message.title}</h3>
          )}
          {message.intro && (
            <p className="whitespace-pre-line font-semibold">{message.intro}</p>
          )}
          <ul className="list-disc space-y-1 pl-5">
            {message.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {message.outro && <p>{message.outro}</p>}
          {message.interview && (
            <p>
              <b>अन्तर्वार्ता:</b> {message.interview}
            </p>
          )}
          {message.venue && (
            <p>
              <b>स्थान:</b> {message.venue}
            </p>
          )}
          {message.contact && (
            <div>
              <p className="font-semibold">
                थप जानकारीका लागि सम्पर्क गर्नुहोस्:
              </p>
              <ul className="list-disc pl-5">
                <li>ठेगाना: {message.contact.address}</li>
                <li>फोन नं.: {message.contact.phone}</li>
                <li>
                  वेबसाइट:{" "}
                  <a
                    className="underline"
                    href={`https://${message.contact.website}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {message.contact.website}
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      )}

      {/* drawn off screen, only used to make the PDF */}
      <div
        ref={sheet}
        aria-hidden
        style={{
          position: "fixed",
          left: -10000,
          top: 0,
          width: "210mm",
          textAlign: "left",
        }}
      >
        {isLongProgram(saved.course) ? (
          <Paper
            data={{ ...saved.data, regNo: "", onlineRegNo: saved.regNo }}
            multi={saved.multi}
            rows={saved.rows}
            photo={saved.photo}
          />
        ) : (
          <ShortPaper
            data={{ ...saved.data, regNo: "", onlineRegNo: saved.regNo }}
            multi={saved.multi}
            rows={saved.rows}
            photo={saved.photo}
            org={ORGS[courseOf(saved.course)?.org ?? "nbpi"]}
          />
        )}
      </div>
    </div>
  );
}
