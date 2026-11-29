import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  verification: {
    google: "5V2gSUjghaDlA8mED_PUqHsMQwxi3cnyvYEC_nkwkLA",
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "SHENUODA EPRAAM | Full-Stack Web Developer",
  description:
    "Explore the portfolio of Shenuoda Epraam, a web developer building modern websites, web applications, and digital solutions.",
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "Next.js",
    "React",
    "Portfolio",
    "Egypt",
    "SHENUODA EPRAAM",
  ],
  authors: [{ name: "SHENUODA EPRAAM" }],
  openGraph: {
    title: "SHENUODA EPRAAM | Full-Stack Web Developer",
    description:
      "Turning Ideas Into Digital Reality. Premium portfolio of a creative full-stack web developer.",
    type: "website",
    locale: "en_US",
    siteName: "SHENUODA EPRAAM",
    images: [{ url: "/portrait-og.png", width: 1200, height: 630, alt: "SHENUODA EPRAAM — Full-Stack Web Developer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHENUODA EPRAAM | Full-Stack Web Developer",
    description: "Turning Ideas Into Digital Reality.",
    images: ["/portrait-og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlexArabic.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
