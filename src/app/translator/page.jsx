import LayoutWrapper from "@/components/component/layout-wrapper";
import { TranslationInfo } from "@/components/component/translation-info";
import { TranslationHistory } from "@/components/translation-history";
import { Translator } from "@/components/translator";

export const metadata = {
  title: "AI Translator | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Translate text between languages quickly and accurately with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-powered Translator. Support for multiple languages, fast translations, and easy-to-use interface.",
  keywords:
    "AI translator, language translation, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " translator, translate text, language translator, multilingual, text translation tool",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "AI Translator | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-powered Translator helps you translate text between languages quickly and accurately. Supports multiple languages for fast, easy translations.",
  "og:image": "/images/translator.png", // Adjust the image path accordingly
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/translator",
  "og:type": "website", // General webpage type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "AI Translator | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI Translator to translate text between multiple languages quickly and easily. Accurate, fast, and user-friendly.",
  "twitter:image": "/images/translator.png", // Ensure the image exists

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and links to be followed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/translator",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " AI Translator",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/translator",
    applicationCategory: "Translation Tool",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s AI-powered Translator helps users translate text between languages quickly and accurately.",
    image: "/images/translator.png", // Image for structured data
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    availableLanguage: ["English"],
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      category: "Free",
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/translator",
    },
  },
};

export default function TranslatorPage() {
  return (
    <LayoutWrapper>
      <Translator />

      <TranslationInfo />
    </LayoutWrapper>
  );
}
