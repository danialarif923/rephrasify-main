"use client";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

import Image from "next/image";
import Link from "next/link";
import { features } from "@/static/landing";
import { reasons, values } from "@/static/about";
import { useToken } from "@/store/store";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

export function About() {
  const [activeTab, setActiveTab] = useState("mission");
  const controls = useAnimation();

  const [ref1, inView1] = useInView({ threshold: 0.2 });
  const [ref2, inView2] = useInView({ threshold: 0.2 });
  const [ref3, inView3] = useInView({ threshold: 0.2 });
  const [ref4, inView4] = useInView({ threshold: 0.2 });
  const [ref5, inView5] = useInView({ threshold: 0.2 });
  const { token } = useToken();
  useEffect(() => {
    if (inView1) {
      controls.start("visible");
    }
  }, [controls, inView1]);

  useEffect(() => {
    if (inView2) {
      controls.start("visible");
    }
  }, [controls, inView2]);

  useEffect(() => {
    if (inView3) {
      controls.start("visible");
    }
  }, [controls, inView3]);
  useEffect(() => {
    if (inView4) {
      controls.start("visible");
    }
  }, [controls, inView4]);
  useEffect(() => {
    if (inView5) {
      controls.start("visible");
    }
  }, [controls, inView5]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const slideInRight = {
    hidden: { opacity: 0, x: 100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const stepCardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  const containerVariants = {
    visible: {
      transition: {
        staggerChildren: 0.2, // Adjust to control the delay between items appearing
      },
    },
  };

  const featureCardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };
  const router = useRouter();
  const { theme } = useTheme();
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-cyan-500 to-indigo-600">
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
            <Button className="bg-white text-cyan-500 hover:bg-blue-50">
              <Link href="/register">Try for Free</Link>
            </Button>
          )}
        </nav>
      </header>
      <main className="container mx-auto px-4 py-8">
        <motion.section
          initial="hidden"
          animate={inView1 ? "visible" : "hidden"}
          variants={fadeInUp}
          ref={ref1}
          className="text-center py-20"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in-up">
            About AI Plagiarism Checker And Refiner
          </h1>
          <p className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
            Revolutionizing the Way You Write
          </p>
          <Button
            size="lg"
            className="bg-white text-cyan-500 hover:bg-blue-50 animate-fade-in-up animation-delay-400"
          >
            <Link href="/login"> Discover Our Story</Link>
          </Button>
        </motion.section>

        <section
          className={`${
            theme === "dark" ? "bg-gray-800" : "bg-white"
          } rounded-lg shadow-xl p-8 mb-12 transform hover:scale-105 transition-all duration-300`}
        >
          <Tabs
            defaultValue={activeTab}
            className="w-full"
            onValueChange={setActiveTab}
          >
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="mission">Our Mission</TabsTrigger>
              <TabsTrigger value="vision">Our Vision</TabsTrigger>
            </TabsList>
            <TabsContent value="mission">
              <motion.div
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={slideInLeft}
                ref={ref1}
              >
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg mb-4">
                  At AI Plagiarism Checker And Refiner, we are passionate about making high-quality
                  writing accessible to everyone. Our mission is to empower
                  writers, students, professionals, and content creators by
                  providing AI-driven tools that enhance the clarity, accuracy,
                  and originality of their work.
                </p>
                <p className="text-lg">
                  Whether you're crafting a research paper, preparing a business
                  report, or simply polishing your next blog post, AI Plagiarism Checker And Refiner is
                  here to help you every step of the way.
                </p>
              </motion.div>
            </TabsContent>
            <TabsContent value="vision">
              <motion.div
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={slideInRight}
                ref={ref1}
              >
                <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                <p className="text-lg mb-4">
                  We envision a world where everyone, regardless of their
                  background or expertise, can produce well-written,
                  professional content. Through our powerful suite of AI tools,
                  we aim to streamline the writing process, ensuring that every
                  piece of content meets the highest standards of quality,
                  originality, and effectiveness.
                </p>
                <p className="text-lg">
                  At AI Plagiarism Checker And Refiner, we believe in removing the barriers that often
                  come with writing. Our platform is designed to be intuitive
                  and user-friendly, allowing you to focus on your ideas while
                  we handle the technical details—grammar, paraphrasing,
                  plagiarism checks, and more.
                </p>
              </motion.div>
            </TabsContent>
          </Tabs>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Who We Are</h2>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <motion.div
                initial="hidden"
                animate={inView2 ? "visible" : "hidden"}
                variants={slideInLeft}
                ref={ref2}
                className="grid grid-cols-1 md:grid-cols-2"
              >
                <div className="p-6">
                  <p className="text-lg mb-4">
                    AI Plagiarism Checker And Refiner was born out of a need to simplify the writing
                    process in an era of digital content overload. Our team
                    consists of AI enthusiasts, linguists, writers, and tech
                    professionals who are dedicated to creating solutions that
                    are both advanced and easy to use.
                  </p>
                  <p className="text-lg">
                    We understand the challenges that come with writing, whether
                    it's struggling with grammar, managing the risk of
                    plagiarism, or finding the right words to convey your ideas.
                    That's why we've designed AI Plagiarism Checker And Refiner—to give you the tools
                    you need to write with confidence and precision.
                  </p>
                </div>
                <div className="bg-gradient-to-br from-green-400 via-cyan-500 to-indigo-600 p-6 flex items-center justify-center">
                  <Image
                    src="/images/cleartext.png"
                    alt=" AI Plagiarism Checker And Refiner Team"
                    width={400}
                    height={300}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </motion.div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">What We Do</h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate={inView3 ? "visible" : "hidden"}
            ref={ref3}
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div key={index} variants={featureCardVariants}>
                <FeatureCard
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">
            Our Core Values
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate={inView4 ? "visible" : "hidden"}
            ref={ref4}
            variants={containerVariants}
          >
            {values.map((value, index) => (
              <motion.div key={index} variants={stepCardVariants}>
                <ValueCard
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Our Story</h2>
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1">
                  <p className="text-lg mb-4">
                    AI Plagiarism Checker And Refiner began as a simple idea: to help writers improve
                    their content with minimal effort. As AI technologies
                    advanced, we saw the potential to offer more than just basic
                    grammar checking tools.
                  </p>
                  <p className="text-lg mb-4">
                    We wanted to create a platform that could support every part
                    of the writing process, from detecting plagiarism to
                    translating text for global audiences.
                  </p>
                  <p className="text-lg">
                    Today, AI Plagiarism Checker And Refiner is used by thousands of writers, students,
                    businesses, and academics worldwide, who rely on us to
                    streamline their writing process and ensure high-quality
                    results.
                  </p>
                </div>
                <div className="flex-1">
                  <Image
                    src="/images/story.png"
                    alt=" AI Plagiarism Checker And Refiner Journey"
                    width={500}
                    height={300}
                    className="rounded-lg shadow-lg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">
            Why Choose AI Plagiarism Checker And Refiner?
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate={inView5 ? "visible" : "hidden"}
            ref={ref5}
            variants={containerVariants}
          >
            {reasons.map((reason, index) => (
              <motion.div key={index} variants={slideInRight}>
                <ReasonCard
                  icon={reason.icon}
                  title={reason.title}
                  description={reason.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        {!token && (
          <section className="text-center py-12 bg-white rounded-lg shadow-xl">
            <h2 className="text-3xl font-bold text-cyan-500 mb-6">
              Join Us Today
            </h2>
            <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
              Start your journey with AI Plagiarism Checker And Refiner and see how easy writing can be
              when you have the right tools by your side. Sign up today and take
              your writing to the next level with AI-driven precision, security,
              and ease.
            </p>
            <Button
              size="lg"
              className="bg-cyan-500 text-white hover:bg-blue-700"
            >
              <Link href={"/register"}>Get Started Now</Link>
            </Button>
          </section>
        )}
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <Card className="transform transition-all hover:scale-105 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
}

function ValueCard({ icon, title, description }) {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Card className="cursor-pointer transform transition-all hover:scale-105 hover:shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {icon}
              <span>{title}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p>{description}</p>
          </CardContent>
        </Card>
      </HoverCardTrigger>
      <HoverCardContent className="w-80">
        <h3 className="font-bold mb-2">{title}</h3>
        <p>{description}</p>
        <p className="mt-2 text-sm text-gray-500">
          Learn how we embody this value in our daily operations and product
          development.
        </p>
      </HoverCardContent>
    </HoverCard>
  );
}

function ReasonCard({ icon, title, description }) {
  return (
    <Card className="transform transition-all hover:scale-105 hover:shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          <span>{title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
}
