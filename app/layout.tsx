import type { Metadata } from "next";
import { Source_Serif_4, Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const display = Source_Serif_4({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
});

const body = Bricolage_Grotesque({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const label = DM_Sans({
  variable: "--font-label",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Precision Smog & Tune — South Sacramento's STAR-Certified Smog Check & Auto Repair",
  description:
    "STAR-certified smog inspection and full auto repair on Florin Road in South Sacramento. Owned and operated by Hoan Pham. 4.8★ across 200+ reviews.",
  openGraph: {
    title: "Precision Smog & Tune — Sacramento Smog Check Station + Auto Repair",
    description:
      "STAR-certified smog inspections in 30 minutes. Honest auto repair. Hoan Pham answers the phone himself.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${label.variable}`}>
      <body className="min-h-[100dvh] antialiased">{children}</body>
    </html>
  );
}
