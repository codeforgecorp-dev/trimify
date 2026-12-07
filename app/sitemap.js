export default function sitemap() {
  const baseUrl = "https://trimy.me";
  const now = new Date();

  const routes = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/qr-code-generator", changeFrequency: "weekly", priority: 0.9 },
    { path: "/utm-builder", changeFrequency: "weekly", priority: 0.9 },
    { path: "/password-protected-links", changeFrequency: "weekly", priority: 0.9 },
    { path: "/bitly-alternative", changeFrequency: "weekly", priority: 0.9 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
    { path: "/blog/01", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/02", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/03", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/04", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog/05", changeFrequency: "monthly", priority: 0.6 },
    { path: "/blog/capcut-premium-for-free_06", changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms-and-services", changeFrequency: "yearly", priority: 0.4 },
    { path: "/refund-policy", changeFrequency: "yearly", priority: 0.4 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
