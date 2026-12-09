import type { Metadata } from "next";
import { Mukta, Khand } from "next/font/google";
import "./globals.css";

const body = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--f-body",
});
const head = Khand({
  subsets: ["devanagari", "latin"],
  weight: ["500", "600", "700"],
  variable: "--f-head",
});

export const metadata: Metadata = {
  title: "Xittoo Sewa | पनौती प्राविधिक शिक्षालय",
  description:
    "पनौती प्राविधिक शिक्षालयको अनलाइन तालीम आवेदन फाराम। Xittoo Sewa द्वारा व्यवस्थापित।",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ne" className={`${body.variable} ${head.variable}`}>
      <body>{children}</body>
    </html>
  );
}
