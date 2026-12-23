import { t } from './i18n.ts';

import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const container = document.querySelector<HTMLElement>(
    '.portfolio__container'
);

if (container) {
    const swiper = new Swiper(container, {
        modules: [Navigation, Pagination, A11y],

        slidesPerView: 1,
        slidesPerGroup: 1,
        spaceBetween: 24,
        loop: false,
        watchOverflow: true,

        navigation: {
            nextEl: container.querySelector<HTMLElement>(
                '.swiper-button-next'
            ),
            prevEl: container.querySelector<HTMLElement>(
                '.swiper-button-prev'
            ),
        },

        a11y: {
            prevSlideMessage: t('slide_previous'),
            nextSlideMessage: t('slide_next'),
            paginationBulletMessage: t('slide_go'),
            slideLabelMessage: t('slide_label'),
        },
        pagination: {
            el: container.querySelector<HTMLElement>(
                '.swiper-pagination'
            ),
            clickable: true,
        },
    });
    function translateSwiper() {
        const a11y = swiper.params.a11y;
        if (a11y && typeof a11y === 'object') {
            a11y.prevSlideMessage = t('slide_previous');
            a11y.nextSlideMessage = t('slide_next');
            a11y.paginationBulletMessage = t('slide_go');
            a11y.slideLabelMessage = t('slide_label');
        }
        container?.querySelector('.swiper-button-prev')?.setAttribute('aria-label', t('slide_previous'));
        container?.querySelector('.swiper-button-next')?.setAttribute('aria-label', t('slide_next'));
        swiper.slides.forEach((slide, index) => slide.setAttribute('aria-label', t('slide_label').replace('{{index}}', String(index + 1)).replace('{{slidesLength}}', String(swiper.slides.length))));
        container?.querySelectorAll('.swiper-pagination-bullet').forEach((bullet, index) => bullet.setAttribute('aria-label', t('slide_go').replace('{{index}}', String(index + 1))));
        swiper.update();
    }
    document.addEventListener('languagechange', translateSwiper);
}
