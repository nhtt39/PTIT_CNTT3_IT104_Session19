import React, { createContext, useContext, useMemo, useState } from "react";

type Lang = "vi" | "en";
type LangCtx = {
  language: Lang;
  setLanguage: (l: Lang) => void;
};
const LanguageContext = createContext<LangCtx | null>(null);

function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Lang>("en");
  const value = useMemo(() => ({ language, setLanguage }), [language]);
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

const dict = {
  en: { currentLang: "Current language", welcome: "Welcome!" },
  vi: { currentLang: "Ngôn ngữ hiện tại", welcome: "Xin chào!" },
} as const;
function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  return (
    <div>
      🌐 {dict[language].currentLang}:{" "}
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value as Lang)}
      >
        <option value="en">English</option>
        <option value="vi">Tiếng Việt</option>
      </select>
    </div>
  );
}

function Greeting() {
  const { language } = useLanguage();
  return (
    <h1>
      {dict[language].welcome}
    </h1>
  );
}


export default function Ex9() {
  return (
    <div>
      <div>
        <LanguageProvider>
          <LanguageSwitcher />
          <Greeting />
        </LanguageProvider>
      </div>
    </div>
  );
}