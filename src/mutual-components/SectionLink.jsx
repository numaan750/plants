"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { PENDING_SECTION_KEY, scrollToSection } from "./sectionNavigation";

export default function SectionLink({ sectionId, onClick, ...props }) {
  const pathname = usePathname();
  const router = useRouter();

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

    if (pathname === "/") {
      scrollToSection(sectionId);
      return;
    }

    window.sessionStorage.setItem(PENDING_SECTION_KEY, sectionId);
    router.push("/");
  }

  return <Link href="/" {...props} onClick={handleClick} />;
}
