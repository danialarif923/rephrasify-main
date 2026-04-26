"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronDown, Mic, Volume2, Copy, ArrowUpDown } from "lucide-react";
import axiosInstance from "@/services/axiosInstance"; // Import axiosInstance for API requests
import { TranslationHistory } from "./translation-history";

const languages = [
  { code: "en-US", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "ar", name: "Arabic" },
  { code: "it", name: "Italian" },
  { code: "pt", name: "Portuguese" },
  { code: "ru", name: "Russian" },
  { code: "zh", name: "Chinese (Simplified)" },
  { code: "ja", name: "Japanese" },
  { code: "ko", name: "Korean" },
  { code: "hi", name: "Hindi" },
  { code: "bn", name: "Bengali" },
  { code: "ms", name: "Malay" },
  { code: "vi", name: "Vietnamese" },
  { code: "th", name: "Thai" },
  { code: "nl", name: "Dutch" },
  { code: "pl", name: "Polish" },
  { code: "tr", name: "Turkish" },
  { code: "sv", name: "Swedish" },
  { code: "no", name: "Norwegian" },
  { code: "he", name: "Hebrew" },
  { code: "fa", name: "Persian" },
  { code: "el", name: "Greek" },
  { code: "uk", name: "Ukrainian" },
  { code: "id", name: "Indonesian" },
];

