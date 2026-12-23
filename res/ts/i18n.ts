import { translations, type Language, type TranslationKey } from './translations.ts';

const STORAGE_KEY = 'portfolio-language';
const SUPPORTED_LANGUAGES = ['en', 'fr'] as const satisfies readonly Language[];
const ATTRIBUTE_NAMES = [
    'placeholder', 'title', 'aria-label', 'alt', 'value', 'content',
] as const;

let language: Language = 'en';
const initializedButtons = new WeakSet<HTMLButtonElement>();

/** Validate external input (browser settings, saved preferences and DOM data). */
export function isLanguage(value: unknown): value is Language {
    return SUPPORTED_LANGUAGES.some(supported => supported === value);
}

/** Only own dictionary keys are valid, not properties inherited from Object. */
export function isTranslationKey(value: unknown): value is TranslationKey {
    return typeof value === 'string' &&
        Object.prototype.hasOwnProperty.call(translations.en, value);
}

function detectLanguage(): Language {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (isLanguage(saved)) return saved;
    } catch {
        // Private browsing or storage disabled: continue with browser preferences.
    }

    const browserLanguages = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];

    for (const preference of browserLanguages) {
        const candidate = preference?.toLowerCase().split('-')[0];
        if (isLanguage(candidate)) return candidate;
    }
    return 'en';
}

export function t(key: TranslationKey): string {
    return translations[language][key] ?? translations.en[key] ?? key;
}

export function setLanguage(next: Language, persist = true): void {
    // Also protect calls from JavaScript.
    if (!isLanguage(next)) return;

    language = next;
    document.documentElement.lang = next;

    // Translate leaf elements, preserving nested icons, inputs and listeners.
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (isTranslationKey(key)) element.textContent = t(key);
    });

    for (const attribute of ATTRIBUTE_NAMES) {
        const dataAttribute = `data-i18n-${attribute}`;
        document.querySelectorAll<HTMLElement>(`[${dataAttribute}]`).forEach(element => {
            const key = element.getAttribute(dataAttribute);
            if (!isTranslationKey(key)) return;
            if (attribute === 'value' && element instanceof HTMLInputElement) {
                element.value = t(key);
            } else {
                element.setAttribute(attribute, t(key));
            }
        });
    }

    document.querySelectorAll<HTMLButtonElement>('button[data-language]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.language === next));
    });

    if (persist) {
        try {
            localStorage.setItem(STORAGE_KEY, next);
        } catch {
            // The visitor can still switch languages without persistent storage.
        }
    }

    document.dispatchEvent(new CustomEvent<{ language: Language }>('languagechange', {
        detail: { language: next },
    }));
}

export function initI18n(): void {
    document.querySelectorAll<HTMLButtonElement>('button[data-language]').forEach(button => {
        if (initializedButtons.has(button)) return;

        button.addEventListener('click', () => {
            const selected = button.dataset.language;
            if (isLanguage(selected)) setLanguage(selected);
        });
        initializedButtons.add(button);
    });

    setLanguage(detectLanguage(), false);
}
