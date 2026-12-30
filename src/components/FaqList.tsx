export function FaqList({
  items,
}: {
  items: readonly { question: string; answer: string }[];
}) {
  return (
    <div className="divide-border border-border divide-y border-y">
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="text-ink flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="text-accent text-xl transition group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="text-muted pb-5">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
