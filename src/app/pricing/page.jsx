import LayoutWrapper from "@/components/component/layout-wrapper";
import { Pricing } from "@/components/component/priceing";

export const metadata = {
  title: "Pricing Plans | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Explore " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s pricing plans. Choose the plan that best fits your needs and enjoy access to premium features for paraphrasing, plagiarism detection, and more.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " pricing, subscription plans, pricing options, premium features, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " subscription, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " plans, affordable pricing, AI tools pricing",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Pricing Plans | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Find the right pricing plan for your needs with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ". Our plans offer access to premium AI tools for writing, plagiarism detection, and more.",
  "og:image": "/images/pricing.png", // Adjust the image path accordingly
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/pricing",
  "og:type": "website", // General webpage type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Pricing Plans | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Check out " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s pricing plans and subscribe to access powerful AI tools for writing, paraphrasing, and plagiarism detection.",
  "twitter:image": "/images/pricing.png",

  // Additional SEO tags
  robots: "index, follow", // Allows the page to be indexed and its links followed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/pricing",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: process.env.NEXT_PUBLIC_WEBAPP_NAME + " Pricing Plans",
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " offers affordable pricing plans with access to powerful AI writing tools, including paraphrasing, grammar checking, and plagiarism detection.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/pricing",
    offers: [
      {
        "@type": "Offer",
        name: "Free Plan",
        price: "0.00",
        priceCurrency: "USD",
        description: "Access basic features for free.",
        url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/pricing",
      },
      {
        "@type": "Offer",
        name: "Premium Plan",
        price: "9.99",
        priceCurrency: "USD",
        description: "Unlock premium features, including advanced AI tools.",
        url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/pricing",
      },
    ],
  },
};

export default function PricingPage() {
  return (
    <LayoutWrapper>
      <Pricing />
    </LayoutWrapper>
  );
}
