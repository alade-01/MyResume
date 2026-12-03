import resumePdf from '../pdf/myResumeCv.pdf?url';
const download = document.querySelector('a[download]');
if (download) download.href = resumePdf;
const nav = document.getElementById('nav-menu');
document.getElementById('nav-toggle')?.addEventListener('click', () => nav?.classList.toggle('show-menu'));
const links = [...document.querySelectorAll('.nav__menu a[href^="#"]')];
links.forEach(link => link.addEventListener('click', () => nav?.classList.remove('show-menu')));
const sections = links.map(link => ({link, section: document.getElementById(link.hash.slice(1))}));
let pending = false;
function updateScroll() {
    pending = false;
    let active;
    for (const {link, section} of sections) if (section && section.getBoundingClientRect().top <= 50) active = link.hash;
    links.forEach(link => link.classList.toggle('active-link', link.hash === active));
    document.getElementById('scroll-top')?.classList.toggle('show-scroll', window.scrollY >= 200);
}
window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateScroll); } }, {passive: true});
updateScroll();
const theme = document.getElementById('theme-button');
function applyTheme(dark) {
    document.body.classList.toggle('dark-theme', dark);
    theme?.classList.toggle('bx-sun', dark);
    theme?.classList.toggle('bx-moon', !dark);
}
try { applyTheme(localStorage.getItem('selected-theme') === 'dark'); } catch { applyTheme(false); }
theme?.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-theme');
    applyTheme(dark);
    try { localStorage.setItem('selected-theme', dark ? 'dark' : 'light'); } catch { /* Storage unavailable. */ }
});
import pdfLibraryUrl from './html2pdf.bundle.min.js?url';
let library;
function loadPdfLibrary() {
    if (window.html2pdf) return Promise.resolve(window.html2pdf);
    return library ??= new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = pdfLibraryUrl;
        script.onload = () => window.html2pdf ? resolve(window.html2pdf) : reject(new Error('PDF library unavailable'));
        script.onerror = () => { script.remove(); reject(new Error('PDF library unavailable')); };
        document.head.append(script);
    }).catch(error => { library = undefined; throw error; });
}
const button = document.getElementById('resume-button');
const area = document.getElementById('area-cv');
let exporting = false;
button?.addEventListener('click', async () => {
    if (exporting || !area) return;
    exporting = true;
    button.setAttribute('aria-busy', 'true');
    try {
        const html2pdf = await loadPdfLibrary();
        document.body.classList.add('scale-cv');
        await document.fonts?.ready;
        await html2pdf().set({margin: 0, filename: 'myResumeCv.pdf', image: {type: 'jpeg', quality: 0.98}, html2canvas: {scale: 2}, jsPDF: {format: 'a4', orientation: 'portrait'}}).from(area).save();
    } catch { window.alert('Unable to generate the PDF. Please try the downloadable resume.'); }
    finally { document.body.classList.remove('scale-cv'); button.removeAttribute('aria-busy'); exporting = false; }
});

[theme, button, document.getElementById("nav-toggle")].forEach(element => {
    if (!element) return;
    element.setAttribute("role", "button"); element.tabIndex = 0;
    element.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); element.click(); } });
});
