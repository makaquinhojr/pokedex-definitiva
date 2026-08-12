"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { GENERATIONS, TYPE_LABELS } from "@/lib/types";
import type { PokemonListItem } from "@/lib/types";
import { PokemonCard } from "./pokemon-card";

export function PokedexGrid({ items }: { items: PokemonListItem[] }) {
  const [q, setQ] = useState("");
  const [gen, setGen] = useState<number | "all">("all");
  const [page, setPage] = useState(0);
  const pageSize = 48;

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((p) => {
      if (gen !== "all") {
        const g = GENERATIONS.find((x) => x.id === gen);
        if (!g || p.id < g.range[0] || p.id > g.range[1]) return false;
      }
      if (!query) return true;
      return p.name.includes(query) || String(p.id) === query;
    });
  }, [items, q, gen]);

  const slice = filtered.slice(page * pageSize, page * pageSize + pageSize);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            placeholder="Buscar por nombre o número…"
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-3 text-sm text-white outline-none ring-amber-400/40 placeholder:text-white/35 focus:ring-2"
          />
        </label>
        <select
          value={gen}
          onChange={(e) => {
            setGen(e.target.value === "all" ? "all" : Number(e.target.value));
            setPage(0);
          }}
          className="rounded-xl border border-white/10 bg-[#121a2b] px-3 py-2.5 text-sm text-white"
        >
          <option value="all">Todas las regiones</option>
          {GENERATIONS.map((g) => (
            <option key={g.id} value={g.id}>
              Gen {g.id} · {g.label}
            </option>
          ))}
        </select>
      </div>

      <p className="mb-4 text-xs text-white/50">
        {filtered.length} Pokémon · {Object.keys(TYPE_LABELS).length} tipos ·
        datos vía PokéAPI
      </p>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {slice.map((p) => (
          <PokemonCard key={p.id} {...p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-white/50">
          No hay resultados para esa búsqueda.
        </p>
      )}

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => p - 1)}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-sm disabled:opacity-30"
        >
          Anterior
        </button>
        <span className="text-xs text-white/60">
          {page + 1} / {pages}
        </span>
        <button
          disabled={page + 1 >= pages}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-lg border border-white/15 px-3 py-1.5 text-sm disabled:opacity-30"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
