import type { Metadata } from "next";
import { company } from "../../lib/company";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Book to Roam, a Udyam-registered travel agency in Kolkata offering flights, hotels, and holiday planning.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">About Book to Roam</p>
      <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl tracking-tight text-ink">
        We started with a simple idea: travel should feel less complicated.
      </h1>
      <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink-soft">
        <p>
          {company.brandName} began in Kolkata as a small travel practice focused on careful
          bookings and honest guidance. We help people move for holidays, family visits, and work —
          without drowning them in jargon or pressure.
        </p>
        <p>
          Under the legal name <strong className="text-ink">{company.legalName}</strong>, we are
          registered as a micro enterprise with Udyam number{" "}
          <strong className="text-ink">{company.udyamNumber}</strong>. Our work sits in travel
          agency and reservation services, covering flights, hotels, and tour arrangements.
        </p>
        <p>
          Incorporation was completed on {company.incorporationDate}. Our Udyam registration date is{" "}
          {company.udyamRegistrationDate}. We operate from our Jessore Road unit in Madhyamgram,
          where travellers can reach us by phone, email, or WhatsApp.
        </p>
        <p>
          Whether you are booking a single ticket or a full package, we prefer conversations over
          catalogues. Tell us where you want to go, and we will help you get there with clarity.
        </p>
      </div>

      <dl className="mt-12 grid gap-5 border-t border-[var(--line)] pt-8 text-sm sm:grid-cols-2">
        {[
          ["Legal name", company.legalName],
          ["Enterprise type", company.enterpriseType],
          ["Udyam number", company.udyamNumber],
          ["Major activity", company.majorActivity],
          ["NIC classification", company.nicCode],
          ["Office", company.addressSingle],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">{label}</dt>
            <dd className="mt-1.5 text-ink-soft">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
