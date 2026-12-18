// 首页首屏粒子：同一批粒子在几种形状之间变形。
// 形状坐标在单位空间（x 约 ±1.3，y 约 ±0.7），绕 Y 轴缓慢旋转后透视投影到画布。
// 关闭条件：系统“减少动态效果”时只画静态形状；离开视口或切到后台时停止绘制。

type Points = Float32Array; // x, y, z 交错

const TAU = Math.PI * 2;
const gauss = () => {
  let u = 0, v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(TAU * v);
};

function ribbon(n: number): Points {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const u = Math.random();
    // 七成粒子落在 22 条细线上，形成丝束；其余散在线之间
    const v = i % 10 < 7
      ? ((i % 22) / 21) * 2 - 1 + gauss() * 0.004
      : Math.max(-1, Math.min(1, gauss() * 0.5));
    const twist = Math.sin(u * Math.PI * 1.6 + 0.4);
    const width = 0.08 + 0.2 * Math.sin(u * Math.PI) ** 1.4;
    p[i * 3] = (u * 2 - 1) * 1.35;
    p[i * 3 + 1] = Math.sin(u * TAU * 0.95 - 0.6) * 0.32 + v * width * twist + gauss() * 0.0015;
    p[i * 3 + 2] = v * width * Math.cos(u * Math.PI * 1.6 + 0.4) * 1.6 + gauss() * 0.0015;
  }
  return p;
}

function network(n: number): Points {
  const layers = [4, 6, 6, 3];
  const nodes: number[][] = [];
  const edges: [number[], number[]][] = [];
  layers.forEach((count, li) => {
    const x = -1 + (li / (layers.length - 1)) * 2;
    const row = Array.from({ length: count }, (_, k) => [x, ((k + 0.5) / count - 0.5) * 1.25, Math.sin(k * 1.7 + li) * 0.25]);
    if (li) nodes.slice(-layers[li - 1]).forEach((a) => row.forEach((b) => edges.push([a, b])));
    nodes.push(...row);
  });
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let x, y, z;
    if (i % 10 < 4) {
      const c = nodes[i % nodes.length];
      const r = 0.045 * Math.cbrt(Math.random());
      const a = Math.random() * TAU, b = Math.acos(Math.random() * 2 - 1);
      x = c[0] + r * Math.sin(b) * Math.cos(a); y = c[1] + r * Math.sin(b) * Math.sin(a); z = c[2] + r * Math.cos(b);
    } else {
      const [a, b] = edges[(Math.random() * edges.length) | 0];
      const t = Math.random();
      x = a[0] + (b[0] - a[0]) * t; y = a[1] + (b[1] - a[1]) * t; z = a[2] + (b[2] - a[2]) * t;
      x += gauss() * 0.004; y += gauss() * 0.004;
    }
    p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
  }
  return p;
}

function documents(n: number): Points {
  const p = new Float32Array(n * 3);
  const w = 0.62, h = 0.82;
  for (let i = 0; i < n; i++) {
    const card = i % 7 === 0 ? 2 : i % 5 === 0 ? 1 : 0; // 前面一张最密
    const ox = -0.28 + card * 0.24, oy = -0.12 + card * 0.1, oz = card * 0.3;
    let x, y;
    if (card > 0 || Math.random() < 0.35) {
      // 卡片轮廓
      const t = Math.random() * 2 * (w + h);
      if (t < w) { x = t; y = 0; } else if (t < w + h) { x = w; y = t - w; } else if (t < 2 * w + h) { x = 2 * w + h - t; y = h; } else { x = 0; y = 2 * (w + h) - t; }
      x -= w / 2; y -= h / 2;
    } else {
      // 正文行与标题块
      const line = (Math.random() * 9) | 0;
      const len = line === 0 ? 0.32 : line === 8 ? 0.28 : 0.46 - ((line * 37) % 5) * 0.03;
      x = -w / 2 + 0.08 + Math.random() * len;
      y = -h / 2 + 0.12 + line * 0.075 + gauss() * (line === 0 ? 0.008 : 0.003);
    }
    p[i * 3] = x + ox; p[i * 3 + 1] = y + oy; p[i * 3 + 2] = oz + gauss() * 0.004;
  }
  return p;
}

