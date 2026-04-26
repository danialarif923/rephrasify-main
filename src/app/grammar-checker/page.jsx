// src/app/blog/page.js

// import { GrammerChecker } from "@/components/component/grammer-checker";
import { GrammerCheckerInfo } from "@/components/component/grammer-checker-info";
import LayoutWrapper from "@/components/component/layout-wrapper";
import { GrammarCheckerComponent } from "@/components/grammar-checker";
export const metadata = {
  title: "Grammar Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Grammar Checker to ensure your writing is free from grammatical errors. Improve your text clarity and accuracy with our advanced grammar tool.",
  keywords:
    "grammar checker, grammar tool, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " grammar checker, correct grammar, writing tool, grammar fix, spell checker, free grammar checker",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Grammar Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Correct your grammar and improve the clarity of your writing with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Grammar Checker. Fix grammatical errors easily.",
  "og:image": "/images/grammar-checker.png", // Make sure this image path exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/grammar-checker",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Grammar Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Grammar Checker to fix grammatical errors and enhance your writing.",
  "twitter:image": "/images/grammar-checker.png",

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and its links followed
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/grammar-checker",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " Grammar Checker",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/grammar-checker",
    applicationCategory: "Writing Tool",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s Grammar Checker helps users fix grammatical errors in their writing.",
    image: "/images/grammar-checker.png", // Correct image path for structured data
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    availableLanguage: ["English"],
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      category: "Free",
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/grammar-checker",
    },
  },
};

export default function GrammerChecker() {
  return (
    <LayoutWrapper>
      <div className="w-[80%]  mx-auto">
        <GrammarCheckerComponent />
      </div>

      <div className="">
        <GrammerCheckerInfo />
      </div>
    </LayoutWrapper>
  );
}
