"use client";
import {
  Children,
  cloneElement,
  createContext,
  isValidElement,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactElement,
  type ReactNode,
} from "react";
import { translate, translateMailto, type Language } from "@/lib/i18n";
const LanguageContext = createContext<Language>("en");
const storageKey = "evandher-language";
let sessionLanguage: Language | undefined;
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("language-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("language-change", callback);
  };
}
function snapshot(): Language {
  if (sessionLanguage) return sessionLanguage;
  try {
    const value = localStorage.getItem(storageKey);
    if (value === "es" || value === "en") return value;
  } catch {
    /* Session preferences still work. */
  }
  return document.documentElement.lang === "es" ||
    navigator.language.startsWith("es")
    ? "es"
    : "en";
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribe,
    snapshot,
    () => "en" as Language,
  );
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  return <LanguageContext value={language}>{children}</LanguageContext>;
}
export function useLanguage() {
  const language = useContext(LanguageContext);
  return { language, t: (text: string) => translate(text, language) };
}
export function LanguagePicker() {
  const { language } = useLanguage();
  function choose(value: Language) {
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      /* Fall back to the document preference. */
      sessionLanguage = value;
    }
    document.documentElement.lang = value;
    window.dispatchEvent(new Event("language-change"));
  }
  return (
    <div
      className="language-picker"
      role="group"
      aria-label="Idioma / Language"
    >
      <button
        type="button"
        lang="es"
        aria-label="Español"
        aria-pressed={language === "es"}
        onClick={() => choose("es")}
      >
        ES
      </button>
      <button
        type="button"
        lang="en"
        aria-label="English"
        aria-pressed={language === "en"}
        onClick={() => choose("en")}
      >
        EN
      </button>
    </div>
  );
}
// Translate React-owned presentation nodes; identifiers, values, handlers and component identities remain unchanged.
function localize(nodes: ReactNode, language: Language): ReactNode {
  return Children.map(nodes, (node) => {
    if (typeof node === "string") return translate(node, language);
    if (!isValidElement(node)) return node;
    const element = node as ReactElement<Record<string, unknown>>;
    if (
      element.props.translate === "no" ||
      element.type === "script" ||
      element.type === "style" ||
      element.type === "code"
    )
      return node;
    const props: Record<string, unknown> = {};
    for (const key of ["aria-label", "title", "placeholder", "alt"]) {
      const value = element.props[key];
      if (typeof value === "string") props[key] = translate(value, language);
    }
    if (typeof element.props.href === "string")
      props.href = translateMailto(element.props.href, language);
    if (element.props.children !== undefined)
      props.children = localize(element.props.children as ReactNode, language);
    return cloneElement(element, props);
  });
}
export function Localized({ children }: { children: ReactNode }) {
  const { language } = useLanguage();
  return <>{localize(children, language)}</>;
}
