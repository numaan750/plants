"use client";

import Image from "next/image";
import Link from "next/link";
import SectionLink from "./SectionLink";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import { getHomeContent, getHomeLocaleFromPath } from "@/lib/homeTranslations";
import useHydratedPathname from "./useHydratedPathname";

const socialLinks = [
  { name: "LinkedIn", href: "#", Icon: FaLinkedinIn },
  { name: "Facebook", href: "#", Icon: FaFacebookF },
  { name: "Instagram", href: "#", Icon: FaInstagram },
  { name: "YouTube", href: "#", Icon: FaYoutube },
];

const storeButtonClass =
  "inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-5 py-2 text-sm font-semibold text-white sm:text-base";

export default function Footer() {
  const pathname = useHydratedPathname();
  const locale = getHomeLocaleFromPath(pathname);
  const copy = getHomeContent(locale);
  const footerLinks = [
    { name: copy.footer.home, sectionId: "home" },
    { name: copy.footer.privacy, href: "/privacy-policy" },
    { name: copy.footer.terms, href: "/terms-and-conditions" },
    { name: copy.footer.contact, sectionId: "contact" },
  ];

  return (
    <footer className="relative">
      <div className="relative z-20 pt-20">
        <div className="mycontainer">
          <div className="mx-auto w-[94%] max-w-5xl rounded-[28px] bg-[#E3EFCB] px-5 py-5 text-center sm:px-8 sm:py-7">
            <h2 className="text-[20px] font-bold text-black sm:text-[32px]">
              {copy.footer.title}
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-[16px] text-black sm:mt-3 sm:text-[18px]">
              {copy.footer.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-5">
              <a
                href="https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311"
                target="_blank"
                rel="noopener noreferrer"
                className={storeButtonClass}  
              >
                <FaApple aria-hidden="true" className="text-lg sm:text-xl" />
                <span>{copy.footer.download}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="relative -mt-32 aspect-[1920/900] min-h-[420px] w-full min-[360px]:-mt-[6.5rem] min-[360px]:min-h-[400px] min-[430px]:min-h-[360px] min-[480px]:-mt-22 min-[560px]:-mt-20 min-[560px]:min-h-[340px] sm:-mt-28 sm:min-h-[380px] md:-mt-24 lg:min-h-0">
        <Image
          src="/home-images/Footer-background-imag.png"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="object-cover"
        />
        <div className="mycontainer relative z-10 flex h-full flex-col items-center pb-8 pt-40 text-center min-[360px]:pt-[8.5rem] min-[480px]:pt-[7.5rem] min-[560px]:pt-28 sm:pt-36 md:pt-32 lg:justify-center pb-25">
          <SectionLink
            sectionId="home"
            aria-label={copy.homepageLabel}
            className="flex flex-col items-center gap-2"
          >
            <Image
              src="/Leafio.png"
              alt={copy.logoAlt}
              width={56}
              height={56}
              className="h-12 w-12 sm:h-16 sm:w-16"
            />
            <span className="text-xl font-bold text-white xl:text-[28px]">
              Leafio
            </span>
          </SectionLink>

          <ul className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm font-semibold text-white sm:mt-2 sm:gap-x-7 sm:text-[18px]">
            {footerLinks.map((link) => (
              <li key={link.name}>
                {link.sectionId ? (
                  <SectionLink
                    sectionId={link.sectionId}
                    className="hover:text-[#9AD36A]"
                  >
                    {link.name}
                  </SectionLink>
                ) : (
                  <Link href={link.href} className="hover:text-[#9AD36A]">
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <p className="absolute bottom-4 left-1/2 w-full max-w-xs -translate-x-1/2 text-xs leading-relaxed text-white/90 sm:max-w-none sm:text-sm">
            © 2025 Leafio. {copy.footer.copyrightPrefix}
            <span className="text-red-500">❤</span>
            {copy.footer.copyrightSuffix}
          </p>

          {/* <ul className="mt-4 flex items-center justify-center gap-5 text-white">
            {socialLinks.map(({ name, href, Icon }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="text-base hover:text-[#9AD36A] sm:text-lg"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul> */}
        </div>
      </div>
    </footer>
  );
}
