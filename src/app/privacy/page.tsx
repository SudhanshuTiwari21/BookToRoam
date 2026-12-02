import type { Metadata } from "next";
import { company } from "../../lib/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Book to Roam — how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl tracking-tight text-ink">
        Privacy policy
      </h1>
      <p className="mt-3 text-sm text-ink-soft">Last updated: 2 December 2026</p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink-soft">
        <p>
          This privacy policy explains how <strong className="text-ink">{company.legalName}</strong>{" "}
          (“{company.brandName}”, “we”, “us”) handles personal information when you contact us,
          request a quote, book travel services, or interact with us on our website, email, phone,
          or messaging apps such as WhatsApp.
        </p>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Information we collect</h2>
          <p className="mt-3">
            We may collect your name, phone number, email address, travel preferences, passport or
            ID details needed for bookings, billing information, and messages you send us. When you
            use our website, standard technical data such as browser type and approximate location
            may also be processed by our hosting provider.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">How we use information</h2>
          <p className="mt-3">
            We use your information to respond to enquiries, prepare itineraries, make reservations
            with airlines, hotels, and other suppliers, send booking confirmations and updates, and
            improve our service. We may also contact you about changes to your trip or to complete
            documents required by carriers and hotels.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Sharing</h2>
          <p className="mt-3">
            To fulfil a booking we share necessary details with airlines, hotels, payment partners,
            and other suppliers involved in your travel. We do not sell your personal information.
            We may disclose information if required by law or to protect legitimate business
            interests and safety.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Messaging channels</h2>
          <p className="mt-3">
            If you message us on WhatsApp or similar platforms, your conversation is handled
            according to that platform’s terms as well as this policy. We use those channels to
            answer travel questions and share booking updates you have requested.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Retention & security</h2>
          <p className="mt-3">
            We keep booking and enquiry records for as long as needed to deliver the service,
            meet accounting requirements, and resolve follow-ups. We take reasonable steps to
            protect information from unauthorised access, but no method of transmission is
            completely secure.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Your choices</h2>
          <p className="mt-3">
            You may ask us to correct your details, share what information we hold about you for a
            booking, or stop promotional messages. Operational messages about an active booking may
            still be necessary.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Contact</h2>
          <p className="mt-3">
            For privacy questions, write to{" "}
            <a href={company.emailHref} className="font-medium text-sea-deep hover:underline">
              {company.email}
            </a>{" "}
            or call{" "}
            <a href={company.phoneHref} className="font-medium text-sea-deep hover:underline">
              {company.phone}
            </a>
            .
            <br />
            {company.addressSingle}
          </p>
        </section>
      </div>
    </div>
  );
}
