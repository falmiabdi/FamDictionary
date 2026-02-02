import axios from "axios";
import type { DictionaryEntry, Phonetic } from "../types/dictionary";

const API_BASE = "https://api.dictionaryapi.dev/api/v2/entries/en";

export class DictionaryService {
  static async fetchWord(word: string): Promise<DictionaryEntry[]> {
    try {
      const response = await axios.get<DictionaryEntry[]>(
        `${API_BASE}/${word}`,
      );
      return response.data;
    } catch (error: any) {
      throw new Error(error.response?.data?.title || "Word not found");
    }
  }

  static getSearchHistory(): string[] {
    const saved = localStorage.getItem("dictionaryHistory");
    return saved ? JSON.parse(saved) : [];
  }

  static saveSearchHistory(history: string[]): void {
    localStorage.setItem("dictionaryHistory", JSON.stringify(history));
  }

  static getFavorites(): string[] {
    const saved = localStorage.getItem("dictionaryFavorites");
    return saved ? JSON.parse(saved) : [];
  }

  static saveFavorites(favorites: string[]): void {
    localStorage.setItem("dictionaryFavorites", JSON.stringify(favorites));
  }

  static addToHistory(word: string): string[] {
    const history = this.getSearchHistory();
    const newHistory = [word, ...history.filter((w) => w !== word)].slice(
      0,
      10,
    );
    this.saveSearchHistory(newHistory);
    return newHistory;
  }

  static toggleFavorite(word: string, favorites: string[]): string[] {
    const newFavorites = favorites.includes(word)
      ? favorites.filter((w) => w !== word)
      : [...favorites, word];
    this.saveFavorites(newFavorites);
    return newFavorites;
  }

  static getFirstAudioUrl(phonetics: Phonetic[]): string | null {
    const phonetic = phonetics.find((p) => p.audio);
    if (phonetic?.audio) {
      return phonetic.audio.startsWith("//")
        ? `https:${phonetic.audio}`
        : phonetic.audio;
    }
    return null;
  }
}
