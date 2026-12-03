import Main from "@/component/Main";
import {
  plantIdentifierFaqs,
  plantIdentifierReviews,
  plantIdentifierSteps,
} from "@/lib/homeContent";
import { getSiteUrl } from "@/lib/siteUrl";

const seoTitle = "Plant Identifier: Never Guess a Plant Again | Leafio";
const seoDescription =
  "Use Leafio's Plant Identifier to identify plants from a photo, spot possible health issues, and get practical care tips. Download Leafio and start growing.";
const socialImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Leafio AI Plant Identifier - identify, understand, and grow healthier plants",
};
const homeUrl = new URL("/", getSiteUrl()).toString();
const socialImageUrl = new URL(socialImage.url, getSiteUrl()).toString();
const appStoreUrl =
  "https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${homeUrl}#software-application`,
      name: "Leafio: AI Plant Identifier",
      description:
        "Leafio combines AI plant identification with plant health insights and practical care guidance for beginners and experienced growers.",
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
      review: plantIdentifierReviews.map((review) => ({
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
      mainEntity: plantIdentifierFaqs.map((faq) => ({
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
      name: "How the Plant Identifier Works",
      description:
        "Identify an unknown plant from a photo in three simple steps, then use the results to learn more about its needs.",
      step: plantIdentifierSteps.map((step) => ({
        "@type": "HowToStep",
        position: step.number,
        name: step.title,
        text: step.text,
      })),
    },
  ],
};

function serializeJsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export const metadata = {
  title: seoTitle,
  description: seoDescription,
  keywords: [
    "plant identifier",
    "AI plant identifier",
    "identify plants from a photo",
    "plant identification app",
    "plant disease identifier",
    "plant care app",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: "/",
    siteName: "Leafio",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [socialImage.url],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }}
      />
      <Main />
    </>
  );
}
