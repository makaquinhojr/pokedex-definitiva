import type { PokemonDetail, PokemonListItem } from "./types";

const BASE = "https://pokeapi.co/api/v2";

export function artworkUrl(id: number, shiny = false) {
  const folder = shiny
    ? "official-artwork/shiny"
    : "official-artwork";
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${folder}/${id}.png`;
}

export function spriteUrl(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function idFromUrl(url: string) {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

export async function fetchPokemonList(
  limit = 1025,
): Promise<PokemonListItem[]> {
  const res = await fetch(`${BASE}/pokemon?limit=${limit}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("No se pudo cargar la Pokédex");
  const data = await res.json();
  return data.results.map((p: { name: string; url: string }) => {
    const id = idFromUrl(p.url);
    return { id, name: p.name, sprite: artworkUrl(id) };
  });
}

export async function fetchPokemon(idOrName: string): Promise<PokemonDetail> {
  const res = await fetch(`${BASE}/pokemon/${idOrName}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("Pokémon no encontrado");
  const p = await res.json();
  return {
    id: p.id,
    name: p.name,
    height: p.height,
    weight: p.weight,
    types: p.types.map((t: { type: { name: string } }) => t.type.name),
    abilities: p.abilities.map(
      (a: { ability: { name: string }; is_hidden: boolean }) => ({
        name: a.ability.name,
        hidden: a.is_hidden,
      }),
    ),
    stats: p.stats.map((s: { stat: { name: string }; base_stat: number }) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    sprites: {
      artwork: artworkUrl(p.id),
      officialShiny: artworkUrl(p.id, true),
      front: p.sprites.front_default,
      shiny: p.sprites.front_shiny,
    },
    cries: p.cries?.latest ?? p.cries?.legacy,
    speciesUrl: p.species.url,
  };
}

export async function fetchSpecies(idOrName: string) {
  const res = await fetch(`${BASE}/pokemon-species/${idOrName}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("Especie no encontrada");
  return res.json();
}

export async function fetchEvolutionChain(url: string) {
  const res = await fetch(url, { next: { revalidate: 86400 } });
  if (!res.ok) throw new Error("Cadena de evolución no encontrada");
  return res.json();
}

export type EvoNode = { id: number; name: string; minLevel?: number };

export function flattenEvolution(chain: {
  species: { name: string; url: string };
  evolves_to: unknown[];
  evolution_details?: { min_level: number | null }[];
}): EvoNode[] {
  const nodes: EvoNode[] = [];
  const walk = (node: {
    species: { name: string; url: string };
    evolves_to: unknown[];
    evolution_details?: { min_level: number | null }[];
  }) => {
    nodes.push({
      id: idFromUrl(node.species.url),
      name: node.species.name,
      minLevel: node.evolution_details?.[0]?.min_level ?? undefined,
    });
    for (const next of node.evolves_to as typeof node[]) walk(next);
  };
  walk(chain);
  return nodes;
}

export function flavorEs(entries: { flavor_text: string; language: { name: string } }[]) {
  const es = entries.find((e) => e.language.name === "es");
  const en = entries.find((e) => e.language.name === "en");
  return (es ?? en)?.flavor_text.replace(/\f|\n/g, " ") ?? "";
}

export function genusEs(genera: { genus: string; language: { name: string } }[]) {
  return (
    genera.find((g) => g.language.name === "es")?.genus ??
    genera.find((g) => g.language.name === "en")?.genus ??
    ""
  );
}

export function capitalize(name: string) {
  return name
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}
