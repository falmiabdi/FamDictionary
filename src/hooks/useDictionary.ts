import { useState, useEffect, useCallback } from "react";
import type { DictionaryEntry } from "../types/dictionary";
import { DictionaryService } from "../service/dictionaryService";

export const useDictionary = (initialWord = "hello") => {
  const [searchTerm, setSearchTerm] = useState(initialWord);
  const [wordData, setWordData] = useState<DictionaryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    fetchWord(initialWord);
    setSearchHistory(DictionaryService.getSearchHistory());
    setFavorites(DictionaryService.getFavorites());
  }, []);

  const fetchWord = useCallback(async (word: string) => {
    if (!word.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const data = await DictionaryService.fetchWord(word);
      setWordData(data);

      const newHistory = DictionaryService.addToHistory(word);
      setSearchHistory(newHistory);
      setSearchTerm(word);
    } catch (err: any) {
      setError(err.response?.data?.title || "Word not found");
      setWordData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFavorite = useCallback(
    (word: string) => {
      const newFavorites = DictionaryService.toggleFavorite(word, favorites);
      setFavorites(newFavorites);
    },
    [favorites],
  );

  const isFavorite = useCallback(
    (word: string) => {
      return favorites.includes(word);
    },
    [favorites],
  );

  const clearHistory = useCallback(() => {
    setSearchHistory([]);
    localStorage.removeItem("dictionaryHistory");
  }, []);

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, []);

  return {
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
  };
};
