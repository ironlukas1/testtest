import type { Metadata } from "next";
import { DM_Serif_Display, EB_Garamond } from "next/font/google";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-eb-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Knitters — hand-knit throw blankets",
  description:
    "Chunky, heavy, and honest. Every blanket is knit slowly, in jewel tones deep enough to sink into on a grey afternoon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${ebGaramond.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
