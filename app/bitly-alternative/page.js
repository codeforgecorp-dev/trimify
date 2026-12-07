import React from "react";
import Link from "next/link";
import { Flame, Check, X, Zap, ArrowRight, ShieldCheck, BarChart3 } from "lucide-react";
import { createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Best Free Bitly Alternative with Analytics | Trimify";
const DESCRIPTION =
  "Looking for a free Bitly alternative? Trimify gives you custom short links, QR codes, UTM builder, password protection, and real-time analytics with no monthly fee.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/bitly-alternative",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/bitly-alternative",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Free Bitly Alternative Comparison",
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

export default function BitlyAlternativePage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Bitly Alternative", url: "https://trimy.me/bitly-alternative" },
  ]);

  const rows = [
    { feature: "Unlimited Short Links", trimify: "Included Free", bitly: "Capped on Free Tier" },
    { feature: "Custom Aliases / Back-Halves", trimify: "Included", bitly: "Strict Monthly Limit" },
    { feature: "QR Code Generator", trimify: "Unlimited & Free", bitly: "Limited Scans / Codes" },
    { feature: "UTM Campaign Builder", trimify: "Built-In", bitly: "Paid Plans Only" },
    { feature: "Password-Protected Links", trimify: "Included", bitly: "Not on Starter Plans" },
    { feature: "Link Expiration & Click Limits", trimify: "Included", bitly: "Higher Tiers Only" },
    { feature: "Real-Time Geo & Device Analytics", trimify: "Included", bitly: "Limited History on Free" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="min-h-screen w-full bg-halftone-warm py-12 px-4 sm:px-6 text-black">
        <article className="max-w-4xl mx-auto bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-6 sm:p-10 md:p-12 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b-3 border-black">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#EF4444] text-white font-bungee text-xs uppercase border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-1deg]">
              <Flame className="w-4 h-4 fill-white" aria-hidden="true" />
              <span>SIDE-BY-SIDE COMPARISON</span>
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
              THE FREE BITLY ALTERNATIVE BUILT FOR CREATORS
            </h1>
            <p className="font-space text-base sm:text-lg font-bold text-black/80 leading-relaxed">
              Bitly popularized URL shortening, but tight monthly link caps, restricted QR codes, and steep recurring subscriptions have pushed solo creators, startups, and lean marketing teams to look elsewhere.{" "}
              <Link href="/" className="underline decoration-[#FACC15] decoration-4 font-black text-black">
                Trimify
              </Link>{" "}
              delivers the essential link management toolkit—custom aliases, UTM tagging, password protection, link expiration, QR codes, and real-time analytics—without locking everyday features behind expensive monthly tiers.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/sign-up-to-trimify"
                className="brutal-btn brutal-btn-red px-6 py-3 font-bungee text-sm tracking-wider inline-flex items-center gap-2"
              >
                <span>SWITCH TO TRIMIFY FREE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className="brutal-btn brutal-btn-yellow px-6 py-3 font-bungee text-sm tracking-wider"
              >
                VIEW TRANSPARENT PRICING
              </Link>
            </div>
          </header>

          <section className="space-y-4 pt-4 border-t-3 border-black">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              TRIMIFY VS BITLY: FEATURE COMPARISON
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Here is how Trimify stacks up against Bitly for day-to-day link shortening, campaign tracking, and QR code publishing:
            </p>
            <div className="overflow-x-auto border-3 border-black shadow-[4px_4px_0px_#000]">
              <table className="w-full text-left border-collapse font-space text-xs sm:text-sm">
                <thead>
                  <tr className="bg-black text-[#FACC15] font-bungee uppercase">
                    <th className="p-3.5 border-b-3 border-black">Feature</th>
                    <th className="p-3.5 border-b-3 border-black">Trimify</th>
                    <th className="p-3.5 border-b-3 border-black">Bitly</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, idx) => (
                    <tr key={row.feature} className={idx % 2 === 0 ? "bg-[#FFFDF0]" : "bg-white"}>
                      <td className="p-3.5 font-black text-black border-b-2 border-black/15">{row.feature}</td>
                      <td className="p-3.5 font-bold text-black border-b-2 border-black/15">
                        <span className="inline-flex items-center gap-1.5">
                          <Check className="w-4 h-4 text-[#16A34A] stroke-[3] shrink-0" aria-hidden="true" />
                          <span>{row.trimify}</span>
                        </span>
                      </td>
                      <td className="p-3.5 font-bold text-black/70 border-b-2 border-black/15">
                        <span className="inline-flex items-center gap-1.5">
                          <X className="w-4 h-4 text-[#EF4444] stroke-[3] shrink-0" aria-hidden="true" />
                          <span>{row.bitly}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              WHY TEAMS MOVE FROM BITLY TO TRIMIFY
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Most creators do not need bloated enterprise seat licenses just to shorten 50 campaign URLs a month or download a handful of QR codes for an upcoming launch. Traditional URL shorteners steadily shrink their free allowances—capping monthly links, gating custom back-halves, and hiding historical click data until you upgrade to a recurring plan.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Trimify was engineered around a straightforward promise: fast, reliable redirects and complete link tools without friction. You can shorten links immediately on the{" "}
              <Link href="/" className="underline text-[#EF4444] hover:text-black">
                Trimify home page
              </Link>{" "}
              without even creating an account, or sign in to unlock custom slugs, expiration rules, and full analytics in a clean dashboard.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
                <Zap className="w-6 h-6 text-[#EF4444]" aria-hidden="true" />
                <h3 className="font-bungee text-lg text-black">FAST REDIRECTS</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Sub-100ms redirects keep bounce rates low on mobile social feeds, email blasts, and QR scans.
                </p>
              </div>
              <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
                <BarChart3 className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
                <h3 className="font-bungee text-lg text-black">REAL-TIME INSIGHTS</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Inspect live click counts, country origins, browsers, and devices from one straightforward analytics view.
                </p>
              </div>
              <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
                <ShieldCheck className="w-6 h-6 text-black" aria-hidden="true" />
                <h3 className="font-bungee text-lg text-black">BUILT-IN EXTRAS</h3>
                <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                  Access{" "}
                  <Link href="/qr-code-generator" className="underline text-[#EF4444] hover:text-black">
                    QR codes
                  </Link>
                  , our{" "}
                  <Link href="/utm-builder" className="underline text-[#EF4444] hover:text-black">
                    UTM Builder
                  </Link>
                  , and{" "}
                  <Link href="/password-protected-links" className="underline text-[#EF4444] hover:text-black">
                    password-protected links
                  </Link>{" "}
                  in one place.
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              WHO GETS THE MOST VALUE FROM SWITCHING?
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Different teams hit Bitly&apos;s paywalls for different reasons. Content creators and YouTubers often run out of monthly custom back-halves when publishing daily descriptions, affiliate roundups, and sponsor placements. Small e-commerce brands run into QR code caps when printing package inserts and seasonal promo cards. Freelancers and agencies frequently need simple password gates and expiration controls for client deliverables without paying per-seat enterprise fees.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Trimify brings all of these workflows into a single lightweight workspace. Every link you create supports instant click tracking with country, device, and browser breakdowns. You can pair any short link with a clean QR code using our{" "}
              <Link href="/qr-code-generator" className="underline text-[#EF4444] hover:text-black">
                QR Code Generator
              </Link>
              , append campaign attribution tags with our{" "}
              <Link href="/utm-builder" className="underline text-[#EF4444] hover:text-black">
                UTM Builder
              </Link>
              , and restrict sensitive client previews with{" "}
              <Link href="/password-protected-links" className="underline text-[#EF4444] hover:text-black">
                password-protected links
              </Link>
              .
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              HOW TO MIGRATE YOUR LINK WORKFLOW IN MINUTES
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Switching from Bitly to Trimify does not break your existing published links. Keep your older links running where they live, and start routing all new social bios, newsletters, ad sets, and printed QR codes through Trimify. Follow this simple three-step transition:
            </p>
            <ol className="space-y-2.5 font-space text-sm sm:text-base font-bold text-black/80 list-decimal ml-6 leading-relaxed">
              <li>
                <strong className="text-black">Claim your free Trimify account:</strong> Sign up in seconds with zero credit card required and verify your workspace.
              </li>
              <li>
                <strong className="text-black">Replace high-traffic evergreen links first:</strong> Update your social media bio links, Linktree alternatives, email signatures, and active ad campaigns with custom Trimify aliases.
              </li>
              <li>
                <strong className="text-black">Consolidate future campaigns:</strong> Generate all upcoming UTM links, QR codes, and private client links inside Trimify so your entire analytics history lives in one fast dashboard.
              </li>
            </ol>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Every Trimify short link runs over 256-bit HTTPS encryption and stays active indefinitely unless you choose an expiration window or click cap. Whether you publish one newsletter a week or manage dozens of product launches across social channels, Trimify keeps your links branded, fast, and measurable without surprise subscription upgrades.
            </p>
          </section>

          <section className="p-6 sm:p-8 bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EF4444] border-4 border-black shadow-[6px_6px_0px_#000] text-center space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black drop-shadow-[2px_2px_0px_#fff]">
              READY TO TRY A FASTER BITLY ALTERNATIVE?
            </h2>
            <p className="font-space text-sm sm:text-base font-black text-black/90 max-w-xl mx-auto">
              Create your free Trimify account in seconds—no credit card required, no hidden monthly link caps.
            </p>
            <Link
              href="/sign-up-to-trimify"
              className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-8 py-3.5 font-bungee text-sm sm:text-base tracking-wider inline-flex items-center gap-2"
            >
              <span>GET STARTED WITH TRIMIFY FREE</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
