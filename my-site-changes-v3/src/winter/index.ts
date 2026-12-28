import type { WinterConfig } from './config';
import { startSnow } from './snow';
import './winter.css';

/** سرخس یخی ظریف در گوشه */
function frostSvg() {
  let d = '';
  const branch = (x: number, y: number, ang: number, len: number, depth: number) => {
    const rad = (ang * Math.PI) / 180;
    const ex = x + Math.cos(rad) * len, ey = y + Math.sin(rad) * len;
    d += `M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}`;
    if (!depth) return;
    for (const t of [0.3, 0.55, 0.8]) {
      const bx = x + (ex - x) * t, by = y + (ey - y) * t;
      branch(bx, by, ang - 38, len * (1 - t) * 0.6, depth - 1);
      branch(bx, by, ang + 38, len * (1 - t) * 0.6, depth - 1);
    }
  };
  [[8, 190], [32, 150], [58, 160], [82, 180]].forEach(([a, l]) => branch(0, 0, a, l, 2));
  return `<svg viewBox="0 0 200 200"><path d="${d}"/></svg>`;
}

export function mountWinter(cfg: WinterConfig) {
  const root = document.createElement('div');
  root.className = 'winter-layer';
  root.setAttribute('aria-hidden', 'true');

  if (cfg.frost) {
    for (const pos of ['tl', 'br']) {
      const corner = document.createElement('div');
      corner.className = `winter-frost winter-frost--${pos}`;
      corner.innerHTML = frostSvg();
      root.append(corner);
    }
  }
  if (cfg.lights) {
    const lights = document.createElement('div');
    lights.className = 'winter-lights';
    lights.innerHTML = '<i></i>'.repeat(18);
    root.append(lights);
  }
  if (cfg.snowCaps) document.documentElement.classList.add('winter-caps');
  document.body.append(root);

  if (!cfg.snow) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let canvas: HTMLCanvasElement | null = null;
  let stop: (() => void) | null = null;
  const sync = () => {
    stop?.();
    canvas?.remove();
    stop = canvas = null;
    if (motion.matches) return;
    canvas = document.createElement('canvas');
    canvas.className = 'winter-snow';
    root.append(canvas);
    stop = startSnow(canvas, cfg.density);
  };
  motion.addEventListener('change', sync);
  sync();
}
