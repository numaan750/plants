"use client";

import { getHomeContent, getHomeLocaleFromPath } from "@/lib/homeTranslations";
import useHydratedPathname from "@/mutual-components/useHydratedPathname";

export default function LocalizedSectionLoading({ section }) {
  const pathname = useHydratedPathname();
  const locale = getHomeLocaleFromPath(pathname);
  const label = getHomeContent(locale).loading[section];

  return (
    <section
      aria-label={label}
      aria-busy="true"
      className="mycontainer min-h-64 animate-pulse py-12 md:py-16"
    >
      <div className="mx-auto h-8 w-56 rounded bg-[#DDEEC3]" />
      <div className="mx-auto mt-4 h-4 max-w-xl rounded bg-[#EEF3E2]" />
      <div className="mt-10 h-40 rounded-2xl bg-[#F8FAF5]" />
    </section>
  );
}
