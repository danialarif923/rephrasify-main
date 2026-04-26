"use client";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { LoginPromptDialog } from "../../micro-components/login-prompt-dialog";
import { useLoginPromptDialog } from "@/hooks/use-login-prompt-dialog";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export function LandingPage() {
  const { isOpen, openDialog, closeDialog, handleLogin } =
    useLoginPromptDialog();

  // Define refs for each section
  const heroRef = useRef(null);
  const featuresRef = useRef(null);
  const benefitsRef = useRef(null);
  const demoRef = useRef(null);
  const pricingRef = useRef(null);

  // Track if each section is in view
  const heroInView = useInView(heroRef, { once: true });
  const featuresInView = useInView(featuresRef, { once: true });
  const benefitsInView = useInView(benefitsRef, { once: true });
  const demoInView = useInView(demoRef, { once: true });
  const pricingInView = useInView(pricingRef, { once: true });

  return (
    <div className="flex flex-col ">
      <main className="flex-1">
        {/* Hero Section */}
        <motion.section
          ref={heroRef}
          initial={{ opacity: 0 }}
          animate={heroInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-[70%] mx-auto py-12 md:py-24 lg:py-32"
        >
          <motion.div
            className="container px-4 md:px-6"
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <motion.h1
                    initial={{ opacity: 0, x: -100 }}
                    animate={heroInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none"
                  >
                    Elevate Your Content with AI
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0, x: -100 }}
                    animate={heroInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="max-w-[600px] text-muted-foreground md:text-xl"
                  >
                    Our AI-powered content enhancement tool helps you write
                    better, faster, and more effectively. From grammar checking
                    to plagiarism detection, we've got you covered.
                  </motion.p>
                </div>
                <motion.div
                  className="flex flex-col gap-2 min-[400px]:flex-row"
                  initial={{ opacity: 0 }}
                  animate={heroInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.5, duration: 0.7 }}
                >
                  <Button
                    onClick={openDialog}
                    className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  >
                    <Link href="#"> Try it Now</Link>
                  </Button>
                  <Link
                    href="#"
                    className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  >
                    Learn More
                  </Link>
                </motion.div>
              </div>
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={heroInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <Image
                  src="/landing/1.webp"
                  alt="Hero"
                  width="550"
                  height="550"
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Features Section */}
        <motion.section
          ref={featuresRef}
          initial={{ opacity: 0 }}
          animate={featuresInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-full py-12 md:py-24 lg:py-32 bg-gray-800"
        >
          <div className="container w-[70%] mx-auto px-4 md:px-6">
            <motion.div
              className="flex flex-col items-center justify-center space-y-4 text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-white px-3 py-1 text-sm">
                  Key Features
                </div>
                <h2 className="text-3xl font-bold text-white tracking-tighter sm:text-5xl">
                  Enhance Your Content with AI
                </h2>
                <p className="max-w-[900px] text-gray-300 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our AI-powered content enhancement tool offers a range of
                  features to help you write better, faster, and more
                  effectively.
                </p>
              </div>
            </motion.div>
            <motion.div
              className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12"
              initial={{ opacity: 0, y: 50 }}
              animate={featuresInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold text-white">
                        Grammar Checking
                      </h3>
                      <p className="text-gray-300">
                        Catch and fix grammar errors in your writing with our
                        advanced AI-powered grammar checker.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div className="grid gap-1">
                      <h3 className="text-xl font-bold text-white">
                        Paraphrasing
                      </h3>
                      <p className="text-gray-300">
                        Rephrase your text to improve clarity and readability
                        without changing the meaning.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={featuresInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Image
                  src="/landing/2.png"
                  alt="Features"
                  width="550"
                  height="310"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Benefits Section */}
        <motion.section
          ref={benefitsRef}
          initial={{ opacity: 0 }}
          animate={benefitsInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-full py-12 md:py-24 lg:py-32"
        >
          <div className="container w-[70%] mx-auto grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={benefitsInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-2"
            >
              <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                Unlock the Power of AI-Powered Content Enhancement
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our AI-powered content enhancement tool helps you write better,
                faster, and more effectively. Improve your writing, save time,
                and ensure the originality of your content.
              </p>
            </motion.div>
            <motion.div
              className="flex flex-col gap-2 min-[400px]:flex-row lg:justify-end"
              initial={{ opacity: 0, y: 50 }}
              animate={benefitsInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <Button
                onClick={openDialog}
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                <Link href="#"> Try it Now</Link>
              </Button>
              <LoginPromptDialog
                isOpen={isOpen}
                onClose={closeDialog}
                onLogin={handleLogin}
              />
              <Link
                href="#"
                className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
              >
                Learn More
              </Link>
            </motion.div>
          </div>
        </motion.section>

        {/* Demo Section */}
        <motion.section
          ref={demoRef}
          initial={{ opacity: 0 }}
          animate={demoInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-full py-12 md:py-24 lg:py-32 bg-muted"
        >
          <div className="container w-[70%] mx-auto px-4 md:px-6">
            <motion.div
              className="flex flex-col items-center justify-center space-y-4 text-center"
              initial={{ opacity: 0, y: 50 }}
              animate={demoInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  Try it Yourself
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  See Our AI in Action
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Experience the power of our AI-powered content enhancement
                  tool by trying it out for yourself. Simply enter your text and
                  see the magic happen.
                </p>
              </div>
              <div className="mx-auto w-full max-w-2xl space-y-2">
                <form className="flex gap-2">
                  <Textarea
                    placeholder="Enter your text here..."
                    className="max-w-lg flex-1 rounded-md border border-input bg-background p-3 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  />
                  <Button type="submit">
                    <Link href={"/ai-detector?data=Data"}>Enhance</Link>
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* Pricing Section */}
        <motion.section
          ref={pricingRef}
          initial={{ opacity: 0 }}
          animate={pricingInView ? { opacity: 1 } : {}}
          transition={{ duration: 1 }}
          className="w-full py-12 md:py-24 lg:py-32"
        >
          <section className="py-12 md:py-20 lg:py-24">
            <div className="container w-[100%] mx-auto px-4 md:px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="bg-card rounded-xl p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Free</h3>
                  <p className="text-muted-foreground">Get started for free</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold">$0</p>
                  <p className="text-muted-foreground">per month</p>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>2,000 Credit limit</li>
                  <li>10 checks per month</li>
                  <li>No plagiarism reports</li>
                  <li>No priority support</li>
                  <li>No API access</li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={openDialog}
                >
                  Start for Free
                </Button>
                <LoginPromptDialog
                  isOpen={isOpen}
                  onClose={closeDialog}
                  onLogin={handleLogin}
                />
              </div>
              <div className="bg-card rounded-xl p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Basic</h3>
                  <p className="text-muted-foreground">For individuals</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold">$9</p>
                  <p className="text-muted-foreground">per month</p>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>20,000 Credit limit</li>
                  <li>100 checks per month</li>
                  <li>Plagiarism reports</li>
                  <li>No priority support</li>
                  <li>No API access</li>
                </ul>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={openDialog}
                >
                  Get Basic
                </Button>
                <LoginPromptDialog
                  isOpen={isOpen}
                  onClose={closeDialog}
                  onLogin={handleLogin}
                />
              </div>
              <div className="bg-secondary rounded-xl p-6 space-y-4 text-secondary-foreground">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Pro</h3>
                  <p className="text-secondary-foreground">For teams</p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold">$19</p>
                  <p className="text-secondary-foreground">per month</p>
                </div>
                <ul className="space-y-2 text-secondary-foreground">
                  <li>Unlimited Credit limit</li>
                  <li>Unlimited checks</li>
                  <li>Plagiarism reports</li>
                  <li>Priority support</li>
                  <li>API access</li>
                </ul>
                <Button variant="solid" className="w-full" onClick={openDialog}>
                  Get Pro
                </Button>
                <LoginPromptDialog
                  isOpen={isOpen}
                  onClose={closeDialog}
                  onLogin={handleLogin}
                />
              </div>
              <div className="bg-card rounded-xl p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Enterprise</h3>
                  <p className="text-muted-foreground">
                    For large organizations
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-bold">Contact us</p>
                  <p className="text-muted-foreground">for pricing</p>
                </div>
                <ul className="space-y-2 text-muted-foreground">
                  <li>Unlimited Credit limit</li>
                  <li>Unlimited checks</li>
                  <li>Plagiarism reports</li>
                  <li>Priority support</li>
                  <li>API access</li>
                </ul>
                <Button variant="outline" className="w-full">
                  <Link href={"/contact-us"}>Contact Sales</Link>
                </Button>
              </div>
            </div>
          </section>
          <section className="py-12 md:py-20 lg:py-24 bg-muted">
            <div className="container w-[100%] mx-auto px-4 md:px-6">
              <div className="max-w-4xl mx-auto space-y-8">
                <div className="space-y-4 text-center">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                    Feature Comparison
                  </h2>
                  <p className="text-muted-foreground md:text-xl">
                    See how our plans stack up against each other.
                  </p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="border-b">
                        <th className="py-4 pr-4 font-medium">Feature</th>
                        <th className="py-4 pr-4 font-medium">Free</th>
                        <th className="py-4 pr-4 font-medium">Basic</th>
                        <th className="py-4 pr-4 font-medium">Pro</th>
                        <th className="py-4 pr-4 font-medium">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="py-4 pr-4">Credit Limit</td>
                        <td className="py-4 pr-4">100</td>
                        <td className="py-4 pr-4">20,000</td>
                        <td className="py-4 pr-4">Unlimited</td>
                        <td className="py-4 pr-4">Unlimited</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-4 pr-4">Checks per Month</td>
                        <td className="py-4 pr-4">10</td>
                        <td className="py-4 pr-4">100</td>
                        <td className="py-4 pr-4">Unlimited</td>
                        <td className="py-4 pr-4">Unlimited</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-4 pr-4">Plagiarism Reports</td>
                        <td className="py-4 pr-4">No</td>
                        <td className="py-4 pr-4">Yes</td>
                        <td className="py-4 pr-4">Yes</td>
                        <td className="py-4 pr-4">Yes</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-4 pr-4">Priority Support</td>
                        <td className="py-4 pr-4">No</td>
                        <td className="py-4 pr-4">No</td>
                        <td className="py-4 pr-4">Yes</td>
                        <td className="py-4 pr-4">Yes</td>
                      </tr>
                      <tr className="border-b">
                        <td className="py-4 pr-4">API Access</td>
                        <td className="py-4 pr-4">No</td>
                        <td className="py-4 pr-4">No</td>
                        <td className="py-4 pr-4">Yes</td>
                        <td className="py-4 pr-4">Yes</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </motion.section>
      </main>
    </div>
  );
}
