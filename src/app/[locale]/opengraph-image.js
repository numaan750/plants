import { ImageResponse } from "next/og";
import HomeOpenGraphImage from "@/component/HomeOpenGraphImage";
import { getHomeContent, supportedHomeLocales } from "@/lib/homeTranslations";

export const alt = "Leafio plant identifier";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export function generateStaticParams() {
  return supportedHomeLocales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }) {
  const { locale } = await params;
  const imageLocale = locale === "sa" ? "us" : locale;
  const copy = getHomeContent(imageLocale).og;

  return new ImageResponse(
    <HomeOpenGraphImage copy={copy} />,
    size,
  );
}
