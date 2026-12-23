import React from "react";
import Link from "next/link";
import { Sparkles, Target, BarChart3, Layers, ArrowRight, CheckCircle2 } from "lucide-react";
import { createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Free UTM Builder & Campaign Link Shortener | Trimify";
const DESCRIPTION =
  "Build clean UTM tracking URLs and shorten them in one step with Trimify. Tag utm_source, utm_medium, and utm_campaign for accurate Google Analytics attribution.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/utm-builder",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/utm-builder",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Free UTM Builder and Link Shortener",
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

export default function UTMBuilderPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "UTM Builder", url: "https://trimy.me/utm-builder" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="min-h-screen w-full bg-halftone-warm py-12 px-4 sm:px-6 text-black">
        <article className="max-w-4xl mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 sm:p-10 md:p-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b-3 border-black">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#FACC15] text-black font-bungee text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-1deg]">
              <Target className="w-4 h-4" aria-hidden="true" />
              <span>CAMPAIGN ATTRIBUTION TOOL</span>
            </span>
            <Link
              href="/"
              className="text-xs font-black uppercase text-[#EF4444] underline hover:text-black"
            >
              Back to Free URL Shortener
            </Link>
          </div>

          <header className="space-y-4">
            <h1 className="font-bungee text-3xl sm:text-5xl text-black tracking-tight leading-tight drop-shadow-[2px_2px_0px_#FACC15]">
              FREE UTM BUILDER &amp; CAMPAIGN LINK SHORTENER
            </h1>
            <p className="font-space text-base sm:text-lg font-bold text-black/80 leading-relaxed">
              Stop pasting ugly, parameter-stuffed links into social posts, newsletters, and paid ads. With{" "}
              <Link href="/" className="underline decoration-[#FACC15] decoration-4 font-black text-black">
                Trimify
              </Link>
              , you can append clean UTM parameters to any destination URL and wrap it inside a crisp, branded short link in one seamless workflow—giving you pinpoint attribution in Google Analytics 4 alongside Trimify&apos;s real-time click dashboard.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/sign-up-to-trimify"
                className="brutal-btn brutal-btn-red px-6 py-3 font-bungee text-sm tracking-wider inline-flex items-center gap-2"
              >
                <span>BUILD UTM LINKS FREE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="brutal-btn brutal-btn-yellow px-6 py-3 font-bungee text-sm tracking-wider"
              >
                TRY INSTANT SHORTENER
              </Link>
            </div>
          </header>

          <section className="space-y-4 pt-4 border-t-3 border-black">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              WHAT ARE UTM PARAMETERS AND WHY DO THEY MATTER?
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              UTM stands for Urchin Tracking Module—five standardized query parameters appended to the end of a URL so analytics platforms know exactly which channel, ad creative, newsletter issue, or influencer post generated each visit. Without UTM tags, traffic from email clients, messaging apps, QR codes, and mobile social browsers frequently gets misclassified as &quot;Direct&quot; traffic, hiding your true return on ad spend.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              The challenge with raw UTM links is visual clutter. A fully tagged URL can easily exceed 180 characters, look suspicious to cautious readers, wrap awkwardly in SMS messages, and get truncated inside social feeds. By shortening your UTM-tagged URL with Trimify, your audience sees a clean link like <strong className="text-black">trimy.me/launch-deal</strong> while your analytics stack still receives every single campaign parameter intact.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              THE FIVE STANDARD UTM TAGS EXPLAINED
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-bungee text-base text-black mb-1">utm_source (Required)</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Identifies the exact platform or publisher sending traffic, such as <code>newsletter</code>, <code>instagram</code>, <code>linkedin</code>, or <code>youtube</code>.
                </p>
              </div>
              <div className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-bungee text-base text-black mb-1">utm_medium (Required)</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Describes the marketing channel category, such as <code>email</code>, <code>cpc</code>, <code>social</code>, <code>affiliate</code>, or <code>qr_print</code>.
                </p>
              </div>
              <div className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-bungee text-base text-black mb-1">utm_campaign (Required)</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Groups all links belonging to a specific launch, promotion, or seasonal push, such as <code>black_friday_2026</code> or <code>spring_webinar</code>.
                </p>
              </div>
              <div className="p-4 bg-[#FFFDF0] border-3 border-black shadow-[3px_3px_0px_#000]">
                <h3 className="font-bungee text-base text-black mb-1">utm_content &amp; utm_term (Optional)</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Differentiate A/B test variations like <code>hero_cta</code> vs <code>footer_link</code>, or record paid search keywords in <code>utm_term</code>.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              UTM NAMING CONVENTIONS THAT KEEP ANALYTICS CLEAN
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Inconsistent capitalization and ad-hoc naming are the fastest ways to fragment your campaign reports. Because Google Analytics treats <code>Email</code>, <code>email</code>, and <code>e-mail</code> as three completely separate rows, adopting a strict team convention pays dividends every quarter:
            </p>
            <ul className="space-y-2.5 font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Always use lowercase:</strong> Stick strictly to lowercase letters across every tag so reports never split across duplicate casing.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Use hyphens or underscores instead of spaces:</strong> Spaces encode as <code>%20</code> and make URLs harder to parse in spreadsheets.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Never tag internal navigation links:</strong> UTM parameters are strictly for external inbound campaigns; using them on internal links overwrites original session attribution.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Shorten and pair with QR codes for offline campaigns:</strong> Tag print flyers with <code>utm_medium=qr</code> and generate a crisp code using our{" "}
                  <Link href="/qr-code-generator" className="underline text-[#EF4444] hover:text-black">
                    QR Code Generator
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <Sparkles className="w-6 h-6 text-[#EF4444]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">ONE-CLICK SHORTENING</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Build your UTM query string and compress it into a clean custom slug inside the Trimify dashboard without switching tabs.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <BarChart3 className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">DUAL ANALYTICS</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Verify clicks immediately in Trimify&apos;s geo and device breakdown even before Google Analytics finishes processing sessions.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <Layers className="w-6 h-6 text-black" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">FULL LINK CONTROL</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Need gated campaign previews or a better pricing model? Explore{" "}
                <Link href="/password-protected-links" className="underline text-[#EF4444] hover:text-black">
                  password-protected links
                </Link>{" "}
                or our{" "}
                <Link href="/bitly-alternative" className="underline text-[#EF4444] hover:text-black">
                  Bitly alternative
                </Link>{" "}
                comparison.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              REAL-WORLD UTM EXAMPLES FOR EVERY CHANNEL
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Seeing how parameters fit together makes campaign tagging second nature. Below are three proven UTM templates you can adapt and shorten immediately inside Trimify:
            </p>
            <div className="space-y-3 font-space text-xs sm:text-sm font-bold text-black/80">
              <div className="p-4 bg-[#FFFDF0] border-2 border-black">
                <p className="font-black text-black mb-1">Email Newsletter Launch</p>
                <p className="break-all">
                  <code>?utm_source=newsletter&amp;utm_medium=email&amp;utm_campaign=q2_product_update&amp;utm_content=top_button</code>
                </p>
                <p className="mt-1">
                  Shorten this into a clean alias like <strong className="text-black">trimy.me/q2-update</strong> so plain-text email clients never wrap or break the query string.
                </p>
              </div>
              <div className="p-4 bg-[#FFFDF0] border-2 border-black">
                <p className="font-black text-black mb-1">Paid Social Ad Creative Split Test</p>
                <p className="break-all">
                  <code>?utm_source=instagram&amp;utm_medium=paid_social&amp;utm_campaign=summer_sale&amp;utm_content=reel_v2</code>
                </p>
                <p className="mt-1">
                  Compare <code>reel_v1</code> against <code>reel_v2</code> in Google Analytics 4 while monitoring immediate click spikes in your Trimify dashboard.
                </p>
              </div>
              <div className="p-4 bg-[#FFFDF0] border-2 border-black">
                <p className="font-black text-black mb-1">Print Flyer or Packaging QR Code</p>
                <p className="break-all">
                  <code>?utm_source=packaging_insert&amp;utm_medium=qr&amp;utm_campaign=loyalty_club</code>
                </p>
                <p className="mt-1">
                  Turn offline scans into measurable digital sessions without printing an unreadable, overly dense QR matrix.
                </p>
              </div>
            </div>
          </section>

          <section className="p-6 sm:p-8 bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EF4444] border-4 border-black shadow-[6px_6px_0px_#000] text-center space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black drop-shadow-[2px_2px_0px_#fff]">
              START TRACKING EVERY CAMPAIGN CLICK
            </h2>
            <p className="font-space text-sm sm:text-base font-black text-black/90 max-w-xl mx-auto">
              Create your free Trimify account to build UTM-tagged short links, custom aliases, and scannable QR codes in seconds.
            </p>
            <Link
              href="/sign-up-to-trimify"
              className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-8 py-3.5 font-bungee text-sm sm:text-base tracking-wider inline-flex items-center gap-2"
            >
              <span>LAUNCH FREE UTM BUILDER</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
