"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import RootContext from "./components/config/rootcontext";
import { contextObject } from "./components/config/contextobject";
import Toast from "./components/toast";

const UIContext = createContext(null);
export const useUI = () => useContext(UIContext);

export default function Providers({ children }) {
  const [rootContext, setRootContext] = useState(contextObject);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = useCallback(() => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try { localStorage.setItem("theme", next); } catch { }
  }, []);

  const ui = useMemo(() => ({ paletteOpen, setPaletteOpen, toggleTheme }), [paletteOpen, toggleTheme]);

  return (
    <RootContext.Provider value={{ rootContext, setRootContext }}>
      <UIContext.Provider value={ui}>
        {children}
        <Toast />
      </UIContext.Provider>
    </RootContext.Provider>
  );
}
