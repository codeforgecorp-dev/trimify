import React from "react";
import Link from "next/link";
import { Lock, ShieldCheck, Clock, EyeOff, ArrowRight, CheckCircle2 } from "lucide-react";
import { createBreadcrumbSchema } from "@/app/lib/schema";

const TITLE = "Password-Protected Short Links Free | Trimify";
const DESCRIPTION =
  "Create password-protected short links for free with Trimify. Lock private documents, client portals, and exclusive downloads with HTTPS and optional expiry rules.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/password-protected-links",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/password-protected-links",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify Password-Protected Short Links",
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

export default function PasswordProtectedLinksPage() {
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", url: "https://trimy.me" },
    { name: "Password-Protected Links", url: "https://trimy.me/password-protected-links" },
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
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>PRIVATE LINK ACCESS CONTROL</span>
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
              PASSWORD-PROTECTED SHORT LINKS MADE SIMPLE
            </h1>
            <p className="font-space text-base sm:text-lg font-bold text-black/80 leading-relaxed">
              Share sensitive URLs with confidence using{" "}
              <Link href="/" className="underline decoration-[#FACC15] decoration-4 font-black text-black">
                Trimify
              </Link>
              . Add a password gate to any short link in seconds so only verified recipients can unlock your destination—whether you are sending client proposals, private event registrations, beta builds, or member-only downloads.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/sign-up-to-trimify"
                className="brutal-btn brutal-btn-red px-6 py-3 font-bungee text-sm tracking-wider inline-flex items-center gap-2"
              >
                <span>LOCK A LINK FREE</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="brutal-btn brutal-btn-yellow px-6 py-3 font-bungee text-sm tracking-wider"
              >
                SHORTEN A PUBLIC URL
              </Link>
            </div>
          </header>

          <section className="space-y-4 pt-4 border-t-3 border-black">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              HOW PASSWORD-PROTECTED LINKS WORK ON TRIMIFY
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Standard short links forward anyone who clicks them directly to the target address. While that is ideal for public marketing campaigns, private workflows often require an extra layer of access control—especially when a link might be forwarded in group chats, indexed by preview bots, or shared in printed handouts.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              When you enable password protection in your Trimify dashboard, we store your passphrase securely and intercept every visit with a clean, HTTPS-encrypted verification gate. Visitors never see the underlying destination URL until they enter the correct password. If a link is forwarded to an unauthorized person or crawled by an automated scanner, the target stays hidden behind the lock screen.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              You can combine password gates with custom expiration dates or maximum click limits. For example, you can distribute a client review deck that requires a passcode and automatically expires after 48 hours or 10 successful unlocks.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#EF4444]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">256-BIT HTTPS</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Every password challenge and redirect runs over encrypted HTTPS connections to protect credentials in transit.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <Clock className="w-6 h-6 text-[#F97316]" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">EXPIRY CONTROLS</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                Pair passwords with scheduled expiration dates or click caps so temporary links self-deactivate automatically.
              </p>
            </div>
            <div className="p-5 bg-[#FFFDF0] border-3 border-black shadow-[4px_4px_0px_#000] space-y-2">
              <EyeOff className="w-6 h-6 text-black" aria-hidden="true" />
              <h3 className="font-bungee text-lg text-black">HIDDEN TARGET URL</h3>
              <p className="font-space text-xs sm:text-sm font-bold text-black/75 leading-relaxed">
                The destination address remains masked until the recipient completes password verification on the unlock page.
              </p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              POPULAR USE CASES FOR LOCKED SHORT URLS
            </h2>
            <ul className="space-y-2.5 font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Client deliverables and staging previews:</strong> Share Figma prototypes, Google Drive folders, or preview deployments with a memorable short link and project passcode.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Paid communities and creator perks:</strong> Gate bonus Notion templates, digital downloads, or early-bird tickets for subscribers and patrons.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">Internal team resources:</strong> Distribute onboarding docs, meeting links, or vendor forms without exposing long unlisted URLs in shared channels.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" aria-hidden="true" />
                <span><strong className="text-black">VIP event check-ins and print handouts:</strong> Put a locked short link inside a scannable badge with our{" "}
                  <Link href="/qr-code-generator" className="underline text-[#EF4444] hover:text-black">
                    QR Code Generator
                  </Link>{" "}
                  and hand the password out only to registered attendees.
                </span>
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              SECURITY TIPS FOR SHARING GATED LINKS
            </h2>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              To get the strongest protection out of password-protected links, send the short URL and the password through separate channels—for example, email the Trimify link and share the passphrase over WhatsApp or Slack. Use unique passphrases per client or campaign, and set an automatic expiration window whenever the shared resource is time-sensitive.
            </p>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Looking for more link management features? Tag your links with our{" "}
              <Link href="/utm-builder" className="underline text-[#EF4444] hover:text-black">
                UTM Campaign Builder
              </Link>{" "}
              or read our{" "}
              <Link href="/bitly-alternative" className="underline text-[#EF4444] hover:text-black">
                Bitly Alternative guide
              </Link>{" "}
              to see why teams switch to Trimify.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black">
              STEP-BY-STEP: HOW TO LOCK ANY URL WITH TRIMIFY
            </h2>
            <ol className="space-y-3 font-space text-sm sm:text-base font-bold text-black/80 list-decimal ml-6 leading-relaxed">
              <li>
                <strong className="text-black">Sign in to your Trimify dashboard:</strong> Create a free account in seconds so you can edit, revoke, or monitor every protected link from one screen.
              </li>
              <li>
                <strong className="text-black">Paste your target URL and pick a custom alias:</strong> Replace random characters with a clean slug such as <strong className="text-black">trimy.me/client-brief</strong> so recipients immediately recognize the sender.
              </li>
              <li>
                <strong className="text-black">Set a strong passphrase and optional expiry:</strong> Enter a unique password for the link, and optionally add a calendar expiry date or maximum click cap for time-sensitive files.
              </li>
              <li>
                <strong className="text-black">Share safely and monitor access:</strong> Send the short link and passcode separately, then track every unlock attempt and geographic region inside your real-time analytics view.
              </li>
            </ol>
            <p className="font-space text-sm sm:text-base font-bold text-black/80 leading-relaxed">
              Because Trimify validates passwords on the server before revealing the destination, link preview scrapers in Slack, Discord, WhatsApp, and email clients cannot accidentally expose private titles, thumbnails, or unlisted cloud storage URLs. When a project wraps up or a campaign ends, simply delete the link from your dashboard to revoke access everywhere immediately.
            </p>
          </section>

          <section className="p-6 sm:p-8 bg-gradient-to-r from-[#FACC15] via-[#FB923C] to-[#EF4444] border-4 border-black shadow-[6px_6px_0px_#000] text-center space-y-4">
            <h2 className="font-bungee text-2xl sm:text-3xl text-black drop-shadow-[2px_2px_0px_#fff]">
              PROTECT YOUR PRIVATE LINKS IN SECONDS
            </h2>
            <p className="font-space text-sm sm:text-base font-black text-black/90 max-w-xl mx-auto">
              Create your free Trimify dashboard account to add passwords, custom aliases, expiration rules, and live click tracking to any URL.
            </p>
            <Link
              href="/sign-up-to-trimify"
              className="brutal-btn bg-black text-[#FACC15] hover:bg-white hover:text-black px-8 py-3.5 font-bungee text-sm sm:text-base tracking-wider inline-flex items-center gap-2"
            >
              <span>CREATE PASSWORD-PROTECTED LINK</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </article>
      </main>
    </>
  );
}
