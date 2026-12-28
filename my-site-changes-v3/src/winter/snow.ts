// سه لایه عمق: دور، میانی، نزدیک
const LAYERS = [
  { share: 0.55, r: [0.7, 1.4], v: [12, 22], a: [0.18, 0.35], sway: 8 },
  { share: 0.33, r: [1.4, 2.4], v: [22, 36], a: [0.3, 0.55], sway: 14 },
  { share: 0.12, r: [2.6, 4.2], v: [36, 54], a: [0.25, 0.45], sway: 22 },
];
const rand = ([a, b]: number[]) => a + Math.random() * (b - a);

export function startSnow(canvas: HTMLCanvasElement, density: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  // دانه نرم یک بار رسم می‌شود و بعد فقط کپی می‌شود
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const s = sprite.getContext('2d')!;
  const g = s.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(234,244,244,1)');
  g.addColorStop(0.45, 'rgba(234,244,244,.85)');
  g.addColorStop(1, 'rgba(234,244,244,0)');
  s.fillStyle = g;
  s.fillRect(0, 0, 32, 32);

  type Flake = { x: number; y: number; r: number; v: number; a: number; sway: number; p: number; f: number };
  let flakes: Flake[] = [];
  let w = 0, h = 0, raf = 0, last = 0;

  const resize = () => {
    const nw = window.innerWidth, nh = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = nw * dpr;
    canvas.height = nh * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // تغییر ارتفاع نوار آدرس موبایل نباید برف را از نو بسازد
    if (nw !== w) {
      const total = Math.round(Math.min(120, Math.max(36, (nw * nh) / 11000)) * density);
      flakes = LAYERS.flatMap((l) =>
        Array.from({ length: Math.round(total * l.share) }, () => ({
          x: Math.random() * nw,
          y: Math.random() * nh,
          r: rand(l.r),
          v: rand(l.v),
          a: rand(l.a),
          sway: l.sway * (0.5 + Math.random()),
          p: Math.random() * Math.PI * 2,
          f: 0.3 + Math.random() * 0.6,
        }))
      );
    }
    w = nw;
    h = nh;
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 32) return; // حدود ۳۰ فریم
    const dt = Math.min((now - last) / 1000, 0.05);
    // هنگام باز بودن مودال، برف متوقف می‌شود
    last = now;
    if (document.querySelector('[role="dialog"]')) return;
    ctx.clearRect(0, 0, w, h);
    const t = now / 1000;
    for (const k of flakes) {
      k.y += k.v * dt;
      k.x += (Math.sin(t * k.f + k.p) * k.sway * 0.6 + 4) * dt;
      if (k.y > h + 8) { k.y = -8; k.x = Math.random() * w; }
      if (k.x > w + 8) k.x = -8;
      else if (k.x < -8) k.x = w + 8;
      ctx.globalAlpha = k.a;
      ctx.drawImage(sprite, k.x - k.r, k.y - k.r, k.r * 2, k.r * 2);
    }
  };

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) raf = requestAnimationFrame(frame);
  };

  resize();
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  onVisibility();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', onVisibility);
    ctx.clearRect(0, 0, w, h);
  };
}
