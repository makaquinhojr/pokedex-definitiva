import { STAT_LABELS } from "@/lib/types";

export function StatBars({
  stats,
}: {
  stats: { name: string; value: number }[];
}) {
  const total = stats.reduce((a, s) => a + s.value, 0);
  return (
    <div className="space-y-2">
      {stats.map((s) => {
        const pct = Math.min(100, (s.value / 255) * 100);
        const color =
          s.value >= 120 ? "#34d399" : s.value >= 80 ? "#fbbf24" : "#f87171";
        return (
          <div key={s.name} className="grid grid-cols-[88px_40px_1fr] items-center gap-2 text-xs">
            <span className="text-white/60">{STAT_LABELS[s.name] ?? s.name}</span>
            <span className="font-mono text-white">{s.value}</span>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{ width: `${pct}%`, backgroundColor: color }}
              />
            </div>
          </div>
        );
      })}
      <p className="pt-1 text-right text-xs text-white/50">Total BST {total}</p>
    </div>
  );
}
