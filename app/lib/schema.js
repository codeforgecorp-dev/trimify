export function createBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function createArticleSchema({
  headline,
  description,
  url,
  image,
  datePublished = "2025-06-01",
  dateModified = "2026-01-15",
  authorName = "Zain Ul Abdeen",
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    image: image.startsWith("http") ? image : `https://trimy.me${image}`,
    datePublished,
    dateModified,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Trimify",
      url: "https://trimy.me",
      logo: {
        "@type": "ImageObject",
        url: "https://trimy.me/logo.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}
