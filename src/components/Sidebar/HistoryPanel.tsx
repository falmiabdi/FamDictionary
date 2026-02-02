import React from "react";
import { History } from "lucide-react";

interface HistoryPanelProps {
  darkMode: boolean;
  searchHistory: string[];
  clearHistory: () => void;
  setSearchTerm: (term: string) => void;
  fetchWord: (word: string) => void;
  currentWord?: string;
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({
  darkMode,
  searchHistory,
  clearHistory,
  setSearchTerm,
  fetchWord,
  currentWord,
}) => {
  return (
    <div
      className={`rounded-xl shadow-lg p-6 ${
        darkMode ? "bg-gray-800" : "bg-white"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold flex items-center gap-2">
          <History className="h-5 w-5" />
          Recent Searches
        </h2>
        {searchHistory.length > 0 && (
          <button
            onClick={clearHistory}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear all
          </button>
        )}
      </div>
      <div className="space-y-2">
        {searchHistory.length > 0 ? (
          searchHistory.map((word, index) => (
            <button
              key={index}
              onClick={() => {
                setSearchTerm(word);
                fetchWord(word);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
              } ${word === currentWord ? (darkMode ? "bg-blue-900/50 text-blue-300" : "bg-blue-50 text-blue-600") : ""}`}
            >
              {word}
            </button>
          ))
        ) : (
          <p
            className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            No recent searches
          </p>
        )}
      </div>
    </div>
  );
};

export default HistoryPanel;
