import React from "react";
import HistoryPanel from "./HistoryPanel";
import FavoritesPanel from "./FavoritesPanel";

interface SidebarProps {
  darkMode: boolean;
  searchHistory: string[];
  favorites: string[];
  clearHistory: () => void;
  toggleFavorite: (word: string) => void;
  isFavorite: (word: string) => boolean;
  setSearchTerm: (term: string) => void;
  fetchWord: (word: string) => void;
  currentWord?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  darkMode,
  searchHistory,
  favorites,
  clearHistory,
  toggleFavorite,
  isFavorite,
  setSearchTerm,
  fetchWord,
  currentWord,
}) => {
  return (
    <div className="lg:col-span-1 space-y-6">
      <HistoryPanel
        darkMode={darkMode}
        searchHistory={searchHistory}
        clearHistory={clearHistory}
        setSearchTerm={setSearchTerm}
        fetchWord={fetchWord}
        currentWord={currentWord}
      />

      <FavoritesPanel
        darkMode={darkMode}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        isFavorite={isFavorite}
        setSearchTerm={setSearchTerm}
        fetchWord={fetchWord}
        currentWord={currentWord}
      />
    </div>
  );
};

export default Sidebar;
