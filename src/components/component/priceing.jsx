"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { useLoginPromptDialog } from "@/hooks/use-login-prompt-dialog";
import { LoginPromptDialog } from "../../micro-components/login-prompt-dialog";
import { usePlans, useProfile, useToken, useUser } from "@/store/store";
import { ChevronDownIcon, QuoteIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/services/axiosInstance";
import { useEffect, useState } from "react";

const plans = {
  basic: {
    id:  process.env.NEXT_PUBLIC_PAYMENT_BASIC_PICE,
    paymentLink: process.env.NEXT_PUBLIC_PAYMENT_BASIC,
  },
  pro: {
    id:  process.env.NEXT_PUBLIC_PAYMENT_PRO_PRICE,
    paymentLink:  process.env.NEXT_PUBLIC_PAYMENT_PRO,
  },
};

export function Pricing() {
  const { isOpen, openDialog, closeDialog, handleLogin } =
    useLoginPromptDialog();
  const route = useRouter();
  const { token, setToken } = useToken();
  const { plan, setPlan } = usePlans();
  const { profile, setProfile } = useProfile()
    const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const fetchProfile = async () => {
      if (!profile) {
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
      }
    };

    fetchProfile();
  }, [profile]);


  
  const handleButtonClick =async (index) => {
    if (!token) {
      // If token doesn't exist, open the dialog
      openDialog();
    } else {
      // Token exists, maybe redirect or perform other actions
      if (index === 0) {
        route.push("/");
      } else {
       
        const planKey = index == 1 ? "basic" : "pro";
         setPlan(planKey);
       window.open(plans[planKey].paymentLink + "?prefilled_email="+profile.email, "_blank");
      }
     
    }
  };
  return (
    <div className="flex flex-col  min-h-[100dvh]">
      <section className="py-12 md:py-20 lg:py-24">
        <div className="container max-w-7xl mx-auto px-4 md:px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Free Plan */}
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Free</h3>
              <p className="text-muted-foreground">Get started for free</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold">$0</p>
              <p className="text-muted-foreground">per month</p>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li>200 Credit limit</li>
              <li>10 checks per month</li>
              <li>No plagiarism reports</li>
              <li>No priority support</li>
              <li>No API access</li>
            </ul>
            <Button
              variant="outline"
              className="w-full bg-primary text-primary-foreground"
              onClick={() => handleButtonClick(0)}
            >
              Start for Free
            </Button>
            <LoginPromptDialog
              isOpen={isOpen}
              onClose={closeDialog}
              onLogin={handleLogin}
            />
          </div>

          {/* Basic Plan */}
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Basic</h3>
              <p className="text-muted-foreground">For individuals</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold">$9</p>
              <p className="text-muted-foreground">per month</p>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li>20,000 Credit limit</li>
              <li>100 checks per month</li>
              <li>Plagiarism reports</li>
              <li>No priority support</li>
              <li>No API access</li>
            </ul>
            <Button
              variant="outline"
              className="w-full bg-primary text-primary-foreground"
              onClick={() => handleButtonClick(1)}
            >
              Get Basic
            </Button>
            <LoginPromptDialog
              isOpen={isOpen}
              onClose={closeDialog}
              onLogin={handleLogin}
            />
          </div>

          {/* Pro Plan */}
          <div className="bg-secondary rounded-xl p-6 space-y-4 text-secondary-foreground">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Pro</h3>
              <p className="text-secondary-foreground">For teams</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold">$19</p>
              <p className="text-secondary-foreground">per month</p>
            </div>
            <ul className="space-y-2 text-secondary-foreground">
              <li>Unlimited Credit limit</li>
              <li>Unlimited checks</li>
              <li>Plagiarism reports</li>
              <li>Priority support</li>
              <li>API access</li>
            </ul>
            <Button
              variant="solid"
              className="w-full bg-primary text-primary-foreground"
              onClick={() => handleButtonClick(2)}
            >
              Get Pro
            </Button>
            <LoginPromptDialog
              isOpen={isOpen}
              onClose={closeDialog}
              onLogin={handleLogin}
            />
          </div>

          {/* Enterprise Plan */}
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">Enterprise</h3>
              <p className="text-muted-foreground">For large organizations</p>
            </div>
            <div className="space-y-2">
              <p className="text-4xl font-bold">Contact us</p>
              <p className="text-muted-foreground">for pricing</p>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li>Unlimited Credit limit</li>
              <li>Unlimited checks</li>
              <li>Plagiarism reports</li>
              <li>Priority support</li>
              <li>API access</li>
            </ul>
            <Button variant="outline" className="w-full bg-primary text-primary-foreground">
              <Link href="/contact-us">Contact Sales</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-24 bg-muted">
        <div className="container w-[100%] mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Feature Comparison
              </h2>
              <p className="text-muted-foreground md:text-xl">
                See how our plans stack up against each other.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="py-4 pr-4 font-medium">Feature</th>
                    <th className="py-4 pr-4 font-medium">Free</th>
                    <th className="py-4 pr-4 font-medium">Basic</th>
                    <th className="py-4 pr-4 font-medium">Pro</th>
                    <th className="py-4 pr-4 font-medium">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-4 pr-4">Credit Limit</td>
                    <td className="py-4 pr-4">200</td>
                    <td className="py-4 pr-4">20,000</td>
                    <td className="py-4 pr-4">Unlimited</td>
                    <td className="py-4 pr-4">Unlimited</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 pr-4">Checks per Month</td>
                    <td className="py-4 pr-4">10</td>
                    <td className="py-4 pr-4">100</td>
                    <td className="py-4 pr-4">Unlimited</td>
                    <td className="py-4 pr-4">Unlimited</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 pr-4">Plagiarism Reports</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">Yes</td>
                    <td className="py-4 pr-4">Yes</td>
                    <td className="py-4 pr-4">Yes</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 pr-4">Priority Support</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">Yes</td>
                    <td className="py-4 pr-4">Yes</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-4 pr-4">API Access</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">No</td>
                    <td className="py-4 pr-4">Yes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-24">
        <div className="container w-[100%] mx-auto px-4 md:px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-primary text-primary-foreground w-12 h-12 flex items-center justify-center">
                <QuoteIcon className="w-6 h-6" />
              </div>
              <p className="text-lg font-medium">
                "The AI tools have been a game-changer for my writing process.
                Highly recommended!"
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src="/images/placeholder-user.jpg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">John Doe</p>
                <p className="text-muted-foreground text-sm">
                  Freelance Writer
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-primary text-primary-foreground w-12 h-12 flex items-center justify-center">
                <QuoteIcon className="w-6 h-6" />
              </div>
              <p className="text-lg font-medium">
                "I've been using this platform for months and it's been a
                lifesaver. Highly recommended!"
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src="/images/placeholder-user.jpg" />
                <AvatarFallback>SA</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Sarah Adams</p>
                <p className="text-muted-foreground text-sm">Content Manager</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="rounded-full bg-primary text-primary-foreground w-12 h-12 flex items-center justify-center">
                <QuoteIcon className="w-6 h-6" />
              </div>
              <p className="text-lg font-medium">
                "I've tried other tools, but this one is by far the best. Highly
                recommended!"
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src="/images/placeholder-user.jpg" />
                <AvatarFallback>MJ</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">Michael Johnson</p>
                <p className="text-muted-foreground text-sm">
                  Technical Writer
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-12 md:py-20 lg:py-24 bg-muted">
        <div className="container w-[100%] mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground md:text-xl">
                Got questions? We've got answers.
              </p>
            </div>
            <div className="space-y-4">
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md bg-card px-4 py-3 text-left text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180">
                  What is the difference between the Free and Basic plans?
                  <ChevronDownIcon className="h-5 w-5 text-muted-foreground transition-transform" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                  The main differences are the Credit limit (100 for Free,
                  20,000 for Basic) and the number of checks per month (10 for
                  Free, 100 for Basic). The Basic plan also includes plagiarism
                  reports, which are not available in the Free plan.
                </CollapsibleContent>
              </Collapsible>
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md bg-card px-4 py-3 text-left text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180">
                  What features are included in the Pro plan?
                  <ChevronDownIcon className="h-5 w-5 text-muted-foreground transition-transform" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 py-3 text-muted-foreground">
                  The Pro plan includes an unlimited Credit limit, unlimited
                  checks per month, plagiarism reports, priority support, and
                  API access.
                </CollapsibleContent>
              </Collapsible>
              <Collapsible>
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md bg-card px-4 py-3 text-left text-lg font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180">
                  How do I cancel my subscription?
                  <ChevronDownIcon className="h-5 w-5 text-muted-foreground transition-transform" />
                </CollapsibleTrigger>
                <CollapsibleContent className="px-4 " />
              </Collapsible>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
