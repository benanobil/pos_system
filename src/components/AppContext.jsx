import { createContext, useContext } from "react";
// ─────────────────────────────────────────────────────────────
// AppContext.jsx — Shared Application Context
//
// React Context lets us share data across ALL components in the
// app WITHOUT passing props manually through every level.
//
// Think of it like a "global store" — any component can read
// from it or update it, no matter how deep in the tree it is.
// ─────────────────────────────────────────────────────────────
// ThemeContext — stores dark/light mode state
// Created with createContext() which sets the default value.
// Any component wrapped in <ThemeContext.Provider> can access it.
export const ThemeContext = createContext({ dark: false, setDark: () => {} });
// useTheme — custom hook to consume ThemeContext easily
// Instead of writing useContext(ThemeContext) every time,
// components just call useTheme() for cleaner code.
export const useTheme = () => useContext(ThemeContext);
// AppContext — stores the main app-wide shared data:
//   user         → the logged-in user object (name, role, initials)
//   activePage   → which page is currently shown
//   navigate     → function to switch pages
//   products     → THE SHARED PRODUCT LIST used by both
//                  ProductsPage and POSScreen
//   setProducts  → function to update the shared product list
//                  so changes in ProductsPage reflect in POSScreen
export const AppContext = createContext({
  user: {},
  activePage: "dashboard",
  navigate: () => {},
  products: [],        // shared product list — starts empty, Layout fills it
  setProducts: () => {}, // shared setter — ProductsPage calls this to update
});
// useApp — custom hook to consume AppContext easily
export const useApp = () => useContext(AppContext);
