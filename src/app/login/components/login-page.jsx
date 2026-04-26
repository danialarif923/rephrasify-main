"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, Key } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FaGoogle } from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";
import axiosInstance from "@/services/axiosInstance";
import { useRouter } from "next/navigation";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.post("/login", {
        email: email,
        password: password,
      });

      if (response.status === 200) {
        const { token } = response.data;

        localStorage.setItem("token", token);

        router.push("/");
      }
    } catch (error) {
      // Handle error
      if (error.response) {
        setError(error.response.data.message || "Login failed");
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = async (googleResponse) => {
    const token = googleResponse.credential;
    // Log the token for debugging purposes
    console.log("Google response token:", token);
    // Decode the token to extract user information like name and email
    const decoded = jwtDecode(token);
    const { name, email } = decoded;

    // Construct the password as "name+email"
    const password = `${name}+${email}`;

    try {
      const response = await axiosInstance.post("/login", {
        email: email,
        password: password,
      });

      if (response.status === 200) {
        const { token } = response.data;

        // Store the token in localStorage
        localStorage.setItem("token", token);

        // Redirect to home page or desired route
        router.push("/");
      }
    } catch (error) {
      if (error.response) {
        setError(
          error.response.data.error ||
            error.response.data.message ||
            "Login failed"
        );
      } else {
        setError("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoginFailure = (error) => {
    console.error("Google Login failed:", error);

    if (error.error === "popup_closed_by_user") {
      setError("Login process was canceled by the user.");
    } else if (error.error === "idpiframe_initialization_failed") {
      setError("Network issue. Please check your connection and try again.");
    } else {
      setError("Google login failed. Please try again.");
    }
  };
  return (
    <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}>
      <div className="min-h-screen flex flex-col md:flex-row  mt-16">
        {/* Left Side (Login Form) */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-center w-full md:w-1/2 p-6 md:p-16 bg-primary-foreground"
        >
          <div className="mb-8">
            <motion.img
              src="/images/logo.svg"
              alt="NestLink Logo"
              className="w-20 h-20 mx-auto md:w-24 md:h-24"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <motion.h2
            className="text-2xl md:text-3xl font-extrabold text-center mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Welcome back!
          </motion.h2>

          <motion.p
            className="text-center text-gray-500 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Login to ClearText
          </motion.p>

          <motion.form
            onSubmit={handleSubmit} // Form submission handler
            className="space-y-6 w-[90%] md:w-[60%] mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Email Input */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-sm font-medium text-gray-700"
              >
                Password
              </Label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full bg-gray-600 text-white py-3 rounded-lg font-bold hover:bg-gray-700"
              disabled={loading} // Disable button during loading
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </motion.form>
          {/* Divider */}
          <motion.div
            className="my-6 text-center text-gray-500 "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            OR
          </motion.div>
          {/* Google Login */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="w-[90%] md:w-[60%] mx-auto"
          >
            <GoogleLogin
              onSuccess={handleLoginSuccess}
              onError={handleLoginFailure}
              scope="email profile"
            />
          </motion.div>
          {/* Additional Links and Options */}
          <motion.div className="mt-6 text-center">
            <p>
              Don't have an account?{" "}
              <Link href="/register" className="text-primary hover:underline">
                Sign up
              </Link>
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side (Illustration) */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="hidden w-full md:w-1/2 bg-cover bg-center md:flex items-center justify-center p-8"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7 }}
            className="w-full h-full flex items-center justify-center"
          >
            <Image
              src="/login/login.svg"
              width={500}
              height={500}
              alt="Login Illustration"
              className="w-[75%] h-auto"
            />
          </motion.div>
        </motion.div>
      </div>
    </GoogleOAuthProvider>
  );
}
