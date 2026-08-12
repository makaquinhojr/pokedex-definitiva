"use client";

import { useEffect, useState } from "react";
import { PokemonCard } from "@/components/pokemon-card";
import { artworkUrl } from "@/lib/pokeapi";
import { useFavorites } from "@/store/favorites";

export default function FavoritosPage() {
  const ids = useFavorites((s) => s.ids);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return null;

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-black text-white">Tu equipo</h1>
      <p className="mt-2 text-sm text-white/55">
        Guardado en este navegador · {ids.length} Pokémon
      </p>
      {ids.length === 0 ? (
        <p className="mt-12 text-white/40">Marca corazones en la Pokédex.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {ids.map((id) => (
            <PokemonCard key={id} id={id} name={`#${id}`} sprite={artworkUrl(id)} />
          ))}
        </div>
      )}
    </main>
  );
}
