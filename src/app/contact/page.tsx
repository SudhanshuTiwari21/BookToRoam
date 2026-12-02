import type { Metadata } from "next";
import Link from "next/link";
import { company } from "../../lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Book to Roam in Kolkata — phone, email, WhatsApp, and office address on Jessore Road, Madhyamgram.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">Contact</p>
      <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-4xl tracking-tight text-ink">
        We are easy to reach.
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
        Prefer a quick message or a proper conversation? Use any of the channels below. We respond
        during working hours and keep follow-ups clear.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--line)] bg-white/80 p-6">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Talk to us</h2>
          <ul className="mt-5 space-y-4 text-[15px] text-ink-soft">
            <li>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">
                Phone / WhatsApp
              </span>
              <a href={company.phoneHref} className="mt-1 inline-block font-medium text-sea-deep hover:underline">
                {company.phone}
              </a>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">
                Email
              </span>
              <a href={company.emailHref} className="mt-1 inline-block font-medium text-sea-deep hover:underline">
                {company.email}
              </a>
            </li>
            <li>
              <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-ink/45">
                WhatsApp chat
              </span>
              <Link
                href={company.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block font-medium text-sea-deep hover:underline"
              >
                Open chat with Book to Roam
              </Link>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-sand/70 p-6">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">Office</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            {company.legalName}
            <br />
            {company.unitName} unit
            <br />
            {company.addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
          <p className="mt-5 text-sm text-ink-soft">
            Udyam registration: <span className="font-medium text-ink">{company.udyamNumber}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
