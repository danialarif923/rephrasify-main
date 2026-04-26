"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, SearchIcon } from "lucide-react";
import Image from "next/image";
import { checkGrammar } from "@/services/services";
import GrammarCorrection from "./component/correction-card";

export function GrammarCheckerComponent() {
  const [inputText, setInputText] = useState("");
  const [correction, setCorrection] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [wordCountError, setWordCountError] = useState("");

  const countWords = (text) => {
    return text
      .trim()
      .split(/\s+/)
      .filter((word) => word.length > 0).length;
  };

  const handleCheckGrammar = async () => {
    if (!inputText.trim()) return;

    const wordCount = countWords(inputText);
    if (wordCount < 20 || wordCount > 800) {
      setWordCountError("Text must be between 20 and 800 words.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setWordCountError("");

    try {
      const result = await checkGrammar(inputText);
      setCorrection(result.errors);
    } catch (error) {
      setErrorMessage("Failed to check grammar. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAcceptCorrection = async () => {
    if (correction) {
      setInputText(correction.correction);
      await navigator.clipboard.writeText(correction.correction);

      setCorrection(null);
    }
  };

  const handleDismissCorrection = () => {
    setCorrection(null);
  };

  return (
    <div className="flex flex-col min-h-screen py-16 mt-10 gap-6">
      {/* Left Side: Text Input Area */}
      <div className="w-full h-96 p-4 flex flex-col bg-gray-200 rounded-3xl">
        <textarea
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setWordCountError("");
          }}
          className="flex-grow resize-none bg-transparent rounded-lg focus:outline-none text-lg p-6"
          placeholder="Enter your text here (minimum 20 words)..."
        />
        {wordCountError && (
          <p className="text-red-500 mt-2 text-sm">{wordCountError}</p>
        )}
        <Button
          onClick={handleCheckGrammar}
          disabled={
            isLoading ||
            countWords(inputText) < 20 ||
            countWords(inputText) > 800
          }
          className={`mt-4 w-fit self-end rounded-full !bg-gray-900 text-white font-semibold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors ${isLoading || countWords(inputText) < 20 || countWords(inputText) > 800 ? "cursor-not-allowed" : ""}`}
          variant="default"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <SearchIcon className="w-4 h-4 mr-2" />
          )}
          Check Grammar
        </Button>
      </div>

      {/* Right Side: Correction Display */}
      <div className="w-full p-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
          </div>
        ) : correction ? (
          <GrammarCorrection
            correction={correction.correction}
            error={correction.error}
            onAccept={handleAcceptCorrection}
            onDismiss={handleDismissCorrection}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Image
              src="/grammer/clean-errors.svg"
              width={120}
              height={120}
              alt="No errors found"
              className="mb-4"
            />
            <h2 className="text-xl font-semibold text-gray-800">
              No Corrections Needed
            </h2>
            <p className="mt-2 text-gray-600">
              Your text looks great! No suggestions at the moment.
            </p>
          </div>
        )}

        {errorMessage && (
          <div className="mt-4 p-4 bg-red-50 rounded-lg text-red-600 text-center">
            {errorMessage}
          </div>
        )}
      </div>
    </div>
  );
}
