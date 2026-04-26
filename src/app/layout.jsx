import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";

const inter = Inter({ subsets: ["latin"] });

// Safe env fallbacks
const appName = process.env.NEXT_PUBLIC_WEBAPP_NAME || "AI App";
const baseUrl = process.env.NEXT_PUBLIC_BASE_WEB_URL || "http://localhost:3000";

export const metadata = {
  title: `${appName} | Elevate Your Writing with AI`,

  description: `${appName} empowers writers with AI tools including AI Detection, Paraphrasing, Plagiarism Checking, Grammar Correction, Translation, and Summarization.`,

  keywords: [
    appName,
    "AI Detection",
    "Paraphrasing Tool",
    "Plagiarism Checker",
    "Grammar Checker",
    "AI Writing Assistant",
    "Summarization Tool",
    "AI writing tools",
  ],

  authors: [{ name: `${appName} Team` }],

  openGraph: {
    title: `${appName} | AI Writing Tools`,
    description: `${appName} provides AI Detection, Paraphrasing, Plagiarism Checking, Grammar Correction, Translation, and Summarization tools.`,
    url: baseUrl,
    siteName: appName,
    type: "website",
    images: [
      {
        url: "/images/default-preview.jpg",
        width: 1200,
        height: 630,
        alt: `${appName} Preview`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${appName} | AI Writing Tools`,
    description: `Improve writing with AI detection, grammar correction, and plagiarism checking using ${appName}.`,
    images: [
      {
        url: `${baseUrl}/images/logo.svg`,
        width: 1200,
        height: 630,
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: baseUrl,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/images/fav_logo.svg" />
      </head>

      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
