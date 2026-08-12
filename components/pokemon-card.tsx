"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { capitalize } from "@/lib/pokeapi";
import { TYPE_COLORS } from "@/lib/types";
import { padId } from "@/lib/utils";
import { useFavorites } from "@/store/favorites";
import { TypeBadge } from "./type-badge";

export function PokemonCard({
  id,
  name,
  sprite,
  types = [],
}: {
  id: number;
  name: string;
  sprite: string;
  types?: string[];
}) {
  const toggle = useFavorites((s) => s.toggle);
  const fav = useFavorites((s) => s.ids.includes(id));
  const tint = TYPE_COLORS[types[0] ?? ""] ?? "#ff8a1f";

  return (
    <div className="group relative">
      <Link
        href={`/pokemon/${id}`}
        className="block overflow-hidden rounded-2xl border border-white/8 bg-zinc-950/80 p-3.5 transition duration-300 hover:-translate-y-1 hover:border-white/20"
        style={{
          background: `linear-gradient(180deg, ${tint}22 0%, rgba(10,10,10,0.92) 55%)`,
        }}
      >
        <div className="flex items-start justify-between">
          <p className="font-mono text-[11px] text-white/50">{padId(id)}</p>
        </div>
        <div className="relative mx-auto my-1 h-[108px] w-[108px]">
          <div
            className="absolute inset-6 rounded-full blur-2xl opacity-50"
            style={{ background: tint }}
          />
          <Image
            src={sprite}
            alt={name}
            fill
            sizes="108px"
            className="relative object-contain drop-shadow-xl transition duration-300 group-hover:scale-110"
            unoptimized
          />
        </div>
        <h3 className="text-center text-sm font-bold capitalize tracking-tight text-white">
          {capitalize(name)}
        </h3>
        {types.length > 0 && (
          <div className="mt-2 flex justify-center gap-1">
            {types.slice(0, 2).map((t) => (
              <TypeBadge key={t} type={t} className="px-2 py-0 text-[9px]" />
            ))}
          </div>
        )}
      </Link>
      <button
        type="button"
        aria-label="Favorito"
        onClick={() => toggle(id)}
        className="absolute right-2.5 top-2.5 rounded-full bg-black/50 p-1.5 text-white/70 backdrop-blur hover:text-rose-400"
      >
        <Heart
          className="h-3.5 w-3.5"
          fill={fav ? "#fb7185" : "none"}
          color={fav ? "#fb7185" : "currentColor"}
        />
      </button>
    </div>
  );
}
