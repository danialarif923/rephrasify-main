import { AddUsersAdmin } from "../../components/admin/add-users-admin";
import { DashboardWrapper } from "../../components/home/dashboard-wrapper";
export const metadata = {
  title: "Admin Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // A simple title that doesn’t reveal too much
  description:
    "Manage " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " users and administrative tasks. Admin access only.", // Keep description vague
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Admin Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Administrative dashboard for managing " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ".",
  "og:image": "/images/admin-dashboard.png", // Use a generic image that doesn’t give away functionality
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-dashboard",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Admin Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Restricted access to " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard.",
  "twitter:image": "/images/admin-dashboard.png", // Use the same generic image

  // Additional SEO tags
  robots: "noindex, nofollow", // Prevents the page from being indexed and crawled by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-dashboard",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin Dashboard | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " Admin Dashboard for managing users and other administrative tasks.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-dashboard",
  },
};

export default function Admins() {
  return (
    <DashboardWrapper>
      <AddUsersAdmin />
    </DashboardWrapper>
  );
}
