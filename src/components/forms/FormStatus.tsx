import type { Ref } from "react";

/** The panel that replaces a form once it is sent or handed to WhatsApp. */
export function SentPanel({ message, waUrl, panelRef }: { message: string; waUrl?: string; panelRef: Ref<HTMLDivElement> }) {
  return (
    <div ref={panelRef} tabIndex={-1} role="status" className="rounded-sm border border-ink bg-card p-6 outline-none md:p-8">
      <p className="font-head text-32 font-semibold font-stretch-head">{message}</p>
      {waUrl && (
        <p className="mt-4 text-16 text-ink-2">
          WhatsApp didn&apos;t open?{" "}
          <a href={waUrl} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center font-medium text-ink underline decoration-rule-strong underline-offset-4 hover:decoration-ink">
            Open WhatsApp
          </a>
        </p>
      )}
    </div>
  );
}
