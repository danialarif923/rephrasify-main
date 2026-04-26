"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Send, Clipboard, Copy, Check, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Progress } from "@/components/ui/progress";
import GlobalMessage from "./global-message"; // Import the GlobalMessage component
import axiosInstance from "@/services/axiosInstance"; // Import axiosInstance for API request

export function AiSummarizer() {
  const [inputContent, setInputContent] = useState("");
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(""); // State for error message

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputContent(text);
    } catch (err) {
      setError("Failed to read clipboard contents."); // Set error message
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  const handleSummarize = async () => {
    setIsLoading(true);
    setError(""); // Clear any previous error message
    setProgress(0);

    try {
      // Simulate loading progress
      const duration = 1000;
      const interval = 20;
      const steps = duration / interval;

      for (let i = 0; i <= steps; i++) {
        await new Promise((resolve) => setTimeout(resolve, interval));
        setProgress((i / steps) * 100);
      }

      const response = await axiosInstance.post("/summarizer", {
        text: inputContent,
      });

      // Set the summary from API response

      setSummary(response.data.paraphrased_smmary);
    } catch (error) {
      console.error("Error summarizing text:", error);
      setError(error.response.data.message); // Set error message
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      setError("Failed to copy the summary."); // Set error message
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className=" flex mt-12 lg:mt-0 min-h-screen  bg-background">
      {error && <GlobalMessage message={error} />} {/* Left Sidebar */}
      {/* <Navbar className="hidden lg:block " /> */}
      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center p-4 overflow-hidden">
        <Card className=" md:w-[90%] lg:w-[75%]   bg-primary-foreground/80 backdrop-blur-md border-none shadow-lg relative z-10">
          <CardContent className="p-8">
            {/* Display error message */}
            <motion.h1
              className="text-4xl md:text-5xl font-bold text-center mb-8 text-gray-600"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              AI Content Summarizer
              <Sparkles className="inline-block ml-2 text-yellow-500" />
            </motion.h1>
            <div className="grid md:grid-cols-5 gap-6">
              <div className="md:col-span-3 space-y-4">
                <div className="relative">
                  <textarea
                    className="w-full h-96 p-4 rounded-lg bg-white/50 backdrop-blur-sm border-2 border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none text-gray-800 placeholder-gray-400 transition-all duration-300"
                    placeholder="Paste your content here..."
                    value={inputContent}
                    onChange={(e) => setInputContent(e.target.value)}
                  />
                </div>

                <div className="flex justify-between items-center">
                  <Button
                    onClick={handlePaste}
                    variant="outline"
                    className="bg-transparent border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                  >
                    <Clipboard className="mr-2 h-5 w-5" />
                    Paste
                  </Button>
                  <Button
                    onClick={handleSummarize}
                    disabled={isLoading || inputContent.trim().length === 0}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-500/30"
                  >
                    {isLoading ? (
                      <motion.div
                        className="flex items-center justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        <div className="w-5 h-5 border-t-2 border-white rounded-full animate-spin mr-2" />
                        Summarizing...
                      </motion.div>
                    ) : (
                      <>
                        Summarize <Send className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </div>
                {isLoading && (
                  <Progress
                    value={progress}
                    className="w-full h-2 bg-gray-200"
                    indicatorClassName="bg-cyan-500"
                  />
                )}
              </div>
              <div className="md:col-span-2 space-y-4">
                <div className="relative h-96">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={summary}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-lg p-4 overflow-auto border-2 border-gray-200"
                    >
                      <h2 className="text-2xl font-semibold mb-2 text-gray-800 flex items-center">
                        Summary
                        <TooltipProvider className="z-10">
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="ml-2 h-5 w-5 text-cyan-600" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>
                                This is an AI-generated summary of your content.
                              </p>
                            </TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </h2>
                      <p className="text-gray-600">
                        {summary || "Your summary will appear here..."}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
                {summary && (
                  <Button
                    onClick={handleCopy}
                    variant="outline"
                    className="w-full bg-transparent border-2 border-cyan-500 text-cyan-600 hover:bg-cyan-50 font-semibold py-2 rounded-lg transition-all duration-300"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-5 w-5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-5 w-5" />
                        Copy Summary
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
