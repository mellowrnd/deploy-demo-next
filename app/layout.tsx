import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Deploy demo: Next.js",
  description: "A small Next.js app used in the MellowHost Deploy tutorial.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
