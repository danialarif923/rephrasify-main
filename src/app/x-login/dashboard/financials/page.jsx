import { Financials } from "../../components/financials/financials";
import { DashboardWrapper } from "../../components/home/dashboard-wrapper";

export const metadata = {
  title: "Financials Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // A simple and non-descriptive title
  description:
    "Access the financial data and reports in the " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard. Admin-only access.", // Keep description vague
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Financials Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard for managing financial data. Restricted access.",
  "og:image": "/images/admin-dashboard.png", // Use a generic image for admin dashboard
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/financials",
  "og:type": "website", // General website type

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title":
    "Financials Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Admin access to " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " financial reports and data.",
  "twitter:image": "/images/admin-dashboard.png", // Same generic image as OG tags

  // Additional SEO tags
  robots: "noindex, nofollow", // Ensures the page is not indexed or followed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/financials",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Financials Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Access to " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s financial data for admin users only. Restricted access.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/financials",
  },
};

export default function FinancialsPage() {
  return (
    <DashboardWrapper>
      <Financials />
    </DashboardWrapper>
  );
}