export function Translator() {
  const [sourceLanguage, setSourceLanguage] = useState(languages[0]);
  const [targetLanguage, setTargetLanguage] = useState(languages[1]);
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [translationHistory, setTranslationHistory] = useState([]);
  const [isSourceDropdownOpen, setIsSourceDropdownOpen] = useState(false);
  const [isTargetDropdownOpen, setIsTargetDropdownOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null); // To hold the SpeechRecognition instance
  const typingTimeoutRef = useRef(null);
  const voices = useRef([]); // To store available voices

  // Load available voices for TTS
  useEffect(() => {
    const getVoices = () => {
      voices.current = window.speechSynthesis.getVoices();
    };

    getVoices(); // Fetch voices on load

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = getVoices;
    }
  }, []);

  // Function to call the API and translate text
  const translateText = useCallback(async () => {
    if (!inputText) {
      setTranslatedText("");
      return;
    }
    if (inputText.trim() === "") {
      setTranslatedText("");
      return;
    }

    try {
      const response = await axiosInstance.post("/translator", {
        text: inputText,
        from: sourceLanguage.code,
        to: targetLanguage.code,
      });

      setTranslatedText(response.data.translated);
      saveTranslation(inputText, response.data.translated);
    } catch (error) {
      console.error("Translation error:", error);
      setTranslatedText("Error translating text.");
    }
  }, [inputText, sourceLanguage, targetLanguage]);

  // Save translation to localStorage
  const saveTranslation = (sourceText, translatedText) => {
    const newEntry = {
      id: Date.now().toString(),
      sourceText,
      translatedText,
      sourceLanguage: sourceLanguage.name,
      targetLanguage: targetLanguage.name,
      timestamp: new Date(),
    };

    const updatedHistory = [newEntry, ...translationHistory].slice(0, 3); // Limit to 3 entries
    setTranslationHistory(updatedHistory);
    localStorage.setItem("translationHistory", JSON.stringify(updatedHistory));
  };

  // Load translations from localStorage when the component mounts
  useEffect(() => {
    const storedHistory = localStorage.getItem("translationHistory");
    if (storedHistory) {
      setTranslationHistory(JSON.parse(storedHistory));
    }
  }, []);

  // Debounce the API call by 1 second after the user stops typing
  useEffect(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      translateText();
    }, 500);

    return () => {
      clearTimeout(typingTimeoutRef.current);
    };
  }, [inputText, translateText]);

  const swapLanguages = () => {
    const newSourceLanguage = targetLanguage;
    const newTargetLanguage = sourceLanguage;

    setSourceLanguage(newSourceLanguage);
    setTargetLanguage(newTargetLanguage);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleSelectEntry = (entry) => {
    setInputText(entry.sourceText);
    setTranslatedText(entry.translatedText);
    setSourceLanguage(
      languages.find((lang) => lang.name === entry.sourceLanguage),
    );
    setTargetLanguage(
      languages.find((lang) => lang.name === entry.targetLanguage),
    );
  };

  // Handle Text-to-Speech (TTS)
  const speak = (text, lang) => {
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = voices.current.find((v) => v.lang.startsWith(lang));

    if (voice) {
      utterance.voice = voice;
    }

    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  // Handle Speech-to-Text (STT)
  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const startListening = () => {
    if ("SpeechRecognition" in window || "webkitSpeechRecognition" in window) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.lang = sourceLanguage.code;
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setInputText(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.start();
      setIsListening(true);
    } else {
      console.error("Speech recognition not supported");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const deleteEntry = (id) => {
    const updatedHistory = translationHistory.filter(
      (entry) => entry.id !== id,
    );
    setTranslationHistory(updatedHistory);
    localStorage.setItem("translationHistory", JSON.stringify(updatedHistory));
  };

  return (
    <div className="w-[100%]  md:w-[90%] lg:w-[80%] mx-auto mt-28">
      <h1 className="text-3xl font-bold text-center  mb-8 mt-10">
        AI Translator
      </h1>
      <div className=" bg-primary-foreground w-full shadow-xl rounded-lg overflow-hidden">
        <div className="p-6">
          {/* Language selection and swapping */}
          <div className="flex justify-between mb-4">
            <div className="relative">
              <button
                onClick={() => setIsSourceDropdownOpen(!isSourceDropdownOpen)}
                className="relative w-40 py-2 pl-3 pr-10 text-left  bg-primary-foreground rounded-lg shadow-md cursor-default focus:outline-none sm:text-sm"
              >
                <span className="block truncate">{sourceLanguage.name}</span>
                <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <ChevronDown
                    className="w-5 h-5 text-gray-400"
                    aria-hidden="true"
                  />
                </span>
              </button>
              {isSourceDropdownOpen && (
                <div className="absolute z-10 w-full py-1 mt-1 overflow-auto text-base bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      className={`${
                        language.code === sourceLanguage.code
                          ? "bg-amber-100 text-amber-900"
                          : "text-gray-900"
                      } cursor-default select-none relative py-2 pl-10 pr-4 w-full text-left`}
                      onClick={() => {
                        setSourceLanguage(language);
                        setIsSourceDropdownOpen(false);
                      }}
                    >
                      {language.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Input and Output areas */}
          <div className="grid grid-cols-1 gap-4">
            <textarea
              className="w-full h-72 p-2 border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Enter text to translate"
            />
            <div className="flex items-center justify-between w-full">
              <div className="relative">
                <button
                  onClick={() => setIsTargetDropdownOpen(!isTargetDropdownOpen)}
                  className="relative w-40 py-2 pl-3 pr-10 text-left  bg-primary-foreground rounded-lg shadow-md cursor-default focus:outline-none sm:text-sm"
                >
                  <span className="block truncate">{targetLanguage.name}</span>
                  <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                    <ChevronDown
                      className="w-5 h-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </span>
                </button>
                {isTargetDropdownOpen && (
                  <div className="absolute z-10 w-full py-1 mt-1 overflow-auto text-base bg-white rounded-md shadow-lg max-h-60 ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
                    {languages.map((language) => (
                      <button
                        key={language.code}
                        className={`${
                          language.code === targetLanguage.code
                            ? "bg-amber-100 text-amber-900"
                            : "text-gray-900"
                        } cursor-default select-none relative py-2 pl-10 pr-4 w-full text-left`}
                        onClick={() => {
                          setTargetLanguage(language);
                          setIsTargetDropdownOpen(false);
                        }}
                      >
                        {language.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={swapLanguages}
                className="bg-cyan-500 text-white p-2 rounded-full hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-opacity-50 shadow-lg shadow-cyan-500/30 transition-all"
              >
                <ArrowUpDown className="w-5 h-5" />
              </button>
              <div className="mt-2 flex justify-start ">
                <button
                  onClick={toggleListening}
                  className={`p-2 rounded-full mr-2 ${
                    isListening
                      ? "bg-red-500 text-white"
                      : "bg-gray-200 text-gray-600"
                  } hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50`}
                >
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={() => copyToClipboard(inputText)}
                  className="p-2 mr-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                >
                  <Copy className="w-5 h-5" />
                </button>
                <button
                  onClick={() => speak(inputText, sourceLanguage.code)}
                  className="p-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <textarea
              className="w-full h-72 p-2 border rounded-md resize-none "
              value={translatedText}
              readOnly
              placeholder="Translation will appear here"
            />
          </div>

          <div className="flex mt-4">
            <div className="w-[100%] mt-2 flex justify-end">
              <button
                onClick={() => speak(translatedText, targetLanguage.code)}
                className="p-2 ml-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
              >
                <Volume2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => copyToClipboard(translatedText)}
                className="p-2 ml-2 rounded-full bg-gray-200 text-gray-600 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-opacity-50"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Translation History */}
      <TranslationHistory
        history={translationHistory}
        onSelectEntry={handleSelectEntry}
        onDeleteEntry={deleteEntry}
      />
    </div>
  );
}
