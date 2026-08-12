import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CryButton } from "@/components/cry-button";
import { FavoriteButton } from "@/components/favorite-button";
import { StatBars } from "@/components/stat-bars";
import { TypeBadge } from "@/components/type-badge";
import {
  capitalize,
  fetchEvolutionChain,
  fetchPokemon,
  fetchPokemonList,
  fetchSpecies,
  flattenEvolution,
  flavorEs,
  genusEs,
  artworkUrl,
} from "@/lib/pokeapi";
import { defensiveMultipliers } from "@/lib/type-chart";
import { padId } from "@/lib/utils";

export async function generateStaticParams() {
  const list = await fetchPokemonList(151);
  return list.map((p) => ({ id: String(p.id) }));
}

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let pokemon;
  try {
    pokemon = await fetchPokemon(id);
  } catch {
    notFound();
  }

  const species = await fetchSpecies(String(pokemon.id));
  const evo = await fetchEvolutionChain(species.evolution_chain.url);
  const chain = flattenEvolution(evo.chain);
  const flavor = flavorEs(species.flavor_text_entries);
  const genus = genusEs(species.genera);
  const weak = defensiveMultipliers(pokemon.types);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <Link href="/" className="text-sm text-amber-200/80 hover:text-amber-200">
        ← Volver a la Pokédex
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="font-mono text-amber-200/70">{padId(pokemon.id)}</p>
          <div className="relative mx-auto h-56 w-56">
            <Image
              src={pokemon.sprites.artwork}
              alt={pokemon.name}
              fill
              className="object-contain"
              unoptimized
              priority
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {pokemon.types.map((t) => (
              <TypeBadge key={t} type={t} />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <FavoriteButton id={pokemon.id} />
            <CryButton src={pokemon.cries} />
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-black capitalize text-white">
            {capitalize(pokemon.name)}
          </h1>
          <p className="mt-1 text-sm text-white/55">{genus}</p>
          <p className="mt-4 text-sm leading-7 text-white/75">{flavor}</p>

          <dl className="mt-6 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-white/45">Altura</dt>
              <dd className="font-semibold">{pokemon.height / 10} m</dd>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-white/45">Peso</dt>
              <dd className="font-semibold">{pokemon.weight / 10} kg</dd>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-white/45">Captura</dt>
              <dd className="font-semibold">{species.capture_rate}</dd>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <dt className="text-white/45">Felicidad</dt>
              <dd className="font-semibold">{species.base_happiness}</dd>
            </div>
          </dl>

          <h2 className="mt-8 text-sm font-bold uppercase tracking-widest text-white/50">
            Habilidades
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {pokemon.abilities.map((a) => (
              <li
                key={a.name}
                className="rounded-lg border border-white/10 px-3 py-1 text-sm capitalize"
              >
                {capitalize(a.name)}
                {a.hidden ? (
                  <span className="ml-1 text-[10px] uppercase text-amber-300">
                    oculta
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/50">
          Estadísticas base
        </h2>
        <StatBars stats={pokemon.stats} />
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/50">
          Defensa por tipo
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              [4, "x4 — muy débil"],
              [2, "x2 — débil"],
              [0.5, "x½ — resistente"],
              [0.25, "x¼ — muy resistente"],
              [0, "inmune"],
            ] as const
          ).map(([mult, label]) =>
            weak[mult]?.length ? (
              <div key={mult}>
                <p className="mb-2 text-xs text-white/45">{label}</p>
                <div className="flex flex-wrap gap-1.5">
                  {weak[mult].map((t) => (
                    <TypeBadge key={t} type={t} />
                  ))}
                </div>
              </div>
            ) : null,
          )}
        </div>
      </section>

      <section className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-white/50">
          Evolución
        </h2>
        <div className="flex flex-wrap items-center gap-4">
          {chain.map((n, i) => (
            <div key={n.id} className="flex items-center gap-4">
              {i > 0 && (
                <span className="text-xs text-white/40">
                  {n.minLevel ? `Nv. ${n.minLevel}` : "→"}
                </span>
              )}
              <Link
                href={`/pokemon/${n.id}`}
                className="flex flex-col items-center rounded-2xl bg-black/20 px-3 py-2 hover:bg-black/40"
              >
                <Image
                  src={artworkUrl(n.id)}
                  alt={n.name}
                  width={72}
                  height={72}
                  unoptimized
                />
                <span className="text-xs capitalize">{capitalize(n.name)}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["Artwork", pokemon.sprites.artwork],
          ["Shiny", pokemon.sprites.officialShiny],
          ["Sprite", pokemon.sprites.front],
          ["Sprite shiny", pokemon.sprites.shiny],
        ].map(([label, src]) =>
          src ? (
            <figure
              key={label}
              className="rounded-2xl border border-white/10 bg-white/5 p-3 text-center"
            >
              <div className="relative mx-auto h-24 w-24">
                <Image src={src} alt={label} fill className="object-contain" unoptimized />
              </div>
              <figcaption className="mt-1 text-[11px] text-white/45">{label}</figcaption>
            </figure>
          ) : null,
        )}
      </section>

      <div className="mt-8 flex justify-between text-sm">
        {pokemon.id > 1 ? (
          <Link href={`/pokemon/${pokemon.id - 1}`} className="text-amber-200">
            ← #{pokemon.id - 1}
          </Link>
        ) : (
          <span />
        )}
        {pokemon.id < 1025 ? (
          <Link href={`/pokemon/${pokemon.id + 1}`} className="text-amber-200">
            #{pokemon.id + 1} →
          </Link>
        ) : null}
      </div>
    </main>
  );
}
