"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes, FaApple } from "react-icons/fa";
import SectionLink from "./SectionLink";
import { PENDING_SECTION_KEY, scrollToSection } from "./sectionNavigation";
import { getHomeContent, getHomeLocaleFromPath } from "@/lib/homeTranslations";
import useHydratedPathname from "./useHydratedPathname";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useHydratedPathname();
  const locale = getHomeLocaleFromPath(pathname);
  const copy = getHomeContent(locale);
  const isHomeAtTop =
    (pathname === "/" ||
      /^\/(us|uk|de|fr|ru|cn|br|jp|mx|vn|it|sa)$/.test(pathname)) &&
    !scrolled;
  const navLinks = [
    { name: copy.nav.home, sectionId: "home" },
    { name: copy.nav.apps, sectionId: "app" },
    { name: copy.nav.about, sectionId: "about" },
    { name: copy.nav.discover, sectionId: "discover" },
    { name: copy.nav.blog, href: "/blog" },
    { name: copy.nav.contact, sectionId: "contact" },
  ];
  const navItemColorClass =
    isHomeAtTop ? "text-white" : "text-[#4E6B01]";
  const mobileMenuColorClass = isHomeAtTop
    ? "bg-[#17311F] text-white"
    : "bg-[#F8FAF5] text-[#4E6B01]";

  useEffect(() => {
    let sectionId = window.sessionStorage.getItem(PENDING_SECTION_KEY);

    if (sectionId) {
      window.sessionStorage.removeItem(PENDING_SECTION_KEY);
    } else if (pathname === "/" && window.location.hash) {
      sectionId = window.location.hash.slice(1);
      window.history.replaceState(
        window.history.state,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
    }

    if (!sectionId) {
      return;
    }

    const frame = window.requestAnimationFrame(() =>
      scrollToSection(sectionId),
    );

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const initialFrame = window.requestAnimationFrame(() =>
      setScrolled(window.scrollY >= 80),
    );

    function handleScroll() {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY >= 80);

      if (open || currentScrollY < 80) {
        setNavVisible(true);
      } else if (currentScrollY - previousScrollY > 5) {
        setNavVisible(false);
      } else if (previousScrollY - currentScrollY > 5) {
        setNavVisible(true);
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header
      data-site-navbar
      className={`fixed inset-x-0 top-0 z-50 pt-4 transition-transform duration-300 ease-in-out ${
        navVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <nav className="mycontainer relative flex items-center justify-between rounded-2xl border border-[#75B843]/40 bg-[#FFFFFF33] backdrop-blur-xl px-4 py-3">
        <div className="flex items-center gap-3 md:flex-1">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? copy.nav.closeMenu : copy.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className={`text-2xl ${navItemColorClass} xl:hidden`}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>

          <SectionLink
            sectionId="home"
            onClick={closeMenu}
            aria-label={copy.homepageLabel}
            className="flex items-center gap-4 text-xl font-bold text-white min-[480px]:absolute min-[480px]:left-1/2 min-[480px]:-translate-x-1/2 xl:static xl:translate-x-0"
          >
            <Image
              src="/Leafio.png"
              alt={copy.logoAlt}
              width={40}
              height={40}
            />
            <span
              className={`hidden min-[400px]:inline ${navItemColorClass}`}
            >
              Leafio
            </span>
          </SectionLink>
        </div>

        <ul className="hidden items-center gap-8 text-base font-semibold text-white xl:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              {link.sectionId ? (
                <SectionLink
                  sectionId={link.sectionId}
                  onClick={closeMenu}
                  className={`whitespace-nowrap ${navItemColorClass} hover:text-[#9AD36A]`}
                >
                  {link.name}
                </SectionLink>
              ) : (
                <Link
                  href={link.href}
                  onClick={closeMenu}
                  className={`whitespace-nowrap ${navItemColorClass} hover:text-[#9AD36A]`}
                >
                  {link.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="flex md:flex-1 md:justify-end">
          <a
            href="https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={copy.nav.appStoreLabel}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-3 py-2 text-sm font-semibold text-white min-[400px]:px-5 sm:text-base"
          >
            <FaApple aria-hidden="true" className="text-lg sm:text-xl" />
            <span>{copy.nav.download}</span>
          </a>
        </div>

        {open && (
          <ul
            id="mobile-navigation"
            className={`absolute left-0 top-full mt-2 flex w-full flex-col gap-4 rounded-2xl p-5 font-semibold xl:hidden ${mobileMenuColorClass}`}
          >
            {navLinks.map((link) => (
              <li key={link.name}>
                {link.sectionId ? (
                  <SectionLink
                    sectionId={link.sectionId}
                    onClick={closeMenu}
                    className={`block ${navItemColorClass} hover:text-[#9AD36A]`}
                  >
                    {link.name}
                  </SectionLink>
                ) : (
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className={`block ${navItemColorClass} hover:text-[#9AD36A]`}
                  >
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
