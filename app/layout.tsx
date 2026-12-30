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

export const metadata: Metadata = {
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
