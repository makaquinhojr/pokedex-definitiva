"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Recent" },
  { href: "/pokedex", label: "Pokédex" },
  { href: "/tipos", label: "Tipos" },
  { href: "/objetos", label: "Objetos" },
  { href: "/comparar", label: "Comparar" },
  { href: "/favoritos", label: "Equipo" },
];

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-black/55 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-white">
          Recent<span className="font-light text-white/45"> / Dex</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-1">
          {links.map(({ href, label }) => {
            const active =
              href === "/"
                ? path === "/"
                : href === "/pokedex"
                  ? path.startsWith("/pokedex") || path.startsWith("/pokemon")
                  : path.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "rounded-full px-3 py-1.5 text-[13px] transition",
                  active
                    ? "bg-white text-black"
                    : "text-white/55 hover:text-white",
                )}
              >
                {label}
              </Link>
            );
          })}
          <a
            href="https://recent.design"
            target="_blank"
            rel="noreferrer"
            className="rounded-full px-3 py-1.5 text-[13px] text-white/40 hover:text-white"
          >
            recent.design
          </a>
        </nav>
      </div>
    </header>
  );
}
