"use client";
import { motion, useAnimation } from "framer-motion";
import React, { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertTriangle,
  Edit3,
  Search,
  Globe,
  CheckCircle,
  FileText,
  ArrowRight,
  Upload,
  MousePointer,
  Clock,
  Shield,
} from "lucide-react";
import Image from "next/image";
import {
  features,
  audienceCards,
  toolCards,
  steps,
  benefits,
  faqs,
  pricingPlans,
  testimonials,
} from "@/static/landing";
import { useLoginPromptDialog } from "@/hooks/use-login-prompt-dialog";
import { LoginPromptDialog } from "../micro-components/login-prompt-dialog";
import { useToken } from "@/store/store";
import Link from "next/link";

export function LandingPageComponent() {
  const controls = useAnimation();
  const [ref1, inView1] = useInView({ threshold: 0.2 });
  const [ref2, inView2] = useInView({ threshold: 0.2 });
  const [ref3, inView3] = useInView({ threshold: 0.2 });
  const [ref4, inView4] = useInView({ threshold: 0.2 });
  const [ref5, inView5] = useInView({ threshold: 0.2 });
  const [ref6, inView6] = useInView({ threshold: 0.2 });
  const [ref7, inView7] = useInView({ threshold: 0.2 });
  const [ref8, inView8] = useInView({ threshold: 0.2 });
  const { token, setToken } = useToken();
  // Trigger animation when the section comes into view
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
  useEffect(() => {
    if (inView6) {
      controls.start("visible");
    }
  }, [controls, inView6]);
  useEffect(() => {
    if (inView7) {
      controls.start("visible");
    }
  }, [controls, inView7]);
  useEffect(() => {
    if (inView8) {
      controls.start("visible");
    }
  }, [controls, inView8]);
  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, [setToken]);
  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };
  const zoomIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -100 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const containerVariants = {
    visible: {
      transition: {
        staggerChildren: 0.3, // Adjust the value for slower/faster stagger
      },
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
  const bounceIn = {
    hidden: { opacity: 0, scale: 0.3 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 20,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const benefitCardVariants = {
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
  const fadeSkewPulse = {
    hidden: { opacity: 0, skewX: 10, scale: 0.8 },
    visible: {
      opacity: 1,
      skewX: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 15,
        duration: 2.5, // Further increased duration to make animation slower
      },
    },
    whileHover: {
      scale: 1.05,
      transition: {
        yoyo: Infinity, // Infinite back-and-forth effect
        duration: 1, // Further increased duration to make hover effect slower
      },
    },
  };
  const { isOpen, openDialog, closeDialog, handleLogin } =
    useLoginPromptDialog();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-800 via-sky-700 to-indigo-800 relative overflow-hidden">
      {/* Animated gradient overlay for modern sleek effect with 4 vibrant colors */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/40 via-teal-500/30 via-sky-500/35 to-indigo-500/30 animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.5),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.4),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.2),transparent_60%)]"></div>
      <div className="relative z-10">
      <header className="p-4">
        <nav className="container mx-auto flex justify-between items-center">
          <div className="flex items-center">
            <Image src={"/images/logo.svg"} alt="logo" width={30} height={30} />
            <div className="text-white p-4 text-xl font-bold"> AI Plagiarism Checker And Refiner</div>
          </div>
          <div className="space-x-4 hidden md:block">
            <Button
              variant="ghost"
              className="text-white"
              onClick={() =>
                document
                  .getElementById("home")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Home
            </Button>
            <Button
              variant="ghost"
              className="text-white"
              onClick={() =>
                document
                  .getElementById("features")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Features
            </Button>
            <Button
              variant="ghost"
              className="text-white"
              onClick={() =>
                document
                  .getElementById("how-it-works")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              How It Works
            </Button>
            <Button
              variant="ghost"
              className="text-white"
              onClick={() =>
                document
                  .getElementById("pricing")
                  .scrollIntoView({ behavior: "smooth" })
              }
            >
              Pricing
            </Button>
            <Button variant="ghost" className="text-white">
              <Link href="/about">About</Link>
            </Button>
          </div>
          <Button
            onClick={openDialog}
            className="bg-white text-cyan-500 hidden md:block"
          >
            See AI Plagiarism Checker And Refiner in Action
          </Button>
          <LoginPromptDialog
            isOpen={isOpen}
            onClose={closeDialog}
            onLogin={handleLogin}
          />
        </nav>
      </header>
      <main id="home" className=" mx-auto px-4">
        <motion.section
          className="text-center py-20"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          ref={ref1}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Elevate Your Writing with AI Plagiarism Checker And Refiner
          </h1>
          <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
            Your all-in-one solution for improving content—detect AI-generated
            material, fix grammar, check for plagiarism, and more.
          </p>
          <Button
            size="lg"
            onClick={openDialog}
            className="bg-white text-cyan-500 hover:bg-gray-100"
          >
            See AI Plagiarism Checker And Refiner in Action
          </Button>
          <LoginPromptDialog
            isOpen={isOpen}
            onClose={closeDialog}
            onLogin={handleLogin}
          />
        </motion.section>

        <section className="py-16 bg-white rounded-t-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">
            Advanced Tools for Every Writer
          </h2>
          <motion.div
            initial="hidden"
            animate={inView1 ? "visible" : "hidden"}
            variants={zoomIn}
            ref={ref1}
            className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </motion.div>
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            {[
              "Students",
              "Writers",
              "Bloggers",
              "Content Creators",
              "Academics",
              "Professionals",
            ].map((user) => (
              <motion.div
                initial="hidden"
                animate={inView1 ? "visible" : "hidden"}
                variants={slideInLeft}
                ref={ref2}
                key={user}
                className="bg-cyan-100 text-cyan-700 px-4 py-2 rounded-full shadow-md"
              >
                {user}
              </motion.div>
            ))}
          </div>
        </section>

        <section id="features" className="py-16 bg-gray-100">
          <h2 className="text-3xl font-bold text-center mb-12">
            Unlock the Power of AI
          </h2>

          <motion.div
            initial="hidden"
            animate={inView2 ? "visible" : "hidden"}
            variants={slideInLeft}
            ref={ref2}
            className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {toolCards.map((tool, index) => (
              <ToolCard
                key={index}
                icon={tool.icon}
                title={tool.title}
                description={tool.description}
              />
            ))}
          </motion.div>
        </section>

        <section className="py-16 bg-white">
          <h2 className="text-3xl font-bold text-center mb-12">
            Advanced Writing Solutions for Every Professional
          </h2>
          <motion.div
            initial="hidden"
            animate={inView3 ? "visible" : "hidden"}
            variants={bounceIn}
            ref={ref3}
            className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {audienceCards.map((card, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p>{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </section>

        <section id="how-it-works" className="py-16 bg-gray-100">
          <h2 className="text-3xl font-bold text-center mb-12">
            How AI Plagiarism Checker And Refiner Works
          </h2>

          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            <motion.div
              initial="hidden"
              animate={inView4 ? "visible" : "hidden"}
              variants={containerVariants}
              ref={ref4}
              className="flex flex-col md:flex-row justify-center items-center gap-8"
            >
              {steps.map((step, index) => (
                <React.Fragment key={index}>
                  <motion.div variants={fadeSkewPulse}>
                    <StepCard
                      icon={step.icon}
                      number={step.number}
                      title={step.title}
                      description={step.description}
                    />
                  </motion.div>
                  {index < steps.length - 1 && (
                    <ArrowRight
                      key={`arrow-${index}`}
                      className="hidden md:block h-8 w-8 text-cyan-500 drop-shadow-lg"
                    />
                  )}
                </React.Fragment>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why AI Plagiarism Checker And Refiner?
          </h2>
          <motion.div
            className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            animate={inView5 ? "visible" : "hidden"}
            ref={ref5}
            variants={containerVariants}
          >
            {benefits.map((benefit, index) => (
              <motion.div key={index} variants={benefitCardVariants}>
                <BenefitCard
                  icon={benefit.icon}
                  title={benefit.title}
                  description={benefit.description}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section className="py-16 bg-gray-100">
          <h2 className="text-3xl font-bold text-center mb-12">
            Trusted by Writers Worldwide
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
            initial="hidden"
            animate={inView6 ? "visible" : "hidden"}
            ref={ref6}
            variants={containerVariants}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={fadeSkewPulse}>
                <TestimonialCard
                  name={testimonial.name}
                  role={testimonial.role}
                  quote={testimonial.quote}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>

        <section id="faq" className="py-16 bg-white">
          <h2 className="text-3xl font-bold text-center mb-12">
            Frequently Asked Questions
          </h2>
          <motion.div
            initial="hidden"
            animate={inView7 ? "visible" : "hidden"}
            ref={ref7}
            variants={containerVariants}
            className="max-w-2xl mx-auto"
          >
            <Accordion type="single" collapsible>
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={slideInLeft}>
                  <AccordionItem value={faq.value}>
                    <AccordionTrigger>{faq.question}</AccordionTrigger>
                    <AccordionContent>{faq.answer}</AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </section>

        <section id="pricing" className="py-16 bg-gray-100">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose the Right Plan for You
          </h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-7xl mx-auto"
            initial="hidden"
            animate={inView8 ? "visible" : "hidden"}
            ref={ref8}
            variants={containerVariants}
          >
            {pricingPlans.map((plan, index) => (
              <motion.div key={index} variants={fadeSkewPulse}>
                <PricingCard
                  title={plan.title}
                  price={plan.price}
                  features={plan.features}
                />
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <Card>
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

function ToolCard({ icon, title, description }) {
  return (
    <div className="flex items-start gap-4">
      <div className="bg-cyan-100 p-3 rounded-full shadow-sm">{icon}</div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

function StepCard({ icon, number, title, description }) {
  return (
    <Card className="w-full md:w-64">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          {icon}
          <span className="bg-cyan-500 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            {number}
          </span>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>{description}</p>
      </CardContent>
    </Card>
  );
}

function BenefitCard({ icon, title, description }) {
  return (
    <Card>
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

function TestimonialCard({ name, role, quote }) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center text-center p-6">
        <p className="mb-4">"{quote}"</p>
        <p className="font-bold">{name}</p>
        <p className="text-sm text-gray-600">{role}</p>
      </CardContent>
    </Card>
  );
}

function PricingCard({ title, price, features }) {
  const { isOpen, openDialog, closeDialog, handleLogin } =
    useLoginPromptDialog();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <p className="text-3xl font-bold">{price}</p>
      </CardHeader>
      <CardContent>
        <ul className="list-disc list-inside">
          {features.map((feature, index) => (
            <li key={index}>{feature}</li>
          ))}
        </ul>
        <Button onClick={openDialog} className="w-full mt-4">
          Choose Plan
        </Button>
        <LoginPromptDialog
          isOpen={isOpen}
          onClose={closeDialog}
          onLogin={handleLogin}
        />
      </CardContent>
    </Card>
  );
}
