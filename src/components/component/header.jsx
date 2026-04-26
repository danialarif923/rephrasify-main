"use client";

import {
  ArrowUpCircleIcon,
  BotIcon,
  Contact,
  CreditCard,
  User,
  LogOut,
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import {
  FaParagraph,
  FaBook,
  FaCheck,
  FaBookOpen,
  FaLanguage,
} from "react-icons/fa";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAdminToken, useToken } from "@/store/store";
import Image from "next/image";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import axiosInstance from "@/services/axiosInstance"; // Import your Axios instance
import { useTheme } from "next-themes"; // Import the theme hook
import { Switch } from "@/components/ui/switch"; // Import the switch component

const ServiceText = [
  "AI Detector",
  "Paraphraser",
  "Grammar Checker",
  "Plagiarism Checker",
  "Summarizer",
  "Translator",
];
const ServiceIcons = [
  BotIcon,
  FaParagraph,
  FaBook,
  FaCheck,
  FaBookOpen,
  FaLanguage,
];
const paths = [
  "/ai-detector",
  "/paraphraser",
  "/grammar-checker",
  "/plagiarism-checker",
  "/summarizer",
  "/translator",
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const { token, setToken } = useToken();
  const { adminToken, setAdminToken } = useAdminToken();
  const pathname = usePathname();
  const [activeItem, setActiveItem] = useState(null);
  const { theme, setTheme } = useTheme(); // Theme state for dark mode

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const adminSavedToken = localStorage.getItem("x-admin-token");
    if (!token && savedToken) {
      setToken(savedToken);
    }
    if (!adminToken && adminSavedToken) {
      setAdminToken(adminSavedToken);
    }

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
  }, [setToken, token, adminToken, setAdminToken]);

  useEffect(() => {
    const activeIndex = paths.indexOf(pathname);
    if (activeIndex !== -1) {
      setActiveItem(activeIndex);
    } else {
      setActiveItem(null);
    }
  }, [pathname]);

  const handleLogout = async () => {
    try {
      const savedToken = localStorage.getItem("token");
      if (savedToken) {
        await axiosInstance.post("/logout");
      }
      // Remove token from localStorage and reset token state
      localStorage.clear();
      setToken(null);
      // Optionally redirect to login page after logout
      window.location.href = "/"; // Or use a Next.js router to navigate
    } catch (error) {
      console.error("Logout failed:", error);
      // You can display an error message to the user here if needed
    }
  };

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
            ? theme === "dark"
              ? "rgba(0, 0, 0, 0.5)"
              : "rgba(255, 255, 255, 0.5)"
            : "transparent",
        }}
      >
        <div className="container mx-auto flex items-center justify-between relative">
          <Link href="/" className="flex items-center gap-2 flex-shrink-0" prefetch={false}>
            {
              <Image
                src={
                  theme === "dark"
                    ? "/images/logo_white.svg"
                    : "/images/logo.svg"
                }
                alt="logo"
                width={35}
                height={35}
              />
            }
            <span className="text-2xl font-bold"> AI Plagiarism Checker And Refiner</span>
          </Link>

          {token && (
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center mx-4">
              {ServiceText.map((text, index) => {
                const Icon = ServiceIcons[index];
                return (
                  <Link
                    href={paths[index]}
                    key={text}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors text-sm ${
                      activeItem === index
                        ? theme === "dark"
                          ? "bg-gray-700 text-gray-100"
                          : "bg-gray-200 text-gray-900"
                        : theme === "dark"
                          ? "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                          : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span>{text}</span>
                  </Link>
                );
              })}
            </nav>
          )}

          <div className="flex items-center space-x-4">
            {adminToken ? (
              <Button
                className="hidden md:flex bg-gray-800 text-white hover:bg-gray-700"
                size="default"
                variant="default"
              >
                <ArrowUpCircleIcon className="w-5 h-5 mr-2" />
                <Link href="/x-login/dashboard" prefetch={false}>
                  Dashboard
                </Link>
              </Button>
            ) : (
              <Button
                className="hidden md:flex bg-gray-800 text-white hover:bg-gray-700"
                size="default"
                variant="default"
              >
                <ArrowUpCircleIcon className="w-5 h-5 mr-2" />
                <Link href="/pricing" prefetch={false}>
                  {!token ? "View Plans" : "Upgrade Now"}
                </Link>
              </Button>
            )}

            {/* Conditional Rendering: Avatar if logged in, "Join Us" button if not */}
            {token ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-10 w-10 transition-transform hover:scale-110 cursor-pointer">
                    <AvatarImage src="/user-avatar.png" alt="User Avatar" />
                    <AvatarFallback>CT</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-56"
                  sideOffset={10}
                  style={{ zIndex: 1001 }}
                >
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" prefetch={false} className="w-full">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/subscription"
                      prefetch={false}
                      className="w-full"
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      <span>Subscription</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="/contact-us"
                      prefetch={false}
                      className="w-full"
                    >
                      <Contact className="mr-2 h-4 w-4" />
                      <span>Contact Us</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {/* Dark Mode Switch */}
                  <DropdownMenuItem asChild>
                    <div className="flex items-center justify-between w-full">
                      <span>Dark Mode</span>
                      <Switch
                        id="dark-mode"
                        checked={theme === "dark"}
                        onCheckedChange={(checked) =>
                          setTheme(checked ? "dark" : "light")
                        }
                      />
                    </div>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button className="bg-gray-600 text-white hover:bg-gray-700">
                <Link href="/register" prefetch={false}>
                  Join Us
                </Link>
              </Button>
            )}
          </div>
        </div>

        <div className="lg:hidden bg-white/0 backdrop-blur-md shadow-sm mt-4 p-2 relative rounded-md">
          <nav className="flex space-x-4 overflow-x-auto scrollbar-none">
            {ServiceText.map((text, index) => {
              const Icon = ServiceIcons[index];
              return (
                <Link
                  href={paths[index]}
                  key={text}
                  className={`flex flex-col items-center w-full p-2 rounded-md transition-colors text-sm ${
                    activeItem === index
                      ? "bg-gray-800 text-white"
                      : "text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                  onClick={() => setActiveItem(index)}
                  style={{ minWidth: "80px" }}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="mt-1 text-xs">{text}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <div className="block md:hidden h-[60px] md:h-[72px]"></div>
    </>
  );
}
