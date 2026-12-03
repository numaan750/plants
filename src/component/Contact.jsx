"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  MdEmail,
  MdCall,
  MdLocationOn,
  MdRefresh,
  MdCheckCircle,
} from "react-icons/md";
import { getHomeContent } from "@/lib/homeTranslations";

const contactInfo = [
  {
    value: "hello@devsrank.com",
    Icon: MdEmail,
  },
  {
    value: "+92 (300) 1234 968",
    Icon: MdCall,
  },
  {
    value: "Faisalabad, Pakistan",
    Icon: MdLocationOn,
  },
];

const inputClass =
  "w-full rounded-lg bg-[#F8FAF5] px-4 py-4 text-sm text-black placeholder:text-black/70 outline-none focus:ring-2 focus:ring-[#88BB00]";

function localizeContactApiError(message, errors) {
  const messages = {
    "Contact form email is not configured on the server.": errors.notConfigured,
    "Please submit the form again.": errors.submitAgain,
    "Please check the form fields and try again.": errors.checkFields,
    "Security check expired. Please try again.": errors.captchaExpired,
    "Security check is incorrect or expired. Please try again.":
      errors.captchaIncorrect,
    "Your message could not be sent right now. Please try again later.":
      errors.sendFailed,
  };

  return messages[message] ?? errors.requestFailed;
}

async function requestCaptcha(errors) {
  let response;
  try {
    response = await fetch("/api/contact", {
      cache: "no-store",
      credentials: "same-origin",
    });
  } catch {
    throw new Error(errors.requestFailed);
  }

  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(errors.requestFailed);
  }

  if (!response.ok) {
    throw new Error(
      data.error
        ? localizeContactApiError(data.error, errors)
        : errors.captchaLoad,
    );
  }

  return data.captchaImage;
}

