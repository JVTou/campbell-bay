import React, { useEffect } from "react";

const SmsPolicy = () => {
  useEffect(() => {
    document.title = "SMS Terms & Conditions and Privacy Policy | Campbell Bay Electric";

    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="container mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16 font-merriweather text-base-content">
      {/* Page Header */}
      <header className="text-center">
        <p className="text-xs uppercase tracking-widest text-base-content/70">
          Campbell Bay Electric
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-5xl">
          SMS Terms &amp; Conditions and Privacy Policy
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-base-content/80 md:text-base">
          This page outlines the terms, conditions, and privacy practices for text message (SMS)
          communications sent by Campbell Bay Electric to customers regarding scheduling,
          appointment reminders, and service updates.
        </p>
        <p className="mt-3 text-xs text-base-content/60">
          Effective Date: December 2, 2026
        </p>

        {/* Section Jump Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#sms-terms"
            className="btn btn-sm md:btn-md btn-neutral rounded-full font-merriweather text-white"
          >
            SMS Terms &amp; Conditions
          </a>
          <a
            href="#sms-privacy"
            className="btn btn-sm md:btn-md btn-outline rounded-full font-merriweather text-base-content hover:text-white"
          >
            SMS Privacy Policy
          </a>
        </div>
      </header>

      {/* Section 1: SMS Terms & Conditions */}
      <section
        id="sms-terms"
        aria-labelledby="sms-terms-heading"
        className="mt-12 scroll-mt-28 rounded-2xl border border-base-content/15 bg-base-100/60 p-6 shadow-lg md:p-10"
      >
        <h2
          id="sms-terms-heading"
          className="border-b border-base-content/15 pb-4 text-2xl font-bold md:text-3xl"
        >
          SMS Terms &amp; Conditions
        </h2>

        {/* Required Disclosure Summary */}
        <div className="mt-6 rounded-xl border border-base-content/15 bg-base-100/80 p-5 text-sm leading-relaxed text-base-content/90">
          <p>
            By providing your mobile number, you agree to receive SMS messages from{" "}
            <strong>Campbell Bay Electric</strong> related to{" "}
            <strong>scheduling, appointment reminders, and service updates</strong>. Message
            frequency varies based on communication needs. Message &amp; data rates may apply. Reply{" "}
            <strong>STOP</strong> to unsubscribe or <strong>HELP</strong> for assistance. For more
            information, view our{" "}
            <a
              href="#sms-privacy"
              className="underline underline-offset-4 hover:opacity-80 font-semibold"
            >
              SMS Privacy Policy
            </a>{" "}
            below.
          </p>
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-base-content/90 md:text-base">
          <div>
            <h3 className="text-lg font-semibold text-base-content">1. Program Description &amp; Types of Messages</h3>
            <p className="mt-2">
              Campbell Bay Electric uses SMS text messaging strictly for operational customer
              communications—specifically for{" "}
              <strong>scheduling, appointment reminders, and service updates</strong> related to
              residential and commercial electrical services. We do not send marketing or
              promotional text messages.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">2. How You Opt In</h3>
            <p className="mt-2">
              Customers may opt in to receive text messages from Campbell Bay Electric verbally
              (during a phone call or in-person service visit), in writing, by initiating a text
              conversation with our business number, or through any opt-in form we provide. Consent
              to receive SMS messages is voluntary and is not required as a condition of purchasing
              any goods or services.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">3. Message Frequency</h3>
            <p className="mt-2">
              Message frequency varies based on your communication and service needs—for example,
              when coordinating an estimate or installation window, confirming an upcoming
              appointment, or sharing status updates on active electrical work.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">4. Message and Data Rates</h3>
            <p className="mt-2">
              Standard message and data rates may apply to each text message sent or received, in
              accordance with your wireless carrier&apos;s rate plan. Mobile carriers are not liable
              for delayed or undelivered messages.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">5. Opt-Out Instructions (STOP)</h3>
            <p className="mt-2">
              You may opt out of receiving SMS messages from Campbell Bay Electric at any time. To
              stop receiving messages, reply <strong>STOP</strong> (or <strong>UNSUBSCRIBE</strong>)
              to any text message from us. After texting <strong>STOP</strong>, you will receive one
              final confirmation text verifying that you have been unsubscribed, and no additional
              SMS messages will be sent unless you opt in again. You may also opt out by calling{" "}
              <a href="tel:+14088914470" className="underline underline-offset-4 hover:opacity-80">
                (408) 891-4470
              </a>{" "}
              or emailing{" "}
              <a
                href="mailto:info@campbellbayelectric.com"
                className="underline underline-offset-4 hover:opacity-80"
              >
                info@campbellbayelectric.com
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">6. Help &amp; Customer Support (HELP)</h3>
            <p className="mt-2">
              If you need assistance with our SMS communications, reply <strong>HELP</strong> to any
              text message you receive from us, call our office at{" "}
              <a href="tel:+14088914470" className="underline underline-offset-4 hover:opacity-80">
                (408) 891-4470
              </a>
              , or email{" "}
              <a
                href="mailto:info@campbellbayelectric.com"
                className="underline underline-offset-4 hover:opacity-80"
              >
                info@campbellbayelectric.com
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">7. Privacy</h3>
            <p className="mt-2">
              We respect your privacy and protect your mobile contact details. Please review our{" "}
              <a
                href="#sms-privacy"
                className="underline underline-offset-4 hover:opacity-80 font-semibold"
              >
                SMS Privacy Policy
              </a>{" "}
              directly below for full details on how your information is collected, used, and
              safeguarded.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: SMS Privacy Policy */}
      <section
        id="sms-privacy"
        aria-labelledby="sms-privacy-heading"
        className="mt-12 scroll-mt-28 rounded-2xl border border-base-content/15 bg-base-100/60 p-6 shadow-lg md:p-10"
      >
        <h2
          id="sms-privacy-heading"
          className="border-b border-base-content/15 pb-4 text-2xl font-bold md:text-3xl"
        >
          SMS Privacy Policy
        </h2>

        <p className="mt-6 text-sm leading-relaxed text-base-content/90 md:text-base">
          Campbell Bay Electric respects your privacy and is committed to protecting the personal
          and mobile information you share with us. This SMS Privacy Policy explains what
          information we collect when you opt in to text messaging, why we collect it, and how we
          keep it secure.
        </p>

        {/* Required Non-Sharing Compliance Script */}
        <div className="mt-6 rounded-xl border border-base-content/15 bg-base-100/80 p-5 text-sm leading-relaxed text-base-content/90">
          <p className="font-semibold">
            No mobile information will be shared or collected with third parties/affiliates for
            marketing/promotional purposes. All other categories exclude text messaging originator
            opt-in data and consent; this information will not be shared with any third parties.
          </p>
        </div>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-base-content/90 md:text-base">
          <div>
            <h3 className="text-lg font-semibold text-base-content">1. Information We Collect</h3>
            <p className="mt-2">
              When you communicate with Campbell Bay Electric or opt in to our SMS service, we may
              collect your name, mobile phone number, email address, service/property address, and
              project or appointment details that you voluntarily provide by phone, in person, by
              text message, or through our website.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">2. Purpose of Data Collection &amp; How We Use Your Information</h3>
            <p className="mt-2">
              We collect and use your mobile number and contact details solely for operational
              customer communications—specifically{" "}
              <strong>scheduling, appointment reminders, and service updates</strong> related to the
              electrical services you request from Campbell Bay Electric. We do not use your mobile
              phone number to send unsolicited text messages.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">3. Data Sharing &amp; Non-Disclosure</h3>
            <p className="mt-2">
              Campbell Bay Electric does not sell, rent, loan, trade, or lease mobile phone numbers
              or customer opt-in records to any third party. No mobile information will be shared or
              collected with third parties/affiliates for marketing/promotional purposes. All other
              categories exclude text messaging originator opt-in data and consent; this information
              will not be shared with any third parties.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">4. Data Security &amp; Retention</h3>
            <p className="mt-2">
              We maintain reasonable administrative, technical, and physical safeguards to protect
              your contact information against unauthorized access, disclosure, or misuse. We retain
              your SMS contact information only for as long as you remain subscribed to our text
              updates or as needed to complete your requested electrical services and comply with
              applicable legal obligations. You may opt out by replying <strong>STOP</strong> at any
              time or request deletion of your contact information by contacting us directly.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-base-content">5. Contact Us</h3>
            <p className="mt-2">
              If you have any questions about our{" "}
              <a
                href="#sms-terms"
                className="underline underline-offset-4 hover:opacity-80 font-semibold"
              >
                SMS Terms &amp; Conditions
              </a>{" "}
              or this SMS Privacy Policy, please contact us:
            </p>
            <ul className="mt-3 space-y-1 text-sm md:text-base">
              <li>
                <strong>Campbell Bay Electric</strong>
              </li>
              <li>1723 Rogers Ave, San Jose, CA 95112, Suite B</li>
              <li>
                Phone:{" "}
                <a href="tel:+14088914470" className="underline underline-offset-4 hover:opacity-80">
                  (408) 891-4470
                </a>
              </li>
              <li>
                Email:{" "}
                <a
                  href="mailto:info@campbellbayelectric.com"
                  className="underline underline-offset-4 hover:opacity-80"
                >
                  info@campbellbayelectric.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SmsPolicy;
