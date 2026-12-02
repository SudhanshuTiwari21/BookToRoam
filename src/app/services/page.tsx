import type { Metadata } from "next";
import Link from "next/link";
import { company } from "../../lib/company";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Flight bookings, hotel stays, and holiday packages from Book to Roam — a travel agency based in Kolkata.",
};

const services = [
  {
    title: "Flight bookings",
    body: "Domestic and international tickets with attention to timings, layovers, baggage, and fare rules that actually matter for your trip.",
  },
  {
    title: "Hotels & stays",
    body: "Comfortable stays across budgets — from practical city hotels to quieter resorts — matched to your dates and preferences.",
  },
  {
    title: "Holiday packages",
    body: "Curated packages and custom itineraries for families, couples, and groups. We coordinate the moving pieces so your days feel smoother.",
  },
  {
    title: "Business & group travel",
    body: "For offices and family groups that need reliable coordination, clear invoices, and someone reachable when plans change.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">Services</p>
      <h1 className="mt-3 max-w-2xl font-[family-name:var(--font-fraunces)] text-4xl tracking-tight text-ink">
        What we help you book
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-soft">
        As a registered travel agency, our day-to-day work is reservation and tour support — flights,
        lodging, and complete trip planning under one conversation.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-2xl border border-[var(--line)] bg-white/70 p-6 shadow-[0_10px_40px_rgba(16,35,58,0.04)]"
          >
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-ink">{service.title}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{service.body}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-ink px-6 py-8 text-white sm:px-8">
        <h2 className="font-[family-name:var(--font-fraunces)] text-2xl">Ready when you are</h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">
          Share your dates and destination. We will come back with options that feel realistic —
          and stay available if anything needs changing.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={company.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink"
          >
            Message on WhatsApp
          </Link>
          <Link
            href={company.emailHref}
            className="rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white"
          >
            Email {company.email}
          </Link>
        </div>
      </div>
    </div>
  );
}
