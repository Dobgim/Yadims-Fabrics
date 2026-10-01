"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Palette } from "lucide-react";

import { cn } from "@/lib/utils";
import { luxeEase } from "@/lib/motion";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/*  Theme definitions                                                  */
/* ------------------------------------------------------------------ */

export type ThemeId = "emerald" | "velvet" | "earth";

interface ThemeMeta {
  id: ThemeId;
  label: string;
  /** Short description shown under the label */
  description: string;
  /** Two swatch colours for the preview pill (brand-500 + gold-400) */
  swatches: [string, string];
}

const themes: ThemeMeta[] = [
  {
    id: "emerald",
    label: "Emerald & Gold",
    description: "The house classic",
    swatches: ["#0E6B43", "#D4AF37"],
  },
  {
    id: "velvet",
    label: "Midnight Velvet",
    description: "Deep navy & rose-gold",
    swatches: ["#2B3370", "#D97A5A"],
  },
  {
    id: "earth",
    label: "Warm Earth",
    description: "Terracotta & amber",
    swatches: ["#8B3A2A", "#C8892E"],
  },
];

const THEME_STORAGE_KEY = "yadims.theme.v1";

/* ------------------------------------------------------------------ */
/*  Hook: useTheme                                                     */
/* ------------------------------------------------------------------ */

function getStoredTheme(): ThemeId {
  if (typeof window === "undefined") return "emerald";
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw && themes.some((t) => t.id === raw)) return raw as ThemeId;
  } catch {
    /* SSR or incognito */
  }
  return "emerald";
}

function applyTheme(id: ThemeId) {
  document.documentElement.setAttribute("data-theme", id);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, id);
  } catch {
    /* quota exceeded */
  }
}

export function useTheme() {
  const [active, setActive] = React.useState<ThemeId>("emerald");
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const stored = getStoredTheme();
    setActive(stored);
    applyTheme(stored);
    setHydrated(true);
  }, []);

  const setTheme = React.useCallback((id: ThemeId) => {
    setActive(id);
    applyTheme(id);
  }, []);

  return { active, setTheme, hydrated, themes };
}

/* ------------------------------------------------------------------ */
/*  Component: ThemeSwitcher                                           */
/* ------------------------------------------------------------------ */

export function ThemeSwitcher() {
  const { active, setTheme, hydrated } = useTheme();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    if (!open) return;
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [open]);

  if (!hydrated) return null;

  const currentTheme = themes.find((t) => t.id === active) ?? themes[0];

  return (
    <div ref={ref} className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme palette"
        aria-expanded={open}
        className="group"
      >
        {/* Animated swatch icon */}
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span
            className="absolute h-full w-full rounded-full opacity-20 transition-transform duration-500 ease-luxe group-hover:scale-[1.8]"
            style={{ backgroundColor: currentTheme.swatches[0] }}
          />
          <Palette className="relative h-4 w-4" />
        </span>
      </Button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ duration: 0.25, ease: luxeEase }}
            className={cn(
              "absolute right-0 top-full z-50 mt-3 w-72 origin-top-right rounded-2xl p-2",
              "border border-border bg-card/95 shadow-lift backdrop-blur-xl",
            )}
            role="listbox"
            aria-label="Theme palette"
          >
            {/* Header */}
            <div className="mb-1 px-3 pt-2 pb-2">
              <p className="text-eyebrow font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Palette
              </p>
            </div>

            {/* Theme options */}
            {themes.map((theme) => {
              const isActive = theme.id === active;
              return (
                <button
                  key={theme.id}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => {
                    setTheme(theme.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "group/item relative flex w-full items-center gap-3.5 rounded-xl px-3 py-3 text-left transition-all duration-300 ease-luxe",
                    isActive
                      ? "bg-primary/8 text-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                  )}
                >
                  {/* Dual swatch */}
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center">
                    <span
                      className="absolute left-0 h-7 w-7 rounded-full shadow-sm ring-2 ring-white transition-transform duration-500 ease-luxe group-hover/item:scale-110"
                      style={{ backgroundColor: theme.swatches[0] }}
                    />
                    <span
                      className="absolute left-3 h-7 w-7 rounded-full shadow-sm ring-2 ring-white transition-transform duration-500 ease-luxe group-hover/item:translate-x-0.5 group-hover/item:scale-110"
                      style={{ backgroundColor: theme.swatches[1] }}
                    />
                  </span>

                  {/* Label + description */}
                  <span className="flex flex-1 flex-col gap-0.5 pl-2">
                    <span className="text-sm font-medium">{theme.label}</span>
                    <span className="text-xs text-muted-foreground">
                      {theme.description}
                    </span>
                  </span>

                  {/* Active indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="theme-active"
                      className="h-2 w-2 shrink-0 rounded-full bg-primary"
                      transition={{ duration: 0.3, ease: luxeEase }}
                    />
                  )}
                </button>
              );
            })}

            {/* Subtle bottom rule */}
            <div className="mx-3 mt-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            <p className="px-3 py-2 text-center text-[0.65rem] text-muted-foreground/60">
              Palette applies across the entire site
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
