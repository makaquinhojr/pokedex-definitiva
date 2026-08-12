import { PokedexGrid } from "@/components/pokedex-grid";
import { fetchPokemonList } from "@/lib/pokeapi";
import Link from "next/link";

export default async function PokedexPage() {
  const items = await fetchPokemonList(1025);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <section className="mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/40">
          Interface · Nacional
        </p>
        <h1 className="mt-2 text-4xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
          Pokédex
        </h1>
        <p className="mt-2 max-w-xl text-sm text-white/50">
          Layout tipo galería.{" "}
          <Link href="/" className="text-white underline-offset-4 hover:underline">
            Volver a portada
          </Link>
          {" · "}
          <a
            href="https://recent.design"
            target="_blank"
            rel="noreferrer"
            className="text-white/70 underline-offset-4 hover:underline"
          >
            recent.design
          </a>
        </p>
      </section>
      <PokedexGrid items={items} />
    </main>
  );
}
