import Image from "next/image";
import Link from "next/link";
import { company } from "../lib/company";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[var(--line)] bg-[#0d1c2c] text-[#e8eef4]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/booktoroam-logo.png"
            alt="Book to Roam"
            width={520}
            height={97}
            className="mb-4 h-10 w-auto brightness-0 invert"
          />
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            {company.brandName} is a registered travel agency helping families and businesses plan
            flights, stays, and complete trips with calm, clear support.
          </p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Visit
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li>
              <Link href="/about" className="hover:text-white">
                About us
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-white">
                What we offer
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms of use
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">
            Business details
          </p>
          <ul className="space-y-2 text-sm text-white/75">
            <li>{company.legalName}</li>
            <li>Udyam: {company.udyamNumber}</li>
            <li>
              <a href={company.emailHref} className="hover:text-white">
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.phoneHref} className="hover:text-white">
                {company.phone}
              </a>
            </li>
            <li className="leading-relaxed">{company.addressSingle}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/45">
        © {new Date().getFullYear()} {company.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
