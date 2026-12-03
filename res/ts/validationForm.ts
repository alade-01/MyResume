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
    function report(text: string, success = false) {
        if (!status) return;
        const notice = document.createElement("div");
        notice.className = success ? "success-msg" : "error-msg";
        notice.textContent = text;
        status.replaceChildren(notice);
    }
    function validate(field: HTMLInputElement | HTMLTextAreaElement, error: string) {
        field.parentElement?.classList.toggle('error', !!error);
        field.parentElement?.classList.toggle('success', !error);
        field.setAttribute('aria-invalid', String(!!error));
        const hint = field.parentElement?.querySelector('small');
        if (hint) hint.textContent = error;
        return !error;
    }
    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (busy) return;
        const valid = [validate(email, !email.value.trim() || email.validity.typeMismatch ? 'Enter a valid email address' : ''), validate(name, !name.value.trim() ? 'Name is required' : ''), validate(message, !message.value.trim() ? 'Message is required' : '')].every(Boolean);
        if (!valid) { report('Check the information entered carefully'); return; }
        if (!client) { report('Email service unavailable. Please try again later.'); return; }
        busy = true;
        if (submit) submit.disabled = true;
        try {
            const result = await client.send('service_chnwan4', 'template_dwcyl2e', {name: name.value.trim(), email: email.value.trim(), message: message.value.trim()});
            if (result.status !== 200) throw new Error('Email request failed');
            form.reset();
            [email, name, message].forEach(field => field.parentElement?.classList.remove('success', 'error'));
            report('The email was sent successfully', true);
        } catch { report('Error sending an email. Please try again.'); }
        finally { busy = false; if (submit) submit.disabled = false; }
    });
}
export {};
