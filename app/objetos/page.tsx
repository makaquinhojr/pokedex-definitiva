import Image from "next/image";
import { capitalize, fetchItems } from "@/lib/pokeapi";

export default async function ObjetosPage() {
  const items = await fetchItems(160);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
      <h1 className="text-3xl font-black text-white">Objetos</h1>
      <p className="mt-2 text-sm text-white/55">
        Catálogo de items de PokéAPI (sprites oficiales).
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((i) => (
          <article
            key={i.id}
            className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-3 py-2"
          >
            <Image src={i.sprite} alt="" width={32} height={32} unoptimized />
            <div>
              <p className="text-sm font-medium">{capitalize(i.name)}</p>
              <p className="font-mono text-[10px] text-white/35">#{i.id}</p>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
