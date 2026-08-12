"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitCompareArrows, Heart, LayoutGrid, Package, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Pokédex", icon: LayoutGrid },
  { href: "/tipos", label: "Tipos", icon: Sparkles },
  { href: "/objetos", label: "Objetos", icon: Package },
  { href: "/comparar", label: "Comparar", icon: GitCompareArrows },
  { href: "/favoritos", label: "Equipo", icon: Heart },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center rounded-full bg-gradient-to-b from-red-500 to-red-800 shadow-[0_0_0_2px_#fff,0_0_0_4px_#111]">
            <span className="absolute inset-x-0 top-1/2 h-px bg-black/50" />
            <span className="z-10 h-3 w-3 rounded-full bg-white ring-2 ring-zinc-900" />
          </span>
          <div>
            <p className="text-[15px] font-black tracking-tight text-white">
              Pokédex Definitiva
            </p>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-orange-400">
              Laboratorio nacional
            </p>
          </div>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-1">
          {links.map(({ href, label, icon: Icon }) => {
            const active = href === "/" ? path === "/" : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition",
                  active
                    ? "bg-orange-500 text-black font-semibold"
                    : "text-white/70 hover:bg-white/8 hover:text-white",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
