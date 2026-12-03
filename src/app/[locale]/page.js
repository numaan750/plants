import { notFound } from "next/navigation";
import HomePage from "@/component/HomePage";
import { getHomeMetadata } from "@/lib/homeSeo";
import { supportedHomeLocales } from "@/lib/homeTranslations";

export const instant = false;

export function generateStaticParams() {
  return supportedHomeLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!supportedHomeLocales.includes(locale)) {
    notFound();
  }

  return getHomeMetadata(locale);
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;
  if (!supportedHomeLocales.includes(locale)) {
    notFound();
  }

  return <HomePage locale={locale} />;
}
