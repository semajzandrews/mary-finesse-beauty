import type { Metadata, Viewport } from "next";
import { Fraunces, Familjen_Grotesk, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-grotesk",
  display: "swap",
});

const spline = Spline_Sans_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-spline",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#2a1610",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Mary Finesse Beauty Studio · Manicura y Estetica · East Orange, NJ",
  description:
    "A five-star nail and esthetics studio on Washington Street in East Orange, New Jersey. Manicures, gel art, facials, and finishing work, done with finesse. Bilingual, by appointment. Manicura y estetica, en espanol e ingles.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${familjen.variable} ${spline.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
