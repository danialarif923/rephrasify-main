import { DashboardWrapper } from "../../components/home/dashboard-wrapper";
import { Reports } from "../../components/reports/reports-page";

export const metadata = {
  title: "Reports Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // Simple and minimal title
  description:
    "Access detailed reports and analytics in the " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard. Admin-only access.", // Vague description
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Reports Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard for managing detailed reports and analytics. Restricted access.",
  "og:image": "/images/reports-dashboard.png", // Ensure image path exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/reports",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Reports Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Admin access to " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " reports and analytics. Restricted access only.",
  "twitter:image": "/images/reports-dashboard.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Ensures the page is not indexed by search engines or crawled
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/reports",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Reports Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Access " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s reports and analytics for admin users. Restricted access.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/reports",
  },
};

export default function ReportsPage() {
  return (
    <DashboardWrapper>
      <Reports />
    </DashboardWrapper>
  );
}
