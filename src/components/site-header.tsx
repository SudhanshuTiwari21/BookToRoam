import Image from "next/image";
import Link from "next/link";
import { company } from "../lib/company";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[rgba(251,250,247,0.88)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label={`${company.brandName} home`}>
          <Image
            src="/booktoroam-logo.svg"
            alt="Book to Roam"
            width={180}
            height={34}
            priority
            className="h-8 w-auto sm:h-9"
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-ink-soft md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-sea-deep">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href={company.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-sea px-4 py-2 text-sm font-semibold text-white transition hover:bg-sea-deep"
        >
          Chat with us
        </Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto border-t border-[var(--line)] px-4 py-2 text-sm text-ink-soft md:hidden">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="whitespace-nowrap">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
