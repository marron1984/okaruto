interface Props {
  slot?: string;
  className?: string;
}

export default function AdPlaceholder({
  slot = "ad",
  className = "",
}: Props) {
  return (
    <div
      className={`flex items-center justify-center rounded-lg border border-dashed border-border bg-surface/50 px-4 py-6 text-xs text-muted ${className}`}
      data-ad-slot={slot}
    >
      広告スペース
    </div>
  );
}
