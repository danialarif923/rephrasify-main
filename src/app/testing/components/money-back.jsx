"use client";

import { ThumbsUp, PauseCircle } from "lucide-react";
import { motion } from "framer-motion";

// Animation variants
const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delay between each item in the grid
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function MoneyBack() {
  return (
    <motion.div
      className="max-w-4xl mx-auto p-6 my-20"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div
        className="grid md:grid-cols-2 gap-8"
        variants={containerVariants}
      >
        {/* First Item */}
        <motion.div variants={itemVariants} className="flex items-start">
          <ThumbsUp className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-gray-500">
              100% money-back guarantee
            </h3>
            <p className="mt-2 text-gray-600">
              Try Premium for 3 days. If you're not happy, we'll give you a full
              refund.
            </p>
          </div>
        </motion.div>

        {/* Second Item */}
        <motion.div variants={itemVariants} className="flex items-start">
          <PauseCircle className="w-6 h-6 text-green-600 mr-4 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-semibold text-gray-500">
              Pause your subscription
            </h3>
            <p className="mt-2 text-gray-600">
              Taking a break? Your subscription pauses when you do.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
