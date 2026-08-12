import { PokedexGrid } from "@/components/pokedex-grid";
import { fetchPokemonList } from "@/lib/pokeapi";

export default async function Home() {
  const items = await fetchPokemonList(1025);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
          Pokédex nacional
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/65">
          Explora 1025 Pokémon (Gen I–IX). Artwork oficial, búsqueda, filtro por
          región, ficha con stats, debilidades, cadena evolutiva y crios.
          Recursos de{" "}
          <a
            className="text-amber-300 underline-offset-2 hover:underline"
            href="https://pokeapi.co"
            target="_blank"
            rel="noreferrer"
          >
            PokéAPI
          </a>{" "}
          y sprites oficiales.
        </p>
      </div>
      <PokedexGrid items={items} />
    </main>
  );
}
