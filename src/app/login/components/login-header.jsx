/* eslint-disable jsx-a11y/alt-text */
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeaderLogin() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setIsHeaderVisible(false);
      } else {
        setIsHeaderVisible(true);
      }

      lastScrollY = currentScrollY;
      setIsScrolled(currentScrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full px-4 py-3 shadow-sm md:px-6 md:py-4 transition-transform duration-300 ease-in-out ${
          isHeaderVisible ? "translate-y-0" : "-translate-y-full"
        }`}
        style={{
          zIndex: 1000,
          backdropFilter: isScrolled ? "blur(10px)" : "none",
          backgroundColor: isScrolled
            ? "rgba(255, 255, 255, 0.5)"
            : "transparent",
        }}
      >
        <div className="container mx-auto flex items-center justify-between relative">
          <Link href="/" className="flex items-center gap-2" prefetch={false}>
            <Image
              src="/images/logo.svg"
              width={30}
              height={30}
              alt="App Logo"
              className="w-[30px] h-[30px] object-contain"
            />
            <span className="text-lg font-medium">
              {" "}
              AI Plagiarism Checker And Refiner
            </span>
          </Link>

          <Button
            className="bg-gray-800 text-white hover:bg-gray-700 flex items-center"
            size="default"
            variant="default"
          >
            <ArrowUpCircleIcon className="w-5 h-5 mr-2" />
            <Link href="/pricing" prefetch={false}>
              Upgrade Now
            </Link>
          </Button>
        </div>
      </header>
    </>
  );
}
