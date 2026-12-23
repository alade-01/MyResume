import { t } from './i18n.ts';
import type { TranslationKey } from './translations.ts';
type EmailClient = { init(options: {publicKey: string}): void; send(service: string, template: string, params: Record<string, string>): Promise<{status: number}> };
const client = (window as Window & {emailjs?: EmailClient}).emailjs;
const form = document.querySelector<HTMLFormElement>('#form');
const email = document.querySelector<HTMLInputElement>('#email_from');
const name = document.querySelector<HTMLInputElement>('#name_person');
const message = document.querySelector<HTMLTextAreaElement>('#description_message');
const status = document.querySelector<HTMLElement>('.mail-data');
if (form && email && name && message && status) {
    const submit = form.querySelector<HTMLInputElement>('[type="submit"]');
    let busy = false;
    client?.init({publicKey: '_OphcjqnO7DjTSGmh'});
    function report(key: TranslationKey, success = false) {
        if (!status) return;
        const notice = document.createElement("div");
        notice.className = success ? "success-msg" : "error-msg";
        notice.dataset.i18n = key;
        notice.textContent = t(key);
        status.replaceChildren(notice);
    }
    function validate(field: HTMLInputElement | HTMLTextAreaElement, error: TranslationKey | '') {
        field.parentElement?.classList.toggle('error', !!error);
        field.parentElement?.classList.toggle('success', !error);
        field.setAttribute('aria-invalid', String(!!error));
        const hint = field.parentElement?.querySelector('small');
        if (hint) {
            if (error) { hint.dataset.i18n = error; hint.textContent = t(error); }
            else { delete hint.dataset.i18n; hint.textContent = ''; }
        }
        return !error;
    }
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (busy) return;
        const valid = [validate(email, !email.value.trim() || email.validity.typeMismatch ? 'validation_email' : ''), validate(name, !name.value.trim() ? 'validation_name' : ''), validate(message, !message.value.trim() ? 'validation_message' : '')].every(Boolean);
        if (!valid) { report('validation_check'); return; }
        if (!client) { report('mail_unavailable'); return; }
        busy = true;
        if (submit) { submit.disabled = true; submit.dataset.i18nValue = 'mail_sending'; submit.value = t('mail_sending'); }
        try {
            const result = await client.send('service_chnwan4', 'template_dwcyl2e', {name: name.value.trim(), email: email.value.trim(), message: message.value.trim()});
            if (result.status !== 200) throw new Error('Email request failed');
            form.reset();
            [email, name, message].forEach(field => field.parentElement?.classList.remove('success', 'error'));
            [email, name, message].forEach(field => { field.removeAttribute('aria-invalid'); const hint = field.parentElement?.querySelector('small'); if (hint) { delete hint.dataset.i18n; hint.textContent = ''; } });
            report('mail_success', true);
        } catch { report('mail_error'); }
        finally { busy = false; if (submit) { submit.disabled = false; submit.dataset.i18nValue = 'send_message'; submit.value = t('send_message'); } }
    });
}
export {};
