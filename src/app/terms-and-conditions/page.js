import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Leafio",
  description:
    "Read the terms that apply when you visit the Leafio website or use the plant identification and care app.",
};

const sectionClass = "mt-8";
const headingClass = "text-xl font-semibold text-[#4E6B01] md:text-2xl";
const paragraphClass = "mt-3 leading-7 text-black/70";
const listClass = "mt-3 list-disc space-y-2 pl-6 leading-7 text-black/70";
const linkClass = "text-[#4E6B01] underline underline-offset-4";

export default function TermsPage() {
  return (
    <main className="flex-1 bg-white pt-25">
      <article className="mycontainer">
        <div className="mx-auto max-w-full">
          <header className="border-b border-[#DDEEC3] pb-6">
            <h1 className="text-3xl font-bold text-[#4E6B01] md:text-4xl">
              Leafio Terms &amp; Conditions
            </h1>
            <p className="mt-3 text-sm text-black/55">
              Last updated: December 3, 2026
            </p>
            <p className={paragraphClass}>
              These terms apply when you visit the Leafio website or use the
              Leafio plant identification and care app. By using either
              service, you agree to these terms. If you do not agree, do not
              use the relevant service.
            </p>
          </header>

          <section className={sectionClass}>
            <h2 className={headingClass}>Using Leafio</h2>
            <p className={paragraphClass}>
              Leafio provides plant identification, plant-health insights,
              care suggestions, and related plant information. Features may
              differ between app versions and may change as the services are
              updated. You are responsible for using Leafio lawfully and for
              keeping your device and app up to date.
            </p>
            <ul className={listClass}>
              <li>Do not use Leafio to break any applicable law.</li>
              <li>
                Do not interfere with the services, attempt unauthorized
                access, or upload harmful code.
              </li>
              <li>
                Do not use automated methods to overload, scrape, or disrupt
                the website or app.
              </li>
              <li>
                Only submit photos and other material that you have the right
                to use.
              </li>
            </ul>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Photos and your content</h2>
            <p className={paragraphClass}>
              You keep your rights to photos and other material you submit.
              When you submit a plant photo, you give Leafio permission to
              receive and process it as needed to provide identification,
              plant-health insights, care suggestions, and related app
              features. Do not submit images containing unrelated private or
              sensitive information, or material you do not have permission
              to use.
            </p>
            <p className={paragraphClass}>
              Your use of photos and personal information is also covered by
              our{" "}
              <Link href="/privacy-policy" className={linkClass}>
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Plant identification and care information</h2>
            <p className={paragraphClass}>
              Leafio uses image recognition and automated systems to suggest
              plant identities, possible health issues, and care information.
              Results may be incomplete or incorrect and may not account for
              local conditions, plant varieties, or the full context of a
              plant&apos;s condition.
            </p>
            <p className={paragraphClass}>
              Leafio&apos;s results are general information, not a guarantee
              of identification or a substitute for advice from a qualified
              horticultural professional. Verify important recommendations
              before acting, especially before using pesticides, chemicals,
              or other treatments. Leafio is not responsible for decisions
              made solely on the basis of an automated result.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Third-party services and app stores</h2>
            <p className={paragraphClass}>
              The website includes a Google Map and links to the Apple App
              Store. Third-party services are governed by their own terms and
              privacy notices. App downloads, account settings, and any
              purchases offered by an app store are handled under that
              store&apos;s terms; no app-store purchase is processed through
              this website.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Leafio content and software</h2>
            <p className={paragraphClass}>
              Leafio and its licensors retain rights to the website, app,
              branding, design, and materials they provide. We give you a
              personal, limited, non-transferable permission to use Leafio for
              its intended purpose, subject to these terms. Except where
              applicable law allows, you may not copy, sell, redistribute,
              modify, or attempt to reverse engineer the services or their
              software.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Availability and disclaimers</h2>
            <p className={paragraphClass}>
              We work to keep Leafio useful and available, but we cannot
              promise that every feature will always be uninterrupted,
              error-free, or available on every device. To the extent allowed
              by law, the services are provided on an &quot;as available&quot;
              basis. Nothing in these terms removes consumer rights that
              cannot legally be excluded.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Suspension or ending use</h2>
            <p className={paragraphClass}>
              We may restrict access if reasonably necessary to protect
              Leafio, its users, or its providers, or to address a serious
              breach of these terms. You can stop using the website or app at
              any time. Uninstalling the app does not cancel any purchase or
              subscription managed through an app store; manage those through
              the store that processed them.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Changes to these terms</h2>
            <p className={paragraphClass}>
              We may update these terms when Leafio or applicable requirements
              change. The latest version and its update date will be posted on
              this page. Continued use after an update means you accept the
              revised terms, to the extent allowed by law.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Applicable law</h2>
            <p className={paragraphClass}>
              These terms are governed by the laws of Pakistan, subject to any
              mandatory consumer protections that apply where you live.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Contact Leafio</h2>
            <p className={paragraphClass}>
              Questions about these terms? Email{" "}
              <a href="mailto:hello@devsrank.com" className={linkClass}>
                hello@devsrank.com
              </a>{" "}
              or call +92 (300) 1234 968. You can also write to us in
              Faisalabad, Pakistan.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
