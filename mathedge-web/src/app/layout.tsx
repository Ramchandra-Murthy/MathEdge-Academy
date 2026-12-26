import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MathEdge Academy | Mathematics & Quantitative Finance",
  description: "One-to-one online mathematics and quantitative finance tutoring with Ramchandra S Murthy.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
