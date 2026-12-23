import { initI18n } from './i18n.ts';
import './swiper';
import './accordionSkills';
import './sectionContents';
import './settings';
import './validationForm';
import '../scss/styles.scss';
// Make existing non-native interactive elements keyboard operable.
document.querySelectorAll<HTMLElement>('.skills__header, .qualification__button, .services__button, .services__modal-close, #nav-toggle-p, #nav-close-p, #theme-button').forEach(element => {
    element.setAttribute('role', 'button');
    element.tabIndex = 0;
    element.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); element.click(); }
    });
});
import resumePdf from '../pdf/myResumecCV_Williame.pdf?url';
const resumeLink = document.querySelector<HTMLAnchorElement>('a[download][href$="myResumecCV_Williame.pdf"]');
if (resumeLink) resumeLink.href = resumePdf;

import headerImage from "../img/alade-williame-header.png?url";
const portrait = document.querySelector("image");
if (portrait) portrait.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", headerImage);

initI18n();