export default function Contact({ locale = "us" }) {
  const copy = getHomeContent(locale).contact;
  const [captchaImage, setCaptchaImage] = useState("");
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [areAllFieldsComplete, setAreAllFieldsComplete] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoadingCaptcha, setIsLoadingCaptcha] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaError, setCaptchaError] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formMessageIsError, setFormMessageIsError] = useState(false);

  const loadCaptcha = useCallback(async () => {
    setIsLoadingCaptcha(true);
    setCaptchaError("");

    try {
      setCaptchaImage(await requestCaptcha(copy.errors));
      setCaptchaAnswer("");
    } catch (error) {
      setCaptchaImage("");
      setCaptchaError(
        error instanceof Error
          ? error.message
          : copy.errors.captchaLoad,
      );
    } finally {
      setIsLoadingCaptcha(false);
    }
  }, [copy.errors]);

  useEffect(() => {
    let isMounted = true;

    requestCaptcha(copy.errors)
      .then((captchaCode) => {
        if (isMounted) {
          setCaptchaImage(captchaCode);
          setCaptchaError("");
        }
      })
      .catch((error) => {
        if (isMounted) {
          setCaptchaImage("");
          setCaptchaError(
            error instanceof Error
              ? error.message
              : copy.errors.captchaLoad,
          );
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingCaptcha(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [copy.errors]);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSubmitting(true);
    setFormMessage("");

    const formData = new FormData(form);
    const submission = Object.fromEntries(formData.entries());
    submission.captchaAnswer = captchaAnswer;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
      const data = await response.json();

      if (!response.ok) {
        if (response.status === 400) {
          await loadCaptcha();
        }
        throw new Error(
          data.error
            ? localizeContactApiError(data.error, copy.errors)
            : copy.errors.sendTryAgain,
        );
      }

      form.reset();
      setCaptchaAnswer("");
      setAreAllFieldsComplete(false);
      setFormMessageIsError(false);
      setFormMessage(
        copy.sentMessage(submission.firstName),
      );
      setIsSubmitted(true);
      await loadCaptcha();
    } catch (error) {
      setFormMessageIsError(true);
      setFormMessage(
        error instanceof Error &&
        Object.values(copy.errors).includes(error.message)
          ? error.message
          : copy.errors.sendTryAgain,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleFormChange(event) {
    const requiredFields = Array.from(
      event.currentTarget.querySelectorAll("input[required], textarea[required]"),
    );
    setAreAllFieldsComplete(
      requiredFields.every(
        (field) => field.value.trim() && field.validity.valid,
      ),
    );
  }

  return (
    <section id="contact" className="bg-[#F8FAF5] pb-12 md:pb-16">
      {/* Top: background image with heading and paragraph */}
      <div className="relative h-auto">
        <Image
          src="/home-images/contect-bacckground-imag.png"
          alt=""
          fill
          sizes="100vw"
          aria-hidden="true"
          className="pointer-events-none object-cover object-bottom"
        />

        <div className="mycontainer relative flex min-h-[220px] flex-col items-center justify-center pb-10 pt-2 text-center sm:min-h-[240px] lg:min-h-[280px] lg:pb-14">
          <h2 className="text-[28px] font-bold text-white sm:text-[32px]">
            {copy.title}
          </h2>
          <p className="mt-2 max-w-[650px] text-base text-white sm:text-[20px]">
              {copy.description}
          </p>
        </div>
      </div>

      <div className="mycontainer">
        {/* Info cards */}
        <div className="mx-auto mt-8 grid max-w-full gap-10 sm:gap-10 xl:gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {contactInfo.map(({ value, Icon }, index) => (
            <div
              key={copy.infoTitles[index]}
              className="relative rounded-xl bg-white px-5 pb-4 pt-8 shadow-md sm:pl-14 sm:last:col-span-2 sm:last:mx-auto sm:last:w-[calc(50%-1.25rem)] xl:last:col-span-1 xl:last:mx-0 xl:last:w-full"
            >
              <span className="absolute -top-5 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#DDEEC3] text-2xl text-[#4E6B01]">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="text-[20px] font-bold text-black">
                {copy.infoTitles[index]}
              </h3>
              <p className="mt-1 break-words text-[18px] text-black/80">
                {value}
              </p>
            </div>
          ))}
        </div>

        {/* Map + form card */}
        <div className="mx-auto mt-12 max-w-full rounded-2xl bg-white p-4 shadow-lg sm:p-5">
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Left: map */}
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-black">{copy.reachUs}</h3>
              <div className="mt-3 h-64 flex-1 overflow-hidden rounded-lg sm:h-80 lg:h-auto lg:min-h-[320px]">
                <iframe
                  title={copy.mapTitle}
                  src="https://www.google.com/maps?q=Faisalabad,Pakistan&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>

            {/* Right: form */}
            <form
              className="flex flex-col gap-3"
              onChange={handleFormChange}
              onSubmit={handleSubmit}
            >
              {isSubmitted ? (
                <div
                  className="flex min-h-[320px] flex-col items-center justify-center rounded-xl bg-[#F8FAF5] p-8 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <MdCheckCircle
                    aria-hidden="true"
                    className="mb-4 h-16 w-16 text-[#88BB00]"
                  />
                  <h3 className="text-2xl font-bold text-[#4E6B01]">
                    {copy.sentTitle}
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-black/70">
                    {formMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormMessage("");
                      setAreAllFieldsComplete(false);
                    }}
                    className="mt-6 cursor-pointer rounded-xl bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-3 text-sm font-bold text-white transition hover:opacity-90"
                  >
                    {copy.sendAnother}
                  </button>
                </div>
              ) : (
                <>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  name="firstName"
                  placeholder={copy.firstName}
                  aria-label={copy.firstName}
                  autoComplete="given-name"
                  maxLength={80}
                  required
                  className={inputClass}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder={copy.lastName}
                  aria-label={copy.lastName}
                  autoComplete="family-name"
                  maxLength={80}
                  required
                  className={inputClass}
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder={copy.email}
                aria-label={copy.email}
                autoComplete="email"
                maxLength={254}
                required
                className={inputClass}
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="tel"
                  name="phone"
                  placeholder={copy.phone}
                  aria-label={copy.phone}
                  autoComplete="tel"
                  maxLength={40}
                  required
                  className={inputClass}
                />
                <input
                  type="text"
                  name="subject"
                  placeholder={copy.subject}
                  aria-label={copy.subject}
                  maxLength={120}
                  required
                  className={inputClass}
                />
              </div>

              <textarea
                name="message"
                rows={4}
                placeholder={copy.message}
                aria-label={copy.message}
                maxLength={5000}
                required
                className={`${inputClass} resize-none`}
              />

              <div className="rounded-xl border border-[#DDEEC3] bg-[#F8FAF5] p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h3 className="font-semibold text-[#4E6B01]">
                    {copy.securityCheck}
                  </h3>
                  <button
                    type="button"
                    onClick={() => void loadCaptcha()}
                    disabled={isLoadingCaptcha || isSubmitting}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#4E6B01] transition hover:text-[#88BB00] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <MdRefresh
                      aria-hidden="true"
                      className={isLoadingCaptcha ? "animate-spin" : ""}
                    />
                    {copy.newCode}
                  </button>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 sm:items-end">
                  <div
                    aria-label={copy.captchaLabel}
                    className="relative flex h-[68px] items-center justify-center overflow-hidden rounded-lg border border-[#DDEEC3] bg-white"
                  >
                    {captchaImage ? (
                      <Image
                        src={captchaImage}
                        alt={copy.captchaAlt}
                        width={320}
                        height={68}
                        unoptimized
                        className="h-full w-full object-fill"
                      />
                    ) : (
                      <span className="font-mono text-sm text-[#4E6B01]">
                        {isLoadingCaptcha
                          ? copy.captchaLoading
                          : copy.captchaUnavailable}
                      </span>
                    )}
                  </div>

                  <label className="block text-sm text-[#4E6B01]">
                    {copy.captchaPrompt}
                    <input
                      type="text"
                      name="captchaAnswer"
                      value={captchaAnswer}
                      onChange={(event) => setCaptchaAnswer(event.target.value)}
                      placeholder={copy.captchaPlaceholder}
                      aria-label={copy.captchaPrompt}
                      autoComplete="off"
                      maxLength={5}
                      pattern="[A-Za-z0-9]{5}"
                      required
                      disabled={
                        !captchaImage || isLoadingCaptcha || isSubmitting
                      }
                      className="mt-2 w-full rounded-lg border border-[#DDEEC3] bg-white px-4 py-3 text-base text-black outline-none placeholder:text-black/50 focus:ring-2 focus:ring-[#88BB00] disabled:opacity-60"
                    />
                  </label>
                </div>
                {captchaError && (
                  <p className="mt-2 text-sm text-red-700" role="alert">
                    {captchaError}
                  </p>
                )}
              </div>

              {formMessage && (
                <p
                  className={`text-sm ${formMessageIsError ? "text-red-700" : "text-[#4E6B01]"}`}
                  role={formMessageIsError ? "alert" : "status"}
                  aria-live="polite"
                >
                  {formMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  !captchaImage ||
                  isLoadingCaptcha ||
                  !areAllFieldsComplete
                }
                className="cursor-pointer rounded-xl bg-gradient-to-r from-[#88BB00] to-[#4E6B01] px-6 py-4 text-sm font-bold uppercase text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? copy.submitting : copy.submit}
              </button>
                </>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
