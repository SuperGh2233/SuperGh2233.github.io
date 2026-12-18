// Reading progress and sticky indexes share one layout read per frame.
const root = document.documentElement;
const bar = document.querySelector<HTMLElement>('.scroll-progress');
const header = document.querySelector('.site-header');
const sections = Array.from(document.querySelectorAll<HTMLAnchorElement>('[data-track] a[href^="#"]')).flatMap(link => {
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  return target ? [{ target, link }] : [];
});
let active: HTMLAnchorElement | undefined;
let frame = 0;
function updateProgress() {
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    const max = root.scrollHeight - innerHeight;
    const offset = (header?.getBoundingClientRect().bottom ?? 0) + 48;
    const atEnd = scrollY >= max - 2;
    const requested = atEnd && sections.find(({ link }) => link.hash === location.hash);
    const current = requested || (atEnd ? sections.at(-1) : sections.findLast(({ target }) => target.getBoundingClientRect().top <= offset) ?? sections[0]);
    bar?.style.setProperty('--progress', String(max > 0 ? Math.max(0, Math.min(scrollY / max, 1)) : 0));
    if (!current || current.link === active) return;
    active?.removeAttribute('aria-current');
    active = current.link;
    active.setAttribute('aria-current', 'location');
  });
}
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);
addEventListener('hashchange', updateProgress);
new ResizeObserver(updateProgress).observe(document.body);
updateProgress();
