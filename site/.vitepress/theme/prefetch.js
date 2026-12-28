import { pathToFile } from 'vitepress/dist/client/app/utils.js';

// VitePress fetches the page behind every link on screen. A list of a thousand sites is too many,
// so this waits until someone points at a link, touches it or reaches it with the keyboard.
export function installPrefetch() {
  if (!import.meta.env.PROD || navigator.connection?.saveData) return;
  const seen = new Set([location.pathname]);
  const fetchPage = (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== location.origin || link.target || seen.has(link.pathname) || /\.\w+$/.test(link.pathname)) return;
    seen.add(link.pathname);
    const file = pathToFile(link.pathname);
    if (file) document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', as: 'script', href: file }));
  };
  const events = ['pointerover', 'touchstart', 'focusin'];
  for (const name of events) document.addEventListener(name, fetchPage, { passive: true });
  return () => events.forEach((name) => document.removeEventListener(name, fetchPage));
}
