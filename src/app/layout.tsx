import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Éclat — Friseursalon Wien",
  description: "Ihr Premium-Friseursalon in Wien. Schnitt, Farbe, Styling & Treatments. Jetzt Termin online buchen.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
