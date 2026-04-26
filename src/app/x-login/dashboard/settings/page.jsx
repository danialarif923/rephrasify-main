import { DashboardWrapper } from "../../components/home/dashboard-wrapper";
// import { Settings } from "../../components/settings/settings";
import { SettingsComponent } from "../../components/settings/settings2";

export const metadata = {
  title: "Admin Settings | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // Minimal and clear title
  description:
    "Access and modify settings in the " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin dashboard. Admin-only access.", // Vague description
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Admin Settings | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Modify " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " settings and configurations. Restricted access to administrators.",
  "og:image": "/images/admin-settings.png", // Use a generic image
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-settings",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Admin Settings | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Access the " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " admin settings dashboard. Admin-only access.",
  "twitter:image": "/images/admin-settings.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Prevents the page from being indexed and followed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-settings",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin Settings | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Settings management for " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " admins. Restricted access.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-settings",
  },
};

export default function SettingsPage() {
  return (
    <DashboardWrapper>
      <SettingsComponent />
    </DashboardWrapper>
  );
}
