import { CompareClient } from "@/components/compare-client";
import { fetchPokemonList } from "@/lib/pokeapi";

export default async function CompararPage({
  searchParams,
}: {
  searchParams: Promise<{ a?: string; b?: string }>;
}) {
  const { a, b } = await searchParams;
  const list = await fetchPokemonList(1025);
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-black text-white">Comparar</h1>
      <p className="mt-2 text-sm text-white/55">
        Elige dos Pokémon y compara stats base cara a cara.
      </p>
      <CompareClient list={list} initialA={a} initialB={b} />
    </main>
  );
}
