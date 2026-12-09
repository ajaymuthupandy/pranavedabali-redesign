import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prana Veda Bali – Yoga & Ayurveda Retreat am Meer",
  description: "Kleines, persönlich geführtes Yoga- und Ayurveda-Retreat am Lavastrand im Norden Balis. Wöchentliche Retreats ab 930 €.",
  icons: { icon: "/img/logo-green.png" },
};
export const viewport: Viewport = { themeColor: "#f9f4ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preload" href="/fonts/NotoSerifDisplay-400-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
