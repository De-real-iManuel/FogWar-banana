import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", weight: ["400", "500", "600", "700"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700"] });
const mono = IBM_Plex_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  title: "Feint — Make autonomous execution verifiable",
  description: "Zero-knowledge verification and adversarial execution infrastructure for autonomous systems.",
  metadataBase: new URL("https://usefeint.com"),
  openGraph: {
    title: "Feint — Make autonomous execution verifiable",
    description: "Independent evidence for autonomous execution. Without exposing what should remain private.",
    url: "https://usefeint.com",
    siteName: "Feint",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
