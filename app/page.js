import HeroSection from "./components/HeroSection";
import { HOME_FAQS } from "./lib/faqData";

const HOME_TITLE = "Free URL Shortener with Custom Links & Analytics | Trimify";
const HOME_DESCRIPTION =
  "Shorten URLs free with Trimify. Create custom aliases, track real-time clicks, build UTM campaigns, add password protection, and generate QR codes fast.";

export const metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  metadataBase: new URL("https://trimy.me"),
  alternates: {
    canonical: "https://trimy.me",
    languages: {
      en: "https://trimy.me",
      "en-US": "https://trimy.me",
      "en-GB": "https://trimy.me",
      "x-default": "https://trimy.me",
    },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: "https://trimy.me",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify - Free URL Shortener with Custom Links and Analytics",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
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
