import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etern'Âme - Les mémoires d'Erenvard",
  description: "Un fragment d'Erenvard vous attend.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
