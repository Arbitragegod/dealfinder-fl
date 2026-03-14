import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DealHunter FL — Automated Real Estate Offer Platform",
  description: "Find motivated sellers in South Florida and send automated cash offers. Residential and commercial properties.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
