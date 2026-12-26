import type { ReactNode } from 'react';

export function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-[var(--radius-panel)] border border-line bg-surface p-5">
      <header className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-title text-ink">{title}</h2>
        {action}
      </header>
      {children}
    </section>
  );
}
