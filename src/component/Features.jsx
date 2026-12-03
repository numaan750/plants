import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";

const features = [
  {
    title: "Identify Plants from a Photo",
    image: "/home-images/identify-Plants.png",
    href: "https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311",
  },
  {
    title: "Check Plant Health",
    image: "/home-images/identify-Disease.png",
    href: "https://apps.apple.com/pk/app/plant-identifier-leafio/id6754072311",
  },
];

export default function Features() {
  return (
    <section
      id="apps"
      className="relative overflow-hidden bg-[#E4E8D9] py-14 md:py-16"
    >
      <Image
        src="/home-images/Powerful-Features-background.png"
        alt=""
        width={400}
        height={500}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-55 sm:w-48 md:w-70 xl:w-95"
      />
      <Image
        src="/home-images/Powerful-Features-background-imag2.png"
        alt=""
        width={400}
        height={500}
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 w-55 sm:w-48 md:w-70 xl:w-95"
      />

      <div className="mycontainer relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[28px] font-bold text-[#0D0D0D] sm:text-[32px]">
            Plant Identifier Features and Benefits
          </h2>
          <p className="mt-2 text-base text-[#0D0D0D] sm:text-[20px]">
            Use one plant identification app to recognize plants, explore
            possible disease signs, and find useful care information for a
            healthier indoor or outdoor garden.
          </p>
        </div>

        <div className="mx-auto mt-24 grid max-w-3xl gap-x-8 gap-y-24 sm:grid-cols-2">
          {features.map((item) => (
            <div
              key={item.title}
              className="relative rounded-t-[80px] rounded-b-3xl bg-white px-4 pb-4 pt-32 shadow-lg shadow-[#0000001A] sm:rounded-t-[110px] sm:pt-36"
            >
              <div className="absolute left-1/2 top-[-72px] h-44 w-36 -translate-x-1/2 sm:top-[-84px] sm:h-52 sm:w-44">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 144px, 176px"
                  className="object-contain"
                />
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-full bg-[#EEF3E2] py-3 pl-6 pr-2 text-lg font-bold text-black transition hover:bg-[#E3EBCF]"
              >
                <span className="sm:whitespace-nowrap text-xs md:text-sm lg:text-lg">
                  {item.title}
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#88BB00] to-[#4E6B01] text-white">
                  <FaArrowRight aria-hidden="true" className="-rotate-45" />
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
