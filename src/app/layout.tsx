import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Prosenjit Paul — Full-Stack Developer & AI Builder",
  description:
    "Portfolio of Prosenjit Paul (aka Prosen) — Full-Stack Developer, Founder of We Digital Mitra, and builder of Jarvis RTX AI systems.",
  keywords: [
    "Prosenjit Paul",
    "Prosen",
    "Full-Stack Developer",
    "Next.js",
    "We Digital Mitra",
    "Jarvis RTX",
    "AI",
    "West Bengal",
    "India",
  ],
  authors: [{ name: "Prosenjit Paul", url: "https://psprosen.me" }],
  openGraph: {
    title: "Prosenjit Paul — Full-Stack Developer & AI Builder",
    description:
      "Building the future, one line of code at a time. Full-Stack Dev · WDM Founder · Jarvis RTX AI",
    url: "https://psprosen.me",
    siteName: "Prosenjit Paul Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prosenjit Paul (aka Prosen)",
    description: "Full-Stack Developer · WDM Founder · AI Builder",
    creator: "@ProsenPs",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
