"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

// Variants for staggered animation
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delay between each testimonial
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function WriterTestimonials() {
  const controls = useAnimation();
  const ref = useRef(null);

  // Scroll detection using Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          controls.start("visible"); // Start animation when the element is in view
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

  const testimonials = [
    {
      quote:
        "As someone who makes money online by writing, I wouldn't say I like fluff, so I will say that briefly. " +
        process.env.NEXT_PUBLIC_WEBAPP_NAME +
        " is one of my favorite tools, and I use it daily. It will save you time and money.",
      name: "Jerry Keszka",
      role: "Content creator",
      avatar: "/images/placeholder-user.jpg",
    },
    {
      quote:
        "My favorite " +
        process.env.NEXT_PUBLIC_WEBAPP_NAME +
        " tools are the Paraphraser and the AI Detector. These aren't static tools; they're constantly evolving and helping me improve my technical, commercial, and creative writing.",
      name: "Nico Zwaneveld",
      role: "Published author",
      avatar: "/images/placeholder-user.jpg",
    },
    {
      quote:
        "I've been writing blogs and articles for over four years now, and as a teacher, I've always needed something to aid or simplify my writing process. That's when I discovered " +
        process.env.NEXT_PUBLIC_WEBAPP_NAME +
        " and its capabilities. It not only saves me time but also enhances my creativity.",
      name: "Akshita Thakur",
      role: "English language trainer",
      avatar: "/images/placeholder-user.jpg",
    },
    {
      quote:
        "As a student, I can confidently say that " +
        process.env.NEXT_PUBLIC_WEBAPP_NAME +
        " has been a game-changer in my academic journey. It's an indispensable tool for any student looking to improve their writing skills and save time on their assignments.",
      name: "Danisha Verma",
      role: "Student",
      avatar: "/images/placeholder-user.jpg",
    },
  ];

  return (
    <div ref={ref} className="max-w-6xl mx-auto px-4 py-12 mt-20">
      <div className="relative">
        <svg
          className="absolute top-0 left-0 -mt-6 -ml-6 text-green-100"
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 0C8.95431 0 0 8.95431 0 20C0 31.0457 8.95431 40 20 40C31.0457 40 40 31.0457 40 20C40 8.95431 31.0457 0 20 0ZM20 30C14.4772 30 10 25.5228 10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20C30 25.5228 25.5228 30 20 30Z"
            fill="currentColor"
          />
        </svg>
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-500">
          Why writers love us
        </h2>
      </div>

      {/* Testimonials with staggered animation */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        variants={containerVariants}
        initial="hidden"
        animate={controls} // Use controls to trigger the animation
      >
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-primary-foreground p-6 rounded-lg shadow-sm"
          >
            <blockquote className="text-gray-400 mb-4">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <div className="flex items-center">
              <Avatar className="h-10 w-10 mr-3">
                <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <cite className="font-semibold text-gray-600 not-italic">
                  {testimonial.name}
                </cite>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
