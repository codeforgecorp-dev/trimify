import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  RefreshCw,
  ShieldCheck,
  User,
  Zap,
} from "lucide-react";
import FeedbackSection from "@/app/components/FeedbackSection";
import { createArticleSchema, createBreadcrumbSchema } from "@/app/lib/schema";
import {
  BLOG_AUTHOR,
  getAdjacentPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/app/blog/_data/posts";

export function ArticleCallout({ title, children, tone = "yellow" }) {
  const tones = {
    yellow: "bg-[#FEF3C7] border-black shadow-[4px_4px_0px_#000]",
    cream: "bg-[#FFFDF0] border-black shadow-[4px_4px_0px_#F97316]",
    alert: "bg-[#FEF2F2] border-black shadow-[4px_4px_0px_#EF4444]",
    dark: "bg-[#0A0A0A] text-[#FFFDF0] border-black shadow-[4px_4px_0px_#FACC15]",
  };
  const titleTone = tone === "dark" ? "text-[#FACC15]" : "text-black";
  const bodyTone = tone === "dark" ? "text-[#FFFDF0]/90" : "text-black/85";

  return (
    <aside className={`my-6 p-5 border-3 ${tones[tone] || tones.yellow}`}>
      {title && (
        <p className={`font-bungee text-sm sm:text-base uppercase mb-2 tracking-wide ${titleTone}`}>
          {title}
        </p>
      )}
      <div className={`font-space text-sm sm:text-base font-bold leading-relaxed space-y-2 ${bodyTone}`}>
        {children}
      </div>
    </aside>
  );
}

export function ArticleTable({ headers, rows, caption }) {
  return (
    <div className="my-6 overflow-x-auto border-3 border-black shadow-[4px_4px_0px_#000] bg-white">
      <table className="w-full text-left border-collapse font-space text-xs sm:text-sm min-w-[540px]">
        {caption && (
          <caption className="sr-only">{caption}</caption>
        )}
        <thead>
          <tr className="bg-black text-[#FACC15] font-bungee uppercase">
            {headers.map((header) => (
              <th key={header} scope="col" className="p-3.5 border-b-3 border-black">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={rowIdx % 2 === 0 ? "bg-[#FFFDF0]" : "bg-white"}
            >
              {row.map((cell, cellIdx) => (
                <td
                  key={cellIdx}
                  className={`p-3.5 border-b-2 border-black/15 align-top leading-relaxed ${
                    cellIdx === 0 ? "font-black text-black" : "font-bold text-black/80"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ArticleSection({ id, heading, children }) {
  return (
    <section id={id} className="scroll-mt-32 space-y-4 pt-4">
      <h2 className="font-bungee text-xl sm:text-2xl md:text-3xl text-black leading-snug border-b-3 border-black pb-2">
        {heading}
      </h2>
      {children}
    </section>
  );
}

export function ArticleSubheading({ children }) {
  return (
    <h3 className="font-bungee text-base sm:text-lg md:text-xl text-black pt-2">
      {children}
    </h3>
  );
}

export function ArticleParagraph({ children }) {
  return (
    <p className="font-space text-base sm:text-[17px] font-medium text-black/85 leading-[1.8]">
      {children}
    </p>
  );
}

export function ArticleList({ items, ordered = false }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag
      className={`space-y-2.5 pl-6 font-space text-base font-medium text-black/85 leading-relaxed ${
        ordered ? "list-decimal" : "list-disc"
      }`}
    >
      {items.map((item, idx) => (
        <li key={idx} className="pl-1">
          {item}
        </li>
      ))}
    </Tag>
  );
}

export function InlineLink({ href, children, external = false }) {
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="font-bold text-[#DC2626] underline decoration-2 underline-offset-2 hover:text-black hover:bg-[#FACC15] transition-colors"
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={href}
      className="font-bold text-[#DC2626] underline decoration-2 underline-offset-2 hover:text-black hover:bg-[#FACC15] transition-colors"
    >
      {children}
    </Link>
  );
}

export function BlogArticleShell({
  slug,
  standfirst,
  keyTakeaways = [],
  toc = [],
  faqs = [],
  ctaTitle = "PUT THIS GUIDE INTO ACTION WITH TRIMIFY",
  ctaDescription = "Shorten unlimited URLs for free, claim custom aliases, build UTM links, generate print-ready QR codes, and monitor real-time geo and device analytics from one fast dashboard.",
  children,
}) {
  const post = getPostBySlug(slug);
  if (!post) {
    throw new Error(`Blog post metadata not found for slug: ${slug}`);
  }

  const related = getRelatedPosts(slug, 4);
  const { prev, next } = getAdjacentPosts(slug);
  const fullUrl = `https://trimy.me${post.href}`;

  const articleSchema = createArticleSchema({
    headline: post.title,
    description: post.snippet,
    url: fullUrl,
    image: post.image,
    datePublished: post.publishedAt,
    dateModified: post.modifiedAt,
    authorName: post.author,
  });

  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Blog", url: "https://trimy.me/blog" },
    { name: post.cardTitle, url: fullUrl },
  ]);

  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.a,
            },
          })),
        }
      : null;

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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <main className="min-h-screen w-full bg-halftone-warm py-8 sm:py-12 px-4 sm:px-6 text-black">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb Bar */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center justify-between gap-3 font-space text-xs sm:text-sm font-bold"
          >
            <ol className="flex flex-wrap items-center gap-2 bg-white border-2 border-black px-3 py-1.5 shadow-[3px_3px_0px_#000]">
              <li>
                <Link href="/" className="hover:text-[#EF4444] underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-black/40">/</li>
              <li>
                <Link href="/blog" className="hover:text-[#EF4444] underline">
                  Blog
                </Link>
              </li>
              <li aria-hidden="true" className="text-black/40">/</li>
              <li aria-current="page" className="text-black/75 truncate max-w-[220px] sm:max-w-sm">
                {post.cardTitle}
              </li>
            </ol>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 bg-[#FACC15] border-2 border-black px-3 py-1.5 font-bungee text-xs uppercase shadow-[3px_3px_0px_#000] hover:-translate-y-0.5 transition-transform"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>ALL GUIDES</span>
            </Link>
          </nav>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Article Content */}
            <article className="lg:col-span-8 bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 sm:p-10 space-y-6">
              {/* Top Meta Badges */}
              <header className="space-y-4 border-b-4 border-black pb-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bungee uppercase border-2 border-black shadow-[2px_2px_0px_#000] ${post.tagColor}`}
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{post.category}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black bg-[#FFFDF0] border-2 border-black shadow-[2px_2px_0px_#000]">
                    <Clock className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                    <span>{post.readingTime}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-black bg-black text-[#FACC15] border-2 border-black">
                    GUIDE #{post.num}
                  </span>
                </div>

                <h1 className="font-bungee text-2xl sm:text-4xl md:text-[42px] text-black leading-[1.15] tracking-tight drop-shadow-[2px_2px_0px_#FACC15]">
                  {post.title}
                </h1>

                {standfirst && (
                  <p className="font-space text-base sm:text-lg font-bold text-black/80 leading-relaxed">
                    {standfirst}
                  </p>
                )}

                {/* Author & Dates Strip */}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-sm font-space font-bold text-black/70">
                  <span className="inline-flex items-center gap-1.5 text-black">
                    <User className="w-4 h-4 text-[#F97316]" aria-hidden="true" />
                    <span>
                      By{" "}
                      <Link href="/about" className="underline hover:text-[#EF4444] font-black">
                        {post.author}
                      </Link>
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#EF4444]" aria-hidden="true" />
                    <time dateTime={post.publishedAt}>Published {post.publishedLabel}</time>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <RefreshCw className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                    <time dateTime={post.modifiedAt}>Updated {post.updatedLabel}</time>
                  </span>
                </div>
              </header>

              {/* Cover Image */}
              <figure className="border-3 border-black shadow-[5px_5px_0px_#000] bg-[#FFFDF0] overflow-hidden">
                <Image
                  src={post.image}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  priority
                  alt={post.imageAlt}
                  className="w-full h-auto max-h-[420px] object-contain mx-auto bg-white"
                />
                <figcaption className="px-4 py-2 bg-[#FFFBEB] border-t-2 border-black font-space text-xs font-bold text-black/70 text-center">
                  {post.imageAlt} — Trimify Link Management Editorial Team
                </figcaption>
              </figure>

              {/* Key Takeaways Box */}
              {keyTakeaways.length > 0 && (
                <section
                  aria-label="Key Takeaways"
                  className="bg-[#FEF3C7] border-3 border-black shadow-[5px_5px_0px_#000] p-5 space-y-3"
                >
                  <h2 className="font-bungee text-base sm:text-lg text-black flex items-center gap-2">
                    <Zap className="w-5 h-5 fill-[#EF4444] text-[#EF4444]" aria-hidden="true" />
                    <span>KEY TAKEAWAYS</span>
                  </h2>
                  <ul className="space-y-2 font-space text-sm sm:text-base font-bold text-black/85 leading-relaxed">
                    {keyTakeaways.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2
                          className="w-4 h-4 text-[#16A34A] shrink-0 mt-1 stroke-[2.75]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Table of Contents (Mobile + Desktop) */}
              {toc.length > 0 && (
                <nav
                  aria-label="Table of contents"
                  className="bg-[#FFFDF0] border-3 border-black p-5 space-y-2.5"
                >
                  <p className="font-bungee text-sm uppercase text-black tracking-wider">
                    IN THIS GUIDE
                  </p>
                  <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 font-space text-sm font-bold text-black/80 list-decimal pl-5">
                    {toc.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="hover:text-[#EF4444] underline decoration-black/30 hover:decoration-[#EF4444]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Body */}
              <div className="space-y-6">{children}</div>

              {/* FAQ Section */}
              {faqs.length > 0 && (
                <section id="faq" className="scroll-mt-32 pt-6 border-t-4 border-black space-y-4">
                  <h2 className="font-bungee text-2xl sm:text-3xl text-black">
                    FREQUENTLY ASKED QUESTIONS
                  </h2>
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000] space-y-1.5"
                      >
                        <h3 className="font-bungee text-sm sm:text-base text-black">
                          {faq.q}
                        </h3>
                        <p className="font-space text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                          {faq.a}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Trimify Action CTA */}
              <section className="mt-8 p-6 sm:p-8 bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EF4444] border-4 border-black shadow-[6px_6px_0px_#000] text-center space-y-4">
                <h2 className="font-bungee text-xl sm:text-3xl text-black drop-shadow-[2px_2px_0px_#fff]">
                  {ctaTitle}
                </h2>
                <p className="font-space text-sm sm:text-base font-bold text-black/90 max-w-xl mx-auto leading-relaxed">
                  {ctaDescription}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-1">
                  <Link
                    href="/sign-up-to-trimify"
                    className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-6 py-3 font-bungee text-xs sm:text-sm tracking-wider inline-flex items-center gap-2"
                  >
                    <span>GET STARTED FREE</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  {post.ctaTool && (
                    <Link
                      href={post.ctaTool.href}
                      className="brutal-btn bg-white text-black hover:bg-[#FEF3C7] px-6 py-3 font-bungee text-xs sm:text-sm tracking-wider"
                    >
                      {post.ctaTool.label}
                    </Link>
                  )}
                </div>
              </section>

              {/* Author & Editorial Transparency Card */}
              <section
                aria-label="About the author"
                className="p-5 bg-[#FFFBEB] border-3 border-black shadow-[4px_4px_0px_#000] flex flex-col sm:flex-row gap-4 items-start"
              >
                <div className="w-12 h-12 shrink-0 bg-[#FACC15] border-3 border-black shadow-[2px_2px_0px_#000] flex items-center justify-center font-bungee text-xl text-black">
                  Z
                </div>
                <div className="space-y-1.5">
                  <p className="font-bungee text-sm sm:text-base text-black">
                    WRITTEN &amp; MAINTAINED BY {BLOG_AUTHOR.name.toUpperCase()}
                  </p>
                  <p className="font-space text-xs font-black uppercase text-[#DC2626] tracking-wide">
                    {BLOG_AUTHOR.role} · {BLOG_AUTHOR.location}
                  </p>
                  <p className="font-space text-xs sm:text-sm font-medium text-black/80 leading-relaxed">
                    {BLOG_AUTHOR.bio} Guides are reviewed and updated whenever Trimify ships new features or platform standards change. Spot a correction or want a topic covered?{" "}
                    <Link href={BLOG_AUTHOR.contactUrl} className="underline font-bold hover:text-[#EF4444]">
                      Contact our team
                    </Link>
                    .
                  </p>
                </div>
              </section>

              {/* Prev / Next Navigation */}
              <nav
                aria-label="Article pagination"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t-3 border-black"
              >
                {prev ? (
                  <Link
                    href={prev.href}
                    className="group p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000] hover:bg-[#FEF3C7] transition-colors flex flex-col gap-1"
                  >
                    <span className="font-bungee text-[11px] text-black/60 flex items-center gap-1">
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>PREVIOUS GUIDE</span>
                    </span>
                    <span className="font-bungee text-sm text-black group-hover:text-[#EF4444] leading-snug">
                      {prev.cardTitle}
                    </span>
                  </Link>
                ) : (
                  <div className="hidden sm:block" />
                )}
                {next && (
                  <Link
                    href={next.href}
                    className="group p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000] hover:bg-[#FEF3C7] transition-colors flex flex-col gap-1 sm:text-right sm:items-end"
                  >
                    <span className="font-bungee text-[11px] text-black/60 flex items-center gap-1">
                      <span>NEXT GUIDE</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span className="font-bungee text-sm text-black group-hover:text-[#EF4444] leading-snug">
                      {next.cardTitle}
                    </span>
                  </Link>
                )}
              </nav>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              {/* Quick Trimify Product Card */}
              <div className="bg-[#0A0A0A] text-white border-4 border-black shadow-[6px_6px_0px_#FACC15] p-5 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FACC15] text-black font-bungee text-[11px] uppercase border-2 border-black rotate-[-1deg]">
                  <Zap className="w-3.5 h-3.5 fill-black" aria-hidden="true" />
                  <span>TRY TRIMIFY FREE</span>
                </div>
                <h2 className="font-bungee text-xl text-[#FACC15] leading-tight">
                  SHORTEN, BRAND &amp; TRACK EVERY LINK
                </h2>
                <p className="font-space text-xs sm:text-sm font-medium text-white/85 leading-relaxed">
                  Skip monthly link caps. Trimify includes unlimited short URLs, custom slugs, QR codes, UTM parameters, password protection, and real-time geo analytics.
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <Link
                    href="/"
                    className="brutal-btn brutal-btn-yellow w-full py-2.5 font-bungee text-xs tracking-wider"
                  >
                    SHORTEN A URL NOW
                  </Link>
                  <Link
                    href="/qr-code-generator"
                    className="w-full py-2 px-3 border-2 border-[#333] hover:border-[#FACC15] font-space text-xs font-bold text-white hover:text-[#FACC15] flex items-center justify-between transition-colors"
                  >
                    <span>QR Code Generator</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/utm-builder"
                    className="w-full py-2 px-3 border-2 border-[#333] hover:border-[#FACC15] font-space text-xs font-bold text-white hover:text-[#FACC15] flex items-center justify-between transition-colors"
                  >
                    <span>UTM Campaign Builder</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/password-protected-links"
                    className="w-full py-2 px-3 border-2 border-[#333] hover:border-[#FACC15] font-space text-xs font-bold text-white hover:text-[#FACC15] flex items-center justify-between transition-colors"
                  >
                    <span>Password-Protected Links</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/count-clicks"
                    className="w-full py-2 px-3 border-2 border-[#333] hover:border-[#FACC15] font-space text-xs font-bold text-white hover:text-[#FACC15] flex items-center justify-between transition-colors"
                  >
                    <span>Real-Time Click Counter</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Related Articles */}
              <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-5 space-y-4">
                <h2 className="font-bungee text-lg text-black border-b-3 border-black pb-2">
                  RELATED GUIDES
                </h2>
                <div className="space-y-3">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={item.href}
                      className="group flex gap-3 p-2.5 bg-[#FFFDF0] border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-[#FEF3C7] transition-colors"
                    >
                      <div className="relative w-16 h-16 shrink-0 border-2 border-black bg-white overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.cardTitle}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex flex-col justify-center gap-0.5">
                        <span className="font-space text-[10px] font-black uppercase text-[#DC2626]">
                          {item.category} · {item.readingTime}
                        </span>
                        <span className="font-bungee text-xs text-black group-hover:text-[#EF4444] leading-snug line-clamp-2">
                          {item.cardTitle}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Editorial Standards Note */}
              <div className="bg-[#FFFBEB] border-3 border-black shadow-[4px_4px_0px_#000] p-4 space-y-2">
                <p className="font-bungee text-xs uppercase text-black flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                  <span>EDITORIAL STANDARDS</span>
                </p>
                <p className="font-space text-xs font-medium text-black/80 leading-relaxed">
                  Every guide on Trimify is written in-house for practical accuracy and zero spam. Because Trimify is our own product, we disclose that transparently and compare alternatives honestly based on workflow fit.
                </p>
              </div>
            </aside>
          </div>

          {/* Community Feedback */}
          <div className="mt-10">
            <FeedbackSection pageNo={post.feedbackPageNo} />
          </div>
        </div>
      </main>
    </>
  );
}
