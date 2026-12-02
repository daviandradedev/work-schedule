"use client";

import { Moon, Sun } from "lucide-react";
import { useLanguage } from "@/lib/contexts/language-context";

type PreferencesBarProps = {
  theme: string;
  toggleTheme: () => void;
  className?: string;
};

export function PreferencesBar({ theme, toggleTheme, className }: PreferencesBarProps) {
  const { language, setLanguage } = useLanguage();
  const isPortuguese = language === "pt";
  const isDark = theme === "dark";
  const languageLabel = isPortuguese ? "Idioma: Português" : "Language: English";
  const themeLabel = isPortuguese
    ? `Tema: ${isDark ? "Escuro" : "Claro"}`
    : `Theme: ${isDark ? "Dark" : "Light"}`;

  return (
    <div
      className={className ? `preferences-bar ${className}` : "preferences-bar"}
      role="group"
      aria-label={isPortuguese ? "Preferências de exibição" : "Display preferences"}
    >
      <button
        type="button"
        className="preference-toggle"
        role="switch"
        aria-checked={isPortuguese}
        aria-label={languageLabel}
        title={languageLabel}
        onClick={() => setLanguage(isPortuguese ? "en" : "pt")}
      >
        <span
          className="preference-thumb"
          data-state={isPortuguese ? "right" : "left"}
          aria-hidden="true"
        />
        <span className="preference-labels" aria-hidden="true">
          <span className="preference-mark">🇺🇸</span>
          <span className="preference-mark">🇧🇷</span>
        </span>
      </button>

      <button
        type="button"
        className="preference-toggle"
        role="switch"
        aria-checked={isDark}
        aria-label={themeLabel}
        title={themeLabel}
        onClick={toggleTheme}
      >
        <span
          className="preference-thumb"
          data-state={isDark ? "right" : "left"}
          aria-hidden="true"
        />
        <span className="preference-labels" aria-hidden="true">
          <span className="preference-mark">
            <Sun
              size={16}
              strokeWidth={2}
              className={isDark ? "preference-icon-muted" : "preference-icon-sun"}
            />
          </span>
          <span className="preference-mark">
            <Moon
              size={16}
              strokeWidth={2}
              className={isDark ? "preference-icon-moon" : "preference-icon-muted"}
            />
          </span>
        </span>
      </button>
    </div>
  );
}
