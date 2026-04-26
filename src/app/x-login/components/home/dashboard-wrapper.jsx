/* eslint-disable jsx-a11y/alt-text */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation"; // For routing
import axiosInstance from "@/services/axiosInstance"; // Import axios instance
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  MountainIcon,
  UsersIcon,
  PenToolIcon,
  CheckIcon,
  DollarSignIcon,
  SettingsIcon,
  HomeIcon,
} from "lucide-react";
import Image from "next/image";
import { PersonIcon } from "@radix-ui/react-icons";
import axiosAdminInstance from "@/services/axiosAdminInstance";

export function DashboardWrapper({ children }) {
  const router = useRouter(); // Use next/router for programmatic navigation

  // Handle Logout Function
  const handleLogout = async () => {
    try {
      await axiosAdminInstance.post("/admin/logout");

      // Clear the token from localStorage
      localStorage.removeItem("x-admin-token");

      // Redirect to login page after logout
      router.push("/");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <div className="flex min-h-screen w-full">
      <aside className="bg-background border-r w-14 flex flex-col items-center gap-4 py-4 shrink-0">
        <Link
          href="/"
          className="flex items-center justify-center h-9 w-9 rounded-full text-primary-foreground"
          prefetch={false}
        >
          <Image
            src="/images/logo.svg"
            width={35}
            height={35}
            alt="App Logo"
            className="w-[30px] h-[30px] object-contain"
          />
        </Link>
        <nav className="flex flex-col items-center gap-4">
          <Link
            href="/x-login/dashboard"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <HomeIcon className="h-5 w-5" />
            <span className="sr-only">Home</span>
          </Link>
          <Link
            href="/x-login/dashboard/admins"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <UsersIcon className="h-5 w-5" />
            <span className="sr-only">Users</span>
          </Link>
          <Link
            href="/x-login/dashboard/tools"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <PenToolIcon className="h-5 w-5" />
            <span className="sr-only">Tools</span>
          </Link>
          <Link
            href="/x-login/dashboard/reports"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <CheckIcon className="h-5 w-5" />
            <span className="sr-only">Reports</span>
          </Link>
          <Link
            href="/x-login/dashboard/financials"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <DollarSignIcon className="h-5 w-5" />
            <span className="sr-only">Financials</span>
          </Link>
          <Link
            href="/x-login/dashboard/settings"
            className="flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            prefetch={false}
          >
            <SettingsIcon className="h-5 w-5" />
            <span className="sr-only">Settings</span>
          </Link>
        </nav>
        <div className="mt-auto">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="overflow-hidden rounded-full"
              >
                <PersonIcon className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                Logout
              </DropdownMenuItem>{" "}
              {/* Logout button */}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </aside>
      <div className="flex-1 bg-background">
        <header className="sticky top-0 z-40 flex h-16 w-full shrink-0 items-center border-b bg-background px-4 md:px-6">
          <nav className="ml-auto flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="overflow-hidden rounded-full"
                >
                  <PersonIcon className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  {" "}
                  <Link href="/x-login/dashboard/settings">Settings </Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="/x-login/dashboard/support">Support </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  Logout
                </DropdownMenuItem>{" "}
                {/* Logout button */}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
        </header>
        <main className="flex-1 p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
