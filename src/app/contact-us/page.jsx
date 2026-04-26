import LayoutWrapper from "@/components/component/layout-wrapper";
import { SupportTicket } from "@/components/component/support-ticket";

export const metadata = {
  title: "Contact Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Get in touch with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " for inquiries, support, and feedback. We're here to help you with AI content detection.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", AI Content Detector, Contact " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", customer support, AI-generated content, help, feedback",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Contact Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Reach out to " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " for any questions, support, or feedback. We are ready to assist you with your AI content detection needs.",
  "og:image": "/images/about3.png",
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/contact-us",
  "og:type": "website", // Specifies the content type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Contact Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Contact " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " for any inquiries or support. We are here to assist you with AI content detection.",
  "twitter:image": "/images/about3.png",

  // Additional SEO tags
  robots: "index, follow", // Ensures the page is indexed and followed by crawlers
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/contact-us", // Prevents duplicate content issues by specifying the preferred URL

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

export default function MainPage() {
  return (
    <LayoutWrapper>
      {/* <div className="max-w-8xl mx-auto flex justify-center items-center min-h-screen"> */}
      {/* </div> */}
      <SupportTicket />
    </LayoutWrapper>
  );
}
