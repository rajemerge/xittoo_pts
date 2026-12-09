"use client";
import { btnPrimary } from "@/lib/ui";
export default function PrintButton() {
  return <button className={btnPrimary} onClick={() => window.print()}>प्रिन्ट गर्नुहोस्</button>;
}
