import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AuthState {
  user: {
    id: string;
    name: string;
    email: string;
  } | null;
  token: string | null;
  isAuthenticated: boolean;
  favorites: string[]; // Array of favorite words
  history: Array<{
    word: string;
    timestamp: number;
  }>; // Search history
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  favorites: [],
  history: [],
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (
      state,
      action: PayloadAction<{ user: AuthState["user"]; token: string }>,
    ) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.favorites = [];
      state.history = [];
    },
    addToFavorites: (state, action: PayloadAction<string>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter(
        (word) => word !== action.payload,
      );
    },
    addToHistory: (state, action: PayloadAction<string>) => {
      state.history.unshift({
        word: action.payload,
        timestamp: Date.now(),
      });
      // Keep only last 50 searches
      if (state.history.length > 50) {
        state.history.pop();
      }
    },
    clearHistory: (state) => {
      state.history = [];
    },
  },
});

export const {
  login,
  logout,
  addToFavorites,
  removeFromFavorites,
  addToHistory,
  clearHistory,
} = authSlice.actions;

export default authSlice.reducer;
