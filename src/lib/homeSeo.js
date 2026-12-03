import { getHomeContent, getHomePath } from "./homeTranslations";
import { getSiteUrl } from "./siteUrl";

const appStoreUrl =
  "https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311";
const localizedHomePaths = {
  "en-US": "/us",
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

export function getHomeMetadata(locale) {
  const content = getHomeContent(locale);
  const homePath = getHomePath(locale);
  const image = {
    url: `${homePath}/opengraph-image`,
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
  const content = getHomeContent(locale);
  const homeUrl = new URL(getHomePath(locale), getSiteUrl()).toString();
  const socialImageUrl = new URL(
    `${getHomePath(locale)}/opengraph-image`,
    getSiteUrl(),
  ).toString();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${homeUrl}#software-application`,
        name: content.seo.appName,
        description: content.seo.appDescription,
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
