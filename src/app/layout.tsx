import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { company } from "../lib/company";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${company.brandName} | Travel Agency in Kolkata`,
    template: `%s | ${company.brandName}`,
  },
  description:
    "Book to Roam is a registered travel agency in Kolkata offering flight bookings, hotels, and tailored holiday packages with personal support.",
  metadataBase: new URL("https://booktoroam.com"),
  openGraph: {
    title: company.brandName,
    description:
      "Thoughtful travel planning for flights, hotels, and holidays — based in Kolkata, India.",
    type: "website",
    locale: "en_IN",
    siteName: company.brandName,
  },
  icons: {
    icon: "/booktoroam-logo.png",
  },
  other: {
    "facebook-domain-verification": "cxxl8onr1ihyjnfqcgjabt4cruy2lg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${sourceSans.variable} antialiased`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
