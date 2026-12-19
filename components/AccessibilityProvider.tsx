"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export type TextSize = "normal" | "large" | "extralarge";
export type ContrastMode =
  | "default"
  | "high-contrast-dark"
  | "high-contrast-light"
  | "yellow-on-black"
  | "grayscale";

interface AccessibilityState {
  textSize: TextSize;
  contrastMode: ContrastMode;
  dyslexicFont: boolean;
  highlightLinks: boolean;
  bigCursor: boolean;
  readingGuide: boolean;
  reducedMotion: boolean;
  letterSpacing: boolean;
  lineHeight: boolean;
  textToSpeechActive: boolean;
}

interface AccessibilityContextType extends AccessibilityState {
  isOpen: boolean;
  openWidget: () => void;
  closeWidget: () => void;
  toggleWidget: () => void;
  setTextSize: (size: TextSize) => void;
  cycleTextSize: () => void;
  setContrastMode: (mode: ContrastMode) => void;
  toggleContrast: () => void;
  toggleDyslexicFont: () => void;
  toggleHighlightLinks: () => void;
  toggleBigCursor: () => void;
  toggleReadingGuide: () => void;
  toggleReducedMotion: () => void;
  toggleLetterSpacing: () => void;
  toggleLineHeight: () => void;
  speakPageText: () => void;
  stopSpeaking: () => void;
  resetAll: () => void;
}

const defaultState: AccessibilityState = {
  textSize: "normal",
  contrastMode: "default",
  dyslexicFont: false,
  highlightLinks: false,
  bigCursor: false,
  readingGuide: false,
  reducedMotion: false,
  letterSpacing: false,
  lineHeight: false,
  textToSpeechActive: false,
};

const STORAGE_KEY = "goodluck_accessibility_pref";

const AccessibilityContext = createContext<
  AccessibilityContextType | undefined
>(undefined);

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider"
    );
  }
  return context;
};

