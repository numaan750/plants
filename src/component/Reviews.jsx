import Image from "next/image";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    name: "Olivia Bennett",
    image: "/home-images/Olivia-Bennett.png",
    text: "Leafio makes identifying plants incredibly easy. I love how quickly it provides detailed plant information and personalized care tips.",
  },
  {
    name: "James Anderson",
    image: "/home-images/James-Anderson.png",
    text: "The plant disease detection and watering guidance are incredibly helpful. The app is simple, beautifully designed. Highly recommended!",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="bg-white py-12 md:py-16">
      <div className="mycontainer">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[28px] font-bold text-[#0D0D0D] sm:text-[32px]">
            Loved By Plant Enthusiasts
          </h2>
          <p className="mt-2 text-base text-[#0D0D0D] sm:text-[20px]">
            See what our users say about their experience with leafio
          </p>
        </div>

        <div className="mx-auto mt-20 grid max-w-full gap-x-6 gap-y-24 md:mt-20 md:gap-y-20 lg:grid-cols-2">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="relative flex flex-col items-center rounded-2xl bg-[#F1F7E8] px-5 pb-6 pt-48 text-center sm:min-h-[220px] sm:flex-row sm:items-center sm:py-6 sm:pl-[190px] sm:pr-6 sm:text-left"
            >
              <div className="absolute -top-14 left-1/2 h-[240px] w-[170px] -translate-x-1/2 sm:bottom-0 sm:left-4 sm:top-auto sm:h-[270px] sm:translate-x-0">
                <Image
                  src={review.image}
                  alt={review.name}
                  fill
                  sizes="(max-width: 640px) 140px, 170px"
                  className="object-contain object-bottom"
                />
              </div>

              <div>
                <h3 className="text-xl font-bold text-black sm:text-2xl">
                  {review.name}
                </h3>

                <div className="mt-2 flex justify-center gap-1 text-[#FFC107] sm:justify-start">
                  {[...Array(5)].map((_, index) => (
                    <FaStar
                      key={index}
                      aria-hidden="true"
                      className="text-sm"
                    />
                  ))}
                </div>

                <p className="mt-3 text-[16px] leading-relaxed text-black/80 sm:text-[16px]">
                  “{review.text}”
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
