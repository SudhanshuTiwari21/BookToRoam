import Image from "next/image";
import Link from "next/link";
import { company } from "../lib/company";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(120deg, rgba(15,110,124,0.18), transparent 42%), linear-gradient(180deg, rgba(16,35,58,0.04), transparent 55%), url('https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=2000&q=80') center/cover",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[rgba(251,250,247,0.55)] via-[rgba(251,250,247,0.72)] to-[rgba(243,239,231,0.95)]" />

        <div className="mx-auto flex min-h-[78vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-20 sm:px-6 sm:pb-20">
          <Image
            src="/booktoroam-logo.svg"
            alt="Book to Roam"
            width={280}
            height={52}
            priority
            className="mb-8 h-12 w-auto sm:h-14"
          />
          <h1 className="max-w-3xl font-[family-name:var(--font-fraunces)] text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
            Travel that feels personal, planned with patience.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
            From quiet weekend getaways to long-haul family trips, we help you book flights, stays,
            and full itineraries — without the rush or the guesswork.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={company.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-sea px-6 py-3 text-sm font-semibold text-white transition hover:bg-sea-deep"
            >
              Plan a trip on WhatsApp
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-ink/15 bg-white/70 px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
            >
              See what we offer
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sea">Why travellers choose us</p>
        <h2 className="mt-3 max-w-2xl font-[family-name:var(--font-fraunces)] text-3xl tracking-tight text-ink sm:text-4xl">
          A small team that treats every booking like it matters.
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Clear advice",
              body: "We explain options in plain language — fares, timings, hotels, and what fits your budget — so you can decide with confidence.",
            },
            {
              title: "End-to-end help",
              body: "Flights, hotels, and holiday packages under one roof. You talk to people who stay with your trip from enquiry to return.",
            },
            {
              title: "Registered & reachable",
              body: `We are a Udyam-registered micro enterprise in Kolkata (${company.udyamNumber}), with a real address, phone, and email you can always reach.`,
            },
          ].map((item) => (
            <div key={item.title} className="border-t border-[var(--line)] pt-5">
              <h3 className="font-[family-name:var(--font-fraunces)] text-xl text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--line)] bg-white/50">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-coral">Based in Kolkata</p>
            <h2 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl tracking-tight text-ink">
              Local roots. Wider horizons.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Our office sits on Jessore Road in Madhyamgram. Many of our travellers begin with a
              simple message — a date, a destination, a budget — and we shape the rest together.
            </p>
            <Link href="/contact" className="mt-6 inline-block text-sm font-semibold text-sea-deep underline-offset-4 hover:underline">
              Visit or write to us
            </Link>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-sand/80 p-6 text-sm leading-relaxed text-ink-soft">
            <p className="font-semibold text-ink">{company.legalName}</p>
            <p className="mt-2">{company.addressSingle}</p>
            <p className="mt-4">
              <a href={company.phoneHref} className="font-medium text-sea-deep hover:underline">
                {company.phone}
              </a>
            </p>
            <p>
              <a href={company.emailHref} className="font-medium text-sea-deep hover:underline">
                {company.email}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
