import type { Metadata } from "next";
import { company } from "../../lib/company";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for Book to Roam travel services and website.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="font-[family-name:var(--font-fraunces)] text-4xl tracking-tight text-ink">
        Terms of use
      </h1>
      <p className="mt-3 text-sm text-ink-soft">Last updated: 2 December 2026</p>

      <div className="mt-8 space-y-6 text-[15px] leading-relaxed text-ink-soft">
        <p>
          These terms govern your use of the {company.brandName} website and travel services
          operated by <strong className="text-ink">{company.legalName}</strong>, a Udyam-registered
          micro enterprise ({company.udyamNumber}) based in Kolkata, India.
        </p>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Our role</h2>
          <p className="mt-3">
            We act as a travel agency arranging flights, accommodation, and related services with
            third-party suppliers. Availability, schedules, fares, and hotel policies are set by
            those suppliers and may change until a booking is confirmed and paid as required.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Bookings & payments</h2>
          <p className="mt-3">
            Quotes are indicative until we confirm them in writing. Final prices can vary with fare
            availability, taxes, and supplier rules. Payment instructions and cancellation terms
            will be shared before you commit. Airline and hotel cancellation or change fees apply as
            per their policies.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Your responsibilities</h2>
          <p className="mt-3">
            Please provide accurate passenger names and travel documents. You are responsible for
            valid visas, passports, health requirements, and arriving on time for departures. We
            can guide you, but compliance remains with the traveller.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Website content</h2>
          <p className="mt-3">
            Information on this website is for general guidance. It is not a binding offer. We may
            update service descriptions and contact details without prior notice.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Limitation</h2>
          <p className="mt-3">
            To the extent permitted by law, we are not liable for supplier delays, cancellations,
            force majeure events, or losses arising from incorrect information provided by you. Our
            liability for any claim related to agency services is limited to the service fees we
            charged for the affected booking, except where mandatory law provides otherwise.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Governing law</h2>
          <p className="mt-3">
            These terms are governed by the laws of India. Disputes are subject to the courts of
            Kolkata, West Bengal, unless consumer protection law requires another venue.
          </p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Contact</h2>
          <p className="mt-3">
            {company.legalName}
            <br />
            {company.addressSingle}
            <br />
            <a href={company.emailHref} className="font-medium text-sea-deep hover:underline">
              {company.email}
            </a>{" "}
            ·{" "}
            <a href={company.phoneHref} className="font-medium text-sea-deep hover:underline">
              {company.phone}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
