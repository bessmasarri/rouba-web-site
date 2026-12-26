import type { Metadata } from "next";
import { Cairo, Amiri } from "next/font/google";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
});

export const metadata: Metadata = {
  title: "رُبى النفوس · نادي كوانتا العلمي",
  description:
    "مشروعٌ إصلاحيٌّ تربويٌّ يُعنى ببناء الفتاة المسلمة المتوازنة إيمانيًّا وفكريًّا وعلميًّا. نادي كوانتا العلمي، جامعة الجزائر 1.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${amiri.variable}`}>
      <body className={cairo.className}>{children}</body>
    </html>
  );
}
