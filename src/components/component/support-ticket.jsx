"use client";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MailIcon, PhoneIcon, SearchIcon } from "lucide-react";
import axiosInstance from "@/services/axiosInstance";
import { useToken } from "@/store/store"; // Import token hook
import { LoginPromptDialog } from "../../micro-components/login-prompt-dialog";
import { useLoginPromptDialog } from "@/hooks/use-login-prompt-dialog";
import GlobalMessage from "./global-message";
import Link from "next/link";

const helpArticles = [
  {
    title: "Getting Started",
    description:
      "Learn how to set up your account and get started with our platform.",
    link: "#",
  },
  {
    title: "Billing and Payments",
    description:
      "Understand our pricing, payment methods, and how to manage your subscription.",
    link: "#",
  },
  {
    title: "Troubleshooting",
    description:
      "Find solutions to common technical issues and learn how to get the most out of our platform.",
    link: "#",
  },
  {
    title: "Account Security",
    description:
      "Learn how to protect your account and keep your information safe.",
    link: "#",
  },
  {
    title: "Using the AI Detector",
    description:
      "A comprehensive guide to using our AI detection tools effectively.",
    link: "#",
  },
  {
    title: "Paraphrasing Tool",
    description: "How to paraphrase content accurately with our tool.",
    link: "#",
  },
  {
    title: "Grammar Checker Overview",
    description: "Tips for checking grammar and improving your writing.",
    link: "#",
  },
  {
    title: "Plagiarism Checker FAQ",
    description: "Answers to common questions about our plagiarism checker.",
    link: "#",
  },
  {
    title: "Summarizer Tool Guide",
    description: "Learn how to summarize content efficiently using our tool.",
    link: "#",
  },
  {
    title: "Translator Tips",
    description: "Get the best results from our multilingual translation tool.",
    link: "#",
  },
  {
    title: "API Access",
    description: "Information on how to use our API for content analysis.",
    link: "#",
  },
  {
    title: "Managing Your Data",
    description:
      "Understand how your data is stored and managed on our platform.",
    link: "#",
  },
  {
    title: "Privacy and Compliance",
    description:
      "Learn about our privacy policies and how we comply with regulations.",
    link: "#",
  },
];
export function SupportTicket() {
  const { token } = useToken(); // Get token from the token store
  const { isOpen, openDialog, closeDialog, handleLogin } =
    useLoginPromptDialog(); // Login dialog logic

  const [formValues, setFormValues] = useState({
    issue_area: "Billing",
    urgency: "Medium",
    subject: "",
    description: "",
  });

  const [isSent, setIsSent] = useState(null); // null = initial state, true = success, false = submitting
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formValues.subject || formValues.subject.length < 4) {
      newErrors.subject = "Subject must be at least 4 characters long.";
    }
    if (!formValues.description || formValues.description.length < 20) {
      newErrors.description =
        "Description must be at least 20 characters long.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    setFormValues({
      ...formValues,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Validation
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    setIsSent(false); // Start loading state

    // Check if the user is logged in
    if (!token) {
      openDialog(); // Prompt the user to log in if they are not logged in
      setIsSent(null); // Reset loading state if login is required
      return;
    }

    // If the user is logged in, proceed with ticket submission
    try {
      const response = await axiosInstance.post("/users/tickets", {
        issue_area: formValues.issue_area,
        urgency: formValues.urgency,
        subject: formValues.subject,
        description: formValues.description,
      });

      console.log(response);

      setFormValues({});

      setErrors({});
      setIsSent(true); // Success state

      // Show the global message for 3 seconds
      setTimeout(() => {
        setIsSent(null); // Reset form to the default state after showing the message
      }, 3000);
    } catch (error) {
      console.error("Failed to submit ticket:", error);
      setIsSent(null); // End loading state
    }
  };

  return (
    <div className="flex flex-col min-h-[100dvh]">
      {isSent === true && (
        <GlobalMessage
          message="Your support ticket has been submitted. We will get back to you shortly."
          color="bg-cyan-500"
        />
      )}
      <header className="bg-green-200/20 px-4 py-6 md:px-6 md:py-8 h-[45vh] flex items-center justify-center">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="space-y-2 text-primary-foreground">
            <h1 className="text-primary text-3xl font-bold md:text-4xl">
              How can we help you?
            </h1>
            <p className="text-primary text-lg md:text-xl">
              Get support, find answers, and resolve issues quickly.
            </p>
          </div>
          <form className="mt-6 flex items-center rounded-md bg-primary-foreground p-2 shadow-md">
            <SearchIcon className="h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for help topics, FAQs, and more..."
              className="flex-1 bg-transparent px-3 text-muted-foreground focus:outline-none"
            />
          </form>
        </div>
      </header>

      <main className="flex-1">
        {/* <section className="bg-muted py-12 md:py-16">
          <div className="container mx-auto max-w-5xl px-5 md:px-0">
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">
              Help Articles
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 ">
              {helpArticles.map((article, index) => (
                <Link
                  key={index}
                  href={article.link}
                  className="rounded-md border bg-background p-4 shadow-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                  prefetch={false}
                >
                  <h3 className="text-lg font-medium">{article.title}</h3>
                  <p className="mt-2 text-muted-foreground">
                    {article.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section> */}
        <section className="bg-background py-12 md:py-16 px-10">
          <div className="container mx-auto max-w-5xl">
            <h2 className="mb-6 text-2xl font-bold md:text-3xl">Contact Us</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-4 text-lg font-medium">Support Options</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <MailIcon className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">
                        support@example.com
                      </p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <PhoneIcon className="h-6 w-6 text-primary" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="mb-4 text-lg font-medium">Submit a Ticket</h3>
                <form className="space-y-4" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="issue_area">Issue Area</Label>
                      <Select
                        id="issue_area"
                        value={formValues.issue_area}
                        onValueChange={(value) =>
                          setFormValues({ ...formValues, issue_area: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select an area" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="billing">Billing</SelectItem>
                          <SelectItem value="account">Account</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="urgency">Urgency</Label>
                      <Select
                        id="urgency"
                        value={formValues.urgency}
                        onValueChange={(value) =>
                          setFormValues({ ...formValues, urgency: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={formValues.subject}
                      onChange={handleChange}
                      placeholder="Briefly describe your issue"
                    />
                    {errors.subject && (
                      <p className="text-red-500">{errors.subject}</p>
                    )}
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formValues.description}
                      onChange={handleChange}
                      placeholder="Provide more details about the problem"
                      className="min-h-[100px]"
                    />
                    {errors.description && (
                      <p className="text-red-500">{errors.description}</p>
                    )}
                  </div>
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={isSent === false}
                  >
                    {isSent === false ? "Submitting..." : "Submit Ticket"}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Login Prompt Dialog */}
      <LoginPromptDialog
        isOpen={isOpen}
        onClose={closeDialog}
        onLogin={handleLogin}
      />
    </div>
  );
}
