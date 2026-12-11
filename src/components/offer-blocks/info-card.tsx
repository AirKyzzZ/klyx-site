export function SampleBadge({ label }: { label: string }) {
  return (
    <span className="bg-surface-2 text-text-2 shrink-0 rounded-full px-2.5 py-1 text-xs font-medium">
      {label}
    </span>
  );
}
