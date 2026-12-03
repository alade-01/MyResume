
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const container = document.querySelector<HTMLElement>(
    '.portfolio__container'
);

if (container) {
    new Swiper(container, {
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

        pagination: {
            el: container.querySelector<HTMLElement>(
                '.swiper-pagination'
            ),
            clickable: true,
        },
    });
}
