"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckIcon, SearchIcon, ClipboardIcon, Loader2 } from "lucide-react";
import { checkGrammar } from "@/services/services";
import GlobalMessage from "./global-message";
import Image from "next/image";

export function GrammerChecker() {
  const [inputText, setInputText] = useState("");
  const [grammarErrors, setGrammarErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCheckGrammar = async () => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const result = await checkGrammar(inputText);
      setGrammarErrors(result.errors); // Assuming API response contains errors array
    } catch (error) {
      setErrorMessage(error.response.data.message);
    } finally {
      setIsLoading(false);
    }
  };

  const applyCorrection = (errorIndex) => {
    const correctedText = inputText.replace(
      grammarErrors[errorIndex].error,
      grammarErrors[errorIndex].correction
    );
    setInputText(correctedText);

    // Remove the applied correction from the grammarErrors array
    setGrammarErrors((prevErrors) =>
      prevErrors.filter((_, index) => index !== errorIndex)
    );
  };

  const handlePasteText = async () => {
    try {
      const clipboardText = await navigator.clipboard.readText();
      setInputText(clipboardText);
    } catch (err) {
      setErrorMessage("Failed to paste text from clipboard.");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent default form submit
      handleCheckGrammar(); // Trigger grammar check
    }
  };

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="max-w-4xl w-full px-4 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Grammar Checker
            </h1>
            <p className="mt-4 text-muted-foreground">
              Improve your writing with our powerful grammar checking tool.
              Simply enter your text and we'll highlight any errors along with
              suggested corrections.
            </p>
          </div>

          <div className="relative">
            <textarea
              placeholder="Enter text to check"
              className="w-full h-32 rounded-md border border-input bg-background px-4 py-2 text-foreground shadow-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              value={inputText}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress} // Handle Enter key press
            />
            <div className="absolute inset-y-0 right-0 flex items-center space-x-2 pr-2">
              <Button variant="ghost" size="icon" onClick={handlePasteText}>
                <ClipboardIcon className="w-5 h-5 text-muted-foreground" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCheckGrammar}
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 text-muted-foreground animate-spin" />
                ) : (
                  <SearchIcon className="w-5 h-5 text-muted-foreground" />
                )}
              </Button>
            </div>
          </div>

          {errorMessage && <GlobalMessage message={errorMessage} />}

          <div className="grid gap-4">
            {isLoading && (
              <div className="text-center">
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-cyan-500 h-2.5 rounded-full animate-progress"></div>
                </div>
                <p className="mt-2 text-muted-foreground">
                  Checking grammar...
                </p>
              </div>
            )}

            {!isLoading && grammarErrors.length > 0
              ? grammarErrors.map((error, index) => (
                  <Card
                    key={index}
                    className="p-4 transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-foreground">
                        <p>
                          <span className="font-medium">Incorrect:</span>{" "}
                          {error.error}
                        </p>
                        <p>
                          <span className="font-medium">Correct:</span>{" "}
                          {error.correction}
                        </p>
                      </div>
                      <div
                        className="text-primary cursor-pointer"
                        onClick={() => applyCorrection(index)}
                      >
                        <CheckIcon className="w-6 h-6" />
                      </div>
                    </div>
                  </Card>
                ))
              : !isLoading && (
                  <div className="flex flex-col items-center justify-center text-center  p-6 rounded-lg shadow-sm  mx-auto">
                    <Image
                      src="/grammer/clean-errors.svg"
                      width={120}
                      height={120}
                      alt="Clean grammar errors"
                      className="mb-4"
                    />
                    <p className="text-green-700 font-semibold text-lg">
                      No errors found.
                    </p>
                    <p className="text-gray-600 text-sm mt-2">
                      Enter some text and click on the search button to check
                      for grammar errors.
                    </p>
                  </div>
                )}
          </div>
        </div>
      </div>
    </div>
  );
}
