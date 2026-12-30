export function PageHeader({ title, line }: { title: string; line?: string }) {
  return (
    <header className="safe-px border-border border-b bg-white">
      <div className="mx-auto max-w-6xl py-14 sm:py-20">
        <h1 className="h-display text-ink">{title}</h1>
        {line ? <p className="lede mt-4">{line}</p> : null}
      </div>
    </header>
  );
}
