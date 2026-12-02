import type { Metadata } from "next";
import "./globals.css";
import { cormorant, inter, cinzel } from "@/lib/fonts";
import { site } from "@/lib/site";
import { siteUrl } from "@/lib/url";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: `${site.siteName} — ${site.title}`,
    template: `%s | ${site.siteName}`,
  },
  description: site.description,
  keywords: [
    "Manohar Lal Tandon",
    "M. L. Tandon",
    "ML Tandon",
    "Tandon Group",
    "SEEPZ Mumbai",
    "Indian electronics manufacturing",
    "Tandon Magnetics",
    "Tancom Electronics",
    "Advance Technology Devices",
    "Celetronix",
    "Ultra Tek Devices",
    "Infinx Healthcare",
    "ELCINA Electronics Man of the Year",
  ],
  authors: [{ name: site.founderName }],
  creator: site.founderName,
  publisher: "Tandon Group",
  metadataBase: new URL(siteUrl()),
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: site.siteName,
    title: `${site.siteName} — ${site.title}`,
    description: site.description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.siteName} — ${site.title}`,
    description: site.description,
  },
};

import MotionProvider from "@/components/ui/MotionProvider";
import ScrollArrow from "@/components/ui/ScrollArrow";
import { ContactModalProvider } from "@/components/contact/ContactModalContext";
import ContactModal from "@/components/contact/ContactModal";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const baseUrl = siteUrl().replace(/\/$/, "");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${baseUrl}/#person`,
        name: site.founderName,
        alternateName: ["M. L. Tandon", "ML Tandon"],
        jobTitle: site.title,
        description: site.description,
        url: baseUrl,
        image: `${baseUrl}/images/ml-tandon-portrait.jpg`,
        alumniOf: [
          { "@type": "CollegeOrUniversity", name: "Purdue University" },
          { "@type": "CollegeOrUniversity", name: "Santa Clara University" },
        ],
        worksFor: { "@id": `${baseUrl}/#organization` },
        award: [
          "ELCINA Electronics Man of the Year (1997-98)",
          "Prime Minister's Award of Excellence",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: "Tandon Group",
        url: baseUrl,
        logo: `${baseUrl}/images/mlt-logo.png`,
        founder: { "@id": `${baseUrl}/#person` },
        location: [
          {
            "@type": "Place",
            name: "SEEPZ-SEZ, Andheri East, Mumbai, India",
          },
          {
            "@type": "Place",
            name: "Silicon Valley, California, USA",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: `${site.founderName} — ${site.title}`,
        description: site.description,
        publisher: { "@id": `${baseUrl}/#person` },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${cinzel.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>
          <ContactModalProvider>
            {/* Skip-to-content for keyboard users */}
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>

            <Navbar />

            <main id="main-content" tabIndex={-1}>
              {children}
            </main>

            <Footer />

            <ScrollArrow />
            <ContactModal />
          </ContactModalProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
