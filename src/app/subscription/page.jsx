import LayoutWrapper from "@/components/component/layout-wrapper";
import { Subscription } from "@/components/component/subscription";

export const metadata = {
  title: "Manage Your Subscription | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "View and manage your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " subscription. Upgrade, downgrade, or cancel your subscription and explore available plans.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " subscription, manage subscription, subscription plans, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " plans, upgrade plan, cancel subscription",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title":
    "Manage Your Subscription | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Access your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " subscription dashboard to manage your plan. Easily upgrade, downgrade, or cancel your subscription.",
  "og:image": "/images/subscription.png", // Ensure the image path exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/subscription",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title":
    "Manage Your Subscription | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Manage your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " subscription. Update your plan, explore pricing options, and manage your account.",
  "twitter:image": "/images/subscription.png",

  // Additional SEO tags
  robots: "noindex, follow", // Prevents indexing but allows following links
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/subscription",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Manage Subscription | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Manage your " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " subscription and adjust your plan. Easily access subscription options and billing details.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/subscription",
  },
};

export default function SubscriptionUser() {
  return (
    <LayoutWrapper showNavBar={false}>
      <Subscription />
    </LayoutWrapper>
  );
}
