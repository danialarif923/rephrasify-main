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
import { useToken } from "@/store/store";
import Image from "next/image";
import { useRouter } from "next/navigation";

export function TermsOfService() {
  const [activeSection, setActiveSection] = useState("");
  const { token } = useToken();
  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "use-of-services", title: "Use of Our Services" },
    { id: "user-responsibilities", title: "User Responsibilities" },
    { id: "account-security", title: "Account Creation and Security" },
    { id: "fees-payments", title: "Fees and Payments" },
    { id: "intellectual-property", title: "Intellectual Property Rights" },
    { id: "user-generated-content", title: "User-Generated Content" },
    { id: "termination", title: "Termination" },
    { id: "limitations-liability", title: "Limitations of Liability" },
    { id: "indemnification", title: "Indemnification" },
    { id: "modifications", title: "Modifications to the Service" },
    { id: "governing-law", title: "Governing Law" },
    { id: "dispute-resolution", title: "Dispute Resolution" },
    { id: "changes-to-terms", title: "Changes to These Terms" },
    { id: "contact-us", title: "Contact Us" },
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
        <Card className="backdrop-blur-md shadow-xl">
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">
              AI Plagiarism Checker And Refiner Terms of Service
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
                        Welcome to AI Plagiarism Checker And Refiner! By accessing or using any part of
                        our services, you agree to be bound by these Terms of
                        Service. If you do not agree with any part of these
                        Terms, you may not use our platform. These Terms outline
                        the rights and responsibilities of both AI Plagiarism Checker And Refiner and
                        its users.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="use-of-services" id="use-of-services">
                    <AccordionTrigger>Use of Our Services</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        You agree to use the AI Plagiarism Checker And Refiner services only for lawful
                        purposes. You are prohibited from using the platform in
                        a manner that could harm the service, its users, or
                        interfere with its operation. Users must be at least 13
                        years old (or the relevant age of consent in their
                        jurisdiction) to use our services.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="user-responsibilities"
                    id="user-responsibilities"
                  >
                    <AccordionTrigger>User Responsibilities</AccordionTrigger>
                    <AccordionContent>
                      <ul className="list-disc pl-5 space-y-2">
                        <li>
                          Provide accurate and up-to-date information when
                          creating an account or using the platform.
                        </li>
                        <li>
                          Ensure that your use of the platform complies with
                          local, national, and international laws.
                        </li>
                        <li>
                          Do not engage in activities such as spamming, reverse
                          engineering the platform, or using it to infringe on
                          others' intellectual property.
                        </li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="account-security" id="account-security">
                    <AccordionTrigger>
                      Account Creation and Security
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        You are responsible for maintaining the confidentiality
                        of your login credentials and for all activities that
                        occur under your account. You agree to notify us
                        immediately if you suspect any unauthorized access to
                        your account.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="fees-payments" id="fees-payments">
                    <AccordionTrigger>Fees and Payments</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        All payments for subscriptions to premium services are
                        due in advance. You are responsible for providing
                        accurate payment details, and any recurring subscription
                        fees will be charged automatically unless you cancel
                        your subscription.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="intellectual-property"
                    id="intellectual-property"
                  >
                    <AccordionTrigger>
                      Intellectual Property Rights
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        All content and software on the platform is the
                        intellectual property of AI Plagiarism Checker And Refiner or its licensors.
                        Users are granted a limited, non-exclusive license to
                        use the platform, but may not copy, modify, distribute,
                        or reverse-engineer any part of the service without
                        explicit permission.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="user-generated-content"
                    id="user-generated-content"
                  >
                    <AccordionTrigger>User-Generated Content</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        By submitting content through AI Plagiarism Checker And Refiner, you grant us a
                        worldwide, non-exclusive, royalty-free license to
                        process and display that content solely for the purpose
                        of providing the service to you. You are responsible for
                        ensuring that any content you upload complies with
                        copyright and other laws.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="termination" id="termination">
                    <AccordionTrigger>Termination</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        AI Plagiarism Checker And Refiner reserves the right to terminate or suspend
                        your account at any time if we believe you have violated
                        these Terms or engaged in unlawful activities. Upon
                        termination, you will no longer have access to your
                        account or any data associated with it.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="limitations-liability"
                    id="limitations-liability"
                  >
                    <AccordionTrigger>
                      Limitations of Liability
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        The platform is provided "as is" without warranties of
                        any kind. AI Plagiarism Checker And Refiner is not liable for any indirect,
                        incidental, or consequential damages that arise from the
                        use of the platform. In any event, AI Plagiarism Checker And Refiner's
                        liability is capped at the amount the user has paid to
                        the platform within the last 12 months.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="indemnification" id="indemnification">
                    <AccordionTrigger>Indemnification</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        You agree to indemnify and hold AI Plagiarism Checker And Refiner harmless from
                        any claims, damages, or losses arising from your use of
                        the platform or violation of these Terms.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="modifications" id="modifications">
                    <AccordionTrigger>
                      Modifications to the Service
                    </AccordionTrigger>
                    <AccordionContent>
                      <p>
                        AI Plagiarism Checker And Refiner reserves the right to modify or discontinue
                        the platform or any part of it without prior notice. If
                        significant changes are made, users will be notified in
                        advance.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="governing-law" id="governing-law">
                    <AccordionTrigger>Governing Law</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        These Terms are governed by the laws of the United
                        Kingdom. All disputes will be resolved in the courts of
                        the United Kingdom.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem
                    value="dispute-resolution"
                    id="dispute-resolution"
                  >
                    <AccordionTrigger>Dispute Resolution</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        Disputes may be resolved through binding arbitration
                        instead of in court. Users agree not to participate in
                        class-action lawsuits related to the platform.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="changes-to-terms" id="changes-to-terms">
                    <AccordionTrigger>Changes to These Terms</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        AI Plagiarism Checker And Refiner may modify these Terms from time to time.
                        Users will be notified of significant changes.
                        Continuing to use the platform after changes are made
                        signifies acceptance of the new Terms.
                      </p>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="contact-us" id="contact-us">
                    <AccordionTrigger>Contact Us</AccordionTrigger>
                    <AccordionContent>
                      <p>
                        If you have any questions or concerns about our Terms of
                        Service, please contact us:
                      </p>
                      <div className="mt-4 space-y-2">
                        <div className="flex items-center">
                          <Mail className="w-5 h-5 mr-2" />
                          <a
                            href="mailto:support@cleartext.ai"
                            className="text-blue-600 hover:underline"
                          >
                            support@cleartext.ai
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
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-4">
            <a href="#" className="hover:underline">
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
