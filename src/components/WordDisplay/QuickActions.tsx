import React from "react";
import { BookOpen } from "lucide-react";
import  type { DictionaryEntry } from "../../types/dictionary";

interface QuickActionsProps {
  entry: DictionaryEntry;
  darkMode: boolean;
}

const QuickActions: React.FC<QuickActionsProps> = ({ entry, darkMode }) => {
  const handleCopyWord = () => {
    navigator.clipboard.writeText(entry.word);
  };

  const handleCopyDefinition = () => {
    const definition = entry.meanings[0]?.definitions[0]?.definition;
    navigator.clipboard.writeText(`${entry.word}: ${definition}`);
  };

  const handleShare = () => {
    const shareData = {
      title: `Definition of ${entry.word}`,
      text: `Check out the definition of ${entry.word}`,
      url: window.location.href,
    };
    if (navigator.share) {
      navigator.share(shareData);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <>
      {/* Origin */}
      {entry.origin && (
        <div
          className={`mt-10 pt-8 border-t ${darkMode ? "border-gray-700" : "border-gray-200"}`}
        >
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Word Origin
          </h3>
          <p className={darkMode ? "text-gray-300" : "text-gray-700"}>
            {entry.origin}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div
        className={`mt-10 pt-8 border-t ${darkMode ? "border-gray-700" : "border-gray-200"} flex flex-wrap gap-4`}
      >
        <button
          onClick={handleCopyWord}
          className={`px-4 py-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
        >
          Copy Word
        </button>
        <button
          onClick={handleCopyDefinition}
          className={`px-4 py-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
        >
          Copy Definition
        </button>
        <button
          onClick={handleShare}
          className={`px-4 py-2 rounded-lg ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
        >
          Share
        </button>
      </div>
    </>
  );
};

export default QuickActions;
