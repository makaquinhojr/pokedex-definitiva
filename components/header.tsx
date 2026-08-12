import Link from "next/link";
import { BookOpen, Heart, LayoutGrid } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b1220]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-b from-red-500 to-red-700 ring-2 ring-white/80">
            <span className="h-3 w-3 rounded-full bg-white ring-2 ring-slate-800" />
          </span>
          <div>
            <p className="text-sm font-black tracking-tight text-white">
              Pokédex Definitiva
            </p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-amber-300/80">
              Nacional · Gen I–IX
            </p>
          </div>
        </Link>
        <nav className="flex items-center gap-1 text-sm text-white/80">
          <Link
            href="/"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 hover:bg-white/10"
          >
            <LayoutGrid className="h-4 w-4" />
            Pokédex
          </Link>
          <Link
            href="/tipos"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 hover:bg-white/10"
          >
            <BookOpen className="h-4 w-4" />
            Tipos
          </Link>
          <Link
            href="/favoritos"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 hover:bg-white/10"
          >
            <Heart className="h-4 w-4" />
            Favoritos
          </Link>
        </nav>
      </div>
    </header>
  );
}
