import EmblaCarousel, { type EmblaPluginType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import AutoScroll from 'embla-carousel-auto-scroll';
import Fade from 'embla-carousel-fade';
import ready from '../utilities/ready';

function mount(root: HTMLElement) {
    const viewport = root.querySelector<HTMLElement>('.embla__viewport');
    const track = viewport?.querySelector<HTMLElement>('.embla__container');
    if (!viewport || !track || !track.childElementCount || root.dataset.ready) return;

    const data = root.dataset;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const effect = reduced ? 'slide' : data.emblaAnimation;
    const fade = effect === 'zoom' || effect === 'fade';
    const marquee = effect === 'marquee';
    const count = fade ? 1 : Math.min(track.childElementCount, Math.max(1, Number(data.emblaAmount) || 1));
    const gap = Math.max(0, Number(data.emblaSpacing) || 0);
    const interval = Math.max(0, Number(data.emblaInterval) || 0);
    const sizes: [number, number, number][] = [
        [768, count <= 5 ? Math.max(count - 2, 1) : Math.floor(count / 3), 0.5],
        [1024, count <= 5 ? Math.max(count - 1, 1) : Math.floor(count / 2), 0.75],
        [1400, count, 1],
    ];
    for (const [width, slides, ratio] of sizes) {
        root.style.setProperty('--slides-' + width, String(slides));
        root.style.setProperty('--gap-' + width, (slides > 1 ? gap * ratio : 0) + 'px');
    }

    const plugins: EmblaPluginType[] = [];
    const play = { stopOnMouseEnter: true, stopOnInteraction: false, stopOnFocusIn: true };
    if (fade) plugins.push(Fade());
    if (marquee) {
        plugins.push(AutoScroll({ ...play, startDelay: 0, speed: interval ? 1000 / interval : 2 }));
    } else if (!reduced && data.emblaAutoplay === 'true' && interval > 0) {
        plugins.push(Autoplay({ ...play, delay: interval }));
    }

    const slider = EmblaCarousel(viewport, {
        align: 'start',
        loop: marquee || data.emblaLoop === 'true',
        watchDrag: !marquee && data.emblaTouch !== 'false',
        duration: reduced ? 0 : 25,
    }, plugins);

    const prev = root.querySelector<HTMLButtonElement>('[data-embla-prev]');
    const next = root.querySelector<HTMLButtonElement>('[data-embla-next]');
    const dots = root.querySelector<HTMLElement>('.embla__indicators');
    prev?.addEventListener('click', () => slider.scrollPrev());
    next?.addEventListener('click', () => slider.scrollNext());

    function select() {
        const index = slider.selectedScrollSnap();
        if (prev) prev.disabled = !slider.canScrollPrev();
        if (next) next.disabled = !slider.canScrollNext();
        dots?.querySelectorAll('button').forEach((dot, i) => {
            dot.setAttribute('aria-current', String(i === index));
        });
        if (effect === 'zoom') {
            slider.slideNodes().forEach((slide, i) => slide.classList.toggle('is-current', i === index));
        }
    }

    function refresh() {
        const snaps = slider.scrollSnapList();
        root.classList.toggle('is-static', snaps.length < 2);
        if (dots) {
            dots.replaceChildren(...snaps.map((_, i) => {
                const button = document.createElement('button');
                button.type = 'button';
                button.setAttribute('aria-label', dots.dataset.label + ' ' + (i + 1));
                button.addEventListener('click', () => slider.scrollTo(i));
                return button;
            }));
        }
        select();
    }

    slider.on('select', select).on('reInit', refresh);
    refresh();
    root.dataset.ready = 'true';
}

export default async function invokeEmbla() {
    await ready();
    document.querySelectorAll<HTMLElement>('[data-embla]').forEach(mount);
}
