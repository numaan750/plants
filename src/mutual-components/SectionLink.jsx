"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import useHydratedPathname from "./useHydratedPathname";
import { PENDING_SECTION_KEY, scrollToSection } from "./sectionNavigation";

export default function SectionLink({ sectionId, onClick, ...props }) {
  const pathname = useHydratedPathname();
  const router = useRouter();
  const homePath = /^\/(us|uk|de|fr|ru|cn|br|jp|mx|vn|it|sa)$/.test(pathname)
    ? pathname
    : "/";

  function handleClick(event) {
    if (onClick) {
      onClick(event);
    }

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    if (pathname === homePath) {
      scrollToSection(sectionId);
      return;
    }

    window.sessionStorage.setItem(PENDING_SECTION_KEY, sectionId);
    router.push(homePath);
  }

  return <Link href={homePath} {...props} onClick={handleClick} />;
}
