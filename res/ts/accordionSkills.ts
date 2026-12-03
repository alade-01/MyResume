const headers = [...document.querySelectorAll<HTMLElement>('.skills__header')];
function setOpen(header: HTMLElement, open: boolean) {
    header.nextElementSibling?.classList.toggle('hide', !open);
    header.querySelector('.skills__arrow')?.classList.toggle('rotate-icon', open);
    header.setAttribute('aria-expanded', String(open));
}
headers.forEach((header, index) => {
    const panel = header.nextElementSibling;
    if (!panel) return;
    panel.id ||= `skill-panel-${index}`;
    header.setAttribute('aria-controls', panel.id);
    setOpen(header, !panel.classList.contains('hide'));
    header.addEventListener('click', () => {
        const open = panel.classList.contains('hide');
        headers.forEach(item => setOpen(item, item === header && open));
    });
});
export {};
