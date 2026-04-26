"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import axiosInstance from "@/services/axiosInstance"; // Make sure your axios instance is configured
import { Card, CardContent } from "../ui/card";
import { useProfile } from "@/store/store";
import Loading from "./loading";
import Link from "next/link";

export function Subscription() {
  const [showCancelDialog, setShowCancelDialog] = useState(false);
  const { profile, setProfile } = useProfile();
  const [loading, setLoading] = useState(false); // Loading state
  const [error, setError] = useState(""); // Error state

  const handleCancelSubscription = () => {
    setShowCancelDialog(true);
  };

  const handleConfirmCancel = () => {
    window.open(process.env.NEXT_PUBLIC_PAYMENT_CANCEL, "_blank");
    setShowCancelDialog(false);
  };

  const handleCancelDialog = () => {
    setShowCancelDialog(false);
  };

  // Fetch profile details on mount
  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get("/users/account-details");

        if (response.data) {
          setProfile(response.data.account_details); // Assuming the profile data comes in response.data
        } else {
          setError("Profile not found.");
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Error fetching profile. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    if (!profile) {
      fetchProfile();
    }
  }, []);

  // If loading, show a loading spinner or message
  if (loading) {
    return <Loading />;
  }

  // If there is an error, show the error message
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen mt-20">
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <Card className="max-w-3xl mx-auto">
          <CardContent className="space-y-6 p-10 rounded-md bg-primary-foreground">
            <div>
              <h1 className="text-3xl font-bold ">Subscription</h1>
              <p className="text-muted-foreground">Your current plan details</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium">Plan</p>
                <p className="text-2xl font-bold">
                  {profile?.subscription_plan || "Free"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Expires</p>
                <p className="text-2xl font-bold">
                  {profile?.subscription_expires_at
                    ? new Date(
                        profile.subscription_expires_at
                      ).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-medium">Checks per month</p>
                <p className="text-2xl font-bold">
                  {profile?.checks_per_month === null
                    ? "unlimited"
                    : profile?.checks_per_month || "0"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Credit limit</p>
                <p className="text-2xl font-bold">
                  {profile?.credit_limit === null
                    ? "unlimited"
                    : profile?.credit_limit || 100}
                </p>
              </div>
            </div>
            <div className="flex flex-row gap-2 justify-end">
              <Button>
                <Link href="/pricing">Renew Subscription</Link>
              </Button>

              {profile?.subscription_plan == "free" ? null : (
                <Button variant="outline" onClick={handleCancelSubscription}>
                  Cancel Subscription
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Cancel Subscription Dialog */}
      <AlertDialog open={showCancelDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Subscription</AlertDialogTitle>
            <AlertDialogDescription>
              Canceling your subscription will revert your credit limit to 200
              and you will lose all your remaining credits. Are you sure you
              want to proceed?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleCancelDialog}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmCancel}>
              Confirm
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
