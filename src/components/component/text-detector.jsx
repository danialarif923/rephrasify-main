"use client";
import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ClipboardIcon } from "lucide-react";
import { delectText } from "@/services/services";

export function TextDetector() {
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [limitMessage, setLimitMessage] = useState(""); // New state for limit message
  const [isLoading, setIsLoading] = useState(false);
  const [aiPercentage, setAiPercentage] = useState(null);
  const [humanPercentage, setHumanPercentage] = useState(null);
  const [mixedPercentage, setMixedPercentage] = useState(null);

  const handlePasteClick = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setText(clipboardText);
    } catch (err) {
      console.error("Failed to read clipboard contents: ", err);
    }
  };

  const countWords = (str) => {
    return str.trim().split(/\s+/).length;
  };

  const handleAnalyzeText = async () => {
    const wordCount = countWords(text);
    if (wordCount < 40) {
      setErrorMessage("Please enter at least 40 words.");
      return;
    }

    setErrorMessage(""); 
    setLimitMessage(""); 
    setIsLoading(true);

    try {
      const result = await delectText(text); // Use the delectText function

      if (result.error === "Too Many Requests") {
        setLimitMessage(result.message); // Set the limit message
      } else {
        setAiPercentage(result.probabilities.ai);
        setHumanPercentage(result.probabilities.human);
        setMixedPercentage(result.probabilities.mixed);
      }
    } catch (error) {
      console.error("Error analyzing text: ", error);
      setErrorMessage(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  const maxWords = 1200;
  const wordCount = countWords(text);

  return (
    <div className="flex flex-col items-center p-4 sm:p-6 md:p-8 lg:p-12">
      <div className="text-center mb-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold">
          A Different Kind of AI Detector
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base md:text-lg">
          Our AI Detector is designed with writers in mind. Submit your writing
          to see if—and how—AI was used to create the text.
        </p>
      </div>
      <div className="flex flex-col gap-4 w-full max-w-6xl">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 bg-primary-foreground rounded-lg shadow p-4 sm:p-6">
            <Tabs defaultValue="english">
              <TabsList className="grid w-full h-50 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                <TabsTrigger value="english">English</TabsTrigger>
                <TabsTrigger value="spanish">Spanish</TabsTrigger>
                <TabsTrigger value="indian">Indian</TabsTrigger>
                <TabsTrigger value="german">Arabic</TabsTrigger>
              </TabsList>
            </Tabs>
            <div className="mt-4">
              <p className="text-muted-foreground">
                <Textarea
                  className="w-full min-h-[200px] p-4 rounded-md focus:border-2 focus:border-primary focus:ring-primary resize-none"
                  placeholder="Add text to get started"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </p>

              <div className="flex gap-4 mt-4">
                <Button
                  variant="outline"
                  className="flex items-center gap-2"
                  onClick={handlePasteClick}
                >
                  <ClipboardIcon className="h-5 w-5 text-cyan-600" />
                  Paste text
                </Button>
              </div>
              <p className="mt-4 text-muted-foreground text-sm sm:text-base">
                {wordCount}/{maxWords} words
              </p>
              {errorMessage && (
                <p className="text-red-600 text-sm sm:text-base mt-2">
                  {errorMessage}
                </p>
              )}
              {limitMessage && (
                <p className="text-red-600 text-sm sm:text-base mt-2">
                  {limitMessage}
                </p>
              )}
            </div>
          </div>
          <div className="flex-1 bg-primary-foreground rounded-lg shadow p-4 sm:p-6">
            <div className="text-center">
              <p className="text-4xl sm:text-5xl font-bold">
                {aiPercentage ? `${aiPercentage}%` : "0%"}
              </p>
              <p className="text-muted-foreground text-sm sm:text-base">
                of text is likely AI-generated
              </p>
            </div>
            <div className="mt-4">
              <Progress value={aiPercentage || 0} className="w-full" />
            </div>
            <div className="mt-6 flex flex-wrap gap-4 justify-center">
              {/* AI Generated Card */}
              <div className="flex flex-col items-center justify-center w-32 h-32 rounded-2xl bg-[#FEF9C3] p-4 text-center shadow-sm">
                <span className="text-2xl font-bold text-gray-500 mb-2">
                  {aiPercentage ? `${aiPercentage}%` : "--%"}
                </span>
                <span className="text-[11px] font-bold leading-tight text-gray-800 uppercase tracking-tight">
                  AI Generated
                </span>
              </div>

              {/* AI Generated & Refined Card */}
              <div className="flex flex-col items-center justify-center w-32 h-32 rounded-2xl bg-[#F3E8FF] p-4 text-center shadow-sm">
                <span className="text-2xl font-bold text-gray-500 mb-2">
                  {mixedPercentage ? `${mixedPercentage}%` : "--%"}
                </span>
                <span className="text-[11px] font-bold leading-tight text-gray-800 uppercase tracking-tight">
                  AI Generated <br /> & AI-refined
                </span>
              </div>

              {/* Human-Written Card */}
              <div className="flex flex-col items-center justify-center w-32 h-32 rounded-2xl bg-gray-200 p-4 text-center shadow-sm">
                <span className="text-2xl font-bold text-gray-600 mb-2">
                  {humanPercentage ? `${humanPercentage}%` : "--%"}
                </span>
                <span className="text-[11px] font-bold leading-tight text-gray-800 uppercase tracking-tight">
                  Human-Written
                </span>
              </div>
            </div>
            <Button
              className="mt-8 w-full bg-cyan-500 text-white shadow-lg shadow-cyan-500/30 hover:bg-cyan-600 transition-all"
              onClick={handleAnalyzeText}
              disabled={isLoading || wordCount < 40}
            >
              {isLoading ? "Analyzing..." : "Analyze text"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
