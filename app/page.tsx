import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { artworkUrl } from "@/lib/pokeapi";

const posters = [
  { id: 6, title: "Charizard", tag: "Fuego", href: "/pokemon/6" },
  { id: 150, title: "Mewtwo", tag: "Psíquico", href: "/pokemon/150" },
  { id: 25, title: "Pikachu", tag: "Eléctrico", href: "/pokemon/25" },
  { id: 384, title: "Rayquaza", tag: "Dragón", href: "/pokemon/384" },
  { id: 448, title: "Lucario", tag: "Lucha", href: "/pokemon/448" },
  { id: 658, title: "Greninja", tag: "Agua", href: "/pokemon/658" },
];

const filters = [
  { href: "/pokedex", label: "Interface" },
  { href: "/tipos", label: "Sistema" },
  { href: "/objetos", label: "Producto" },
  { href: "/comparar", label: "Editorial" },
];

export default function Landing() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-white/40">
            Inspirado en{" "}
            <a
              href="https://recent.design"
              target="_blank"
              rel="noreferrer"
              className="text-white underline decoration-white/25 underline-offset-4 hover:decoration-white"
            >
              recent.design
            </a>
          </p>
          <h1 className="mt-3 max-w-2xl text-5xl font-semibold tracking-[-0.04em] text-white sm:text-7xl">
            Recent
            <span className="block font-light italic text-white/55">Pokédex</span>
          </h1>
        </div>
        <Link
          href="/pokedex"
          className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
        >
          Entrar a la Pokédex
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        <Link
          href="/pokedex"
          className="rounded-full bg-white px-3 py-1 text-xs font-medium text-black"
        >
          All
        </Link>
        {filters.map((f) => (
          <Link
            key={f.href}
            href={f.href}
            className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/60 hover:text-white"
          >
            {f.label}
          </Link>
        ))}
        <a
          href="https://recent.design"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/60 hover:text-white"
        >
          recent.design ↗
        </a>
      </div>

      <section className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {posters.map((p, i) => (
          <Link
            key={p.id}
            href={p.href}
            className="group mb-4 block break-inside-avoid overflow-hidden rounded-[22px] border border-white/8 bg-zinc-950"
          >
            <div
              className="relative w-full"
              style={{ height: i % 3 === 0 ? 340 : 260 }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.08),transparent_55%)]" />
              <Image
                src={artworkUrl(p.id)}
                alt={p.title}
                fill
                className="object-contain p-8 transition duration-500 group-hover:scale-105"
                unoptimized
              />
            </div>
            <div className="flex items-center justify-between px-4 pb-4">
              <div>
                <p className="text-sm font-medium text-white">{p.title}</p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/35">
                  {p.tag}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-white/30 group-hover:text-white" />
            </div>
          </Link>
        ))}
      </section>

      <footer className="mt-16 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 py-8 text-xs text-white/40">
        <p>Galería editorial · 1025 especies · PokéAPI</p>
        <div className="flex gap-4">
          <Link href="/pokedex" className="text-white hover:underline">
            Entrar
          </Link>
          <a
            href="https://recent.design"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white"
          >
            recent.design
          </a>
        </div>
      </footer>
    </main>
  );
}
