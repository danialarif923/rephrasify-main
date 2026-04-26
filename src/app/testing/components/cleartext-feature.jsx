"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Diamond } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

// Animation variants for staggered badges and fade-in sections
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Delay between each child badge
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const textVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7 } },
};
export function CleartextFeatures() {
  const writingModes = [
    { name: "Academic", color: "bg-slate-100 text-slate-700" },
    { name: "Professional", color: "bg-cyan-100 text-cyan-700" },
    { name: "Well-written", color: "bg-sky-100 text-sky-700" },
    { name: "Optimistic", color: "bg-emerald-100 text-emerald-700" },
    { name: "Like a CEO", color: "bg-slate-200 text-slate-800" },
    {
      name: "Like a social media influencer",
      color: "bg-cyan-200 text-cyan-800",
    },
    { name: "Intellectual", color: "bg-slate-200 text-slate-800" },
    { name: "Like a technical writer", color: "bg-teal-100 text-teal-700" },
    { name: "Like a copywriter", color: "bg-sky-100 text-sky-700" },
    { name: "Witty", color: "bg-amber-100 text-amber-700" },
    { name: "Diplomatic", color: "bg-slate-100 text-slate-700" },
    { name: "Casual", color: "bg-gray-100 text-gray-700" },
    { name: "Polite", color: "bg-emerald-100 text-emerald-700" },
  ];

  return (
    <div className="bg-primary-foreground p-8 rounded-lg max-w-6xl mx-auto mt-20">
      <motion.div
        className="flex flex-col-reverse md:flex-row-reverse justify-between items-start md:items-center mb-6"
        initial="hidden"
        animate="visible"
        variants={textVariants}
      >
        {/* Left Side with Text */}
        <motion.div className="mb-4 md:mb-0" variants={textVariants}>
          <div className="flex items-center mb-2">
            <Badge className="bg-cyan-500 text-white mr-2 shadow-md shadow-cyan-500/30">NEW</Badge>
            <h2 className="text-3xl font-bold text-gray-500">
              Unlimited modes,
            </h2>
          </div>
          <h2 className="text-3xl font-bold text-gray-500">
            unlimited possibilities
          </h2>
          <p className="mt-2 text-gray-600 max-w-xl">
            Get creative and invent your own style with Custom mode. Want to
            sound like a CEO? A motivational speaker? A top influencer? If you
            can describe it, AI Plagiarism Checker And Refiner can do it.
          </p>
          <Button className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/30 transition-all">
            <Diamond className="mr-2 h-4 w-4" />{" "}
            <Link href={"/pricing"}>Upgrade to AI Plagiarism Checker And Refiner Premium</Link>
          </Button>
        </motion.div>

        {/* Right Side with Badges */}
        <motion.div
          className="flex flex-wrap gap-2 max-w-xl"
          variants={containerVariants} // Apply stagger animation to badges container
        >
          {writingModes.map((mode, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Badge className={`${mode.color} font-medium`}>{mode.name}</Badge>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
