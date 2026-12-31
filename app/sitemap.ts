import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://paulbungebalancehsc.vercel.app");

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/learn`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/weighing`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/calculator`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/formulas`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/practice`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/help`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/about`, lastModified, changeFrequency: "monthly", priority: 0.4 },
  ];
}
