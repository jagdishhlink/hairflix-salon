import type { Metadata } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import "./globals.css";

const headingFont = Playfair_Display({ subsets: ["latin"], variable: "--font-heading", weight: ["600"] });
const bodyFont = Jost({ subsets: ["latin"], variable: "--font-body", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "HairFlix Salon - Ahmedabad's Premier Unisex Hair Styling",
  description: "Innovative hair styling in Ahmedabad. Personalized cuts, colors, and treatments that celebrate your unique style.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={headingFont.variable + " " + bodyFont.variable}>
      <body>{children}</body>
    </html>
  );
}
