"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/store/favorites";

export function FavoriteButton({ id }: { id: number }) {
  const toggle = useFavorites((s) => s.toggle);
  const fav = useFavorites((s) => s.ids.includes(id));
  return (
    <button
      type="button"
      onClick={() => toggle(id)}
      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
    >
      <Heart
        className="h-4 w-4"
        fill={fav ? "#fb7185" : "none"}
        color={fav ? "#fb7185" : "currentColor"}
      />
      {fav ? "En equipo" : "Guardar"}
    </button>
  );
}
