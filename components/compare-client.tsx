"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { artworkUrl, capitalize } from "@/lib/pokeapi";
import { STAT_LABELS, type PokemonListItem } from "@/lib/types";

type Stats = { name: string; value: number }[];

async function loadStats(id: string): Promise<Stats> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  const p = await res.json();
  return p.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
    name: s.stat.name,
    value: s.base_stat,
  }));
}

export function CompareClient({
  list,
  initialA,
  initialB,
}: {
  list: PokemonListItem[];
  initialA?: string;
  initialB?: string;
}) {
  const [a, setA] = useState(initialA ?? "1");
  const [b, setB] = useState(initialB ?? "4");
  const [sa, setSa] = useState<Stats>([]);
  const [sb, setSb] = useState<Stats>([]);

  useEffect(() => {
    void loadStats(a).then(setSa);
  }, [a]);
  useEffect(() => {
    void loadStats(b).then(setSb);
  }, [b]);

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <select
          value={a}
          onChange={(e) => setA(e.target.value)}
          className="rounded-2xl border border-white/10 bg-zinc-950 px-3 py-3 text-sm"
        >
          {list.map((p) => (
            <option key={p.id} value={p.id}>
              #{p.id} {capitalize(p.name)}
            </option>
          ))}
        </select>
        <select
          value={b}
          onChange={(e) => setB(e.target.value)}
          className="rounded-2xl border border-white/10 bg-zinc-950 px-3 py-3 text-sm"
        >
          {list.map((p) => (
            <option key={p.id} value={p.id}>
              #{p.id} {capitalize(p.name)}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {[a, b].map((id) => (
          <div
            key={id}
            className="rounded-[28px] border border-white/10 bg-white/[0.03] p-4 text-center"
          >
            <div className="relative mx-auto h-36 w-36">
              <Image src={artworkUrl(Number(id))} alt="" fill className="object-contain" unoptimized />
            </div>
            <p className="font-bold">
              {capitalize(list.find((p) => String(p.id) === id)?.name ?? "")}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {sa.map((s, i) => {
          const other = sb[i]?.value ?? 0;
          const max = Math.max(s.value, other, 1);
          return (
            <div key={s.name}>
              <p className="mb-1 text-center text-[11px] uppercase tracking-wide text-white/40">
                {STAT_LABELS[s.name] ?? s.name}
              </p>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-xs">
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="ml-auto h-full bg-orange-400"
                    style={{ width: `${(s.value / max) * 100}%` }}
                  />
                </div>
                <span className="w-16 text-center font-mono">
                  {s.value} · {other}
                </span>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-sky-400"
                    style={{ width: `${(other / max) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
