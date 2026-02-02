import React from "react";
import { Volume2, Heart } from "lucide-react";
import type { DictionaryEntry } from "../../types/dictionary";
import { DictionaryService } from "../../service/dictionaryService";

interface WordHeaderProps {
  entry: DictionaryEntry;
  darkMode: boolean;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onSpeak: () => void;
}

const WordHeader: React.FC<WordHeaderProps> = ({
  entry,
  darkMode,
  isFavorite,
  onToggleFavorite,
  onSpeak,
}) => {
  const handlePlayAudio = () => {
    const audioUrl = DictionaryService.getFirstAudioUrl(entry.phonetics);
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch((err) => console.log("Audio playback failed:", err));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
      <div>
        <h2 className="text-5xl font-bold mb-3">{entry.word}</h2>
        {entry.phonetic && (
          <p
            className={`text-xl ${darkMode ? "text-gray-300" : "text-gray-600"}`}
          >
            {entry.phonetic}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {DictionaryService.getFirstAudioUrl(entry.phonetics) && (
          <button
            onClick={handlePlayAudio}
            className={`p-4 rounded-full ${darkMode ? "bg-blue-900/50 text-blue-300 hover:bg-blue-800/50" : "bg-blue-100 text-blue-600 hover:bg-blue-200"}`}
            title="Play pronunciation"
          >
            <Volume2 className="h-6 w-6" />
          </button>
        )}
        <button
          onClick={onSpeak}
          className={`p-4 rounded-full ${darkMode ? "bg-purple-900/50 text-purple-300 hover:bg-purple-800/50" : "bg-purple-100 text-purple-600 hover:bg-purple-200"}`}
          title="Text-to-speech"
        >
          🔊
        </button>
        <button
          onClick={onToggleFavorite}
          className={`p-4 rounded-full ${isFavorite ? (darkMode ? "bg-red-900/50 text-red-300 hover:bg-red-800/50" : "bg-red-100 text-red-600 hover:bg-red-200") : darkMode ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}
          title={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart className={`h-6 w-6 ${isFavorite ? "fill-current" : ""}`} />
        </button>
      </div>
    </div>
  );
};

export default WordHeader;
