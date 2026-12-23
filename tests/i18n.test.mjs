import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { translations } from '../res/ts/translations.ts';
import { initI18n, setLanguage, t, isLanguage, isTranslationKey } from '../res/ts/i18n.ts';

test('FR and EN dictionaries cover every tagged element', () => {
    assert.deepEqual(Object.keys(translations.en).sort(), Object.keys(translations.fr).sort());
    const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
    for (const [, key] of html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) {
        assert.ok(translations.en[key], key + ' missing in EN');
        assert.ok(translations.fr[key], key + ' missing in FR');
    }
});

test('detect, switch, persist, and translate without changing form data', () => {
    const storage = new Map();
    const element = (attrs = {}) => ({
        attrs: {...attrs},
        getAttribute(key) { return this.attrs[key]; },
        setAttribute(key, value) { this.attrs[key] = value; },
        addEventListener(name, listener) { this[name] = listener; },
        textContent: '',
        dataset: Object.fromEntries(Object.entries(attrs).filter(([key]) => key.startsWith('data-')).map(([key,value]) => [key.slice(5).replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()),value])),
    });
    class Input extends Object {
        constructor() { super(); Object.assign(this, element({'data-i18n-value': 'send_message'})); }
    }
    const submit = new Input();
    const field = new Input(); field.value = 'Unchanged email';
    const title = element({'data-i18n': 'job_title'});
    const invalid = element({'data-i18n': 'toString'});
    invalid.textContent = 'Keep original';
    const notice = element({'data-i18n': 'mail_error'});
    const iconButton = element({'data-i18n-aria-label': 'theme'});
    const en = element(); en.dataset.language = 'en';
    const fr = element(); fr.dataset.language = 'fr';
    const locale = {language: 'fr-CA', languages: ['fr-CA','en-CA']};
    Object.defineProperty(globalThis, 'navigator', {value:locale, configurable:true});
    globalThis.HTMLInputElement = Input;
    globalThis.localStorage = { getItem: key => storage.get(key), setItem: (key,value) => storage.set(key,value) };
    let event;
    globalThis.document = {
        documentElement: {lang:'en'},
        querySelectorAll(selector) {
            return ({
                '[data-i18n]':[title,notice,invalid],
                '[data-i18n-value]':[submit],
                '[data-i18n-aria-label]':[iconButton],
                'button[data-language]':[en,fr]
            })[selector] || [];
        },
        dispatchEvent(value) {event=value;}
    };
    initI18n();
    assert.equal(document.documentElement.lang,'fr');
    assert.equal(title.textContent,translations.fr.job_title);
    assert.equal(fr.attrs['aria-pressed'],'true');
    assert.equal(submit.value,translations.fr.send_message);
    en.click();
    assert.equal(document.documentElement.lang,'en');
    assert.equal(title.textContent,translations.en.job_title);
    assert.equal(notice.textContent,translations.en.mail_error);
    assert.equal(iconButton.attrs['aria-label'],translations.en.theme);
    assert.equal(field.value,'Unchanged email');
    assert.equal(storage.get('portfolio-language'),'en');
    assert.equal(event.detail.language,'en');
    assert.equal(invalid.textContent,'Keep original');
    assert.equal(isLanguage('fr'),true);
    assert.equal(isLanguage('es'),false);
    assert.equal(isTranslationKey('job_title'),true);
    assert.equal(isTranslationKey('toString'),false);
    assert.equal(isTranslationKey(null),false);
    setLanguage('invalid');
    assert.equal(t('job_title'), translations.en.job_title);
    initI18n();
    assert.equal(document.documentElement.lang,'en');

    // Corrupt stored preferences and unsupported locale fall back safely.
    storage.set('portfolio-language','es');
    locale.languages = ['es-MX','de-DE'];
    initI18n();
    assert.equal(document.documentElement.lang,'en');

    // Storage may throw a security error; the site must still switch languages.
    globalThis.localStorage = {
        getItem() { throw Error('Storage unavailable'); },
        setItem() { throw Error('Storage unavailable'); },
    };
    locale.languages = ['es-MX','fr-CA'];
    initI18n();
    assert.equal(document.documentElement.lang,'fr');
    assert.doesNotThrow(() => setLanguage('en'));
    assert.equal(document.documentElement.lang,'en');
});
