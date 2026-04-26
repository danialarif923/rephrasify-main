/* eslint-disable jsx-a11y/alt-text */
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-muted py-12 w-full">
      <div className="container max-w-7xl mx-auto flex flex-col items-center justify-between gap-8 px-4 md:flex-row">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Image
            src="/images/logo.svg"
            width={30}
            height={30}
            alt="App Logo"
            className="w-[30px] h-[30px] object-contain"
          />

          <span>&copy; 2026 AI Plagiarism Checker And Refiner</span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <Link href="/about" className="hover:underline" prefetch={false}>
            About
          </Link>
          <Link
            href="/privacy-policy"
            className="hover:underline"
            prefetch={false}
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms-of-service"
            className="hover:underline"
            prefetch={false}
          >
            Terms of Service
          </Link>
          <Link href="/contact-us" className="hover:underline" prefetch={false}>
            Contact Us
          </Link>
        </div>
      </div>
    </footer>
  );
}
