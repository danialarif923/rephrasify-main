import LayoutWrapper from "@/components/component/layout-wrapper";
import { PlagriarismCheckerInfo } from "@/components/component/plagriarism-checker-info";
import PlagiarismDetection from "@/components/palagrism-checker";

export const metadata = {
  title: "Plagiarism Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Plagiarism Checker to detect duplicated content and ensure originality in your writing. Fast and accurate plagiarism detection powered by AI.",
  keywords:
    "plagiarism checker, plagiarism detection, avoid plagiarism, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " plagiarism checker, content originality, check plagiarism, writing tool",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Plagiarism Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Check for duplicated content and ensure your writing is original with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Plagiarism Checker. Fast and accurate plagiarism detection.",
  "og:image": "/images/plagiarism-checker.png", // Ensure the image path exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/plagiarism-checker",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title":
    "Plagiarism Checker | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s Plagiarism Checker to ensure originality in your writing. Check for duplicated content quickly and accurately.",
  "twitter:image": "/images/plagiarism-checker.png",

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and its links followed by crawlers
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/plagiarism-checker",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " Plagiarism Checker",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/plagiarism-checker",
    applicationCategory: "Writing Tool",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s Plagiarism Checker helps users detect duplicated content and ensure originality in writing.",
    image: "/images/plagiarism-checker.png", // Image for structured data
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript",
    availableLanguage: ["English"],
    offers: {
      "@type": "Offer",
      price: "0.00",
      priceCurrency: "USD",
      category: "Free",
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/plagiarism-checker",
    },
  },
};

export default function PlagiarismChecker() {
  return (
    <LayoutWrapper>
      <PlagiarismDetection />

      <PlagriarismCheckerInfo />
    </LayoutWrapper>
  );
}
