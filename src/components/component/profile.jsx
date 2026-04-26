"use client";
import { useEffect, useState } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from "@/components/ui/card";
import { useProfile, useToken } from "@/store/store";
import {
  CalendarCheck2Icon,
  CheckIcon,
  ClockIcon,
  FilePenIcon,
  ImportIcon,
  MegaphoneIcon,
  SaveIcon,
  Ticket,
  WalletIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/services/axiosInstance";
import Loading from "./loading";

export function Profile() {
  const router = useRouter();
  const { profile, setProfile } = useProfile();
  const { token, setToken } = useToken(); // Use token from store
  const [accountDetails, setAccountDetails] = useState(null);
  const [recentActivity, setRecentActivity] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch account details and recent activity
    const fetchAccountData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await axiosInstance.get("/users/account-details");
        setAccountDetails(response.data.account_details);
        setRecentActivity(response.data.recent_activity);
        setProfile(response.data.account_details);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching account data:", error);
        if (error.response && error.response.status === 401) {
          setToken(null);
          localStorage.removeItem("token");
          router.push("/login");
        }
        setLoading(false);
      }
    };

    fetchAccountData();
  }, []);

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background mt-10 md:mt-20">
      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="grid gap-8 md:grid-cols-[1fr_300px]">
            <div>
              <div className="rounded-lg bg-background p-6 shadow">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage
                        src="/images/placeholder-user.jpg"
                        alt={accountDetails?.name}
                      />
                      <AvatarFallback>
                        {accountDetails?.name?.[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="text-xl font-bold">
                        {accountDetails?.name || "John Doe"}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {accountDetails?.subscription_plan || "Premium Plan"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-8">
                {/* Account Details Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Account Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Email
                        </div>
                        <div>{accountDetails?.email || "john@example.com"}</div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Joined
                        </div>
                        <div>
                          {new Date(
                            accountDetails?.created_at
                          ).toLocaleDateString() || "June 1, 2023"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Plan
                        </div>
                        <div>
                          {accountDetails?.subscription_plan || "Premium"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Subscription Expires
                        </div>
                        <div>
                          {new Date(
                            accountDetails?.subscription_expires_at
                          ).toLocaleDateString() || "June 30, 2026"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Checks Per Month
                        </div>
                        <div>
                          {accountDetails?.checks_per_month === null
                            ? "unlimited"
                            : accountDetails?.checks_per_month || "0"}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-muted-foreground">
                          Credit Limit
                        </div>
                        <div>
                          {accountDetails?.credit_limit === null
                            ? "unlimited"
                            : accountDetails?.credit_limit || "0"}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Activity Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your latest actions</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4">
                    {recentActivity.length > 0 ? (
                      recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <ClockIcon className="w-6 h-6 text-muted-foreground" />
                          <div>
                            <div className="font-medium">
                              {activity.service} used {activity.count} time(s)
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {new Date(
                                activity.created_at
                              ).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div>No recent activities found.</div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
            <div className="space-y-8">
              {/* Notifications Card */}
              <Card>
                <CardHeader>
                  <CardTitle>Upgrade Your Experience</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <ImportIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">Unlock Premium Features</p>
                        <p className="text-xs text-muted-foreground">
                          Get unlimited checks, priority support, and advanced analytics.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <CheckIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">Premium Benefits</p>
                        <p className="text-xs text-muted-foreground">
                          Access to all features, no credit limits, and custom reporting.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <FilePenIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-sm font-medium">Subscribe Now</p>
                        <p className="text-xs text-muted-foreground">
                          Start your premium journey today with our flexible plans.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Additional sections (e.g., saved reports, tickets) */}
              <Card>
                <CardHeader>
                  <CardTitle>More</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        router.push("/dashboard/saved-reports");
                      }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <SaveIcon className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-start text-sm font-medium">
                          Saved Reports
                        </p>
                        <p className="text-start text-xs text-muted-foreground">
                          Your Generated Reports and Saved Reports will appear
                          here
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        router.push("/dashboard/tickets");
                      }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Ticket className="h-5 w-5" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <p className="text-start text-sm font-medium">
                          Tickets
                        </p>
                        <p className="text-start text-xs text-muted-foreground">
                          View and manage all your tickets, including responses
                          from our team.
                        </p>
                      </div>
                    </button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
