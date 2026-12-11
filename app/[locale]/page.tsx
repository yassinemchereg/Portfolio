import type { Metadata } from "next";
import { Portfolio } from "@/components/portfolio";
import { profile, type Locale } from "@/data/profile";

const origin = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined);

type PageProps = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const title = profile.name + " | " + (locale === "fr" ? "Ingénierie logicielle" : "Software Engineering");
  const description = profile.intro[locale];
  return {
    title, description,
    ...(origin && { metadataBase: new URL(origin) }),
    alternates: { canonical: "/" + locale, languages: { en: "/en", fr: "/fr", "x-default": "/en" } },
    openGraph: {
      title, description, type: "website", url: "/" + locale,
      siteName: profile.name, locale: locale === "en" ? "en_US" : "fr_FR",
      alternateLocale: locale === "en" ? "fr_FR" : "en_US",
      ...(origin && { images: [{ url: "/og.png", width: 1200, height: 630, alt: profile.name }] }),
    },
    twitter: { card: "summary_large_image", title, description, ...(origin && { images: ["/og.png"] }) },
  };
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;
  return <Portfolio locale={locale} />;
}
