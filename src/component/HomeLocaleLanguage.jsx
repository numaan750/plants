"use client";

import { useEffect } from "react";
import { getHomeContent } from "@/lib/homeTranslations";

export default function HomeLocaleLanguage({ locale }) {
  const htmlLang = getHomeContent(locale).htmlLang;
  const direction = htmlLang.startsWith("ar-") ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang || "en-US";
    const previousDirection = root.dir || "ltr";

    root.lang = htmlLang;
    root.dir = direction;

    return () => {
      root.lang = previousLang;
      root.dir = previousDirection;
    };
  }, [direction, htmlLang]);

  return null;
}