// 翻开的书：两页向上弯曲的纸面 + 每页若干行字
function book(n: number): Points {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    let u = Math.random(), y;
    const r = Math.random();
    if (r < 0.3) {
      // 页边
      if (r < 0.1) { y = Math.random() * 2 - 1; u = r < 0.05 ? 0.995 : 0.005; } else y = r < 0.2 ? -1 : 1;
    } else if (r < 0.85) {
      // 字行
      const line = (Math.random() * 10) | 0;
      y = -0.78 + line * 0.17 + gauss() * 0.008;
      u = 0.12 + Math.random() * (line === 9 ? 0.4 : 0.76);
    } else {
      y = Math.random() * 2 - 1; // 纸面散点
    }
    const x = side * u * 0.95;
    const z = -Math.sin(u * Math.PI * 0.9) * 0.28 + (1 - u) * 0.05;
    p[i * 3] = x; p[i * 3 + 1] = y * 0.62 + Math.abs(x) * 0.08; p[i * 3 + 2] = z + gauss() * 0.003;
  }
  return p;
}

function sampleText(n: number, draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void, extra?: (i: number, out: Points) => boolean): Points {
  const w = 560, h = 300;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true })!;
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  draw(ctx, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;
  const filled: number[] = [];
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (data[(y * w + x) * 4 + 3] > 128) filled.push(x, y);
  const p = new Float32Array(n * 3);
  const count = filled.length / 2 || 1;
  for (let i = 0; i < n; i++) {
    if (extra?.(i, p)) continue;
    const k = ((Math.random() * count) | 0) * 2;
    p[i * 3] = ((filled[k] ?? w / 2) + Math.random() * 2 - w / 2) / (h / 1.5);
    p[i * 3 + 1] = ((filled[k + 1] ?? h / 2) + Math.random() * 2 - h / 2) / (h / 1.5);
    p[i * 3 + 2] = gauss() * 0.02;
  }
  return p;
}

function terminal(n: number): Points {
  const fw = 1.5, fh = 1.05;
  return sampleText(n, (ctx, w, h) => {
    ctx.font = '700 150px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
    ctx.fillText('>_', w / 2, h / 2 - 4);
  }, (i, p) => {
    if (i % 3) return false;
    // 终端窗口外框与顶部三个圆点
    let x, y;
    if (i % 31 === 0) {
      const d = (i / 31) % 3, a = Math.random() * TAU, r = 0.028 * Math.sqrt(Math.random());
      x = -fw / 2 + 0.1 + d * 0.09 + r * Math.cos(a); y = -fh / 2 + 0.08 + r * Math.sin(a);
    } else {
      const t = Math.random() * 2 * (fw + fh);
      if (t < fw) { x = t; y = 0; } else if (t < fw + fh) { x = fw; y = t - fw; } else if (t < 2 * fw + fh) { x = 2 * fw + fh - t; y = fh; } else { x = 0; y = 2 * (fw + fh) - t; }
      if (Math.random() < 0.25) { x = Math.random() * fw; y = 0.16; }
      x -= fw / 2; y -= fh / 2;
    }
    p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = gauss() * 0.01;
    return true;
  });
}

function nameGlyphs(n: number, text: string): Points {
  return sampleText(n, (ctx, w, h) => {
    ctx.font = '700 180px "Songti SC", "STSong", "Noto Serif SC", "Source Han Serif SC", "SimSun", serif';
    ctx.fillText(text, w / 2, h / 2 + 6);
  });
}

function scatter(n: number): Points {
  const p = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i += 3) {
    p[i] = gauss() * 1.4; p[i + 1] = gauss() * 0.8; p[i + 2] = gauss() * 0.8;
  }
  return p;
}

