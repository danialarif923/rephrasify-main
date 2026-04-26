import { TermsOfService } from "@/components/terms-of-service";

export const metadata = {
  title: "Terms of Service | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Review the Terms of Service for " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ". Understand the guidelines, rules, and obligations for using our AI-powered writing platform.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", Terms of Service, platform guidelines, user agreement, rules of use, AI platform policies, legal terms",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Terms of Service | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Understand the rules and guidelines for using " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI-driven writing services. Read our full Terms of Service.",
  "og:image": "/images/terms-of-service.png",
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/terms-of-service",
  "og:type": "website", // Specifies the content type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Terms of Service | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Review the Terms of Service for using " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ". Ensure you understand your rights and obligations when using our platform.",
  "twitter:image": "/images/terms-of-service.png",

  // Additional SEO tags
  robots: "index, follow", // Ensures the page is indexed and followed by crawlers
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/terms-of-service", // Prevents duplicate content issues by specifying the preferred URL

  structuredData: {
    "@context": "https://schema.org",
    "@type": "Organization",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL,
    logo: "/images/logo.svg",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-800-555-5555",
      contactType: "Customer Support",
      areaServed: "Global",
      availableLanguage: ["English"],
    },
  },
};

export default function TermsService() {
  return <TermsOfService />;
}
