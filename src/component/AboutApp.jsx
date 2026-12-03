import Image from "next/image";
import { FaApple } from "react-icons/fa";

export default function AboutApp() {
  return (
    <section id="app" className="bg-white py-12 md:py-16">
      <div className="mycontainer">
        <div className="mx-auto max-w-[720px] text-center">
          <h2 className="text-[28px] font-bold text-[#0D0D0D] sm:text-[32px]">
            What Is a Plant Identifier?
          </h2>
          <p className="mt-2 text-base text-[#0D0D0D] sm:text-[20px]">
            A plant identifier is a photo-based tool that uses image recognition
            to suggest a plant&apos;s name and helpful details. Leafio combines
            AI plant identification with plant health insights and practical
            care guidance, so beginners and experienced growers can understand
            their plants and help them thrive.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-full grid-cols-2 gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          {/* Left image */}
          <div className="lg:h-full">
            <Image
              src="/home-images/about-app-1.png"
              alt="Plant near a window"
              width={480}
              height={560}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="h-auto w-full rounded-[22px] lg:h-full lg:object-cover"
            />
          </div>

          {/* Center: heading + button + image */}
          <div className="order-first col-span-2 flex flex-col items-center justify-between gap-4 md:order-none md:col-span-1">
            <div className="flex flex-col items-center gap-4">
              <h3 className="text-center text-[20px] font-bold text-[#0D0D0D] xl:text-[32px]">
                AI Plant Identification in Your Pocket
              </h3>

              <a
                href="https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-2.5 text-base font-semibold text-white"
              >
                <FaApple aria-hidden="true" className="text-xl" />
                Get Leafio for iPhone
              </a>
              <p className="max-w-xs text-center text-sm leading-6 text-black/65">
                Educational app for iPhone and iPad running iOS 15.0 or later.
                Free to download; optional in-app purchases are available.
              </p>
            </div>

           <Image
              src="/home-images/about-app-2.png"
              alt="Bonsai plant on a table"
              width={600}
              height={364}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="h-auto w-full rounded-[22px] 2xl:h-[350px] 2xl:flex-none 2xl:object-cover"
            />
          </div>

          {/* Right image */}
          <div className="lg:h-full">
            <Image
              src="/home-images/about-app-3.png"
              alt="Plant in a white pot"
              width={480}
              height={560}
              sizes="(max-width: 768px) 50vw, 33vw"
              className="h-auto w-full rounded-[22px] lg:h-full lg:object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
