import { TypeBadge } from "@/components/type-badge";
import { TYPE_CHART } from "@/lib/type-chart";
import { TYPE_LABELS } from "@/lib/types";

const types = Object.keys(TYPE_LABELS);

export default function TiposPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 overflow-x-auto px-4 py-8">
      <h1 className="text-3xl font-black tracking-tight text-white">Tabla de tipos</h1>
      <p className="mt-2 max-w-2xl text-sm text-white/60">
        Filas = tipo atacante. Columnas = tipo defensor. 2 super efectivo, ½
        poco efectivo, 0 inmune.
      </p>
      <table className="mt-6 border-collapse text-[10px]">
        <thead>
          <tr>
            <th className="p-1" />
            {types.map((t) => (
              <th key={t} className="p-1">
                <TypeBadge type={t} className="px-1.5 text-[9px]" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {types.map((atk) => (
            <tr key={atk}>
              <th className="pr-2 text-left">
                <TypeBadge type={atk} className="px-1.5 text-[9px]" />
              </th>
              {types.map((def) => {
                const m = TYPE_CHART[atk]?.[def] ?? 1;
                const bg =
                  m === 2
                    ? "bg-emerald-500/80 text-white"
                    : m === 0.5
                      ? "bg-amber-500/70 text-black"
                      : m === 0
                        ? "bg-zinc-700 text-white/70"
                        : "bg-white/5 text-white/40";
                return (
                  <td key={def} className="p-0.5 text-center">
                    <span
                      className={`inline-block min-w-7 rounded px-1 py-1 font-mono ${bg}`}
                    >
                      {m === 1 ? "·" : m === 0.5 ? "½" : m}
                    </span>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
