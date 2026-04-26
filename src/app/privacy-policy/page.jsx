import LayoutWrapper from "@/components/component/layout-wrapper";
import { PrivacyPolicy } from "@/components/privacy-policy";

export const metadata = {
  title: "Privacy Policy | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Learn how " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " collects, uses, and protects your personal data. Your privacy and security are our top priorities.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", Privacy Policy, data security, personal information protection, GDPR compliance, user data rights, secure AI services",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Privacy Policy | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Read about " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s commitment to protecting your personal information and how we handle your data securely.",
  "og:image": "/images/privacy-policy.png",
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/privacy-policy",
  "og:type": "website", // Specifies the content type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Privacy Policy | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Understand how " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " manages and secures your data. Your privacy is our priority.",
  "twitter:image": "/images/privacy-policy.png",

  // Additional SEO tags
  robots: "index, follow", // Ensures the page is indexed and followed by crawlers
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/privacy-policy", // Prevents duplicate content issues by specifying the preferred URL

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

export default function Privacy() {
  return <PrivacyPolicy />;
}
