import React from "react";
import { createArticleSchema, createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Use Cases of URL Shorteners in Marketing | Trimify Blog";
const DESCRIPTION =
  "Discover practical use cases of URL shorteners across social media, SMS campaigns, print QR codes, email newsletters, and affiliate link analytics.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/blog/05",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/blog/05",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Use Cases of URL Shorteners in Marketing",
      },
    ],
    locale: "en-US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

const page = () => {
  const articleSchema = createArticleSchema({
    headline: "Use Cases of URL Shorteners in Marketing",
    description: DESCRIPTION,
    url: "https://trimy.me/blog/05",
    image: "/og-image.png",
  });
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Blog", url: "https://trimy.me/blog" },
    { name: "Use Cases of URL Shorteners", url: "https://trimy.me/blog/05" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="min-h-[80.8vh] w-full flex justify-center">
        <h1 className="bg-gray-100 text-2xl bree-bold max-h-fit mt-60 p-4 rounded-lg">
          Use Cases of URL Shorteners — Publishing Soon...
        </h1>
      </div>
    </>
  );
};

export default page;
