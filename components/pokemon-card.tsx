"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { capitalize } from "@/lib/pokeapi";
import { padId } from "@/lib/utils";
import { useFavorites } from "@/store/favorites";

export function PokemonCard({
  id,
  name,
  sprite,
}: {
  id: number;
  name: string;
  sprite: string;
}) {
  const toggle = useFavorites((s) => s.toggle);
  const fav = useFavorites((s) => s.ids.includes(id));

  return (
    <div className="group relative">
      <Link
        href={`/pokemon/${id}`}
        className="block overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur transition hover:-translate-y-1 hover:border-amber-400/40 hover:bg-white/10"
      >
        <p className="text-xs font-mono text-amber-200/70">{padId(id)}</p>
        <div className="relative mx-auto my-2 h-28 w-28">
          <Image
            src={sprite}
            alt={name}
            fill
            sizes="112px"
            className="object-contain drop-shadow-lg transition group-hover:scale-110"
            unoptimized
          />
        </div>
        <h3 className="text-center text-sm font-semibold capitalize text-white">
          {capitalize(name)}
        </h3>
      </Link>
      <button
        type="button"
        aria-label="Favorito"
        onClick={() => toggle(id)}
        className="absolute right-3 top-3 rounded-full bg-black/40 p-1.5 text-white/70 hover:text-rose-400"
      >
        <Heart
          className="h-4 w-4"
          fill={fav ? "currentColor" : "none"}
          color={fav ? "#fb7185" : "currentColor"}
        />
      </button>
    </div>
  );
}
