"use client";
import { Trash2, ArrowUpRight } from "lucide-react";

export function TranslationHistory({ history, onSelectEntry, onDeleteEntry }) {
  return (
    <div className="w-[100%]  mx-auto mt-10  bg-primary-foreground shadow-xl rounded-lg overflow-hidden">
      <h2 className="text-xl font-semibold p-4  bg-primary-foreground/80 border-b">
        Translation History
      </h2>
      <ul className="divide-y divide-gray-200">
        {history.map((entry) => (
          <li
            key={entry.id}
            className="p-4 hover:bg-gray-50 transition duration-150 ease-in-out"
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {entry.sourceText.substring(0, 100)}
                </p>
                <p className="text-sm text-gray-500">
                  {entry.translatedText
                    ? entry.translatedText.substring(0, 100)
                    : ""}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {entry.sourceLanguage} → {entry.targetLanguage} •{" "}
                  {new Date(entry.timestamp).toLocaleString()}
                </p>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => onSelectEntry(entry)}
                  className="text-blue-600 hover:text-blue-800"
                  aria-label={`Reuse translation: ${entry.sourceText}`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onDeleteEntry(entry.id)}
                  className="text-red-600 hover:text-red-800"
                  aria-label={`Delete translation: ${entry.sourceText}`}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {history.length === 0 && (
        <p className="text-center py-4 text-gray-500">
          No translation history available.
        </p>
      )}
    </div>
  );
}
