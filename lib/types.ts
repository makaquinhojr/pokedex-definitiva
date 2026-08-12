export const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export const TYPE_LABELS: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  electric: "Eléctrico",
  grass: "Planta",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psíquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragón",
  dark: "Siniestro",
  steel: "Acero",
  fairy: "Hada",
};

export const GENERATIONS = [
  { id: 1, label: "Kanto", range: [1, 151] as const },
  { id: 2, label: "Johto", range: [152, 251] as const },
  { id: 3, label: "Hoenn", range: [252, 386] as const },
  { id: 4, label: "Sinnoh", range: [387, 493] as const },
  { id: 5, label: "Unova", range: [494, 649] as const },
  { id: 6, label: "Kalos", range: [650, 721] as const },
  { id: 7, label: "Alola", range: [722, 809] as const },
  { id: 8, label: "Galar", range: [810, 905] as const },
  { id: 9, label: "Paldea", range: [906, 1025] as const },
];

export const STAT_LABELS: Record<string, string> = {
  hp: "PS",
  attack: "Ataque",
  defense: "Defensa",
  "special-attack": "At. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidad",
};

export type PokemonListItem = {
  id: number;
  name: string;
  sprite: string;
  types: string[];
};

export type PokemonMove = {
  name: string;
  level: number;
};

export type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  baseExperience: number;
  types: string[];
  abilities: { name: string; hidden: boolean }[];
  stats: { name: string; value: number }[];
  moves: PokemonMove[];
  heldItems: string[];
  sprites: {
    artwork: string;
    front: string;
    shiny: string;
    officialShiny: string;
  };
  cries?: string;
  speciesUrl: string;
};

export type CatalogItem = {
  id: number;
  name: string;
  sprite: string;
};
