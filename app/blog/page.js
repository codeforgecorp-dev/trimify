import React from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck, ArrowRight, Wrench } from "lucide-react";
import { createBreadcrumbSchema } from "@/app/lib/schema";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/app/blog/_data/posts";
import BlogIndexClient from "@/app/blog/_components/BlogIndexClient";

const TITLE = "URL Shortener Guides, Link Marketing & Analytics Blog | Trimify";
const DESCRIPTION =
  "Read in-depth Trimify guides on URL shortening, branded aliases, UTM campaign tracking, QR code marketing, link security, and creator workflows.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/blog",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/blog",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Link Management & Marketing Knowledge Hub",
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

export const dynamic = "force-static";

const BlogPage = () => {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Blog", url: "https://trimy.me/blog" },
  ]);

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Trimify Knowledge Hub",
    description: DESCRIPTION,
    url: "https://trimy.me/blog",
    publisher: {
      "@type": "Organization",
      name: "Trimify",
      url: "https://trimy.me",
      logo: {
        "@type": "ImageObject",
        url: "https://trimy.me/logo.svg",
      },
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `https://trimy.me${post.href}`,
      datePublished: post.publishedAt,
      dateModified: post.modifiedAt,
      author: {
        "@type": "Person",
        name: post.author,
      },
      description: post.snippet,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <main className="min-h-[calc(100vh-142px)] w-full bg-halftone-warm py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Page Header */}
          <header className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FACC15] text-black font-bungee text-xs uppercase border-2 border-black shadow-[3px_3px_0px_#000] rotate-[-2deg]">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>TRIMIFY KNOWLEDGE HUB</span>
            </div>
            <h1 className="font-bungee text-3xl sm:text-5xl md:text-6xl text-black tracking-tight drop-shadow-[3px_3px_0px_#FACC15]">
              LINK MANAGEMENT GUIDES &amp; BLOG
            </h1>
            <p className="font-space text-sm sm:text-lg font-bold text-black/80 max-w-2xl mx-auto leading-relaxed">
              Practical, long-form tutorials, honest platform comparisons, UTM attribution playbooks, QR code print standards, and link security guides maintained by the Trimify team.
            </p>
          </header>

          {/* Interactive Featured + Filter + Article Grid */}
          <BlogIndexClient posts={BLOG_POSTS} categories={BLOG_CATEGORIES} />

          {/* Companion Tools Strip */}
          <section className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-6 sm:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-black pb-3">
              <h2 className="font-bungee text-xl sm:text-2xl text-black flex items-center gap-2">
                <Wrench className="w-5 h-5 text-[#EF4444]" aria-hidden="true" />
                <span>PUT THESE GUIDES TO WORK WITH TRIMIFY</span>
              </h2>
              <Link
                href="/sign-up-to-trimify"
                className="font-bungee text-xs uppercase text-[#DC2626] underline hover:text-black inline-flex items-center gap-1"
              >
                <span>Open Free Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  title: "Instant URL Shortener",
                  desc: "Shorten any long link in one click and check public click counts anytime.",
                  href: "/",
                },
                {
                  title: "QR Code Generator",
                  desc: "Create crisp, low-density QR codes paired with trackable short links.",
                  href: "/qr-code-generator",
                },
                {
                  title: "UTM Campaign Builder",
                  desc: "Append clean source, medium, and campaign tags for GA4 attribution.",
                  href: "/utm-builder",
                },
                {
                  title: "Password-Protected Links",
                  desc: "Gate private documents, client decks, and beta downloads behind a passcode.",
                  href: "/password-protected-links",
                },
              ].map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000] hover:bg-[#FEF3C7] transition-colors space-y-1.5"
                >
                  <h3 className="font-bungee text-sm text-black">{tool.title}</h3>
                  <p className="font-space text-xs font-medium text-black/75 leading-relaxed">
                    {tool.desc}
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Editorial Standards & Ownership Transparency */}
          <section className="bg-[#FFFBEB] border-4 border-black shadow-[6px_6px_0px_#000] p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="font-bungee text-sm sm:text-base text-black flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
                <span>ABOUT OUR EDITORIAL STANDARDS</span>
              </p>
              <p className="font-space text-xs sm:text-sm font-medium text-black/80 leading-relaxed">
                Every article in the Trimify Knowledge Hub is written, verified, and periodically updated by{" "}
                <Link href="/about" className="underline font-bold text-black hover:text-[#EF4444]">
                  Zain Ul Abdeen
                </Link>
                , founder and developer of Trimify. We publish guides strictly focused on safe, practical link management, marketing measurement, and web usability—never cracked downloads or spam. Where we compare Trimify with third-party platforms, we disclose our product ownership and outline when an enterprise tool may fit better.
              </p>
            </div>
            <Link
              href="/contact"
              className="brutal-btn brutal-btn-yellow px-5 py-2.5 font-bungee text-xs sm:text-sm shrink-0"
            >
              SUGGEST A TOPIC
            </Link>
          </section>
        </div>
      </main>
    </>
  );
};

export default BlogPage;
