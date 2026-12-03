export const metadata = {
  title: "Privacy Policy | Leafio",
  description:
    "Learn how Leafio handles contact details, plant photos, and technical information when you visit our website or use the plant care app.",
};

const sectionClass = "mt-8";
const headingClass = "text-xl font-semibold text-[#4E6B01] md:text-2xl";
const subheadingClass = "mt-5 text-lg font-semibold text-[#4E6B01]";
const paragraphClass = "mt-3 leading-7 text-black/70";
const linkClass = "text-[#4E6B01] underline underline-offset-4";

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 bg-white pt-25">
      <article className="mycontainer">
        <div className="mx-auto max-w-full">
          <header className="border-b border-[#DDEEC3] pb-6">
            <h1 className="text-3xl font-bold text-[#4E6B01] md:text-4xl">
              Leafio Privacy Policy
            </h1>
            <p className="mt-3 text-sm text-black/55">
              Last updated: December 3, 2026
            </p>
            <p className={paragraphClass}>
              This policy explains how Leafio handles information when you
              visit this website, contact us, or use the Leafio plant
              identification and care app. It covers information you provide,
              plant photos you choose to submit, and technical details needed
              to operate and protect the services.
            </p>
          </header>

          <section className={sectionClass}>
            <h2 className={headingClass}>Information Leafio handles</h2>

            <h3 className={subheadingClass}>Contact form messages</h3>
            <p className={paragraphClass}>
              If you submit the website contact form, we receive the first and
              last name, email address, phone number, subject, and message you
              provide. The form also uses a short-lived custom security
              challenge to reduce automated spam. The challenge expires after
              five minutes and is not provided by Google reCAPTCHA.
            </p>

            <h3 className={subheadingClass}>Plant photos and app use</h3>
            <p className={paragraphClass}>
              If you submit a plant, leaf, or flower photo through the app, the
              photo and related request information are processed to provide
              identification, plant-health insights, and care suggestions.
              Avoid including people, documents, location details, or other
              information that is not needed for plant identification.
            </p>
            <p className={paragraphClass}>
              App features and data handling can vary by app version and the
              services connected to that version. Please review any in-app
              notices and available history or deletion controls. We do not
              make a single retention promise for app photos or scan history
              that may be handled differently across versions.
            </p>

            <h3 className={subheadingClass}>Technical and security information</h3>
            <p className={paragraphClass}>
              Website hosting and security systems may process technical
              details such as IP address, browser and device information,
              requested pages, and request times. This information may be used
              to deliver the site, diagnose errors, maintain security, and
              prevent abuse. The exact logs and retention periods depend on
              the hosting and security services in use.
            </p>

            <h3 className={subheadingClass}>Maps and third-party services</h3>
            <p className={paragraphClass}>
              The contact section embeds a Google Map. When the map loads,
              Google may receive technical information such as your IP
              address and browser details under{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Google&apos;s Privacy Policy
              </a>
              . The website also links to the Apple App Store; using that
              service is subject to Apple&apos;s own terms and privacy
              practices.
            </p>

            <h3 className={subheadingClass}>Analytics and advertising</h3>
            <p className={paragraphClass}>
              No analytics or advertising integration is currently configured
              in this website&apos;s source. Mobile app integrations may differ
              by version; consult the app&apos;s current privacy information
              for details about its diagnostics or analytics providers.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>How we use information</h2>
            <p className={paragraphClass}>
              We use information to provide plant identification and care
              features, respond to messages, operate and protect the website
              and app, troubleshoot issues, and meet applicable legal
              obligations. Contact form details are used to handle your
              enquiry and are not needed to identify a plant.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Service providers and sharing</h2>
            <p className={paragraphClass}>
              We share information with service providers only as needed to
              operate the services. For example, contact form messages are
              sent through Gmail SMTP to the Leafio contact email, the map is
              provided by Google, and website hosting providers may process
              technical request data. The app may use additional providers
              depending on its current version and features.
            </p>
            <p className={paragraphClass}>
              We do not sell contact form information. We may disclose
              information if required by law or when reasonably necessary to
              protect users, the services, or our legal rights. Service
              providers may process information in countries other than your
              own, where privacy laws may differ.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Retention and deletion</h2>
            <p className={paragraphClass}>
              Contact messages may remain in our email mailbox while we
              respond to your request and handle necessary follow-up. The
              contact form security challenge expires after five minutes.
              Technical log retention depends on the hosting and security
              providers. App photo and scan-history retention may depend on
              the app version and its available settings.
            </p>
            <p className={paragraphClass}>
              To ask about accessing, correcting, or deleting information
              submitted to us, email{" "}
              <a href="mailto:hello@devsrank.com" className={linkClass}>
                hello@devsrank.com
              </a>
              . We will review your request and delete information we control
              when we no longer need it, subject to legal requirements and
              provider backup systems.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Security</h2>
            <p className={paragraphClass}>
              We use reasonable safeguards for information handled by Leafio.
              No online transmission or storage method can be guaranteed
              completely secure. Please do not send passwords, payment details,
              or other sensitive information through the contact form or in
              plant photos.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Children&apos;s privacy</h2>
            <p className={paragraphClass}>
              The website and app are for people interested in plants and
              plant care. A parent or guardian should supervise a child&apos;s
              use and should not submit a child&apos;s personal information
              through the contact form. If you believe a child has sent us
              personal information, contact us so we can review the request.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Third-party links</h2>
            <p className={paragraphClass}>
              The website and app may link to services we do not operate,
              including the Apple App Store. Those services have their own
              privacy policies and practices, which we encourage you to review.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Changes to this policy</h2>
            <p className={paragraphClass}>
              We may revise this policy when Leafio&apos;s features, providers,
              or legal requirements change. The latest version and its update
              date will be posted on this page.
            </p>
          </section>

          <section className={sectionClass}>
            <h2 className={headingClass}>Contact Leafio</h2>
            <p className={paragraphClass}>
              For privacy questions or requests, email{" "}
              <a href="mailto:hello@devsrank.com" className={linkClass}>
                hello@devsrank.com
              </a>
              , call +92 (300) 1234 968, or write to us in Faisalabad, Pakistan.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
