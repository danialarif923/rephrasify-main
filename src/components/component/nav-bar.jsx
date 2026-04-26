"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useToken } from "@/store/store";
import { useTheme } from "next-themes";
import {
  FileText,
  CheckSquare,
  Bot,
  Search,
  FileSignature,
  Languages,
  Quote,
} from "lucide-react";

export default function Navbar(props) {
  const ServiceText = [
    "Paraphraser",
    "Grammar Checker",
    "AI Detector",
    "Plagiarism Checker",
    "Summarizer",
    "Translator",
  ];

  const ServiceIcons = [
    FileText,
    CheckSquare,
    Bot,
    Search,
    FileSignature,
    Languages,
  ];

  const paths = [
    "/paraphraser",
    "/grammar-checker",
    "/ai-detector",
    "/plagiarism-checker",
    "/summarizer",
    "/translator",
  ];

  const { token } = useToken();
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState(null);
  const { theme } = useTheme();

  useEffect(() => {
    const activeIndex = paths.indexOf(pathname);
    if (activeIndex !== -1) {
      setActiveItem(activeIndex);
    } else {
      setActiveItem(null);
    }
  }, [pathname]);

  if (!token) {
    return null;
  }

  return (
    <aside
      className={`z-[9999] ${props.className} ${
        theme === "dark" ? "bg-gray-900" : "bg-white"
      } fixed top-18 left-0 h-screen w-24 border-r ${
        theme === "dark" ? "border-gray-800" : "border-gray-100"
      } shadow-lg`}
    >
      <nav className="p-2 space-y-4 h-full flex flex-col justify-start">
        {ServiceText.map((text, index) => {
          const Icon = ServiceIcons[index];
          return (
            <Link
              href={paths[index]}
              key={text}
              className={`flex flex-col items-center justify-center w-25 h-12 rounded-lg transition-colors 
              ${
                activeItem === index
                  ? "bg-gray-700 text-gray-100"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1 text-center leading-tight">
                {text}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
