import Main from "./Main";
import HomeLocaleLanguage from "./HomeLocaleLanguage";
import { getHomeStructuredData, serializeJsonLd } from "@/lib/homeSeo";
import { normalizeHomeLocale } from "@/lib/homeTranslations";

export default function HomePage({ locale }) {
  const normalizedLocale = normalizeHomeLocale(locale);
  const structuredData = getHomeStructuredData(normalizedLocale);

  return (
    <>
      <HomeLocaleLanguage locale={normalizedLocale} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <Main locale={normalizedLocale} />
    </>
  );
}
