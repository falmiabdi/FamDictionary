import React from "react";
import { Star, Heart } from "lucide-react";

interface FavoritesPanelProps {
  darkMode: boolean;
  favorites: string[];
  toggleFavorite: (word: string) => void;
  isFavorite: (word: string) => boolean;
  setSearchTerm: (term: string) => void;
  fetchWord: (word: string) => void;
  currentWord?: string;
}

const FavoritesPanel: React.FC<FavoritesPanelProps> = ({
  darkMode,
  favorites,
  toggleFavorite,
  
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
      <h2 className="font-bold mb-4 flex items-center gap-2">
        <Star className="h-5 w-5" />
        Favorite Words
      </h2>
      <div className="space-y-2">
        {favorites.length > 0 ? (
          favorites.map((word, index) => (
            <div
              key={index}
              className="flex items-center justify-between group"
            >
              <button
                onClick={() => {
                  setSearchTerm(word);
                  fetchWord(word);
                }}
                className={`px-3 py-2 rounded-lg flex-1 text-left ${
                  darkMode ? "hover:bg-gray-700" : "hover:bg-gray-100"
                } ${word === currentWord ? (darkMode ? "bg-blue-900/50 text-blue-300" : "bg-blue-50 text-blue-600") : ""}`}
              >
                {word}
              </button>
              <button
                onClick={() => toggleFavorite(word)}
                className="p-2 text-red-500 opacity-0 group-hover:opacity-100 hover:text-red-600"
                title="Remove from favorites"
              >
                <Heart className="h-4 w-4 fill-current" />
              </button>
            </div>
          ))
        ) : (
          <p
            className={`text-sm ${darkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            No favorites yet. Click the heart icon to add!
          </p>
        )}
      </div>
    </div>
  );
};

export default FavoritesPanel;
