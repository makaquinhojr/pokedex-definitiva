"use client";

import { useMemo, useState } from "react";
import { LayoutGrid, List, Search } from "lucide-react";
import { GENERATIONS, TYPE_LABELS } from "@/lib/types";
import type { PokemonListItem } from "@/lib/types";
import { capitalize } from "@/lib/pokeapi";
import { padId } from "@/lib/utils";
import { PokemonCard } from "./pokemon-card";
import { TypeBadge } from "./type-badge";
import Link from "next/link";
import Image from "next/image";

export function PokedexGrid({ items }: { items: PokemonListItem[] }) {
  const [q, setQ] = useState("");
  const [gen, setGen] = useState<number | "all">("all");
  const [type, setType] = useState<string | "all">("all");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(0);
  const pageSize = 48;

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return items.filter((p) => {
      if (gen !== "all") {
        const g = GENERATIONS.find((x) => x.id === gen);
        if (!g || p.id < g.range[0] || p.id > g.range[1]) return false;
      }
      if (type !== "all" && !p.types.includes(type)) return false;
      if (!query) return true;
      return p.name.includes(query) || String(p.id) === query;
    });
  }, [items, q, gen, type]);

  const slice = filtered.slice(page * pageSize, page * pageSize + pageSize);
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setPage(0);
            }}
            placeholder="Buscar por nombre o número nacional…"
            className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pl-10 pr-3 text-sm text-white outline-none ring-orange-400/40 placeholder:text-white/30 focus:ring-2"
          />
        </label>
        <div className="flex gap-2">
          <select
            value={gen}
            onChange={(e) => {
              setGen(e.target.value === "all" ? "all" : Number(e.target.value));
              setPage(0);
            }}
            className="rounded-2xl border border-white/10 bg-zinc-950 px-3 py-3 text-sm text-white"
          >
            <option value="all">Todas las regiones</option>
            {GENERATIONS.map((g) => (
              <option key={g.id} value={g.id}>
                Gen {g.id} · {g.label}
              </option>
            ))}
          </select>
          <div className="flex overflow-hidden rounded-2xl border border-white/10">
            <button
              type="button"
              onClick={() => setView("grid")}
              className={`px-3 ${view === "grid" ? "bg-orange-500 text-black" : "bg-white/5"}`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setView("list")}
              className={`px-3 ${view === "list" ? "bg-orange-500 text-black" : "bg-white/5"}`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            setType("all");
            setPage(0);
          }}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${
            type === "all" ? "bg-white text-black" : "bg-white/8 text-white/70"
          }`}
        >
          Todos
        </button>
        {Object.keys(TYPE_LABELS).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setType(t === type ? "all" : t);
              setPage(0);
            }}
          >
            <TypeBadge
              type={t}
              className={type === t ? "ring-2 ring-white" : "opacity-80"}
            />
          </button>
        ))}
      </div>

      <p className="mb-4 text-xs text-white/45">
        {filtered.length} resultados · 18 tipos · PokéAPI + sprites oficiales
      </p>

      {view === "grid" ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {slice.map((p) => (
            <PokemonCard key={p.id} {...p} />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/8">
          {slice.map((p) => (
            <Link
              key={p.id}
              href={`/pokemon/${p.id}`}
              className="flex items-center gap-3 border-b border-white/6 px-3 py-2 hover:bg-white/5"
            >
              <Image src={p.sprite} alt="" width={40} height={40} unoptimized />
              <span className="w-16 font-mono text-xs text-white/40">{padId(p.id)}</span>
              <span className="flex-1 text-sm font-medium">{capitalize(p.name)}</span>
              <div className="flex gap-1">
                {p.types.map((t) => (
                  <TypeBadge key={t} type={t} className="text-[9px]" />
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <p className="py-16 text-center text-white/45">Sin resultados.</p>
      )}

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          disabled={page === 0}
          onClick={() => setPage((p) => Math.max(0, p - 1))}
          className="rounded-full border border-white/15 px-4 py-1.5 text-sm disabled:opacity-30"
        >
          Anterior
        </button>
        <span className="font-mono text-xs text-white/55">
          {page + 1} / {pages}
        </span>
        <button
          disabled={page + 1 >= pages}
          onClick={() => setPage((p) => p + 1)}
          className="rounded-full border border-white/15 px-4 py-1.5 text-sm disabled:opacity-30"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}
