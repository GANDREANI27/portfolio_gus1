import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gustave Andreani — Développeur Web",
  description: "Développeur web freelance qui conçoit des expériences digitales rapides et mémorables.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
