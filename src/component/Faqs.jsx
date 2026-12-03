"use client";

import { useState } from "react";
import Image from "next/image";
import { FaChevronDown, FaChevronUp, FaCheckCircle } from "react-icons/fa";

const faqs = [
  {
    question: "What is 'Leafio' AI Plant Generator?",
    answer:
      "Leafio is an intelligent app that helps you identify, diagnose, and care for plants effortlessly. AI app that helps you identify plants, detect problems, and get professional care tips. It's your digital plant expert in your pocket.",
  },
  {
    question: "Can it detect plant diseases?",
    answer:
      "Yes. Take a clear photo of the affected leaf or plant and Leafio will detect early signs of disease and suggest what to do next.",
  },
  {
    question: "Can I get tips for plant care?",
    answer:
      "Yes. After identifying your plant, you get personalized tips for watering, sunlight, temperature and growth.",
  },
  {
    question: "Can 'Leafio' identify all types of plants?",
    answer:
      "Leafio can identify thousands of popular plants, flowers and trees, and its database keeps growing.",
  },
  {
    question: "Is 'Leafio' suitable for students or educators?",
    answer:
      "Absolutely. Students, teachers and plant lovers can use it to learn about plant species and their characteristics.",
  },
];

export default function Faqs() {
  const [openIndex, setOpenIndex] = useState(0);

  function toggleFaq(index) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <section id="faq" className="bg-white py-12 md:py-16">
      <div className="mycontainer">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[28px] font-bold text-[#0D0D0D] sm:text-[32px]">
            Frequent Asked Question
          </h2>
          <p className="mt-2 text-base text-[#0D0D0D] sm:text-[20px]">
            Find answers of common question about leafio
          </p>
        </div>

        <div className="mt-10 grid items-center gap-10 md:mt-14 lg:grid-cols-2 lg:gap-12">
          <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
            <Image
              src="/home-images/faq.png"
              alt="Peace Lily plant in a pot"
              width={520}
              height={560}
              sizes="(max-width: 1024px) 420px, 50vw"
              className="h-auto w-full"
            />
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="border-l-4 border-[#88BB00] bg-[#88BB00]/20"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
                  >
                    <span className="text-sm font-bold text-black sm:text-[18px]">
                      {index + 1}. {faq.question}
                    </span>
                    <span className="shrink-0 text-black">
                      {isOpen ? (
                        <FaChevronDown aria-hidden="true" />
                      ) : (
                        <FaChevronUp aria-hidden="true" />
                      )}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-4 text-xs leading-relaxed text-black sm:text-[16px]">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
