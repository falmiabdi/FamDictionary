import React from "react";
import { BookOpen } from "lucide-react";
import SearchBar from "./Searchbar";

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
  loading: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  fetchWord: (word: string) => void;
}

const Header: React.FC<HeaderProps> = ({
  darkMode,
  toggleDarkMode,
  loading,
  searchTerm,
  setSearchTerm,
  fetchWord,
}) => {
  return (
    <div
      className={`sticky top-0 z-10 backdrop-blur-sm ${
        darkMode
          ? "bg-gray-800/90 border-gray-700"
          : "bg-white/90 border-gray-200"
      } border-b`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <BookOpen
              className={`h-8 w-8 ${darkMode ? "text-blue-400" : "text-blue-600"}`}
            />
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Fam Dictionary
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${darkMode ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
        </div>

        <SearchBar
          loading={loading}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          fetchWord={fetchWord}
          darkMode={darkMode}
        />
      </div>
    </div>
  );
};

export default Header;
