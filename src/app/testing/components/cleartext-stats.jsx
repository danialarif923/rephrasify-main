"use client";

import { Button } from "@/components/ui/button";
import { Diamond } from "lucide-react";
import Link from "next/link";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useState, useRef } from "react";

// Variants for staggered animation
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delay between each stat
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ClearTextStats() {
  const controls = useAnimation();
  const [startCounting, setStartCounting] = useState(false);
  const ref = useRef(null);

  // Scroll detection using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          controls.start("visible"); // Start animation when the element is in view
          setStartCounting(true); // Start the number counting animation
        }
      },
      { threshold: 0.2 } // Trigger when 20% of the element is visible
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [controls]);

  const stats = [
    { value: 35, label: "Million writers worldwide", suffix: "+" },
    {
      value: 180,
      label: "Countries that use " + process.env.NEXT_PUBLIC_WEBAPP_NAME + "",
      suffix: "+",
    },
    {
      value: 75,
      label: "Average time savings per writing project",
      suffix: "%",
    },
    { value: 4.3, label: "Chrome store rating", suffix: "/5" },
  ];

  return (
    <motion.div
      ref={ref}
      className="bg-primary-foreground p-8 rounded-lg shadow-lg max-w-4xl mx-auto mt-20"
      initial="hidden"
      animate={controls}
      variants={containerVariants}
    >
      <h2 className={`text-3xl font-bold text-center text-gray-500 mb-8`}>
        Millions are becoming better writers
      </h2>

      {/* Stats Section */}
      <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="text-center"
          >
            <AnimatedCounter
              value={stat.value}
              suffix={stat.suffix}
              start={startCounting}
            />
            <div className="text-sm text-gray-600 mt-2">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Button Section */}
      <motion.div
        className="text-center"
        variants={itemVariants} // Apply animation to the button as well
      >
        <Button className="bg-green-500 hover:bg-green-600 text-white">
          <Diamond className="mr-2 h-4 w-4" />{" "}
          <Link href={"/pricing"}>Get Premium</Link>
        </Button>
      </motion.div>
    </motion.div>
  );
}

// Counter component for animated numbers
function AnimatedCounter({ value, suffix, start }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (start) {
      const interval = setInterval(() => {
        setCount((prevCount) => {
          if (prevCount < value) {
            return Math.min(prevCount + value / 100, value); // Adjust speed here
          } else {
            clearInterval(interval);
            return prevCount;
          }
        });
      }, 20); // Interval duration

      return () => clearInterval(interval);
    }
  }, [start, value]);

  return (
    <motion.div className="text-4xl font-bold text-green-600">
      {count.toFixed(1)}
      {suffix}
    </motion.div>
  );
}
