import Image from "next/image";
import { FaArrowRight } from "react-icons/fa6";

export default function Hero() {
  return (
    <section id="home" className="relative isolate w-full overflow-hidden">
      <Image
        src="/home-images/hero-background-imag.png"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none -z-10 object-cover object-center"
      />

      <div className="mycontainer grid w-full min-w-0 grid-cols-1 items-center gap-8 pt-28 min-[460px]:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center md:max-lg:-translate-y-6">
          <p className="mb-3 text-[12px] font-medium uppercase tracking-widest text-white/80 sm:text-sm">
            AI Plant Identifier
          </p>

          <h1 className="text-4xl font-bold leading-tight text-white min-[460px]:text-3xl md:text-5xl md:max-lg:text-4xl xl:text-6xl 2xl:text-[65px]">
            Plant Identifier: Identify Plants with AI
          </h1>

          <p className="mt-3 max-w-full text-base leading-relaxed text-white/85 md:text-[24px]">
            Leafio&apos;s Plant Identifier helps you identify plants from a
            photo and discover useful care tips, health insights, and growing
            guidance in seconds.
          </p>

          <a
            href="https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-5 rounded-full bg-white py-1.5 pl-5 pr-1.5  text-base font-semibold text-[#4E6B01] transition hover:bg-white/90 sm:mt-4"
          >
            Identify My Plant
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-b from-[#88BB00] to-[#4E6B01] text-white sm:h-10 sm:w-10">
              <FaArrowRight aria-hidden="true" />
            </span>
          </a>
        </div>
        <div className="relative min-w-0 w-full aspect-[1249/1594] min-[460px]:self-end">
          <Image
            src="/home-images/Grow-Healthier-Plants-with-AI.png"
            alt="AI-powered plant health analysis"
            fill
            priority
            sizes="(max-width: 767px) 90vw, 45vw"
            className="object-contain object-center min-[460px]:object-bottom"
          />
        </div>
      </div>
    </section>
  );
}
