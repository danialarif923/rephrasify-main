import LayoutWrapper from "@/components/component/layout-wrapper";
import { LoginPage } from "./components/login-page";
import { HeaderLogin } from "./components/login-header";

export const metadata = {
  title: "Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Login to your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account to access personalized features and tools. Secure and easy login process.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " login, user login, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account, sign in, secure login",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Access your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account through our secure login page.",
  "og:image": "/images/login.png", // Ensure this image exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/login",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Login | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Securely login to your " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account.",
  "twitter:image": "/images/login.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Prevents the page from being indexed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/login",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Login",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/login",
    description:
      "Secure login page for accessing " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " account.",
  },
};

export default function Login() {
  return (
    <LayoutWrapper showHeader={false} showNavBar={false}>
      <HeaderLogin />
      <LoginPage />
    </LayoutWrapper>
  );
}
