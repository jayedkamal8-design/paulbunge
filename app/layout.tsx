import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/hind-siliguri/bengali-400.css";
import "@fontsource/hind-siliguri/bengali-500.css";
import "@fontsource/hind-siliguri/bengali-600.css";
import "@fontsource/hind-siliguri/bengali-700.css";
import "katex/dist/katex.min.css";
import "./globals.css";
import { AppProviders } from "@/components/AppProviders";
import { Onboarding } from "@/components/Onboarding";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://paulbungebalancehsc.vercel.app");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  applicationName: "Paul-Bunge Balance Interactive Chemistry Lab",
  authors: [{ name: "Jayed Kamal" }],
  creator: "Jayed Kamal",
  publisher: "Paul-Bunge Balance Project",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: siteUrl,
    siteName: "Paul-Bunge Balance",
    title: "Paul-Bunge Balance | Interactive HSC Chemistry Lab",
    description: "Learn the Paul-Bunge chemical balance with an interactive virtual lab, rider scale, weighing experiments and step-by-step calculations in English and Bangla.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paul-Bunge Balance | Interactive HSC Chemistry Lab",
    description: "An interactive Paul-Bunge balance simulator for HSC chemistry students in Bangladesh. Learn in English and Bangla.",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  title: {
    default: "Paul-Bunge Balance · Interactive HSC Chemistry Simulator",
    template: "%s · Paul-Bunge Balance",
  },
  description:
    "Interactive 2D simulator of the Paul-Bunge chemical balance for Bangladesh HSC chemistry students: clickable parts, draggable rider, virtual weight box, guided weighing experiment, calculation lab, formula library and practice quiz in English and Bangla.",
  keywords: [
    "Paul-Bunge balance",
    "পল-বুঙ্গি ব্যালেন্স",
    "HSC chemistry",
    "rider constant",
    "রাইডার ধ্রুবক",
    "chemical balance",
    "virtual lab",
  ],
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Paul-Bunge Balance",
  author: { "@type": "Person", name: "Jayed Kamal", url: "https://jayed-kamal-portfolio.vercel.app" },
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description: "A free interactive Paul-Bunge chemical balance simulator for Bangladesh HSC chemistry students, with an English and Bangla virtual lab, guided weighing experiment, calculator, formulas and practice quiz.",
  isAccessibleForFree: true,
  inLanguage: ["en", "bn"],
  educationalUse: "instruction",
  learningResourceType: ["simulation", "interactive resource", "practice quiz"],
  url: siteUrl,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f9" },
    { media: "(prefers-color-scheme: dark)", color: "#080f17" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <AppProviders>
          <div className="flex min-h-screen flex-col">
            <SiteHeader />
            <main id="main" className="flex-1">
              {children}
            </main>
            <SiteFooter />
          </div>
          <Onboarding />
        </AppProviders>
      </body>
    </html>
  );
}
