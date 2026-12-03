import dynamic from "next/dynamic";
import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import Reviews from "./Reviews";
import AboutApp from "./AboutApp";

const Contact = dynamic(() => import("./Contact"), {
  loading: () => <SectionLoading label="Loading contact form" />,
});

const Faqs = dynamic(() => import("./Faqs"), {
  loading: () => <SectionLoading label="Loading frequently asked questions" />,
});

function SectionLoading({ label }) {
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

export default function Main() {
  return (
    <main className="min-w-0 flex-1">
      <Hero />
      <AboutApp />
      <Features />
      <HowItWorks />
      <Reviews />
      <Contact />
      <Faqs />
    </main>
  );
}
