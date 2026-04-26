import LayoutWrapper from "@/components/component/layout-wrapper";
import { AiSummarizer } from "@/components/component/modern-ai-summarizer";
import { SummarizerInfo } from "@/components/component/summarizer-info";

export const metadata = {
  title: "AI Summarizer | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Summarize lengthy articles and documents with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-powered Summarizer. Get concise, accurate summaries in seconds.",
  keywords:
    "AI summarizer, text summarization, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " summarizer, document summarizer, content summarizer, automatic summarizer, AI-powered tool",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "AI Summarizer | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI Summarizer helps you create quick, accurate summaries of long documents and articles. Save time with our powerful summarization tool.",
  "og:image": "/images/ai-summarizer.png", // Adjust the image path accordingly
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/summarizer",
  "og:type": "website", // General page type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "AI Summarizer | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI Summarizer to generate concise summaries of lengthy texts and documents in seconds.",
  "twitter:image": "/images/ai-summarizer.png",

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and links to be followed
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/summarizer",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " AI Summarizer",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/summarizer",
    applicationCategory: "Writing Tool",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s AI-powered summarizer helps users generate concise summaries of documents and articles quickly.",
    image: "/images/ai-summarizer.png", // Make sure the image exists
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    availableLanguage: ["English"],
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      category: "Free",
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/summarizer",
    },
  },
};

export default function Summarizer() {
  return (
    <LayoutWrapper>
      <AiSummarizer />
      <div>
        <SummarizerInfo />
      </div>
    </LayoutWrapper>
  );
}
