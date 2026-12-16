import { ArrowRight } from "lucide-react";

export function ArchitectureDiagram({ steps }: { steps: { label: string; detail?: string }[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {steps.map((s, i) => (
        <li key={s.label} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
          <div className="w-full flex-1 rounded-2xl border border-royal/20 bg-white px-4 py-5 text-center shadow-soft">
            <p className="font-display text-sm font-bold text-navy">{s.label}</p>
            {s.detail && <p className="mt-1 text-xs text-muted">{s.detail}</p>}
          </div>
          {i < steps.length - 1 && <ArrowRight aria-hidden className="shrink-0 rotate-90 text-royal md:rotate-0" />}
        </li>
      ))}
    </ol>
  );
}
