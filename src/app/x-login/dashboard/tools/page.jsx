import { DashboardWrapper } from "../../components/home/dashboard-wrapper";
import { Tools } from "../../components/tools/tools-page";
export const metadata = {
  title: "Admin Tools | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // Simple and descriptive title
  description:
    "Access various administrative tools and utilities in the " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard. Admin-only access.", // Vague description
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Admin Tools | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard for accessing various administrative tools. Restricted access.",
  "og:image": "/images/admin-tools.png", // Ensure the image path exists and is generic
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/tools",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Admin Tools | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Access " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s administrative tools. Restricted access for administrators.",
  "twitter:image": "/images/admin-tools.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Ensures the page is not indexed by search engines and links are not crawled
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/tools",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin Tools | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Access to " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      "'s administrative tools for admin users. Restricted access.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/tools",
  },
};

export default function ToolsPage() {
  return (
    <DashboardWrapper>
      <Tools />
    </DashboardWrapper>
  );
}
