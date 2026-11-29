// 视觉动效：滚动进度、滚动揭示、光标光斑、3D 倾斜。全部为渐进增强，无 JS 时页面完整可用。
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

// 1. 滚动进度条 + 页眉状态
const bar = document.querySelector<HTMLElement>('.scroll-progress');
const header = document.querySelector<HTMLElement>('.site-header');
let ticking = false;
const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const max = root.scrollHeight - innerHeight;
    bar?.style.setProperty('--progress', String(max > 0 ? Math.min(scrollY / max, 1) : 0));
    header?.classList.toggle('is-scrolled', scrollY > 8);
    ticking = false;
  });
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. 滚动揭示（同组元素错峰入场）
if (!reduce && 'IntersectionObserver' in window) {
  const groups = document.querySelectorAll<HTMLElement>(
    '.article-list, .project-grid, .archive-year, .tag-cloud, .section-heading, .case-overview, .prose',
  );
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      el.classList.add('in');
      // 动画结束后移除 reveal，避免它的 transform 覆盖卡片自身的悬停效果
      setTimeout(() => el.classList.remove('reveal'), 900 + (parseInt(el.style.getPropertyValue('--d')) || 0));
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  groups.forEach((group) => {
    const isList = group.matches('.article-list, .project-grid, .tag-cloud');
    const targets = isList ? [...group.children] as HTMLElement[] : [group];
    targets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.setProperty('--d', `${Math.min(i, 6) * 70}ms`);
      io.observe(el);
    });
  });
}

// 3. 光标光斑 + 倾斜
if (finePointer) {
  document.addEventListener('pointermove', (event) => {
    const card = (event.target as Element | null)?.closest<HTMLElement>('.project-card, .article-card, .current-project, .case-overview');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, { passive: true });

  if (!reduce) {
    document.querySelectorAll<HTMLElement>('.current-project').forEach((el) => {
      el.addEventListener('pointermove', (event) => {
        const r = el.getBoundingClientRect();
        const x = (event.clientX - r.left) / r.width - 0.5;
        const y = (event.clientY - r.top) / r.height - 0.5;
        el.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });

    // 首页 hero 背景光斑跟随鼠标
    const hero = document.querySelector<HTMLElement>('.hero');
    hero?.addEventListener('pointermove', (event) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--hx', `${event.clientX - r.left}px`);
      hero.style.setProperty('--hy', `${event.clientY - r.top}px`);
    }, { passive: true });
  }
}
