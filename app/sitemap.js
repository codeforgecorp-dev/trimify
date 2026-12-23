import { BLOG_POSTS } from "./blog/_data/posts";

export default function sitemap() {
  const baseUrl = "https://trimy.me";
  const now = new Date();

  const staticRoutes = [
    { path: "", changeFrequency: "daily", priority: 1.0 },
    { path: "/qr-code-generator", changeFrequency: "weekly", priority: 0.9 },
    { path: "/utm-builder", changeFrequency: "weekly", priority: 0.9 },
    { path: "/password-protected-links", changeFrequency: "weekly", priority: 0.9 },
    { path: "/bitly-alternative", changeFrequency: "weekly", priority: 0.9 },
    { path: "/count-clicks", changeFrequency: "weekly", priority: 0.8 },
    { path: "/pricing", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
    { path: "/terms-and-services", changeFrequency: "yearly", priority: 0.4 },
    { path: "/refund-policy", changeFrequency: "yearly", priority: 0.4 },
  ];

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}${post.href}`,
    lastModified: new Date(post.modifiedAt),
    changeFrequency: "monthly",
    priority: post.featured ? 0.85 : 0.75,
  }));

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...blogRoutes,
  ];
}
