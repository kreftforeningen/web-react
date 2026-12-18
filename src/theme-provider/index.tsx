"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { createGlobalStyle, StyleSheetManager } from "styled-components";

import { ThemeProviderContext, type Theme } from "./context";

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

const MotionStyles = createGlobalStyle`
  @media (prefers-reduced-motion: reduce) {
    [data-kreftforeningen-web-react],
    [data-kreftforeningen-web-react] *,
    [data-kreftforeningen-web-react] *::before,
    [data-kreftforeningen-web-react] *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`;

const WEB_REACT_SCOPE = "[data-kreftforeningen-web-react]";

function scopeSelector(selector: string) {
  if (selector.includes(WEB_REACT_SCOPE)) return selector;

  const trimmedSelector = selector.trim();

  if (trimmedSelector === "html" || trimmedSelector === "body")
    return WEB_REACT_SCOPE;

  if (trimmedSelector.startsWith("html ") || trimmedSelector.startsWith("body ")) {
    return `${WEB_REACT_SCOPE} ${trimmedSelector.slice(trimmedSelector.indexOf(" ") + 1)}`;
  }

  if (selector.includes(":root")) {
    return selector.replace(/:root/g, WEB_REACT_SCOPE);
  }

  return `${WEB_REACT_SCOPE} ${selector}`;
}

function namespacePlugin(element: {
  type: string;
  props: string | string[];
  parent: { value?: string } | null;
}) {
  if (element.type !== "rule" || !Array.isArray(element.props)) return;
  if (typeof element.parent?.value === "string" && element.parent.value.includes("@keyframes")) return;
  element.props = element.props.map(scopeSelector);
}

function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return defaultTheme;
    const storedTheme = localStorage.getItem(storageKey) as Theme | null;
    return storedTheme || defaultTheme;
  });

  const isSystemDark = useSyncExternalStore(
    (onChange) => {
      if (typeof window === "undefined") return () => {};
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      mediaQuery.addEventListener("change", onChange);
      return () => mediaQuery.removeEventListener("change", onChange);
    },
    () => {
      if (typeof window === "undefined") return false;
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    },
    () => false
  );

  const resolvedTheme = useMemo<"dark" | "light">(
    () => (theme === "system" ? (isSystemDark ? "dark" : "light") : theme),
    [isSystemDark, theme]
  );

  useEffect(() => {
    const html = window.document.documentElement;
    const body = window.document.body;
    html.classList.remove("light", "dark");
    html.classList.add(resolvedTheme);
    body.setAttribute("data-kreftforeningen-web-react", "");
    body.classList.remove("light", "dark");
    body.classList.add(resolvedTheme);
    return () => {
      html.classList.remove("light", "dark");
      body.removeAttribute("data-kreftforeningen-web-react");
      body.classList.remove("light", "dark");
    };
  }, [resolvedTheme]);

  const value = {
    theme,
    setTheme: (nextTheme: Theme) => {
      localStorage.setItem(storageKey, nextTheme);
      setTheme(nextTheme);
    },
  };

  return (
    <StyleSheetManager stylisPlugins={[namespacePlugin]}>
      <div data-kreftforeningen-web-react className={resolvedTheme}>
        <MotionStyles />
        <ThemeProviderContext.Provider value={value}>
          {children}
        </ThemeProviderContext.Provider>
      </div>
    </StyleSheetManager>
  );
}

export { ThemeProvider };
