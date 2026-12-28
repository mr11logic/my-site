import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { WINTER } from './winter/config';

createRoot(document.getElementById('root')!).render(<App path={window.location.pathname} />);

// لایه فصلی: جدا از React و بعد از بارگذاری اصلی دانلود می‌شود
if (WINTER.enabled) {
  const load = () => import('./winter').then((m) => m.mountWinter(WINTER)).catch(() => {});
  if (document.readyState === 'complete') load();
  else window.addEventListener('load', load, { once: true });
}
