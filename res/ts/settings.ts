const menu = document.getElementById('nav-menu-p');
const toggle = document.getElementById('nav-toggle-p');
function setMenu(open: boolean) {
    menu?.classList.toggle('show-menu', open);
    toggle?.setAttribute('aria-expanded', String(open));
}
toggle?.addEventListener('click', () => setMenu(!menu?.classList.contains('show-menu')));
document.getElementById('nav-close-p')?.addEventListener('click', () => setMenu(false));
const links = [...document.querySelectorAll<HTMLAnchorElement>('.nav__menu a[href^="#"]')];
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
const sections = links.map(link => ({link, section: document.getElementById(link.hash.slice(1))}));
const header = document.getElementById('header');
const scrollUp = document.getElementById('scroll-up');
let scheduled = false;
function updateScroll() {
    scheduled = false;
    const y = window.scrollY;
    header?.classList.toggle('scroll-header', y >= 100);
    scrollUp?.classList.toggle('show-scroll', y >= 560);
    let active: HTMLAnchorElement | undefined;
    for (const {link, section} of sections) {
        if (section && section.getBoundingClientRect().top <= 100) active = link;
    }
    links.forEach(link => link.classList.toggle('active-link', link === active));
}
window.addEventListener('scroll', () => {
    if (!scheduled) { scheduled = true; requestAnimationFrame(updateScroll); }
}, {passive: true});
updateScroll();
const themeButton = document.getElementById('theme-button');
function applyTheme(dark: boolean) {
    document.body.classList.toggle('dark-theme', dark);
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    themeButton?.classList.toggle('uil-sun', dark);
    themeButton?.classList.toggle('uil-moon', !dark);
    themeButton?.setAttribute('aria-pressed', String(dark));
}
try { applyTheme(localStorage.getItem('selected-theme') === 'dark'); } catch { applyTheme(false); }
themeButton?.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-theme');
    applyTheme(dark);
    try { localStorage.setItem('selected-theme', dark ? 'dark' : 'light'); } catch { /* Storage unavailable. */ }
});
export {};
