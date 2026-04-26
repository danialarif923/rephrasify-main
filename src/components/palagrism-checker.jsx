"use client";
import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { Pie } from "react-chartjs-2";
import { Button } from "./ui/button";
import { Clipboard, AlertCircle, Upload, FileText } from "lucide-react";
import { CheckCircledIcon, CrossCircledIcon } from "@radix-ui/react-icons";
import axiosInstance from "@/services/axiosInstance";
import mammoth from "mammoth";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { generatePDF } from "@/services/pdf-service";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function PlagiarismDetection() {
  const [text, setText] = useState("");
  const [progress, setProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);

  const countWords = (str = "") => {
    const clean = str.trim();
    return clean ? clean.split(/\s+/).filter(Boolean).length : 0;
  };

  const handlePaste = async () => {
    try {
      const pastedText = await navigator.clipboard.readText();
      setText(pastedText);
      setWordCount(countWords(pastedText));
      setFileName("");
      setError("");
    } catch (err) {
      console.error("Clipboard error:", err);
    }
  };

  const handleTextChange = (e) => {
    const value = e.target.value;
    setText(value);
    setWordCount(countWords(value));
    setFileName("");
    setError("");
  };

  // ─── File Processing ───────────────────────────────────────────────
  const processFile = useCallback(async (file) => {
    if (!file) return;

    const name = file.name.toLowerCase();
    const isTxt = name.endsWith(".txt");
    const isDocx = name.endsWith(".docx");

    if (!isTxt && !isDocx) {
      setError("Only .txt and .docx files are supported.");
      return;
    }

    setError("");
    setFileName(file.name);

    try {
      if (isTxt) {
        const content = await file.text();
        setText(content);
        setWordCount(countWords(content));
      } else if (isDocx) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setText(result.value);
        setWordCount(countWords(result.value));
      }
    } catch (err) {
      console.error("File read error:", err);
      setError("Failed to read the file. Please try again.");
      setFileName("");
    }
  }, []);

  // ─── Drag & Drop Handlers ─────────────────────────────────────────
  const handleDragEnter = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    // Only set false if leaving the drop zone (not entering a child)
    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      const files = e.dataTransfer?.files;
      if (files && files.length > 0) {
        processFile(files[0]);
      }
    },
    [processFile]
  );

  // ─── Upload Button Handler ────────────────────────────────────────
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
    // Reset so same file can be re-uploaded
    e.target.value = "";
  };

  const checkIsPlagiarized = (s) => {
    return s.is_plagiarized === true || (s.match_percentage ?? 0) >= 50;
  };

  const handleScan = async () => {
    const enteredText = text.trim();
    if (countWords(enteredText) < 25) {
      setError("Please enter at least 25 words before scanning.");
      return;
    }

    setIsScanning(true);
    setProgress(0);
    setResults(null);
    setError("");

    try {
      const interval = setInterval(() => {
        setProgress((prev) => (prev >= 90 ? 90 : prev + 10));
      }, 300);

      const response = await axiosInstance.post("/plagiarism-checker", {
        text: enteredText,
        language: "en",
        includeCitations: true,
        scrapeSources: true,
      });

      clearInterval(interval);
      const rawData = response.data.data || response.data;

      const finalScore = Math.round(rawData.overall_plagiarism_score ?? 0);

      setResults({
        ...rawData,
        displayScore: finalScore,
        sentences: rawData.sentences || rawData.detailed_analysis || [],
      });
      setProgress(100);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Error occurred while scanning."
      );
    } finally {
      setIsScanning(false);
    }
  };

  const handleGeneratePDF = async () => {
    if (!results) return;
    try {
      const dataForPDF = [
        {
          percentage: results.displayScore,
          sentence: results.sentences.map((s) => ({
            sentence: (s.sentence || s.text || "No text").substring(0, 500),
            isPlagiarized: checkIsPlagiarized(s),
            matchPercentage: Math.round(s.match_percentage ?? 0),
            sourceUrl: s.source_url || "",
            sourceTitle: s.source_title || "",
          })),
        },
      ];

      await generatePDF(dataForPDF);
    } catch (e) {
      console.error("PDF Generation Error:", e);
    }
  };

  return (
    <div className="min-h-screen py-12 mt-20 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center">
          <h1 className="text-5xl font-bold">Plagiarism Detection Tool</h1>
          <p className="text-xl text-gray-500 mt-2">
            Check your content uniqueness instantly.
          </p>
        </div>

        {/* Input Card */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          {/* Action Buttons Row */}
          <div className="flex gap-3 mb-4 flex-wrap">
            <Button onClick={handlePaste} variant="outline">
              <Clipboard className="mr-2 h-4 w-4" /> Paste Text
            </Button>
            <Button
              onClick={() => fileInputRef.current?.click()}
              variant="outline"
            >
              <Upload className="mr-2 h-4 w-4" /> Upload File
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".txt,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
            {fileName && (
              <span className="inline-flex items-center gap-1.5 text-sm text-cyan-700 bg-cyan-50 px-3 py-1.5 rounded-full border border-cyan-200">
                <FileText className="h-3.5 w-3.5" />
                {fileName}
              </span>
            )}
          </div>

          {/* Drag & Drop Textarea Area */}
          <div
            className={`relative rounded-xl border-2 transition-all ${
              isDragging
                ? "border-cyan-400 bg-cyan-50 border-dashed"
                : "border-gray-200"
            }`}
            onDragEnter={handleDragEnter}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {isDragging && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-cyan-50/90 rounded-xl pointer-events-none">
                <Upload className="h-10 w-10 text-cyan-500 mb-2" />
                <p className="text-cyan-600 font-semibold text-lg">
                  Drop your .txt or .docx file here
                </p>
              </div>
            )}
            <textarea
              value={text}
              onChange={handleTextChange}
              placeholder="Enter at least 25 words, paste text, or drag & drop a .txt / .docx file..."
              className="w-full h-80 p-4 rounded-xl focus:ring-2 focus:ring-cyan-500 outline-none resize-none transition-all bg-transparent"
            />
          </div>

          <div className="flex justify-between items-center mt-4">
            <span className="text-sm font-medium text-gray-400">
              Words: {wordCount}
            </span>
            <Button
              onClick={handleScan}
              disabled={wordCount < 25 || isScanning}
              className="bg-cyan-500 hover:bg-cyan-600 px-10 rounded-full h-12"
            >
              {isScanning ? "Processing..." : "Start Scan"}
            </Button>
          </div>
        </div>

        {/* Results Card */}
        <div className="bg-white shadow-xl rounded-2xl p-8 border border-gray-100">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-3 border border-red-100">
              <AlertCircle className="h-5 w-5" /> {error}
            </div>
          )}

          {isScanning ? (
            <div className="text-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4" />
              <p className="text-gray-500 font-medium">
                Scanning database... {progress}%
              </p>
            </div>
          ) : results ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
                  <span className="text-xs font-bold text-green-600 uppercase tracking-widest">
                    Unique
                  </span>
                  <p className="text-4xl font-black text-green-700">
                    {Math.round(100 - results.displayScore)}%
                  </p>
                </div>
                <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-center">
                  <span className="text-xs font-bold text-red-600 uppercase tracking-widest">
                    Plagiarized
                  </span>
                  <p className="text-4xl font-black text-red-700">
                    {Math.round(results.displayScore)}%
                  </p>
                </div>
              </div>

              <div className="mb-10">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Detailed Analysis
                </h3>
                <div className="space-y-3">
                  {results.sentences.map((s, i) => {
                    const isPlag = checkIsPlagiarized(s);
                    return (
                      <div
                        key={i}
                        className="flex gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100"
                      >
                        {isPlag ? (
                          <CrossCircledIcon className="text-red-500 h-6 w-6 shrink-0" />
                        ) : (
                          <CheckCircledIcon className="text-green-500 h-6 w-6 shrink-0" />
                        )}
                        <div className="flex flex-col">
                          <p className="text-gray-700 leading-relaxed">
                            {s.sentence || s.text || s.title}
                          </p>
                          {s.source_url && (
                            <a
                              href={s.source_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-cyan-600 text-sm mt-1 hover:underline"
                            >
                              {s.source_title || "View Source Found"}
                            </a>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col items-center pt-10 border-t border-gray-100">
                <div id="pieChart" className="w-72 h-72 mb-10">
                  <Pie
                    data={{
                      labels: ["Plagiarized", "Unique"],
                      datasets: [
                        {
                          data: [
                            results.displayScore,
                            100 - results.displayScore,
                          ],
                          backgroundColor: ["#ef4444", "#22c55e"],
                          borderWidth: 0,
                        },
                      ],
                    }}
                  />
                </div>
                <Button
                  onClick={handleGeneratePDF}
                  className="bg-cyan-500 hover:bg-cyan-600 px-12 h-14 text-lg rounded-full"
                >
                  Download Full Report
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="text-center py-20 text-gray-300 font-medium italic">
              Your analysis results will appear here...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
