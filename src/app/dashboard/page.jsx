import LayoutWrapper from "@/components/component/layout-wrapper";
import { Profile } from "@/components/component/profile";

export const metadata = {
  title: "User Profile | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "View and manage your profile on " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ". Edit your details, update preferences, and review activity.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " profile, user profile, account management, profile settings, edit profile, update preferences",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "User Profile | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Manage your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " profile. Update your details, preferences, and review your activity.",
  "og:image": "/images/profile.png", // Adjust image path accordingly
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/profile",
  "og:type": "profile", // 'profile' content type for Open Graph

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "User Profile | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Edit your profile details and update your preferences in " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ".",
  "twitter:image": "/images/profile.png",

  // Additional SEO tags
  robots: "index, nofollow", // Index the page but do not follow internal links (common for profile pages)
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/profile",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Your User Name", // You can dynamically pull user name here
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/profile",
    image: "/images/profile.png", // Profile picture or default avatar
    sameAs: ["https://facebook.com/yourbrand", "https://twitter.com/yourbrand"],
    worksFor: {
      "@type": "Organization",
      name: process.env.NEXT_PUBLIC_WEBAPP_NAME,
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL,
    },
  },
};

export default function Dashboard() {
  return (
    <LayoutWrapper>
      <Profile />
    </LayoutWrapper>
  );
}
