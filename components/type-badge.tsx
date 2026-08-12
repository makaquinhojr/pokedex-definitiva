import { TYPE_COLORS, TYPE_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";

export function TypeBadge({
  type,
  className,
}: {
  type: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm",
        className,
      )}
      style={{ backgroundColor: TYPE_COLORS[type] ?? "#777" }}
    >
      {TYPE_LABELS[type] ?? type}
    </span>
  );
}
