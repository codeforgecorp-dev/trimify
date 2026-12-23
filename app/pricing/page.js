import Pricing from "../components/Pricing";
import { createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Pricing Plans – Free & Lifetime Pro | Trimify";
const DESCRIPTION =
  "Compare Trimify URL shortener pricing plans. Start free with unlimited links, QR codes, and click tracking, or unlock Lifetime Pro for UTM and analytics.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/pricing",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/pricing",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Pricing Plans",
      },
    ],
    locale: "en-US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export default function PricingPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Pricing", url: "https://trimy.me/pricing" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Pricing />
    </>
  );
}
