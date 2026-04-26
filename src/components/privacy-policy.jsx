"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ChevronRight, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useToken } from "@/store/store";
import { useRouter } from "next/navigation";

export function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("");
  const { token } = useToken();
  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "information-we-collect", title: "Information We Collect" },
    { id: "how-we-use-your-information", title: "How We Use Your Information" },
    {
      id: "sharing-and-disclosure",
      title: "Sharing and Disclosure of Your Information",
    },
    { id: "data-security", title: "Data Security and Protection" },
    { id: "cookies", title: "Cookies and Tracking Technologies" },
    { id: "data-rights", title: "Your Data Rights" },
    { id: "third-party-links", title: "Third-Party Links and Services" },
    { id: "childrens-privacy", title: "Children's Privacy" },
    { id: "changes", title: "Changes to This Privacy Policy" },
    // { id: "contact-us", title: "Contact Us" },
  ];
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600">
      <header className="p-4 sticky top-0 bg-white/10 backdrop-blur-md z-50">
        <nav className="container mx-auto flex justify-between items-center">
          <div
            onClick={() => router.push("/")}
            className="flex items-center space-x-4 cursor-pointer"
          >
            <Image
              src="/images/logo_white.svg"
              alt="logo"
              width={30}
              height={30}
              className="inline-block"
            />
            <div className="text-white text-2xl font-bold"> AI Plagiarism Checker And Refiner</div>
          </div>
          <div className="space-x-4 hidden md:flex">
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <Link href={"/"}>Home</Link>
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <Link href={"/#features"}>Features</Link>
            </Button>

            <Button variant="ghost" className="text-white hover:bg-white/20">
              <Link href={"/#pricing"}>Pricing</Link>
            </Button>
            <Button variant="ghost" className="text-white hover:bg-white/20">
              <Link href={"/contact-us"}>Contact</Link>
            </Button>
          </div>
          {!token && (
            <Button className="bg-white text-blue-600 hover:bg-blue-50">
              <Link href="/register">Try for Free</Link>
            </Button>
          )}
        </nav>
      </header>
      <main className="container mx-auto px-4 py-8">
        <Card className=" backdrop-blur-md shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">
              AI Plagiarism Checker And Refiner Privacy Policy
            </CardTitle>
            <p className="text-center text-gray-600 mt-2">
              Last updated: May 15, 2026
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <nav className="md:col-span-1">
                <h2 className="text-xl font-semibold mb-4">
                  Table of Contents
                </h2>
                <ul className="space-y-2">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-blue-600 hover:underline flex items-center"
                        onClick={() => setActiveSection(section.id)}
                      >
                        <ChevronRight className="w-4 h-4 mr-1" />
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="md:col-span-3">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="introduction" id="introduction">
                    <AccordionTrigger>Introduction</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        At AI Plagiarism Checker And Refiner, we respect your privacy and are committed
                        to protecting the personal information you share with
                        us. This Privacy Policy explains how we collect, use,
                        and disclose your data, ensuring that your information
                        is handled securely and transparently. By using our
                        platform, you agree to the collection and use of your
                        data in accordance with this policy.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="information-we-collect"
                    id="information-we-collect"
                  >
                    <AccordionTrigger>Information We Collect</AccordionTrigger>
                    <AccordionContent>
                      <h3 className="font-semibold mb-2">
                        Personal Information
                      </h3>
                      <p>
                        This includes identifiable data such as name, email
                        address, payment information, and contact preferences.
                      </p>
                      <h3 className="font-semibold mt-4 mb-2">
                        Non-Personal Information
                      </h3>
                      <p>
                        This includes IP address, browser type, operating
                        system, pages visited, and time spent on the site.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="how-we-use-your-information"
                    id="how-we-use-your-information"
                  >
                    <AccordionTrigger>
                      How We Use Your Information
                    </AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          To provide services like AI detection, grammar
                          checking, or plagiarism analysis.
                        </li>
                        <li>
                          To improve our platform by analyzing how users
                          interact with the site.
                        </li>
                        <li>
                          To process payments for subscriptions and
                          transactions.
                        </li>
                        <li>
                          To provide customer support and respond to inquiries.
                        </li>
                        <li>
                          To send updates, promotional materials, or
                          service-related messages (with opt-out options).
                        </li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="sharing-and-disclosure"
                    id="sharing-and-disclosure"
                  >
                    <AccordionTrigger>
                      Sharing and Disclosure of Your Information
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>We may share your information with:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          Trusted third parties (e.g., payment processors) to
                          support platform functionality.
                        </li>
                        <li>
                          Legal authorities if required by law, regulation, or
                          legal process.
                        </li>
                        <li>
                          Potential buyers in case of a business transfer,
                          merger, or acquisition.
                        </li>
                      </ul>
                      <p className="mt-4">
                        We assure you that AI Plagiarism Checker And Refiner will never sell your
                        personal information to third parties for marketing
                        purposes.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="data-security" id="data-security">
                    <AccordionTrigger>
                      Data Security and Protection
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>We protect your data through:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          Encryption of sensitive information using SSL
                          technology.
                        </li>
                        <li>
                          Strict access controls and robust security measures.
                        </li>
                        <li>
                          Data retention policies that limit storage to
                          necessary periods.
                        </li>
                      </ul>
                      <p className="mt-4">
                        While no system can guarantee complete security, we
                        follow industry best practices to safeguard your
                        information.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="cookies" id="cookies">
                    <AccordionTrigger>
                      Cookies and Tracking Technologies
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        We use cookies to track user activity, preferences, and
                        interactions with the platform. This includes:
                      </p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Session cookies</li>
                        <li>Preference cookies</li>
                        <li>
                          Third-party analytics cookies (e.g., Google Analytics)
                        </li>
                      </ul>
                      <p className="mt-4">
                        You can adjust your cookie settings via your browser,
                        but this may affect the platform's functionality.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="data-rights" id="data-rights">
                    <AccordionTrigger>Your Data Rights</AccordionTrigger>
                    <AccordionContent>
                      <p>Under data protection laws, you have the right to:</p>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>Access your personal data</li>
                        <li>Correct inaccurate or incomplete data</li>
                        <li>Request deletion of your personal data</li>
                        <li>Restrict how we process your data</li>
                        <li>
                          Request a copy of your data in a structured,
                          machine-readable format
                        </li>
                        <li>Opt-out of marketing communications</li>
                      </ul>
                      <p className="mt-4">
                        To exercise these rights, please contact us using the
                        information provided in the Contact Us section.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="third-party-links"
                    id="third-party-links"
                  >
                    <AccordionTrigger>
                      Third-Party Links and Services
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Our platform may contain links to external websites or
                        services not operated by AI Plagiarism Checker And Refiner. We are not
                        responsible for the privacy practices of these
                        third-party sites and advise you to read their privacy
                        policies before engaging with them.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="childrens-privacy"
                    id="childrens-privacy"
                  >
                    <AccordionTrigger>Children's Privacy</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        AI Plagiarism Checker And Refiner does not knowingly collect personal
                        information from children under 13. If we become aware
                        that we have collected personal data from a child
                        without parental consent, we will take steps to delete
                        that information promptly.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="changes" id="changes">
                    <AccordionTrigger>
                      Changes to This Privacy Policy
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        We may update this Privacy Policy from time to time to
                        reflect changes in our practices or legal obligations.
                        The updated policy will be posted on this page, with the
                        effective date listed at the top. We encourage users to
                        review the Privacy Policy periodically to stay informed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  {/* <AccordionItem value="contact-us" id="contact-us">
                    <AccordionTrigger>Contact Us</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        If you have any questions or concerns about our Privacy
                        Policy, please contact us:
                      </p>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center">
                          <Mail className="w-5 h-5 mr-2" />
                          <a
                            href="mailto:privacy@cleartext.ai"
                            className="text-blue-600 hover:underline"
                          >
                            privacy@cleartext.ai
                          </a>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-5 h-5 mr-2" />
                          <span>123 AI Street, Tech City, TC 12345</span>
                        </div>
                      </div>
                      <p className="mt-4">
                        You can also reach us through our{" "}
                        <Link
                          href="/contact"
                          className="text-blue-600 hover:underline"
                        >
                          Contact Us
                        </Link>{" "}
                        page for quick access to further support.
                      </p>
                    </AccordionContent>
                  </AccordionItem> */}
                </Accordion>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <a href="/terms-of-service" className="hover:underline">
              Terms of Service
            </a>
            <a href="/privacy-policy" className="hover:underline">
              Privacy Policy
            </a>
          </div>
          <div className="mt-4 text-center text-sm">
            &copy; 2026 AI Plagiarism Checker And Refiner. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
