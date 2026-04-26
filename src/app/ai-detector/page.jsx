import LayoutWrapper from "@/components/component/layout-wrapper";
// Example icon from react-icons
import { LandingPage } from "@/components/component/landing-page";
import { TextDetector } from "@/components/component/text-detector";
import { Warning } from "@/components/component/warning";
import { Uses } from "@/components/component/uses";
import ServiceCard from "@/components/component/service-card";
import { FAQ } from "@/components/component/faq";
import {
  FaLanguage,
  FaBook,
  FaCheck,
  FaParagraph,
  FaBookOpen,
} from "react-icons/fa";

export const metadata = {
  title: "AI Content Detector | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  description:
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    " AI Content Detector helps you identify AI-generated content quickly and efficiently. Detect paraphrased, plagiarized, or AI-generated text with high accuracy.",
  keywords:
    "AI Content Detector, AI-generated content, text detection, AI text checker, plagiarism detection, paraphrasing detection, grammar checker, " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "",
  author: process.env.NEXT_PUBLIC_AUTHOR_NAME,

  // Open Graph Meta Tags (for social media previews)
  "og:title": "AI Content Detector | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "og:description":
    "Use " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s AI Content Detector to identify AI-generated, paraphrased, or plagiarized content. Ensure the authenticity of your text with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    ".",
  "og:image": "/images/ai-content-detector.png",
  "og:url": process.env.NEXT_PUBLIC_BASE_WEB_URL + "/ai-content-detector",
  "og:type": "website", // Specifies that the page is a website

  // Twitter Card Meta Tags
  "twitter:card": "summary_large_image",
  "twitter:title":
    "AI Content Detector | " + process.env.NEXT_PUBLIC_WEBAPP_NAME,
  "twitter:description":
    "Detect AI-generated, paraphrased, and plagiarized content with " +
    process.env.NEXT_PUBLIC_WEBAPP_NAME +
    "'s powerful AI Content Detector.",
  "twitter:image": "/images/ai-content-detector.png",

  // Additional SEO tags
  robots: "index, follow", // Ensure search engines index and follow this page
  canonical: process.env.NEXT_PUBLIC_BASE_WEB_URL + "/ai-content-detector", // Prevent duplicate content issues

  structuredData: {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI Content Detection",
    provider: {
      "@type": "Organization",
      name: process.env.NEXT_PUBLIC_WEBAPP_NAME,
      url: process.env.NEXT_PUBLIC_BASE_WEB_URL,
      logo: "/images/logo.svg",
      sameAs: [
        "https://facebook.com/yourbrand",
        "https://twitter.com/yourbrand",
        "https://linkedin.com/company/yourbrand",
      ],
    },
    description:
      process.env.NEXT_PUBLIC_WEBAPP_NAME +
      " provides AI content detection services, allowing users to identify AI-generated text quickly.",
    areaServed: "Global",
    availableLanguage: ["English"],
  },
};
export default function MainPage() {
  const ServiceText = [
    "Paraphraser",
    "Grammer Checker",
    "Plagiarism Checker",
    "Summarizer",
    "Translator",
  ];
  const ServicePaths = [
    "/paraphraser",
    "/grammar-checker",
    "/plagiarism-checker",
    "/summarizer",
    "/translator",
  ];
  const ServiceIcons = [FaParagraph, FaBook, FaCheck, FaBookOpen, FaLanguage];
  return (
    <LayoutWrapper>
      <div className="max-w-8xl mx-auto md:mt-20 ">
        <div className="pt-8">
          <TextDetector />
          <div className="mt-6 max-w-6xl mx-auto">
            <Warning />
          </div>
          <Uses className="p-10 mt-8" />
        </div>
        <dir className="py-8 bg-gradient-to-t bg-primary-foreground">
          <div className="text-center mb-4 ">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-4xl m-20">
              More Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 pl-12 pr-12 ">
            {ServiceText.map((text, index) => (
              <ServiceCard
                key={index}
                icon={ServiceIcons[index]}
                text={text}
                href={ServicePaths[index]}
              />
            ))}
          </div>
        </dir>
        <FAQ />
      </div>
    </LayoutWrapper>
  );
}