export function mountParticleHero(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-slide]'));
  const dots = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-goto]'));
  const toggle = root.querySelector<HTMLButtonElement>('[data-toggle]');
  const nextBtn = root.querySelector<HTMLButtonElement>('[data-next]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 760px)').matches;
  // data-emblem：区块里的小插图，只画一个形状、粒子更少、居中
  const emblem = root.dataset.emblem;
  const N = emblem ? (small ? 1600 : 3200) : small ? 3600 : (navigator.hardwareConcurrency ?? 4) >= 8 ? 15000 : 9000;
  const name = root.dataset.name || 'HAO';

  const builders: Record<string, (n: number) => Points> = {
    ribbon, network, documents, terminal, book, name: (n) => nameGlyphs(n, name),
  };
  const shapes = emblem ? [(builders[emblem] ?? book)(N)] : slides.map((s) => builders[s.dataset.slide!]?.(N) ?? ribbon(N));
  const pos = scatter(N);
  const from = new Float32Array(pos);
  const delay = new Float32Array(N).map(() => Math.random() * 0.35);
  const push = new Float32Array(N * 2); // 鼠标推开的屏幕偏移
  let index = 0, morphStart = performance.now(), playing = !reduced, visible = true;
  let lastSwitch = performance.now();
  const HOLD = 6200, MORPH = 1900;

  let w = 0, h = 0, dpr = 1, cx = 0, cy = 0, scale = 1;
  // 颜色以小端 ABGR 的低 24 位保存，直接写进 ImageData 的 Uint32 视图
  let ink = 0xf4f1e6, accent = 0xe4db7f, additive = true;
  let img: ImageData | null = null, buf = new Uint32Array(0);
  const pack = (css: string, fallback: number) => {
    const m = css.match(/\d+(\.\d+)?/g);
    return m && m.length >= 3 ? (+m[2] << 16) | (+m[1] << 8) | +m[0] : fallback;
  };
  // 自定义属性里是 light-dark(...)，画布不认；借一个隐藏元素让浏览器算出最终颜色。
  const probe = document.createElement('i');
  probe.hidden = true;
  root.append(probe);
  const resolve = (v: string) => { probe.style.color = `var(${v})`; return getComputedStyle(probe).color; };
  const readColors = () => {
    ink = pack(resolve('--particle'), ink);
    accent = pack(resolve('--particle-accent'), accent);
    additive = document.documentElement.dataset.theme !== 'light';
  };
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 1.75);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    const wide = w > 900;
    if (emblem) {
      cx = w / 2; cy = h / 2; scale = Math.min(w * 0.4, h * 0.62);
      if (reduced) draw(performance.now());
      return;
    }
    // 宽屏：形状在右上，给右下角说明留位；窄屏：形状在文字上方的留白里（与 CSS 的 padding-top 对应）
    cx = wide ? w * 0.68 : w * 0.5;
    cy = wide ? h * 0.33 : Math.min(w * 0.52, 240) / 2 + 8;
    scale = wide ? Math.min(w * 0.18, h * 0.3) : Math.min(w * 0.24, 112);
    if (reduced) draw(performance.now());
  };

  const mouse = { x: -1e4, y: -1e4 };
  root.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  root.addEventListener('pointerleave', () => { mouse.x = mouse.y = -1e4; });

  const go = (to: number) => {
    to = (to + shapes.length) % shapes.length;
    from.set(pos);
    index = to;
    morphStart = lastSwitch = performance.now();
    slides.forEach((s, i) => s.toggleAttribute('hidden', i !== to));
    dots.forEach((d, i) => d.setAttribute('aria-current', String(i === to)));
    root.style.setProperty('--hold', HOLD + 'ms');
    root.classList.remove('is-ticking'); void root.offsetWidth; if (playing) root.classList.add('is-ticking');
    if (reduced) { pos.set(shapes[to]); draw(performance.now()); }
  };
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  nextBtn?.addEventListener('click', () => go(index + 1));
  const setPlaying = (v: boolean) => {
    playing = v;
    toggle?.setAttribute('aria-pressed', String(!v));
    toggle?.setAttribute('aria-label', v ? '暂停动画' : '继续播放');
    root.classList.toggle('is-paused', !v);
    if (v) { lastSwitch = performance.now(); root.classList.remove('is-ticking'); void root.offsetWidth; root.classList.add('is-ticking'); }
  };
  toggle?.addEventListener('click', () => setPlaying(!playing));

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

  function draw(now: number) {
    const t = now / 1000;
    const k = reduced ? 1 : Math.min(1, (now - morphStart) / MORPH);
    const target = shapes[index];
    const rot = reduced ? -0.35 : Math.sin(t * 0.18) * 0.55 - 0.2;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    const tilt = emblem ? 0.95 : 0.16, ct = Math.cos(tilt), st = Math.sin(tilt);
    // 直接写像素：不依赖 GPU 合成，没有显卡加速时也能保持帧率。
    const W = canvas.width, H = canvas.height;
    if (!img || img.width !== W || img.height !== H) { img = ctx!.createImageData(W, H); buf = new Uint32Array(img.data.buffer); }
    buf.fill(0);
    const dot = dpr >= 1.5 ? 2 : 1;
    const plot = (px: number, py: number, col: number, inc: number) => {
      if (px < 0 || py < 0 || px >= W - 1 || py >= H - 1) return;
      for (let oy = 0; oy < dot; oy++) for (let ox = 0; ox < dot; ox++) {
        const k = (py + oy) * W + px + ox;
        const a = Math.min(255, (buf[k] >>> 24) + inc);
        buf[k] = ((a << 24) | col) >>> 0;
      }
    };
    const incInk = additive ? 95 : 120, incAccent = additive ? 170 : 160;
    for (let b = 0; b < 2; b++) {
      const col = b ? accent : ink, inc = b ? incAccent : incInk;
      for (let i = b; i < N; i += b ? 6 : 1) {
        if (!b && i % 6 === 1) continue;
        const j = i * 3;
        if (!reduced) {
          const local = Math.max(0, Math.min(1, (k - delay[i]) / (1 - 0.35)));
          const e = ease(local);
          const wob = 0.012 * (1 - Math.abs(local * 2 - 1));
          pos[j] = from[j] + (target[j] - from[j]) * e + Math.sin(t * 0.7 + i * 0.37) * 0.004 + wob * Math.sin(i);
          pos[j + 1] = from[j + 1] + (target[j + 1] - from[j + 1]) * e + Math.cos(t * 0.6 + i * 0.21) * 0.004;
          pos[j + 2] = from[j + 2] + (target[j + 2] - from[j + 2]) * e;
        }
        let x = pos[j] * cr + pos[j + 2] * sr;
        let z = -pos[j] * sr + pos[j + 2] * cr;
        const y = pos[j + 1] * ct - z * st;
        z = pos[j + 1] * st + z * ct;
        const persp = 2.6 / (2.6 + z);
        let sx = cx + x * scale * persp, sy = cy + y * scale * persp;
        if (!reduced) {
          const dx = sx - mouse.x, dy = sy - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < 9000) { const f = (1 - d2 / 9000) * 2.2; push[i * 2] += (dx / Math.sqrt(d2 + 1)) * f; push[i * 2 + 1] += (dy / Math.sqrt(d2 + 1)) * f; }
          push[i * 2] *= 0.92; push[i * 2 + 1] *= 0.92;
          sx += push[i * 2]; sy += push[i * 2 + 1];
        }
        plot((sx * dpr) | 0, (sy * dpr) | 0, col, persp > 1.08 ? inc + 40 : inc);
      }
    }
    ctx!.putImageData(img, 0, 0);
  }

  let raf = 0;
  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    if (playing && now - lastSwitch > HOLD + MORPH) go(index + 1);
    draw(now);
    raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!reduced && !raf) raf = requestAnimationFrame(loop); };

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(root);
  document.addEventListener('visibilitychange', start);
  document.addEventListener('themechange', () => { readColors(); if (reduced) draw(performance.now()); });
  readColors();
  resize();
  root.classList.add('is-live');
  go(0);
  if (reduced) setPlaying(false);
  start();
}
