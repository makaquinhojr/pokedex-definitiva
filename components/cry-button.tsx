"use client";

import { Volume2 } from "lucide-react";

export function CryButton({ src }: { src?: string }) {
  if (!src) return null;
  return (
    <button
      type="button"
      onClick={() => {
        const audio = new Audio(src);
        audio.volume = 0.6;
        void audio.play();
      }}
      className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/10 px-4 py-2 text-sm text-amber-200 hover:bg-amber-400/20"
    >
      <Volume2 className="h-4 w-4" />
      Grito
    </button>
  );
}
