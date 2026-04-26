import LayoutWrapper from "@/components/component/layout-wrapper";
import { Register } from "./components/register-page";
import { HeaderLogin } from "../login/components/login-header";

export const metadata = {
  title: "Register | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    "Create a " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account to access powerful tools for paraphrasing, grammar checking, and plagiarism detection. Join today for free.",
  keywords:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " register, user registration, sign up, create account, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " sign up, create " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "Register | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Sign up for a " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " account to access premium tools for writing, paraphrasing, and plagiarism detection.",
  "og:image": "/images/register.png", // Ensure this image path exists
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/register",
  "og:type": "website",

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title": "Register | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Join " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " today by creating an account and unlocking powerful writing tools.",
  "twitter:image": "/images/register.png",

  // Additional SEO tags
  robots: "noindex, nofollow", // Prevents the page from being indexed by search engines
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/register",

  structuredData: {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Register | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
    description:
      "Create a " +
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " account to access AI-powered writing tools, including paraphrasing, grammar checking, and plagiarism detection.",
    url: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/register",
  },
};

export default function RegisterPage() {
  return (
    <LayoutWrapper showHeader={false} showNavBar={false}>
      <HeaderLogin />
      <Register />
    </LayoutWrapper>
  );
}
