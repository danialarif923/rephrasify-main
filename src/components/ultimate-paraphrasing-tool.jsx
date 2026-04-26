"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ArrowRight, Loader2, Copy, Check } from "lucide-react";
import { motion} from "framer-motion";
import { paraphraseText } from "@/services/services";
import GlobalMessage from "./component/global-message";
import { saveAs } from "file-saver"; // For file downloads
import { PDFDocument } from "pdf-lib"; // For PDF generation

import { Document, Packer, Paragraph, TextRun } from "docx";

export default function Paraphraser() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [paraphrasedContent, setParaphrasedContent] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("standard");
  const [inputWordCount, setInputWordCount] = useState(0);
  const [outputWordCount, setOutputWordCount] = useState(0);
  const [copied, setCopied] = useState(false);
  const [exportFormat, setExportFormat] = useState(""); // Track export format

  // Word count function for input text
  const countWords = (text) => {
    return text.trim().split(/\s+/).length;
  };

  // Strip HTML tags and count words
  const countWordsWithoutHTML = (htmlText) => {
    const strippedText = htmlText.replace(/<\/?[^>]+(>|$)/g, "");
    setOutputText(strippedText);
    return countWords(strippedText);
  };

  const handleParaphrase = async () => {
    if (inputWordCount > 5000) {
      setError("Input text exceeds the 5000-word limit.");
      return;
    }

    setIsLoading(true);
    setOutputText("");
    setParaphrasedContent("");
    setError("");

    try {
      const result = await paraphraseText(inputText);
      setParaphrasedContent(result.paraphrasedContent);
      setOutputText(inputText);
      setOutputWordCount(countWordsWithoutHTML(result.paraphrasedContent));
    } catch (error) {
      console.error("Error during paraphrasing: ", error);
      setError(error.response?.data?.message || "An error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
  };

  const handleInputChange = (e) => {
    const text = e.target.value;
    setInputText(text);
    setInputWordCount(countWords(text));
  };

  // Export functionality
  const handleExport = async (format) => {
    if (!paraphrasedContent) {
      setError("No paraphrased content to export.");
      return;
    }

    const text = outputText; // Use the stripped text for export

    switch (format) {
      case "pdf":
        await exportAsPDF(text);
        break;
      case "md":
        exportAsMarkdown(text);
        break;
      case "docx":
        await exportAsDocx(text);
        break;
      case "txt":
        exportAsTxt(text);
        break;
      default:
        setError("Unsupported export format.");
    }
  };

  const exportAsPDF = async (text) => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    page.drawText(text, {
      x: 50,
      y: height - 50,
      size: 12,
    });
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    saveAs(blob, "paraphrased-text.pdf");
  };

  const exportAsMarkdown = (text) => {
    const blob = new Blob([text], { type: "text/markdown" });
    saveAs(blob, "paraphrased-text.md");
  };

  const exportAsDocx = async (text) => {
    
    const doc = new Document({
      sections: [
        {
          children: [new Paragraph({ children: [new TextRun(text)] })],
        },
      ],
    });
    const blob = await Packer.toBlob(doc);
    saveAs(blob, "paraphrased-text.docx");
  };

  const exportAsTxt = (text) => {
    const blob = new Blob([text], { type: "text/plain" });
    saveAs(blob, "paraphrased-text.txt");
  };

  const languages = [
    { value: "english", label: "English" },
    { value: "spanish", label: "Español" },
    { value: "french", label: "Français" },
    { value: "german", label: "Deutsch" },
    { value: "arabic", label: "Arabic" },
    { value: "indian", label: "Indian" },
    { value: "chinese", label: "Chinese" },
  ];

  const styles = [
    "Standard",
    "Formal",
    "Simple",
    "Creative",
    "Expand",
    "Shorten",
  ];

  return (
    <div className="container mx-auto max-w-6xl p-4">
      {error && <GlobalMessage message={error} />}
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        Ultimate Paraphrasing Tool
      </h1>
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full shadow-lg bg-primary-foreground">
          <CardContent className="p-6">
            <Tabs defaultValue="english" className="w-full">
              <TabsList className="grid w-full grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 mb-6">
                {languages.map((lang) => (
                  <TabsTrigger
                    key={lang.value}
                    value={lang.value}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-gray-600 border border-gray-300 rounded-md px-4 py-2 flex items-center justify-center transition-colors duration-150 ease-in-out hover:bg-gray-100 hover:text-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary"
                  >
                    {lang.label}
                  </TabsTrigger>
                ))}
              </TabsList>

              {languages.map((lang) => (
                <TabsContent
                  key={lang.value}
                  value={lang.value}
                  className="mt-4"
                >
                  <div className="grid md:grid-cols-1 gap-6">
                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold text-gray-700 mt-14 lg:mt-0">
                        Original Text
                      </h2>
                      <Textarea
                        placeholder={`Enter your ${lang.label} text here...`}
                        className="min-h-[300px] resize-none bg-primary-foreground"
                        value={inputText}
                        onChange={handleInputChange}
                      />
                      <div className="flex justify-between items-center">
                        <Select
                          value={selectedStyle}
                          onValueChange={setSelectedStyle}
                        >
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select style" />
                          </SelectTrigger>
                          <SelectContent>
                            {styles.map((style) => (
                              <SelectItem
                                key={style.toLowerCase()}
                                value={style.toLowerCase()}
                              >
                                {style}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <p className="text-sm text-gray-500">
                          {inputWordCount} / 5000 words
                        </p>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-sky-500 h-2.5 rounded-full"
                          style={{
                            width: `${(inputWordCount / 5000) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-lg font-semibold text-gray-700 mt-5 md:mt-14 lg:mt-0">
                        Paraphrased Text
                      </h2>
                      <div className="border rounded-md p-4 min-h-[300px] bg-primary-foreground overflow-auto">
                        {paraphrasedContent ? (
                          <div
                            dangerouslySetInnerHTML={{
                              __html: paraphrasedContent,
                            }}
                          />
                        ) : (
                          <span className="text-gray-400">
                            Your paraphrased text will appear here...
                          </span>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex gap-2">
                          <TooltipProvider>
                            <Tooltip>
                              <TooltipTrigger asChild>
                                {copied ? (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => copyToClipboard(outputText)}
                                    disabled={true}
                                  >
                                    <Check className="mr-2 h-4 w-4" />
                                    Copied
                                  </Button>
                                ) : (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => copyToClipboard(outputText)}
                                    disabled={!paraphrasedContent}
                                  >
                                    <Copy className="mr-2 h-4 w-4" />
                                    Copy
                                  </Button>
                                )}
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>Copy to clipboard</p>
                              </TooltipContent>
                            </Tooltip>
                          </TooltipProvider>
                          <Select
                            value={exportFormat}
                            onValueChange={(value) => handleExport(value)}
                          >
                            <SelectTrigger className="w-[120px]">
                              <SelectValue placeholder="Export" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pdf">PDF</SelectItem>
                              <SelectItem value="md">Markdown</SelectItem>
                              <SelectItem value="docx">DOCX</SelectItem>
                              <SelectItem value="txt">TXT</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <p className="text-sm text-gray-500">
                          {outputWordCount} / 5000 words
                        </p>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-cyan-500 h-2.5 rounded-full"
                          style={{
                            width: `${(outputWordCount / 5000) * 100}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center mt-6">
                    <Button
                      className="w-full md:w-auto px-8 py-6 text-lg"
                      onClick={handleParaphrase}
                      disabled={
                        isLoading ||
                        inputWordCount === 0 ||
                        inputWordCount > 5000
                      }
                    >
                      {isLoading ? (
                        <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                      ) : (
                        <ArrowRight className="mr-2 h-6 w-6" />
                      )}
                      Paraphrase
                    </Button>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}