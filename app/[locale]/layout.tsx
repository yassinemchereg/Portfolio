import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { locales, type Locale } from "@/data/profile";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map(locale => ({ locale }));
}

const themeScript = "try { const theme = localStorage.getItem('portfolio-theme'); if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme; } catch {}";

export default async function RootLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <html lang={locale} data-theme="dark" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>{children}</body>
    </html>
  );
}
