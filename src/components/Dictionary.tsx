import React from "react";
import { BookOpen } from "lucide-react";
import { useDictionary } from "../hooks/useDictionary";
import Header from "./Header/Header";
import Sidebar from "./Sidebar/Sidebar";
import WordHeader from "./WordDisplay/WordHeader";
import MeaningCard from "./WordDisplay/MeaningCard";
import QuickActions from "./WordDisplay/QuickActions";
import Footer from "./Footer/Footer";

const Dictionary: React.FC = () => {
  const {
    searchTerm,
    setSearchTerm,
    wordData,
    loading,
    error,
    searchHistory,
    favorites,
    darkMode,
    fetchWord,
    toggleFavorite,
    isFavorite,
    clearHistory,
    toggleDarkMode,
  } = useDictionary();

  const handleSpeak = (text: string) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSynonymClick = (synonym: string) => {
    setSearchTerm(synonym);
    fetchWord(synonym);
  };

  const handleAntonymClick = (antonym: string) => {
    setSearchTerm(antonym);
    fetchWord(antonym);
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-linear-to-br from-blue-50 to-purple-50"
      }`}
    >
      {/* Header */}
      <Header
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
        loading={loading}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        fetchWord={fetchWord}
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <Sidebar
            darkMode={darkMode}
            searchHistory={searchHistory}
            favorites={favorites}
            clearHistory={clearHistory}
            toggleFavorite={toggleFavorite}
            isFavorite={isFavorite}
            setSearchTerm={setSearchTerm}
            fetchWord={fetchWord}
            currentWord={wordData[0]?.word}
          />

          {/* Word Display */}
          <div className="lg:col-span-3">
            {error && (
              <div
                className={`mb-6 p-4 rounded-xl ${
                  darkMode
                    ? "bg-red-900/20 border border-red-800 text-red-300"
                    : "bg-red-50 border border-red-200 text-red-800"
                }`}
              >
                <p className="font-medium">{error}</p>
                <p className="text-sm mt-1">
                  Try searching for a different word.
                </p>
              </div>
            )}

            {wordData.length > 0 && wordData[0] && (
              <div
                className={`rounded-2xl shadow-xl p-8 ${
                  darkMode ? "bg-gray-800" : "bg-white"
                } animate-fade-in`}
              >
                {/* Word Header */}
                <WordHeader
                  entry={wordData[0]}
                  darkMode={darkMode}
                  isFavorite={isFavorite(wordData[0].word)}
                  onToggleFavorite={() => toggleFavorite(wordData[0].word)}
                  onSpeak={() => handleSpeak(wordData[0].word)}
                />

                {/* Meanings */}
                <div className="space-y-10">
                  {wordData[0].meanings.map((meaning, index) => (
                    <MeaningCard
                      key={index}
                      meaning={meaning}
                      index={index}
                      darkMode={darkMode}
                      onSynonymClick={handleSynonymClick}
                      onAntonymClick={handleAntonymClick}
                    />
                  ))}
                </div>

                {/* Quick Actions & Origin */}
                <QuickActions entry={wordData[0]} darkMode={darkMode} />
              </div>
            )}

            {!loading && wordData.length === 0 && !error && (
              <div
                className={`text-center py-20 rounded-2xl ${
                  darkMode ? "bg-gray-800" : "bg-white"
                }`}
              >
                <BookOpen
                  className={`h-16 w-16 mx-auto mb-6 ${darkMode ? "text-gray-600" : "text-gray-400"}`}
                />
                <h3 className="text-xl font-semibold mb-2">Start Searching</h3>
                <p className={darkMode ? "text-gray-400" : "text-gray-600"}>
                  Type any English word in the search bar to get its definition
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
};

export default Dictionary;
