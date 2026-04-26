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
import axiosInstance from "@/services/axiosInstance"; // Import your Axios instance
import { useRouter } from "next/navigation";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

export function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axiosInstance.post("/register", {
        name: name,
        email: email,
        password: password,
        password_confirmation: passwordConfirmation,
      });

      if (response.status === 200) {
        const { token } = response.data;
        // Store token in localStorage or cookies
        localStorage.setItem("token", token);
        // Redirect user to the dashboard or login page
        router.push("/dashboard"); // Adjust the route as per your application
      }
    } catch (error) {
      // Handle API validation errors (e.g., 422)
      if (error.response && error.response.status === 422) {
        const errorMessage =
          error.response.data?.message ??
          "An error occurred. Please try again.";
        setError(errorMessage);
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
      const response = await axiosInstance.post("/register", {
        name: name,
        email: email,
        password: password,
        password_confirmation: password,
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
      <div className="min-h-screen flex flex-col md:flex-row mt-14 md:mt-0">
        {/* Left Side (Register Form) */}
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
            Create your account!
          </motion.h2>

          <motion.p
            className="text-center text-gray-500 mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Register to get started with ClearTexts
          </motion.p>

          <motion.form
            onSubmit={handleRegister}
            className="space-y-6 w-[90%]  lg:w-[60%] mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Name Input */}
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-sm font-medium text-gray-700"
              >
                Name
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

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

            {/* Password Confirmation Input */}
            <div className="space-y-2">
              <Label
                htmlFor="passwordConfirmation"
                className="text-sm font-medium text-gray-700"
              >
                Confirm Password
              </Label>
              <div className="relative">
                <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <Input
                  id="passwordConfirmation"
                  type="password"
                  placeholder="Confirm your password"
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Error Message */}
            {error && <p className="text-red-500 text-sm">{error}</p>}

            {/* Register Button */}
            <Button
              type="submit"
              className="w-full bg-gray-600 text-white py-3 rounded-lg font-bold hover:bg-gray-700"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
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

          {/* Google Register */}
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
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="w-[90%] md:w-full mx-auto mt-10"
            >
              <p>
                Have Already an account?{" "}
                <Link href="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            </motion.div>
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
              src="/login/register.svg"
              width={500}
              height={500}
              alt="Register Illustration"
              className="w-[75%] h-auto"
            />
          </motion.div>
        </motion.div>
      </div>
    </GoogleOAuthProvider>
  );
}
