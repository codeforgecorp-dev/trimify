import React from "react";
import {
  ArticleCallout,
  ArticleList,
  ArticleParagraph,
  ArticleSection,
  ArticleSubheading,
  ArticleTable,
  BlogArticleShell,
  InlineLink,
} from "@/app/blog/_components/BlogArticleShell";

const TITLE = "Complete Guide to UTM Parameters & Campaign Tracking | Trimify Blog";
const DESCRIPTION =
  "Learn how to build clean UTM tracking URLs for Google Analytics 4, avoid Direct traffic blind spots, standardize naming conventions, and shorten links with Trimify.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "https://trimy.me/blog/06",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://trimy.me/blog/06",
    siteName: "Trimify",
    images: [
      {
        url: "/og-image.png",
        width: 1024,
        height: 1024,
        alt: "Trimify guide to UTM parameters and campaign link attribution",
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

export const dynamic = "force-static";

const toc = [
  { id: "why-direct-traffic", label: "Why Untagged Campaigns Hide in Direct Traffic" },
  { id: "five-utm-tags", label: "The 5 Standard UTM Parameters Explained" },
  { id: "trimify-utm-workflow", label: "Building & Shortening UTM Links with Trimify" },
  { id: "reading-ga4", label: "Where to Find Your UTM Data in GA4" },
  { id: "naming-conventions", label: "Clean UTM Naming Rules for GA4" },
  { id: "channel-examples", label: "Ready-to-Copy Channel Tagging Blueprint" },
  { id: "qa-mistakes", label: "Critical UTM Mistakes to Avoid" },
];

const faqs = [
  {
    q: "Do shortened Trimify links preserve UTM parameters for Google Analytics 4?",
    a: "Yes. When someone clicks your short Trimify link, Trimify redirects them to the full destination URL with your utm_source, utm_medium, and utm_campaign parameters intact—so GA4 logs exact campaign attribution while visitors only see a clean trimy.me slug.",
  },
  {
    q: "Are UTM parameters case-sensitive in Google Analytics?",
    a: "Yes. 'Instagram', 'instagram', and 'INSTAGRAM' appear as three separate rows in GA4 reports. Always stick to 100% lowercase letters with hyphens instead of spaces.",
  },
  {
    q: "Should I put UTM parameters on internal links inside my own website?",
    a: "Never. Adding UTMs to internal menu or banner links overwrites the visitor's original acquisition source and breaks session attribution, turning genuine Google Search or ad visits into fake self-referrals.",
  },
  {
    q: "What is the difference between Trimify analytics and GA4 UTM reporting?",
    a: "Trimify measures instant link-level clicks (total engagements, timestamps, country, city, browser, and device) even if a visitor bounces before your site script finishes loading. GA4 tracks what happens after arrival—pages viewed, sign-ups, and revenue. Using both together gives you the full funnel.",
  },
  {
    q: "Which UTM parameters are actually required?",
    a: "Start with utm_source, utm_medium, and utm_campaign on every external marketing link. Add utm_content when A/B testing two creatives or placements, and utm_term mainly for paid search keyword tracking.",
  },
];

export default function BlogPost06() {
  return (
    <BlogArticleShell
      slug="06"
      standfirst="If half of your email, WhatsApp, QR code, and social-bio traffic shows up as mysterious 'Direct' visits inside Google Analytics, you are making marketing decisions blind. UTM parameters solve attribution permanently—and wrapping them inside clean Trimify short links keeps your URLs readable and click-worthy."
      keyTakeaways={[
        "UTM tags tell Google Analytics 4 the exact platform (source), channel category (medium), and initiative (campaign) driving every visit.",
        "Without UTM parameters, clicks from desktop email clients, SMS, PDFs, QR codes, and messaging apps frequently collapse into Direct traffic.",
        "Trimify combines built-in UTM tagging with crisp custom aliases (e.g., trimy.me/spring-nl) so users never see sprawling 180-character URLs.",
        "Strictly enforce lowercase, hyphenated naming conventions—and never attach UTMs to internal links between pages on your own site.",
        "Pair Trimify's immediate click telemetry (clicks, geo, browser, device) with GA4 conversion reports to measure both top-of-funnel interest and revenue.",
      ]}
      toc={toc}
      faqs={faqs}
      ctaTitle="BUILD CLEAN UTM SHORT LINKS IN SECONDS"
      ctaDescription="Use Trimify's built-in UTM tracking inside your free dashboard—tag utm_source, utm_medium, and utm_campaign, wrap them in a clean custom alias, and track clicks in real time."
    >
      <ArticleSection id="why-direct-traffic" heading="Why Untagged Campaigns Hide Inside 'Direct' Traffic">
        <ArticleParagraph>
          Whenever a visitor arrives at your website with no HTTP referrer header attached, analytics tools have no clue where they came from—so they dump the session into the <strong>Direct</strong> bucket right beside people who manually typed your domain. In 2026, &ldquo;dark social&rdquo; accounts for a massive share of missing attribution:
        </ArticleParagraph>
        <ArticleList
          items={[
            "Desktop email apps (Outlook, Apple Mail, Thunderbird) that strip referrer headers on link clicks.",
            "Messaging platforms including WhatsApp, Telegram, Signal, Discord, and Slack.",
            "Offline QR codes printed on flyers, packaging, restaurant menus, and presentation decks.",
            "PDF brochures, e-books, resumes, and Google Docs handouts.",
            "Mobile apps that hand off links to external browsers without preserving origin metadata.",
          ]}
        />
        <ArticleParagraph>
          UTM (Urchin Tracking Module) query parameters attach structured labels right inside the destination URL itself. Because the tags travel inside the address string, they survive referrer stripping intact—and when paired with <InlineLink href="/utm-builder">Trimify&apos;s UTM Builder</InlineLink> and custom short links, they stay invisible until the redirect lands.
        </ArticleParagraph>
      </ArticleSection>

      <ArticleSection id="five-utm-tags" heading="The 5 Standard UTM Parameters Explained">
        <ArticleParagraph>
          GA4 recognizes five standardized parameters. You do not need all five on every link—usually the first three carry 90% of the reporting insight:
        </ArticleParagraph>
        <ArticleTable
          caption="Reference guide to all five standard UTM parameters"
          headers={["Parameter", "Required?", "Purpose", "Clean Example Values"]}
          rows={[
            [
              "utm_source",
              "Yes",
              "Exact platform, site, or publisher sending the click.",
              "newsletter, instagram, youtube, flyer, linkedin",
            ],
            [
              "utm_medium",
              "Yes",
              "Broad marketing channel category (used by GA4 Default Channel Groups).",
              "email, social, cpc, qr, video, affiliate",
            ],
            [
              "utm_campaign",
              "Yes",
              "Specific product launch, seasonal promo, or content series.",
              "winter-sale-2026, q4-webinar, menu-launch",
            ],
            [
              "utm_content",
              "Optional",
              "Distinguishes two links or creatives pointing to the same destination inside one campaign.",
              "bio-link, pinned-comment, cta-button-top, banner-b",
            ],
            [
              "utm_term",
              "Optional",
              "Records targeted keywords or audience segment identifiers.",
              "free-url-shortener, small-biz-owners",
            ],
          ]}
        />
      </ArticleSection>

      <ArticleSection id="trimify-utm-workflow" heading="How to Build & Shorten UTM Links with Trimify">
        <ArticleParagraph>
          Manually typing <code>?utm_source=...&amp;utm_medium=...</code> inside a spreadsheet is error-prone—one missing ampersand or stray space breaks tracking silently. Follow this cleaner workflow inside <InlineLink href="/">Trimify</InlineLink>:
        </ArticleParagraph>
        <ArticleList
          ordered
          items={[
            <><strong>Open your Trimify Dashboard:</strong> Log in free at <InlineLink href="/sign-up-to-trimify">trimy.me</InlineLink> so every link, alias, and UTM configuration saves inside your workspace.</>,
            <><strong>Paste your clean destination URL:</strong> Start with the canonical HTTPS page (for example, <code>https://yourstore.com/pricing</code>)—no old query clutter attached.</>,
            <><strong>Fill in UTM fields directly:</strong> Add your standardized <code>utm_source</code>, <code>utm_medium</code>, and <code>utm_campaign</code> values in Trimify&apos;s built-in UTM parameters section.</>,
            <><strong>Assign a human-friendly custom alias:</strong> Give the link a memorable slug such as <code>trimy.me/dec-email</code> rather than exposing a 150-character tagged URL in your copy.</>,
            <><strong>Verify both ends before sending:</strong> Click your new Trimify link once in an incognito browser, check that the destination address bar displays all UTM tags accurately, and confirm the click increments inside Trimify analytics.</>,
          ]}
        />
        <ArticleCallout title="WHY TRACKING IN BOTH TRIMIFY & GA4 IS A SUPERPOWER" tone="yellow">
          <p>
            Ad blockers and cookie banners block client-side JavaScript tags on a notable share of visits—meaning GA4 alone undercounts raw taps. Trimify captures server-side click counts, timestamps, countries, cities, devices, and browsers at the redirect layer, while GA4 measures post-click engagement and checkout conversions. Comparing the two spots tracking gaps immediately.
          </p>
        </ArticleCallout>
      </ArticleSection>

      <ArticleSection id="reading-ga4" heading="Where to Find Your UTM Results Inside GA4">
        <ArticleParagraph>
          Many beginners build great UTM links, shorten them cleanly on Trimify, launch the campaign—and then wonder why they cannot locate the campaign name inside Google Analytics 4. Follow this exact path inside GA4:
        </ArticleParagraph>
        <ArticleList
          ordered
          items={[
            <><strong>Open Reports &rarr; Acquisition &rarr; Traffic acquisition:</strong> This shows session-level attribution for every arriving visitor.</>,
            <><strong>Switch the primary dimension dropdown:</strong> Change <em>Session default channel group</em> to <em>Session source / medium</em> or <em>Session campaign</em> to verify your exact tags appeared cleanly.</>,
            <><strong>Add a secondary dimension for creative tests:</strong> Click the small plus (+) icon beside the primary column and pick <em>Session manual ad content</em> to compare <code>utm_content</code> variants like <code>bio-link</code> vs. <code>pinned-comment</code>.</>,
            <><strong>Allow processing time &amp; verify live with Realtime:</strong> Standard acquisition tables can take 24–48 hours to settle fully. Right after launching a Trimify link, click it once yourself and check <strong>Reports &rarr; Realtime</strong> (and your Trimify dashboard) to verify instant click capture.</>,
          ]}
        />
        <ArticleParagraph>
          One extra troubleshooting tip: if you see <strong>Unassigned</strong> inside GA4&apos;s Default Channel Group table, it almost always means your <code>utm_medium</code> used a non-standard label (for example, <code>qr-code-flyer</code> instead of a predictable mapping, or an unexpected uppercase spelling). Keep mediums clean and documented in one simple sheet.
        </ArticleParagraph>
      </ArticleSection>

      <ArticleSection id="naming-conventions" heading="Clean UTM Naming Rules for GA4 Accuracy">
        <ArticleParagraph>
          A messy UTM spreadsheet creates duplicate rows that make quarterly reporting miserable. Adopt these five governance rules across your entire team—even if your &ldquo;team&rdquo; is just you:
        </ArticleParagraph>
        <ArticleList
          items={[
            <><strong>100% lowercase, always:</strong> Never mix <code>Email</code>, <code>email</code>, and <code>EMAIL</code>. Lowercase keeps GA4 tables clean and consolidated.</>,
            <><strong>Hyphens over spaces or underscores:</strong> Spaces encode into ugly <code>%20</code> strings. Use <code>spring-drop-2026</code> consistently.</>,
            <><strong>Match GA4 default channel expectations:</strong> Values like <code>email</code>, <code>social</code>, <code>cpc</code>, and <code>referral</code> map cleanly into GA4&apos;s built-in channel groupings instead of landing in &ldquo;Unassigned.&rdquo;</>,
            <><strong>Include year/quarter inside campaign names:</strong> <code>black-friday-2026</code> beats <code>black-friday</code> when you want year-over-year performance charts twelve months later.</>,
            <><strong>Never include personal data (PII):</strong> Never put email addresses, phone numbers, names, or order IDs inside UTM parameters—doing so violates Google Analytics terms and leaks customer info into logs and browser history.</>,
          ]}
        />
      </ArticleSection>

      <ArticleSection id="channel-examples" heading="Ready-to-Copy Channel Tagging Blueprint">
        <ArticleParagraph>
          Here is a practical starter template you can adapt across common marketing channels today, paired with tidy Trimify aliases:
        </ArticleParagraph>
        <ArticleTable
          caption="Sample UTM parameter combinations and matching Trimify short slugs"
          headers={["Channel Placement", "utm_source", "utm_medium", "utm_campaign", "Trimify Alias"]}
          rows={[
            ["Instagram Bio", "instagram", "social", "evergreen-bio", "trimy.me/ig-hub"],
            ["YouTube Description", "youtube", "video", "product-demo-2026", "trimy.me/yt-demo"],
            ["Monthly Newsletter", "newsletter", "email", "dec-digest-2026", "trimy.me/dec-news"],
            ["SMS Flash Sale", "sms", "text", "weekend-flash-2026", "trimy.me/flash-wk"],
            ["Packaging Insert QR", "package-card", "qr", "unboxing-offer-2026", "trimy.me/box-vip"],
            ["Podcast Host Read", "podcast-name", "audio", "ep42-sponsor", "trimy.me/ep42"],
          ]}
        />
      </ArticleSection>

      <ArticleSection id="qa-mistakes" heading="Critical UTM Mistakes to Avoid">
        <ArticleList
          ordered
          items={[
            <><strong>Tagging internal website links:</strong> Internal UTMs reset active user sessions and destroy organic search attribution.</>,
            <><strong>Using different spellings for the same source:</strong> Pick <code>twitter</code> or <code>x</code>—never alternate between <code>tw</code>, <code>twitter.com</code>, and <code>X</code>.</>,
            <><strong>Copying a social campaign link into an email newsletter:</strong> Reusing an Instagram-tagged link inside an email attributes email clicks falsely to Instagram. Always spin up a distinct Trimify alias per channel.</>,
            <><strong>Forgetting the # anchor position:</strong> URL fragments (like <code>#pricing</code>) always belong at the very <em>end</em> of a URL after query parameters, never before <code>?utm_source=</code>.</>,
            <><strong>Skipping the Trimify shorten step on public channels:</strong> Long tagged URLs discourage clicks in social posts, SMS messages, and plain-text emails.</>,
          ]}
        />
        <ArticleParagraph>
          Want to pair your clean UTM links with print-ready QR codes that scan reliably on menus, posters, and packaging? Continue to <InlineLink href="/blog/07">QR Code Marketing Guide: Sizing, Print Rules &amp; Scan Tracking</InlineLink>.
        </ArticleParagraph>
      </ArticleSection>
    </BlogArticleShell>
  );
}
