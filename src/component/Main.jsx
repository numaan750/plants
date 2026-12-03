import dynamic from "next/dynamic";
import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Reviews from "./Reviews";
import AboutApp from "./AboutApp";
import LocalizedSectionLoading from "./LocalizedSectionLoading";

const Contact = dynamic(() => import("./Contact"), {
  loading: () => <LocalizedSectionLoading section="contact" />,
});

const Faqs = dynamic(() => import("./Faqs"), {
  loading: () => <LocalizedSectionLoading section="faqs" />,
});

export default function Main({ locale = "us" }) {
  return (
    <main className="min-w-0 flex-1">
      <Hero locale={locale} />
      <Features locale={locale} />
      <HowItWorks locale={locale} />
      <Reviews locale={locale} />
      <AboutApp locale={locale} />
      <Contact locale={locale} />
      <Faqs locale={locale} />
    </main>
  );
}
