import {
  getHomeContent,
  getHomePath,
  normalizeHomeLocale,
} from "./homeTranslations";
import { getSiteUrl } from "./siteUrl";

const appStoreUrl =
  "https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311";
const localizedHomePaths = {
  "en-US": "/",
  "en-GB": "/uk",
  "de-DE": "/de",
  "fr-FR": "/fr",
  "ru-RU": "/ru",
  "zh-CN": "/cn",
  "pt-BR": "/br",
  "ja-JP": "/jp",
  "es-MX": "/mx",
  "vi-VN": "/vn",
  "it-IT": "/it",
  "ar-SA": "/sa",
  "x-default": "/",
};
const localizedCountries = {
  us: { name: "United States", code: "US" },
  uk: { name: "United Kingdom", code: "GB" },
  de: { name: "Germany", code: "DE" },
  fr: { name: "France", code: "FR" },
  ru: { name: "Russia", code: "RU" },
  cn: { name: "China", code: "CN" },
  br: { name: "Brazil", code: "BR" },
  jp: { name: "Japan", code: "JP" },
  mx: { name: "Mexico", code: "MX" },
  vn: { name: "Vietnam", code: "VN" },
  it: { name: "Italy", code: "IT" },
  sa: { name: "Saudi Arabia", code: "SA" },
};

function getCountryAudience(locale) {
  const country = localizedCountries[normalizeHomeLocale(locale)];

  return {
    "@type": "Audience",
    geographicArea: {
      "@type": "Country",
      name: country.name,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "ISO 3166-1 alpha-2",
        value: country.code,
      },
    },
  };
}

function getHomeOpenGraphImagePath(locale) {
  const homePath = getHomePath(locale);
  return homePath === "/" ? "/opengraph-image" : `${homePath}/opengraph-image`;
}

export function getHomeMetadata(locale) {
  const content = getHomeContent(locale);
  const homePath = getHomePath(locale);
  const image = {
    url: getHomeOpenGraphImagePath(locale),
    width: 1200,
    height: 630,
    alt: content.seo.imageAlt,
  };

  return {
    title: content.seo.title,
    description: content.seo.description,
    keywords: content.seo.keywords,
    alternates: {
      canonical: homePath,
      languages: localizedHomePaths,
    },
    openGraph: {
      title: content.seo.title,
      description: content.seo.description,
      url: new URL(homePath, getSiteUrl()).toString(),
      siteName: "Leafio",
      locale: content.htmlLang.replace("-", "_"),
      alternateLocale: Object.keys(localizedHomePaths)
        .filter(
          (language) =>
            language !== "x-default" && language !== content.htmlLang,
        )
        .map((language) => language.replace("-", "_")),
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: content.seo.title,
      description: content.seo.description,
      images: [image],
    },
  };
}

export function getHomeStructuredData(locale) {
  const normalizedLocale = normalizeHomeLocale(locale);
  const content = getHomeContent(locale);
  const homeUrl = new URL(
    getHomePath(normalizedLocale),
    getSiteUrl(),
  ).toString();
  const socialImageUrl = new URL(
    getHomeOpenGraphImagePath(normalizedLocale),
    getSiteUrl(),
  ).toString();
  const countryAudience = getCountryAudience(normalizedLocale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: content.seo.title,
        description: content.seo.description,
        inLanguage: content.htmlLang,
        audience: countryAudience,
        about: {
          "@id": `${homeUrl}#software-application`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${homeUrl}#software-application`,
        name: content.seo.appName,
        description: content.seo.appDescription,
        inLanguage: content.htmlLang,
        audience: countryAudience,
        applicationCategory: "EducationalApplication",
        operatingSystem: "iOS 15.0 or later",
        url: homeUrl,
        downloadUrl: appStoreUrl,
        image: socialImageUrl,
        offers: {
          "@type": "Offer",
          price: "0",
          url: appStoreUrl,
        },
        review: content.reviews.items.map((review) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: review.name,
          },
          inLanguage: content.htmlLang,
          reviewBody: review.text,
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.rating,
            bestRating: 5,
            worstRating: 1,
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${homeUrl}#faq`,
        inLanguage: content.htmlLang,
        isPartOf: {
          "@id": `${homeUrl}#webpage`,
        },
        mainEntity: content.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${homeUrl}#how-it-works`,
        inLanguage: content.htmlLang,
        isPartOf: {
          "@id": `${homeUrl}#webpage`,
        },
        name: content.seo.howToTitle,
        description: content.how.description,
        step: content.steps.map((step) => ({
          "@type": "HowToStep",
          position: step.number,
          name: step.title,
          text: step.text,
        })),
      },
    ],
  };
}

export function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
