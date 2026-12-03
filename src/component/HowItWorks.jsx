import Image from "next/image";

const steps = [
  {
    number: 1,
    title: "Snap a Photo",
    text: "Upload a clear photo of any plant, leaf, or flower for accurate identification.",
    position:
      "lg:col-start-1 lg:row-start-1 lg:self-start lg:justify-self-end lg:relative lg:top-20",
  },
  {
    number: 2,
    title: "Identify Your Plant",
    text: "AI analyzes your plant to identify its species and its unique characteristics.",
    position: "lg:col-start-3 lg:row-start-2 lg:self-center",
  },
  {
    number: 3,
    title: "Explore Plant Details",
    text: "Discover plant's name, health insights, and personalized care tips.",
    position:
      "sm:col-span-2 sm:justify-self-center lg:col-span-1 lg:col-start-1 lg:row-start-3 lg:self-end lg:justify-self-end",
  },
];

const plants = [
  {
    name: "Monstera Deliciosa",
    image: "/home-images/Monstera-Deliciosa.png",
    type: "Indoor Plant",
    temp: "18–30°C",
  },
  {
    name: "Columnar Cactus",
    image: "/home-images/Columnar-Cactus.png",
    type: "Desert Plant",
    temp: "18–32°C",
  },
  {
    name: "Aloe Vera",
    image: "/home-images/Aloe-Vera.png",
    type: "Succulent",
    temp: "15–30°C",
  },
];

export default function HowItWorks() {
  return (
    <div className="relative overflow-hidden bg-[#5F6650]">
      <Image
        src="/home-images/How-It-Works-background-imag.png"
        alt=""
        width={1920}
        height={1080}
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-auto w-full"
      />
      {/* Section 1: How It Works */}
      <section
        id="about"
        className="relative z-10 rounded-b-[60px] bg-white py-12 md:rounded-b-[120px] md:py-16"
      >
        <div className="mycontainer">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[28px] font-bold text-[#0D0D0D] sm:text-[32px]">
              How It Works
            </h2>
            <p className="mt-2 text-base text-[#0D0D0D] sm:text-[20px]">
              Explore powerful AI-driven features that help you identify plants, diagnose diseases, and provide the right care.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl items-center gap-8 sm:grid-cols-2 md:mt-14 lg:grid-cols-[1fr_340px_1fr] lg:grid-rows-3 lg:gap-x-8 lg:gap-y-6">
            <div className="mx-auto w-full max-w-[260px] sm:col-span-2 sm:max-w-[300px] lg:col-span-1 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:max-w-none">
              <Image
                src="/home-images/How-It-Works.png"
                alt="Plant in a pot"
                width={400}
                height={600}
                sizes="(max-width: 768px) 260px, 320px"
                className="h-auto w-full"
              />
            </div>

            {steps.map((step) => (
              <div
                key={step.number}
                className={`max-w-[260px] ${step.position}`}
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-b from-[#88BB00] to-[#4E6B01] text-xs font-semibold text-white">
                  {step.number}
                </span>
                <h3 className="mt-3 text-[20px] md:text-[24px] font-bold text-[#0D0D0D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[16px] md:text-[18px] text-[#0D0D0D]/80">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Explore the Wonderful World of Plants */}
      <section
        id="discover"
        className="relative -mt-10 pb-16 pt-24 md:-mt-14 md:pb-20 md:pt-32"
      >
        <div className="mycontainer relative">
          <div className="mx-auto max-w-[720px] text-center">
            <h2 className="text-[28px] font-bold text-white sm:text-[32px]">
              Explore the Wonderful World of Plants
            </h2>
            <p className="mt-2 text-base text-white sm:text-[20px]">
              Discover diverse plant species, explore their unique characteristics, and learn how to help them thrive.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-full gap-6 sm:grid-cols-3 sm:gap-4 lg:gap-5">
            {plants.map((plant) => (
              <div
                key={plant.name}
                className="mx-auto w-full max-w-[260px] rounded-t-[50%_40%] rounded-b-[30px] bg-white px-4 pb-8 pt-10 sm:max-w-none"
              >
                <div className="relative mx-auto h-48 w-full border-b border-[#D9D9D9] pb-2 md:h-56 xl:h-64">
                  <Image
                    src={plant.image}
                    alt={plant.name}
                    fill
                    sizes="(max-width: 640px) 260px, 200px"
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-4 text-center text-[20px] font-bold text-[#0D0D0D]">
                  {plant.name}
                </h3>

                <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 md:gap-x-15 gap-y-1 text-[16px] text-[#0D0D0D]/80">
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4E6B01]" />
                    {plant.type}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4E6B01]" />
                    {plant.temp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
