import HeroSection from "./components/HeroSection";
import { HOME_FAQS } from "./lib/faqData";

const HOME_TITLE = "Free URL Shortener with Custom Links & Analytics | Trimify";
const HOME_DESCRIPTION =
  "Shorten URLs free with Trimify. Create custom aliases, track real-time clicks, build UTM campaigns, add password protection, and generate QR codes fast.";
export const metadata = {
  title: "Free URL Shortener with Custom aliases, UTM Building & Analytics | Trimify",
  description:
    "Trimify is a powerful free URL shortener that lets you create custom short links,add password protection to Links,build UTM,track clicks with real‑time analytics, generate QR codes, and manage links easily. Trusted by marketers and businesses for branding and performance.",
  keywords: [
    "free url shortener",
    "trim url",
    "qr code generator",
    "short link generator",
    "free url shortener trimrly",
    "password protected links",
    "free link shortener with custom name",
    "trackable short links",
    "trimify ",
    "bitly alternative",
    "brandable short links",
    "barcode generator",
    "trimrly",
    "link management tool",
  ],
  icons: {
    icon: "/favicon.png",
  },
  metadataBase: new URL("https://trimy.me"),
  alternates: {
    canonical: "https://trimy.me",
    languages: {
      "en": "https://trimy.me/",
      "en-US": "https://trimy.me/",
      "en-GB": "https://trimy.me/",
      "x-default": "https://trimy.me/",
    },
  },
  openGraph: {
    title: "Free URL Shortener with Custom aliases, UTM Building & Analytics | Trimify",
    description:
      "Trimify is a powerful free URL shortener that lets you create custom short links,add password protection to Links,build UTM,track clicks with real‑time analytics, generate QR codes, and manage links easily. Trusted by marketers and businesses for branding and performance.",
    url: "https://trimy.me",
    siteName: "Trimify - Free URL Shortener",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Trimify - Link Shortener with Analytics",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free URL Shortener with Custom aliases, UTM Building & Analytics | Trimify",
    description:
      "Trimify makes shortening, tracking, and managing custom short URLs easy and free. Includes analytics, QR codes, and real‑time click data.",
    images: ["/og-image.png"],
  },
};

export const dynamic = "force-static";



export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://trimy.me/#website",
        url: "https://trimy.me",
        name: "Trimify",
        description: HOME_DESCRIPTION,
        inLanguage: "en-US",
        publisher: {
          "@id": "https://trimy.me/#organization",
        },
      },
      {
        "@type": "Organization",
        "@id": "https://trimy.me/#organization",
        name: "Trimify",
        url: "https://trimy.me",
        logo: {
          "@type": "ImageObject",
          url: "https://trimy.me/logo.svg",
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "trimify4u@gmail.com",
          contactType: "customer support",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://trimy.me/#software",
        name: "Trimify",
        url: "https://trimy.me",
        operatingSystem: "Web",
        applicationCategory: "UtilitiesApplication",
        description: HOME_DESCRIPTION,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://trimy.me/#faq",
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroSection />
    </>
  );
}
