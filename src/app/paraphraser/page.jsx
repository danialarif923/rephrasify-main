import LayoutWrapper from "@/components/component/layout-wrapper";
import { ParaphraseDesc } from "@/components/component/paraphrase-desc";
import { ParaphraseFaq } from "@/components/component/paraphrase-faq";
import { ParaphrasingToolInfo } from "@/components/component/paraphraser-info";
import Paraphraser from "@/components/ultimate-paraphrasing-tool";

export const metadata = {
  title: "Paraphrasing Tool | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Paraphrasing Tool helps you rewrite content effectively. Improve clarity and avoid plagiarism with our powerful AI paraphrasing tool.",
  keywords:
    "paraphrasing tool, rewrite content, avoid plagiarism, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " paraphraser, AI paraphrasing tool, content rewriter, sentence rephraser",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Paraphrasing Tool | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Rephrase your content easily with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-powered Paraphrasing Tool. Improve text clarity and avoid plagiarism effortlessly.",
  "og:image": "/images/paraphrasing-tool.png", // Adjust the image path accordingly
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/paraphraser",
  "og:type": "website", // Open Graph type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Paraphrasing Tool | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-powered Paraphrasing Tool to rephrase content and avoid plagiarism.",
  "twitter:image": "/images/paraphrasing-tool.png", // Make sure this image exists

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and its links to be followed
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/paraphraser",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " Paraphrasing Tool",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/paraphraser",
    applicationCategory: "Writing Tool",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s AI-powered Paraphrasing Tool helps users rewrite content while avoiding plagiarism.",
    image: "/images/paraphrasing-tool.png", // Image for structured data
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    availableLanguage: ["English"],
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      category: "Free",
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/paraphraser",
    },
  },
};

export default function ParaphraserPage() {
  return (
    <LayoutWrapper>
      <div className="max-w-8xl mx-auto flex flex-col justify-center items-center min-h-screen mt-20 lg:mt-28">
        <Paraphraser />
        <ParaphrasingToolInfo />
        <div>
          <ParaphraseDesc />
        </div>
        <ParaphraseFaq />
      </div>
    </LayoutWrapper>
  );
}
