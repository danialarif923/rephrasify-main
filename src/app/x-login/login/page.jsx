import LayoutWrapper from "@/components/component/layout-wrapper";
import Login from "@/components/component/login";

export const metadata = {
  title: "Admin Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME, // Keep the title simple but avoid exposing too much information
  description:
    "Admin access only. Please log in to manage " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s admin portal.", // Keep description general
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Admin Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "This page is for administrative access to " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s portal.",
  "og:image": "/images/admin-login.png", // Ensure the image path is generic and non-revealing
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-login", // Make sure the URL is correct
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Admin Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Administrative access to " + process.env.NEXT_PUBLIC_WEBAPP_NAME + ".",
  "twitter:image": "/images/admin-login.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Ensures the page is not indexed and no links are followed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-login",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Admin Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Login page for " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " administrators. Restricted access.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/admin-login",
  },
};

export default function aLogin() {
  return (
    <LayoutWrapper showNavBar={false}>
      <div>
        <Login />
      </div>
    </LayoutWrapper>
  );
}