export const AccessibilityProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [state, setState] = useState<AccessibilityState>(defaultState);
  const [isOpen, setIsOpen] = useState(false);
  const [mouseY, setMouseY] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Load persisted preferences after hydration
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setState((prev) => ({
            ...prev,
            ...parsed,
            textToSpeechActive: false,
          }));
        }
      } catch {
        // Ignore localStorage errors
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Sync state to DOM and save to localStorage
  useEffect(() => {
    try {
      const { textToSpeechActive: _, ...toSave } = state;
      void _;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore localStorage errors
    }

    const root = document.documentElement;

    // 1. Text Size
    root.classList.remove("a11y-text-large", "a11y-text-extralarge");
    if (state.textSize === "large") root.classList.add("a11y-text-large");
    if (state.textSize === "extralarge")
      root.classList.add("a11y-text-extralarge");

    // 2. Contrast
    root.classList.remove(
      "a11y-high-contrast-dark",
      "a11y-high-contrast-light",
      "a11y-yellow-on-black",
      "a11y-grayscale"
    );
    if (state.contrastMode === "high-contrast-dark")
      root.classList.add("a11y-high-contrast-dark");
    if (state.contrastMode === "high-contrast-light")
      root.classList.add("a11y-high-contrast-light");
    if (state.contrastMode === "yellow-on-black")
      root.classList.add("a11y-yellow-on-black");
    if (state.contrastMode === "grayscale")
      root.classList.add("a11y-grayscale");

    // 3. Dyslexic font
    root.classList.toggle("a11y-dyslexic", state.dyslexicFont);

    // 4. Highlight links
    root.classList.toggle("a11y-highlight-links", state.highlightLinks);

    // 5. Big cursor
    root.classList.toggle("a11y-big-cursor", state.bigCursor);

    // 6. Reduced motion
    root.classList.toggle("a11y-reduced-motion", state.reducedMotion);

    // 7. Letter spacing
    root.classList.toggle("a11y-letter-spacing", state.letterSpacing);

    // 8. Line height
    root.classList.toggle("a11y-line-height", state.lineHeight);
  }, [state]);

  // Track mouse position for reading guide
  useEffect(() => {
    if (!state.readingGuide) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [state.readingGuide]);

  // Close drawer on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const openWidget = () => setIsOpen(true);
  const closeWidget = () => setIsOpen(false);
  const toggleWidget = () => setIsOpen((prev) => !prev);

  const setTextSize = (textSize: TextSize) =>
    setState((prev) => ({ ...prev, textSize }));
  const cycleTextSize = () => {
    setState((prev) => {
      if (prev.textSize === "normal") return { ...prev, textSize: "large" };
      if (prev.textSize === "large")
        return { ...prev, textSize: "extralarge" };
      return { ...prev, textSize: "normal" };
    });
  };

  const setContrastMode = (contrastMode: ContrastMode) =>
    setState((prev) => ({ ...prev, contrastMode }));
  const toggleContrast = () => {
    setState((prev) => {
      if (prev.contrastMode === "default")
        return { ...prev, contrastMode: "high-contrast-dark" };
      if (prev.contrastMode === "high-contrast-dark")
        return { ...prev, contrastMode: "yellow-on-black" };
      if (prev.contrastMode === "yellow-on-black")
        return { ...prev, contrastMode: "grayscale" };
      return { ...prev, contrastMode: "default" };
    });
  };

  const toggleDyslexicFont = () =>
    setState((prev) => ({ ...prev, dyslexicFont: !prev.dyslexicFont }));
  const toggleHighlightLinks = () =>
    setState((prev) => ({ ...prev, highlightLinks: !prev.highlightLinks }));
  const toggleBigCursor = () =>
    setState((prev) => ({ ...prev, bigCursor: !prev.bigCursor }));
  const toggleReadingGuide = () =>
    setState((prev) => ({ ...prev, readingGuide: !prev.readingGuide }));
  const toggleReducedMotion = () =>
    setState((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  const toggleLetterSpacing = () =>
    setState((prev) => ({ ...prev, letterSpacing: !prev.letterSpacing }));
  const toggleLineHeight = () =>
    setState((prev) => ({ ...prev, lineHeight: !prev.lineHeight }));

  const speakPageText = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported by your browser.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setState((prev) => ({ ...prev, textToSpeechActive: false }));
      return;
    }

    const selectedText = window.getSelection()?.toString().trim();
    const textToRead =
      selectedText ||
      document.getElementById("main-content")?.innerText ||
      document.body.innerText;

    if (!textToRead) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textToRead.slice(0, 3000));
    utterance.lang = "en-IN";
    utterance.rate = 0.95;

    utterance.onstart = () => {
      setIsSpeaking(true);
      setState((prev) => ({ ...prev, textToSpeechActive: true }));
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setState((prev) => ({ ...prev, textToSpeechActive: false }));
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
      setState((prev) => ({ ...prev, textToSpeechActive: false }));
    };

    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setState((prev) => ({ ...prev, textToSpeechActive: false }));
    }
  };

  const resetAll = () => {
    stopSpeaking();
    setState(defaultState);
  };

  const contrastLabel =
    state.contrastMode === "high-contrast-dark"
      ? "Dark"
      : state.contrastMode === "yellow-on-black"
        ? "Yellow/Black"
        : state.contrastMode === "grayscale"
          ? "Grayscale"
          : "Standard";

  return (
    <AccessibilityContext.Provider
      value={{
        ...state,
        isOpen,
        openWidget,
        closeWidget,
        toggleWidget,
        setTextSize,
        cycleTextSize,
        setContrastMode,
        toggleContrast,
        toggleDyslexicFont,
        toggleHighlightLinks,
        toggleBigCursor,
        toggleReadingGuide,
        toggleReducedMotion,
        toggleLetterSpacing,
        toggleLineHeight,
        speakPageText,
        stopSpeaking,
        resetAll,
      }}
    >
      {/* Skip to Main Content Link for Keyboard Navigation (BIS IS 17802 / WCAG 2.1) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#ff9900] focus:text-[#0a1929] focus:px-5 focus:py-3 focus:rounded-xl focus:shadow-2xl focus:font-bold focus:outline-none focus:ring-4 focus:ring-[#0f2942]"
      >
        Skip to main content
      </a>

      {/* Reading Guide Overlay (Ruler) */}
      {state.readingGuide && (
        <div
          aria-hidden="true"
          className="fixed left-0 w-full h-8 pointer-events-none z-[9990] bg-amber-500/20 border-y-2 border-amber-500 transition-all duration-75 shadow-[0_0_20px_rgba(255,153,0,0.3)]"
          style={{ top: `${mouseY - 16}px` }}
        />
      )}

      {children}

      {/* Slide-out Accessibility Menu (BIS IS 17802 Part I & II) */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={closeWidget}
            aria-hidden="true"
            className="fixed inset-0 z-[9998] bg-black/40 backdrop-blur-xs"
          />

          {/* Side Drawer / Menu Panel */}
          <aside
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[9999] bg-white text-[#0f2942] rounded-3xl shadow-2xl border border-slate-200 w-[calc(100%-2rem)] max-w-[380px] sm:max-w-[400px] max-h-[92vh] flex flex-col overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-title"
          >
            {/* Header */}
            <div className="bg-[#0f2942] text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#ff9900] flex items-center justify-center text-[#0a1929] shadow-xs">
                  <svg
                    className="w-4 h-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
                  </svg>
                </div>
                <div>
                  <h2
                    id="a11y-title"
                    className="text-base font-extrabold tracking-tight text-white"
                  >
                    Accessibility Menu
                  </h2>
                  <span className="text-[10px] font-semibold text-amber-300">
                    BIS IS 17802 Part I &amp; II • WCAG 2.1
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={closeWidget}
                aria-label="Close Accessibility Menu"
                className="p-1.5 rounded-xl hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {/* Section 1: Typography & Text Sizing */}
              <div className="bg-[#f9fafb] border border-slate-200/80 rounded-2xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#0f2942] uppercase tracking-wider">
                    Content &amp; Text
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setTextSize("normal");
                      if (state.letterSpacing) toggleLetterSpacing();
                      if (state.lineHeight) toggleLineHeight();
                    }}
                    className="text-[11px] font-bold text-amber-600 hover:text-amber-700 transition-colors cursor-pointer"
                  >
                    RESET
                  </button>
                </div>

                {/* Quick Text Utility Pills */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={cycleTextSize}
                    className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      state.textSize !== "normal"
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-amber-500 font-extrabold">T</span>
                    <span>
                      {state.textSize === "extralarge"
                        ? "A++"
                        : state.textSize === "large"
                          ? "A+"
                          : "Text Size"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleLineHeight}
                    className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      state.lineHeight
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-amber-500 font-extrabold">↕</span>
                    <span>Line Height</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleLetterSpacing}
                    className={`flex-1 py-2 px-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      state.letterSpacing
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-amber-500 font-extrabold">↔</span>
                    <span>Spacing</span>
                  </button>
                </div>

                {/* Stepper for Text Size */}
                <div className="pt-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
                    <span className="text-xs">Aa</span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      {state.textSize === "extralarge"
                        ? "+30%"
                        : state.textSize === "large"
                          ? "+15%"
                          : "Default (100%)"}
                    </span>
                    <span className="text-base font-black">Aa</span>
                  </div>

                  <div className="grid grid-cols-3 gap-1.5 bg-white p-1 rounded-xl border border-slate-200">
                    {[
                      { id: "normal", label: "Default" },
                      { id: "large", label: "Large" },
                      { id: "extralarge", label: "X-Large" },
                    ].map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setTextSize(s.id as TextSize)}
                        className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          state.textSize === s.id
                            ? "bg-[#0f2942] text-white shadow-xs"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Section 2: Interactive Feature Grid Cards */}
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-3">
                  Assistance Tools
                </span>

                <div className="grid grid-cols-2 gap-2.5">
                  {/* 1. Page Read Aloud */}
                  <button
                    type="button"
                    onClick={speakPageText}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      isSpeaking
                        ? "bg-red-50 border-red-300 text-red-700 shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        isSpeaking
                          ? "bg-red-100 text-red-600"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {isSpeaking ? (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
                          />
                        ) : (
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
                          />
                        )}
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold">
                        {isSpeaking ? "Stop Audio" : "Page Read"}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {isSpeaking ? "Playing..." : "Audio voice"}
                      </div>
                    </div>
                  </button>

                  {/* 2. Bigger Cursor */}
                  <button
                    type="button"
                    onClick={toggleBigCursor}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      state.bigCursor
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        state.bigCursor
                          ? "bg-white/20 text-white"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold">Bigger Cursor</div>
                      <div
                        className={`text-[10px] ${
                          state.bigCursor ? "text-white/80" : "text-slate-500"
                        }`}
                      >
                        {state.bigCursor ? "Enabled" : "Default"}
                      </div>
                    </div>
                  </button>

                  {/* 3. Contrast Modes */}
                  <button
                    type="button"
                    onClick={toggleContrast}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      state.contrastMode !== "default"
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        state.contrastMode !== "default"
                          ? "bg-white/20 text-yellow-300"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold">Contrast Mode</div>
                      <div
                        className={`text-[10px] ${
                          state.contrastMode !== "default"
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        {contrastLabel}
                      </div>
                    </div>
                  </button>

                  {/* 4. Dyslexia Font */}
                  <button
                    type="button"
                    onClick={toggleDyslexicFont}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      state.dyslexicFont
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                        state.dyslexicFont
                          ? "bg-white/20 text-white"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      Df
                    </div>
                    <div>
                      <div className="text-xs font-bold">Dyslexia Font</div>
                      <div
                        className={`text-[10px] ${
                          state.dyslexicFont
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        {state.dyslexicFont ? "Active" : "Off"}
                      </div>
                    </div>
                  </button>

                  {/* 5. Highlight Links */}
                  <button
                    type="button"
                    onClick={toggleHighlightLinks}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      state.highlightLinks
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        state.highlightLinks
                          ? "bg-white/20 text-white"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold">Highlight Links</div>
                      <div
                        className={`text-[10px] ${
                          state.highlightLinks
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        {state.highlightLinks ? "Highlighted" : "Off"}
                      </div>
                    </div>
                  </button>

                  {/* 6. Reading Guide (Ruler) */}
                  <button
                    type="button"
                    onClick={toggleReadingGuide}
                    className={`p-3.5 rounded-2xl border text-center transition-all flex flex-col items-center justify-center gap-2 cursor-pointer ${
                      state.readingGuide
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${
                        state.readingGuide
                          ? "bg-white/20 text-white"
                          : "bg-white border border-slate-200 text-amber-600"
                      }`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-bold">Reading Ruler</div>
                      <div
                        className={`text-[10px] ${
                          state.readingGuide
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        {state.readingGuide ? "Tracking" : "Off"}
                      </div>
                    </div>
                  </button>

                  {/* 7. Reduce Motion */}
                  <button
                    type="button"
                    onClick={toggleReducedMotion}
                    className={`col-span-2 p-3 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      state.reducedMotion
                        ? "bg-[#0f2942] text-white border-[#0f2942] shadow-sm"
                        : "bg-[#f9fafb] border-slate-200 text-[#0f2942] hover:border-amber-500"
                    }`}
                  >
                    <div>
                      <div className="text-xs font-bold">Pause Animations</div>
                      <div
                        className={`text-[10px] ${
                          state.reducedMotion
                            ? "text-white/80"
                            : "text-slate-500"
                        }`}
                      >
                        Reduce motion &amp; transitions
                      </div>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        state.reducedMotion
                          ? "bg-amber-500 text-[#0a1929]"
                          : "bg-white border border-slate-200 text-slate-600"
                      }`}
                    >
                      {state.reducedMotion ? "ON" : "OFF"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-amber-600 transition-colors py-2 px-3 rounded-xl hover:bg-slate-200/60 cursor-pointer"
              >
                <span>↺</span>
                <span>Reset All</span>
              </button>

              <button
                type="button"
                onClick={closeWidget}
                className="bg-[#0f2942] hover:bg-[#163a5c] text-white font-bold text-xs py-2 px-5 rounded-xl shadow-xs transition-colors cursor-pointer"
              >
                Apply &amp; Close
              </button>
            </div>
          </aside>
        </>
      )}
    </AccessibilityContext.Provider>
  );
};

export const AccessibilityButton = ({
  className = "",
}: {
  className?: string;
}) => {
  const { toggleWidget } = useAccessibility();
  return (
    <button
      type="button"
      onClick={toggleWidget}
      aria-label="Open Accessibility Menu (BIS IS 17802)"
      title="Accessibility Menu (BIS IS 17802)"
      className={`w-9 h-9 rounded-xl bg-[#0f2942] hover:bg-[#163a5c] text-white flex items-center justify-center shadow-sm transition-all duration-200 hover:scale-105 active:scale-95 border border-slate-200 cursor-pointer ${className}`}
    >
      <div className="w-6 h-6 rounded-lg bg-[#ff9900] flex items-center justify-center text-[#0a1929] shrink-0">
        <svg
          className="w-3.5 h-3.5 fill-current"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M12 2c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm9 7h-6v13h-2v-6h-2v6H9V9H3V7h18v2z" />
        </svg>
      </div>
    </button>
  );
};
