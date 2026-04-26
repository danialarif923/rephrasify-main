// src/components/Loading.jsx
import { motion } from "framer-motion";

export default function Loading({ color = "transparent" }) {
  return (
    <div
      className={`flex items-center justify-center min-h-screen bg-${color}`}
    >
      <motion.div
        className="w-16 h-16 border-t-4 border-b-4 border-gray-900 rounded-full"
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 1,
          ease: "linear",
          repeat: Infinity,
        }}
      />
    </div>
  );
}
