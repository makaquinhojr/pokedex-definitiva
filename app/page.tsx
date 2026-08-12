import { PokedexGrid } from "@/components/pokedex-grid";
import { fetchPokemonList } from "@/lib/pokeapi";

export default async function Home() {
  const items = await fetchPokemonList(1025);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <section className="dex-shell scanlines mb-8 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-zinc-900 via-black to-zinc-950 p-6 sm:p-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-400">
          Pokédex nacional · Gen I–IX
        </p>
        <h1 className="mt-2 max-w-xl text-3xl font-black tracking-tight text-white sm:text-5xl">
          Todos los Pokémon. Todos los recursos.
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
          Artwork oficial, stats, debilidades, evoluciones, movimientos por
          nivel, hábitats, objetos y comparador. Datos en vivo de PokéAPI.
        </p>
        <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-medium text-white/70">
          {["1025 especies", "18 tipos", "Crios", "Shinies", "Equipo"].map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1"
            >
              {t}
            </span>
          ))}
        </div>
      </section>
      <PokedexGrid items={items} />
    </main>
  );
}
