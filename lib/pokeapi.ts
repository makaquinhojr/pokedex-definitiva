import { TYPE_LABELS, type CatalogItem, type PokemonDetail, type PokemonListItem } from "./types";

const BASE = "https://pokeapi.co/api/v2";

export function artworkUrl(id: number, shiny = false) {
  const folder = shiny ? "official-artwork/shiny" : "official-artwork";
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/${folder}/${id}.png`;
}

export function spriteUrl(id: number) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function itemSprite(name: string) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/${name}.png`;
}

export function idFromUrl(url: string) {
  const parts = url.split("/").filter(Boolean);
  return Number(parts[parts.length - 1]);
}

export async function fetchTypeMap(): Promise<Record<number, string[]>> {
  const map: Record<number, string[]> = {};
  await Promise.all(
    Object.keys(TYPE_LABELS).map(async (t) => {
      const res = await fetch(`${BASE}/type/${t}`, { next: { revalidate: 86400 } });
      if (!res.ok) return;
      const data = await res.json();
      for (const entry of data.pokemon as { pokemon: { url: string } }[]) {
        const id = idFromUrl(entry.pokemon.url);
        if (id < 1 || id > 1025) continue;
        (map[id] ??= []).push(t);
      }
    }),
  );
  return map;
}

export async function fetchPokemonList(limit = 1025): Promise<PokemonListItem[]> {
  const [res, typeMap] = await Promise.all([
    fetch(`${BASE}/pokemon?limit=${limit}`, { next: { revalidate: 86400 } }),
    fetchTypeMap(),
  ]);
  if (!res.ok) throw new Error("No se pudo cargar la Pokédex");
  const data = await res.json();
  return data.results.map((p: { name: string; url: string }) => {
    const id = idFromUrl(p.url);
    return { id, name: p.name, sprite: artworkUrl(id), types: typeMap[id] ?? [] };
  });
}

export async function fetchPokemon(idOrName: string): Promise<PokemonDetail> {
  const res = await fetch(`${BASE}/pokemon/${idOrName}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("Pokémon no encontrado");
  const p = await res.json();

  const moves = (p.moves as {
    move: { name: string };
    version_group_details: {
      level_learned_at: number;
      move_learn_method: { name: string };
    }[];
  }[])
    .map((m) => {
      const lv = m.version_group_details.find(
        (d) => d.move_learn_method.name === "level-up" && d.level_learned_at > 0,
      );
      return lv ? { name: m.move.name, level: lv.level_learned_at } : null;
    })
    .filter((x): x is { name: string; level: number } => Boolean(x))
    .sort((a, b) => a.level - b.level || a.name.localeCompare(b.name));

  const seen = new Set<string>();
  const uniqueMoves = moves.filter((m) => {
    if (seen.has(m.name)) return false;
    seen.add(m.name);
    return true;
  });

  return {
    id: p.id,
    name: p.name,
    height: p.height,
    weight: p.weight,
    baseExperience: p.base_experience ?? 0,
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
    moves: uniqueMoves,
    heldItems: (p.held_items as { item: { name: string } }[]).map((i) => i.item.name),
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

export async function fetchEncounters(id: number): Promise<string[]> {
  const res = await fetch(`${BASE}/pokemon/${id}/encounters`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data as { location_area: { name: string } }[])
    .map((e) => e.location_area.name)
    .slice(0, 18);
}

export async function fetchItems(limit = 120): Promise<CatalogItem[]> {
  const res = await fetch(`${BASE}/item?limit=${limit}`, {
    next: { revalidate: 86400 },
  });
  if (!res.ok) throw new Error("No se pudieron cargar objetos");
  const data = await res.json();
  return data.results.map((i: { name: string; url: string }) => {
    const id = idFromUrl(i.url);
    return { id, name: i.name, sprite: itemSprite(i.name) };
  });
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

export function flavorEs(
  entries: { flavor_text: string; language: { name: string } }[],
) {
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
