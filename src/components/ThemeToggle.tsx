'use client';

import { useCallback, useSyncExternalStore } from 'react';

const KEY = 'yp-theme';

/** The theme lives on <html data-theme>, set pre-paint by the boot script. */
function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => mo.disconnect();
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.getAttribute('data-theme') === 'dark',
    () => false,
  );

  const toggle = useCallback(() => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: the choice just does not persist */
    }
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="inline-flex items-center justify-center border border-hairline p-[0.3125rem] text-muted transition-colors hover:border-accent hover:text-ink"
    >
      {/* Icon only: the half-filled disc reads as a theme switch, and the old
          "Night ops" label asked visitors to decode it. */}
      <svg viewBox="0 0 12 12" className="h-3.5 w-3.5" aria-hidden="true">
        <circle cx="6" cy="6" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
        <path d="M6 1a5 5 0 0 0 0 10Z" fill="currentColor" />
      </svg>
      <span className="sr-only">Dark theme</span>
    </button>
  );
}
