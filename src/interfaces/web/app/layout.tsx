import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "BOILERTEST",
  description:
    "Production-ready Next.js + Clean Architecture boilerplate (BOILERTEST).",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background antialiased">{children}</body>
    </html>
  );
}
