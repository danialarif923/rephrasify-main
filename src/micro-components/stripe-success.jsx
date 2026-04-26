"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import axiosInstance from "@/services/axiosInstance";
import { usePlans } from "@/store/store";

export function StripeSuccess() {
  const { plan, setPlan } = usePlans();
  useEffect(() => {
    console.log("Plan:", plan);

    if (!plan) {
      return;
    }
    const updateSubscription = async () => {
      try {
        const response = await axiosInstance.put("/users/subscription", {
          plan: "basic",
        });

        if (!response.ok) {
          throw new Error("Failed to update subscription");
        }
        setPlan(null);
        const data = await response.json();
        console.log("Subscription updated:", data); // Handle success (Optional)
      } catch (error) {
        console.error("Error updating subscription:", error); // Handle error
      }
    };

    updateSubscription(); // Trigger the API call
  }, []); // Empty dependency array to run only once on component mount

  return (
    <div className="min-h-screen flex items-center justify-center ">
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white p-8 rounded-lg shadow-2xl text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 150 }}
        >
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-3xl font-bold mt-4 text-gray-800"
        >
          Payment Successful!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-gray-600 mt-2"
        >
          Thank you for your purchase. Your payment has been processed
          successfully.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Button asChild>
            <Link href="/">Return to Home</Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
