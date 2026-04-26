import LayoutWrapper from "@/components/component/layout-wrapper";
import { About } from "@/components/ultimate-about-page";

export const metadata = {
  title: "About Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Learn more about " + 
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", the leading tool for identifying AI-generated content. Discover our mission, team, and cutting-edge technology that ensures accurate content verification.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", AI Content Detector, AI-generated content, content verification, AI detection technology, content authenticity, AI tools, AI content analysis",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME, // Make author dynamic for flexibility

  // Open Graph Meta Tags (for Facebook, LinkedIn, etc.)
  "og:title": "About Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Get to know " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ", the powerful tool designed to verify AI-generated content with precision. Learn about our mission, advanced technology, and expert team.",
  "og:image": "/images/about1.png", 
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/about-us", 
  "og:type": "website", 

  // Twitter Card Meta Tags (for Twitter previews)
  "twitter:card": "summary_large_image", 
  "twitter:title": "About Us | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Discover " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s mission and technology. We help you detect AI-generated content with precision and transparency.",
  "twitter:image": "/images/about1.png", // Ensure image fits well with Twitter large cards

  robots: "index, follow", // Allow search engines to index the page and follow links
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/about-us", // Avoid duplicate content

  // JSON-LD Structured Data (Recommended for SEO)
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME, // Name of the organization
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL,
    logo: "/images/logo.svg", // Update logo path
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " is a leading tool designed to identify AI-generated content, ensuring content authenticity and reliability.",
    sameAs: [
      "https://www.facebook.com/AIDetector", // Social profiles (optional, but good for SEO)
      "https://twitter.com/AIDetector",
      "https://www.linkedin.com/company/aidetector",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+1-800-555-5555", // Update contact details as needed
      contactType: "Customer Support",
      areaServed: "Global",
      availableLanguage: ["English"],
    },
  },

  // Optional extra tags for enhanced SEO
  "theme-color": "#ffffff", // Ensures consistent theme color across devices
  viewport: "width=device-width, initial-scale=1.0", // Responsive meta tag
};

export default function AboutPage() {
  return (
    <LayoutWrapper showHeader={false} showNavBar={false}>
      <About />
    </LayoutWrapper>
  );
}
