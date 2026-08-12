import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CryButton } from "@/components/cry-button";
import { FavoriteButton } from "@/components/favorite-button";
import { StatBars } from "@/components/stat-bars";
import { TypeBadge } from "@/components/type-badge";
import {
  artworkUrl,
  capitalize,
  fetchEncounters,
  fetchEvolutionChain,
  fetchPokemon,
  fetchPokemonList,
  fetchSpecies,
  flattenEvolution,
  flavorEs,
  genusEs,
} from "@/lib/pokeapi";
import { TYPE_COLORS } from "@/lib/types";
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

  const [species, encounters] = await Promise.all([
    fetchSpecies(String(pokemon.id)),
    fetchEncounters(pokemon.id),
  ]);
  const evo = await fetchEvolutionChain(species.evolution_chain.url);
  const chain = flattenEvolution(evo.chain);
  const flavor = flavorEs(species.flavor_text_entries);
  const genus = genusEs(species.genera);
  const weak = defensiveMultipliers(pokemon.types);
  const tint = TYPE_COLORS[pokemon.types[0]] ?? "#ff8a1f";
  const varieties = (species.varieties as { pokemon: { name: string; url: string } }[])
    .map((v) => v.pokemon.name)
    .filter((n) => n !== pokemon.name)
    .slice(0, 8);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
      <Link href="/" className="text-sm text-orange-300/90 hover:text-orange-200">
        ← Volver a la Pokédex
      </Link>

      <div
        className="dex-shell mt-4 overflow-hidden rounded-[28px] border border-white/10"
        style={{
          background: `linear-gradient(160deg, ${tint}33, #0a0a0a 46%)`,
        }}
      >
        <div className="grid gap-2 md:grid-cols-[300px_1fr]">
          <div className="p-6">
            <p className="font-mono text-sm text-white/55">{padId(pokemon.id)}</p>
            <div className="relative mx-auto h-60 w-60">
              <div
                className="absolute inset-8 rounded-full blur-3xl opacity-40"
                style={{ background: tint }}
              />
              <Image
                src={pokemon.sprites.artwork}
                alt={pokemon.name}
                fill
                className="object-contain"
                unoptimized
                priority
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {pokemon.types.map((t) => (
                <TypeBadge key={t} type={t} />
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <FavoriteButton id={pokemon.id} />
              <CryButton src={pokemon.cries} />
              <Link
                href={`/comparar?a=${pokemon.id}`}
                className="rounded-full border border-white/15 px-4 py-2 text-sm hover:bg-white/10"
              >
                Comparar
              </Link>
            </div>
          </div>

          <div className="p-6 md:pt-8">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              {capitalize(pokemon.name)}
            </h1>
            <p className="mt-1 text-sm text-white/55">{genus}</p>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">{flavor}</p>

            <dl className="mt-6 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
              {[
                ["Altura", `${pokemon.height / 10} m`],
                ["Peso", `${pokemon.weight / 10} kg`],
                ["Captura", species.capture_rate],
                ["EXP base", pokemon.baseExperience],
                ["Felicidad", species.base_happiness],
                ["Ratio sexo", species.gender_rate === -1 ? "—" : `${((8 - species.gender_rate) / 8) * 100}% ♂`],
                ["Pasos huevo", species.hatch_counter * 255],
                ["Legendario", species.is_legendary ? "Sí" : species.is_mythical ? "Mítico" : "No"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-black/30 p-3">
                  <dt className="text-[11px] uppercase tracking-wide text-white/40">{k}</dt>
                  <dd className="mt-0.5 font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-7 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
              Habilidades
            </h2>
            <ul className="mt-2 flex flex-wrap gap-2">
              {pokemon.abilities.map((a) => (
                <li
                  key={a.name}
                  className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-sm"
                >
                  {capitalize(a.name)}
                  {a.hidden ? (
                    <span className="ml-1 text-[10px] uppercase text-orange-300">oculta</span>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
        <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
          Estadísticas base
        </h2>
        <StatBars stats={pokemon.stats} />
      </section>

      <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
        <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
          Defensa por tipo
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {(
            [
              [4, "x4 muy débil"],
              [2, "x2 débil"],
              [0.5, "x½ resistente"],
              [0.25, "x¼ muy resistente"],
              [0, "inmune"],
            ] as const
          ).map(([mult, label]) =>
            weak[mult]?.length ? (
              <div key={mult}>
                <p className="mb-2 text-xs text-white/40">{label}</p>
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

      <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
        <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
          Evolución
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          {chain.map((n, i) => (
            <div key={n.id} className="flex items-center gap-3">
              {i > 0 && (
                <span className="text-xs text-white/35">
                  {n.minLevel ? `Nv. ${n.minLevel}` : "→"}
                </span>
              )}
              <Link
                href={`/pokemon/${n.id}`}
                className="flex flex-col items-center rounded-2xl bg-black/30 px-3 py-2 hover:bg-black/50"
              >
                <Image src={artworkUrl(n.id)} alt={n.name} width={80} height={80} unoptimized />
                <span className="text-xs font-medium">{capitalize(n.name)}</span>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {pokemon.moves.length > 0 && (
        <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
            Movimientos por nivel
          </h2>
          <div className="grid max-h-72 grid-cols-2 gap-2 overflow-auto sm:grid-cols-3">
            {pokemon.moves.map((m) => (
              <div
                key={m.name}
                className="flex items-center justify-between rounded-xl bg-black/25 px-3 py-2 text-xs"
              >
                <span>{capitalize(m.name)}</span>
                <span className="font-mono text-orange-300">Nv {m.level}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {encounters.length > 0 && (
        <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-4 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
            Zonas de encuentro
          </h2>
          <div className="flex flex-wrap gap-2">
            {encounters.map((e) => (
              <span
                key={e}
                className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-white/70"
              >
                {e.replaceAll("-", " ")}
              </span>
            ))}
          </div>
        </section>
      )}

      {pokemon.heldItems.length > 0 && (
        <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
            Objetos que sostiene
          </h2>
          <div className="flex flex-wrap gap-2">
            {pokemon.heldItems.map((i) => (
              <span key={i} className="rounded-full bg-white/8 px-3 py-1 text-sm capitalize">
                {capitalize(i)}
              </span>
            ))}
          </div>
        </section>
      )}

      {varieties.length > 0 && (
        <section className="mt-6 rounded-[28px] border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">
            Formas
          </h2>
          <div className="flex flex-wrap gap-2">
            {varieties.map((v) => (
              <Link
                key={v}
                href={`/pokemon/${v}`}
                className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize hover:bg-white/10"
              >
                {capitalize(v)}
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Artwork", pokemon.sprites.artwork],
          ["Shiny", pokemon.sprites.officialShiny],
          ["Sprite", pokemon.sprites.front],
          ["Sprite shiny", pokemon.sprites.shiny],
        ].map(([label, src]) =>
          src ? (
            <figure
              key={label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-center"
            >
              <div className="relative mx-auto h-24 w-24">
                <Image src={src} alt={label} fill className="object-contain" unoptimized />
              </div>
              <figcaption className="mt-1 text-[11px] text-white/40">{label}</figcaption>
            </figure>
          ) : null,
        )}
      </section>

      <div className="mt-8 flex justify-between text-sm">
        {pokemon.id > 1 ? (
          <Link href={`/pokemon/${pokemon.id - 1}`} className="text-orange-300">
            ← #{pokemon.id - 1}
          </Link>
        ) : (
          <span />
        )}
        {pokemon.id < 1025 ? (
          <Link href={`/pokemon/${pokemon.id + 1}`} className="text-orange-300">
            #{pokemon.id + 1} →
          </Link>
        ) : null}
      </div>
    </main>
  );
}
