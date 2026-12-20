"use client";

import { useEffect } from "react";

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);
const TRANSLATABLE_ATTRS = [
  "placeholder",
  "aria-label",
  "title",
  "alt",
  "aria-valuetext",
  "content",
];

function normalize(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function detectLanguage(): "fr" | "en" {
  try {
    const languages = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "en"];
    const preferred = String(languages[0] || "en");
    return /^fr(?:-|$)/i.test(preferred) ? "fr" : "en";
  } catch {
    return "en";
  }
}

type Dictionary = Record<string, string>;

function translateCore(core: string, dictionary: Dictionary): string | undefined {
  const direct = dictionary[core];
  if (direct !== undefined) return direct;

  // Chaînes dynamiques (compteurs, références, libellés de packs…).
  const projectCount = core.match(/^(\d+)\s+projets?\s+affichés?$/i);
  if (projectCount) return `${projectCount[1]} projects shown`;

  const packRequest = core.match(/^Demander ce pack — (.+)$/);
  if (packRequest) return `Request this package — ${packRequest[1]}`;

  const packTalk = core.match(/^Discuter avec nous — (.+)$/);
  if (packTalk) return `Chat with us — ${packTalk[1]}`;

  const received = core.match(/^Demande enregistrée — (.+)$/);
  if (received) return `Request received — ${received[1]}`;

  const reference = core.match(/^Référence (.+)$/);
  if (reference) return `Reference ${reference[1]}`;

  const projectPreview = core.match(/^Aperçu (?:vidéo )?du site (.+)$/);
  if (projectPreview) return `Site preview: ${projectPreview[1]}`;

  return undefined;
}

function translateString(raw: string, dictionary: Dictionary): string {
  if (!raw) return raw;
  const parts = raw.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!parts) return raw;
  const leading = parts[1] ?? "";
  const middle = parts[2] ?? "";
  const trailing = parts[3] ?? "";
  const core = normalize(middle);
  if (!core) return raw;
  const translated = translateCore(core, dictionary);
  if (!translated || translated === core) return raw;
  return `${leading}${translated}${trailing}`;
}

function translateTextNode(node: Text, dictionary: Dictionary) {
  const parent = node.parentElement;
  if (parent && SKIP_TAGS.has(parent.tagName)) return;
  const raw = node.nodeValue ?? "";
  if (!raw.trim()) return;
  const next = translateString(raw, dictionary);
  if (next !== raw) node.nodeValue = next;
}

function translateAttribute(element: Element, name: string, dictionary: Dictionary) {
  if (name === "content" && element.tagName !== "META") return;
  const raw = element.getAttribute(name);
  if (!raw) return;
  const next = translateString(raw, dictionary);
  if (next !== raw) element.setAttribute(name, next);
}

function translateElementAttributes(element: Element, dictionary: Dictionary) {
  for (const name of TRANSLATABLE_ATTRS) {
    if (element.hasAttribute(name)) translateAttribute(element, name, dictionary);
  }
}

function translateSubtree(root: Node, dictionary: Dictionary) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root as Text, dictionary);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const element = root as Element;
  if (SKIP_TAGS.has(element.tagName)) return;

  translateElementAttributes(element, dictionary);
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let node = walker.nextNode();
  while (node) {
    translateTextNode(node as Text, dictionary);
    node = walker.nextNode();
  }
  for (const descendant of Array.from(element.querySelectorAll("*"))) {
    if (SKIP_TAGS.has(descendant.tagName)) continue;
    translateElementAttributes(descendant, dictionary);
  }
}

function syncDocumentLanguage() {
  const localeTag = document.querySelector('meta[property="og:locale"]');
  if (localeTag && localeTag.getAttribute("content") !== "en_US") {
    localeTag.setAttribute("content", "en_US");
  }
}

export function LanguageTranslator() {
  useEffect(() => {
    let observer: MutationObserver | null = null;
    let cancelled = false;

    const currentLang = detectLanguage();
    const root = document.documentElement;
    root.lang = currentLang;
    root.setAttribute("data-lang", currentLang);

    if (currentLang === "fr") {
      root.classList.remove("i18n-pending");
      root.setAttribute("data-translated", "fr");
      return;
    }

    if (root.classList.contains("i18n-pending") === false) {
      root.classList.add("i18n-pending");
    }

    void import("@/i18n/dictionary").then(({ EN_DICTIONARY }) => {
      if (cancelled) return;

      translateSubtree(root, EN_DICTIONARY);
      syncDocumentLanguage();

      observer = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type === "characterData") {
            translateTextNode(mutation.target as Text, EN_DICTIONARY);
          } else if (mutation.type === "attributes") {
            translateAttribute(
              mutation.target as Element,
              mutation.attributeName ?? "",
              EN_DICTIONARY,
            );
          } else if (mutation.type === "childList") {
            mutation.addedNodes.forEach((node) => translateSubtree(node, EN_DICTIONARY));
          }
        }
        syncDocumentLanguage();
      });

      observer.observe(root, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: TRANSLATABLE_ATTRS,
      });

      root.classList.remove("i18n-pending");
      root.setAttribute("data-translated", "en");
    });

    const onLanguageChange = () => {
      const next = detectLanguage();
      if (next !== currentLang) window.location.reload();
    };
    window.addEventListener("languagechange", onLanguageChange);

    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("languagechange", onLanguageChange);
    };
  }, []);

  return null;
}
