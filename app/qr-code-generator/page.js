import React from "react";
import Link from "next/link";
import { QrCode, Zap, BarChart3, ShieldCheck, ArrowRight, CheckCircle2 } from "lucide-react";
import { createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Free QR Code Generator for Short Links | Trimify";
const DESCRIPTION =
  "Create free, print-ready QR codes for any URL with Trimify. Pair every scannable QR code with custom short links, real-time scan analytics, and zero expiry.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/qr-code-generator",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/qr-code-generator",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Free QR Code Generator",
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

export default function QRCodeGeneratorPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "QR Code Generator", url: "https://trimy.me/qr-code-generator" },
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
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>PRINT &amp; DIGITAL QR TOOL</span>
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
              FREE QR CODE GENERATOR FOR SHORT LINKS
            </h1>
            <p className="font-space text-base sm:text-lg font-bold text-black/80 leading-relaxed">
              Turn any long website address into a crisp, high-contrast QR code paired with a fast short link on{" "}
              <Link href="/" className="underline decoration-[#FACC15] decoration-4 font-black text-black">
                Trimify
              </Link>
              . Built for packaging, event posters, restaurant menus, business cards, and retail displays, every Trimify QR code loads cleanly on iOS and Android cameras with real-time scan tracking included.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/sign-up-to-trimify"
                className="brutal-btn brutal-btn-red px-6 py-3 font-bungee text-sm tracking-wider inline-flex items-center gap-2"
              >
                <span>CREATE YOUR FREE QR CODE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="brutal-btn brutal-btn-yellow px-6 py-3 font-bungee text-sm tracking-wider"
              >
                SHORTEN A URL FIRST
              </Link>
            </div>
          </header>

          <section className="space-y-4 pt-4 border-t-3 border-black">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              WHY PAIR QR CODES WITH SHORT URLS?
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              When you encode a raw 200-character web address directly into a static QR code, the resulting matrix becomes densely packed with tiny modules. Dense QR codes fail to scan reliably from a distance, blur easily on small packaging, and break completely when printed on textured paper or glossy stickers.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Trimify solves this by first compressing your destination into a compact short URL such as <strong className="text-black">trimy.me/menu</strong> before generating the QR code. Shorter encoded strings produce cleaner, lower-density QR patterns with larger individual squares. Phone cameras lock onto them faster in low light, at wider angles, and at smaller print dimensions.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Even better, routing every scan through Trimify unlocks live analytics. Instead of guessing whether a flyer campaign or product insert drove traffic, your dashboard records every scan with country-level geolocation, device category, browser family, and timestamp.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <Zap className="w-6 h-6 text-[#EF4444]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">SUB-100MS SCANS</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Every scanned QR code redirects through Trimify&apos;s edge infrastructure so visitors reach your landing page almost instantaneously.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <BarChart3 className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">SCAN ANALYTICS</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Measure offline-to-online conversions by tracking total scans, locations, operating systems, and peak engagement windows.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <ShieldCheck className="w-6 h-6 text-black" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">ZERO EXPIRY</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Your generated QR codes stay active forever by default—never hijacked by surprise trial paywalls after you print 10,000 flyers.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              HOW TO GENERATE A TRACKABLE QR CODE IN 4 STEPS
            </h2>
            <ol className="space-y-3 font-space text-sm sm:text-base font-bold text-black/80 list-decimal ml-6 leading-relaxed">
              <li>
                <strong className="text-black">Create or open your Trimify dashboard:</strong> Sign up for a free account in seconds with no credit card required to manage all your links and QR assets in one workspace.
              </li>
              <li>
                <strong className="text-black">Paste your destination URL:</strong> Add any webpage, product listing, app store link, or campaign URL tagged with our{" "}
                <Link href="/utm-builder" className="underline text-[#EF4444] hover:text-black">
                  UTM Builder
                </Link>
                .
              </li>
              <li>
                <strong className="text-black">Customize your short alias and controls:</strong> Pick a memorable slug like <strong className="text-black">trimy.me/spring-drop</strong>, and optionally lock sensitive documents using{" "}
                <Link href="/password-protected-links" className="underline text-[#EF4444] hover:text-black">
                  password-protected links
                </Link>
                .
              </li>
              <li>
                <strong className="text-black">Download and deploy anywhere:</strong> Export your high-resolution QR code for brochures, product boxes, slide decks, storefronts, or email signatures, then watch scans roll in live.
              </li>
            </ol>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              BEST PRACTICES FOR PRINT-READY QR CODES
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Getting high scan rates in the real world requires more than dropping a square graphic in a corner. Follow these field-tested guidelines to maximize reliability across every phone camera:
            </p>
            <ul className="space-y-2.5 font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Preserve the quiet zone:</strong> Leave a clear margin around all four sides of your QR code so cameras can detect the finder squares immediately.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Maintain strong foreground contrast:</strong> Dark modules on a light background scan fastest. Avoid low-contrast pastel combinations or busy photo backgrounds.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Match size to viewing distance:</strong> Use at least 2 cm by 2 cm for business cards and packaging, and scale up proportionally for street posters and trade-show banners.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Add a short call to action:</strong> Phrases like &quot;Scan for Menu&quot; or &quot;Scan for 15% Off&quot; tell people exactly what they get before opening their camera.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Test on multiple devices before printing:</strong> Scan a test proof with both iOS and Android phones under normal indoor lighting prior to running a full print batch.</span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              EXPLORE MORE TRIMIFY LINK TOOLS
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Combine your QR codes with Trimify&apos;s complete link toolkit. Tag offline campaigns with our{" "}
              <Link href="/utm-builder" className="underline text-[#EF4444] hover:text-black">
                free UTM Campaign Builder
              </Link>
              , restrict private handouts with{" "}
              <Link href="/password-protected-links" className="underline text-[#EF4444] hover:text-black">
                password-protected short links
              </Link>
              , or see how we compare as a{" "}
              <Link href="/bitly-alternative" className="underline text-[#EF4444] hover:text-black">
                free Bitly alternative
              </Link>
              .
            </p>
          </section>

          <section className="p-6 sm:p-8 bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EF4444] border-4 border-black shadow-[6px_6px_0px_#000] text-center space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black drop-shadow-[2px_2px_0px_#fff]">
              GENERATE UNLIMITED QR CODES FREE
            </h2>
            <p className="font-space text-sm sm:text-base font-black text-black/90 max-w-xl mx-auto">
              Start creating scannable QR codes with custom short URLs and live analytics today—no paywalls, no scan caps, and no expiring links.
            </p>
            <Link
              href="/sign-up-to-trimify"
              className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-8 py-3.5 font-bungee text-sm sm:text-base tracking-wider inline-flex items-center gap-2"
            >
              <span>OPEN FREE DASHBOARD</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
