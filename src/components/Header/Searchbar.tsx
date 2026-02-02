import React from "react";
import { Search } from "lucide-react";

interface SearchBarProps {
  loading: boolean;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  fetchWord: (word: string) => void;
  darkMode: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  loading,
  searchTerm,
  setSearchTerm,
  fetchWord,
  darkMode,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWord(searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for any English word..."
          className={`w-full pl-12 pr-24 py-4 rounded-full text-lg ${
            darkMode
              ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              : "bg-white border-gray-300 text-gray-900 placeholder-gray-500"
          } border-2 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200`}
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !searchTerm.trim()}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
