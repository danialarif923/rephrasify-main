// src/components/GlobalMessage.jsx
"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function GlobalMessage({
  message,
  color = "bg-red-500",
  text = "white",
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 50 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-4 right-4 ${color} text-${text} p-4 rounded-lg shadow-lg z-50`}
    >
      {message}
    </motion.div>
  );
}
