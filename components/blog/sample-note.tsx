export function SampleNote({ text }: { text: string }) {
  return (
    <p className="rounded-xl border border-dashed border-gold-ink bg-[#fbf3e2] px-4 py-3 text-sm leading-6 text-gold-ink">
      {text}
    </p>
  );
}
