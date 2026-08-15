// src/lib/beer-data.ts
// Types + mock catalog for the Beer Category Vault.
//
// Design note: each card's visual weight mirrors the beer style it
// represents — pale lagers and pilsners sit in light, airy cards;
// stouts, saisons and barleywines sit in dark, dense ones. Two styles
// (Pilsner, Sour) break out of the card frame entirely into full
// circular tiles, mirroring the reference grid's mixed shapes.

export type ArtVariant =
  | "stackedGrain" // Ale — stacked malt sacks, quiet geometry
  | "citrusPetals" // IPA — overlapping hop/citrus rind curves
  | "facetedGlass" // Lager — faceted ice-glass triangles
  | "radiantRings" // Pilsner — concentric precision rings
  | "emberTunnel" // Stout — dark roast glow, tunnel of rings
  | "gearworks" // Porter — dockside ironworks gears
  | "organicSwirl" // Wheat Beer — flowing field swirls
  | "softClouds" // Sour — hazy overlapping fruit clouds
  | "rubberBlobs" // Amber Ale — warm rounded blob cluster
  | "starburst" // Saison — sparkling farmhouse fizz burst
  | "barrelStripes" // Barleywine — cascading cask-aged diagonals
  | "inkBrush"; // Craft Special — single-batch ink-brush mark

export interface BeerCardData {
  id: string;
  number: string; // "01" ... "12"
  category: string; // Ale, IPA, Lager, etc. — also the bottom-bar label
  title: string;
  brewery: string;
  capImageUrl: string; // real asset path, once emblem art exists
  shape: "square" | "circle"; // circle = full-bleed round tile
  artVariant: ArtVariant;
  cardBgClass: string; // Tailwind bg class for the card chrome
  borderColor: string; // Tailwind border class
  accentColor: string; // Tailwind bg+text class for buttons/badges
  accentHex: string; // same accent as a hex, for SVG + CSS vars
  illoBg: string; // illustration backdrop hex
  illoFg1: string; // illustration primary shape hex
  illoFg2: string; // illustration secondary shape hex
  isDark: boolean; // true when the card needs light text on a dark field
  description: string; // "Tasting Notes" cue
  ibu: number; // "Bitterness (IBU)" cue
  abv: number; // "ABV %" cue
  uncaps: number; // "Success / Uncap" cue — NFC taps logged under the cap
}

export type ComparisonCue =
  | "Tasting Notes"
  | "Bitterness (IBU)"
  | "ABV %"
  | "Success / Uncap";

export const COMPARISON_CUES: ComparisonCue[] = [
  "Tasting Notes",
  "Bitterness (IBU)",
  "ABV %",
  "Success / Uncap",
];

export const beerCards: BeerCardData[] = [
  {
    id: "ale",
    number: "01",
    category: "Ale",
    title: "Amber Trail Ale",
    brewery: "Millhouse Brewing Co.",
    capImageUrl: "/beer-caps/ale.svg",
    shape: "square",
    artVariant: "stackedGrain",
    cardBgClass: "bg-[#F3EEE1]",
    borderColor: "border-[#8B5E34]",
    accentColor: "bg-[#C23B2E] text-[#F7F4EE]",
    accentHex: "#C23B2E",
    illoBg: "#EDE6D3",
    illoFg1: "#F7F4EA",
    illoFg2: "#C23B2E",
    isDark: false,
    description: "Toffee, orange peel, a dry biscuit finish.",
    ibu: 28,
    abv: 5.2,
    uncaps: 1204,
  },
  {
    id: "ipa",
    number: "02",
    category: "IPA",
    title: "Loudmouth IPA",
    brewery: "Foghorn Union",
    capImageUrl: "/beer-caps/ipa.svg",
    shape: "square",
    artVariant: "citrusPetals",
    cardBgClass: "bg-[#F8E2E6]",
    borderColor: "border-[#8A2E44]",
    accentColor: "bg-[#C23B5B] text-[#FBE4E8]",
    accentHex: "#C23B5B",
    illoBg: "#F4CBD3",
    illoFg1: "#E8A5B4",
    illoFg2: "#7A2138",
    isDark: false,
    description: "Grapefruit rind, pine resin, bracing bitterness.",
    ibu: 68,
    abv: 6.8,
    uncaps: 3021,
  },
  {
    id: "lager",
    number: "03",
    category: "Lager",
    title: "Clearwater Lager",
    brewery: "Northbank Brewers",
    capImageUrl: "/beer-caps/lager.svg",
    shape: "square",
    artVariant: "facetedGlass",
    cardBgClass: "bg-[#DCEEFA]",
    borderColor: "border-[#1F4E6B]",
    accentColor: "bg-[#2C7DA0] text-[#E3F2FB]",
    accentHex: "#2C7DA0",
    illoBg: "#CFE9F8",
    illoFg1: "#8FCBE8",
    illoFg2: "#1F4E6B",
    isDark: false,
    description: "Crisp cracker malt, clean and light on the tongue.",
    ibu: 18,
    abv: 4.6,
    uncaps: 4870,
  },
  {
    id: "pilsner",
    number: "04",
    category: "Pilsner",
    title: "Old Spire Pilsner",
    brewery: "Chalkline Brewhouse",
    capImageUrl: "/beer-caps/pilsner.svg",
    shape: "circle",
    artVariant: "radiantRings",
    cardBgClass: "bg-[#FBF7D8]",
    borderColor: "border-[#6B6420]",
    accentColor: "bg-[#A69B2E] text-[#FBF7D8]",
    accentHex: "#A69B2E",
    illoBg: "#F4EEC2",
    illoFg1: "#D8CE84",
    illoFg2: "#6B6420",
    isDark: false,
    description: "Floral noble hops over a pale, delicate malt.",
    ibu: 32,
    abv: 4.9,
    uncaps: 2210,
  },
  {
    id: "stout",
    number: "05",
    category: "Stout",
    title: "Coalworker Stout",
    brewery: "Ember & Ash",
    capImageUrl: "/beer-caps/stout.svg",
    shape: "square",
    artVariant: "emberTunnel",
    cardBgClass: "bg-[#241A2E]",
    borderColor: "border-[#7A5CB8]",
    accentColor: "bg-[#E8963C] text-[#241A2E]",
    accentHex: "#E8963C",
    illoBg: "#180F20",
    illoFg1: "#3A2A4A",
    illoFg2: "#E8963C",
    isDark: true,
    description: "Espresso, dark chocolate, a roasted char finish.",
    ibu: 45,
    abv: 7.4,
    uncaps: 1587,
  },
  {
    id: "porter",
    number: "06",
    category: "Porter",
    title: "Ironclad Porter",
    brewery: "Dockside Malt Works",
    capImageUrl: "/beer-caps/porter.svg",
    shape: "square",
    artVariant: "gearworks",
    cardBgClass: "bg-[#E4E4E1]",
    borderColor: "border-[#3D3D3B]",
    accentColor: "bg-[#5B5B58] text-[#F2F2EF]",
    accentHex: "#5B5B58",
    illoBg: "#D6D6D2",
    illoFg1: "#AFAFA9",
    illoFg2: "#33332F",
    isDark: false,
    description: "Caramel and dried fig over a smooth, low-fizz body.",
    ibu: 30,
    abv: 5.8,
    uncaps: 998,
  },
  {
    id: "wheat",
    number: "07",
    category: "Wheat Beer",
    title: "Harvest Field Weiss",
    brewery: "Grainfolk Brewery",
    capImageUrl: "/beer-caps/wheat.svg",
    shape: "square",
    artVariant: "organicSwirl",
    cardBgClass: "bg-[#E8ECD9]",
    borderColor: "border-[#516B34]",
    accentColor: "bg-[#7A9B4E] text-[#EDF0DE]",
    accentHex: "#7A9B4E",
    illoBg: "#DCE4C6",
    illoFg1: "#A9C07F",
    illoFg2: "#3F5A29",
    isDark: false,
    description: "Banana and clove, hazy and soft on the palate.",
    ibu: 14,
    abv: 5.0,
    uncaps: 1765,
  },
  {
    id: "sour",
    number: "08",
    category: "Sour",
    title: "Wildferment Sour",
    brewery: "Backyard Barrelhouse",
    capImageUrl: "/beer-caps/sour.svg",
    shape: "circle",
    artVariant: "softClouds",
    cardBgClass: "bg-[#EDE3FA]",
    borderColor: "border-[#5B3A87]",
    accentColor: "bg-[#8E5CC7] text-[#F1E9FB]",
    accentHex: "#8E5CC7",
    illoBg: "#E4D6F7",
    illoFg1: "#C9AAEE",
    illoFg2: "#5B3A87",
    isDark: false,
    description: "Tart cherry and lactic funk, a bone-dry finish.",
    ibu: 8,
    abv: 4.2,
    uncaps: 742,
  },
  {
    id: "amber",
    number: "09",
    category: "Amber Ale",
    title: "Redrock Amber",
    brewery: "Highgrade Alehouse",
    capImageUrl: "/beer-caps/amber.svg",
    shape: "square",
    artVariant: "rubberBlobs",
    cardBgClass: "bg-[#F9E4D2]",
    borderColor: "border-[#9C4A1E]",
    accentColor: "bg-[#D2712F] text-[#FBEADF]",
    accentHex: "#D2712F",
    illoBg: "#F1CBA5",
    illoFg1: "#E8963C",
    illoFg2: "#8A3E17",
    isDark: false,
    description: "Caramel malt balanced by a gentle citrus hop.",
    ibu: 34,
    abv: 5.6,
    uncaps: 1310,
  },
  {
    id: "saison",
    number: "10",
    category: "Saison",
    title: "Farmhand Saison",
    brewery: "Pale Fields Cooperative",
    capImageUrl: "/beer-caps/saison.svg",
    shape: "square",
    artVariant: "starburst",
    cardBgClass: "bg-[#16232B]",
    borderColor: "border-[#3FA8A0]",
    accentColor: "bg-[#3FA8A0] text-[#16232B]",
    accentHex: "#3FA8A0",
    illoBg: "#0F1B21",
    illoFg1: "#1F3B41",
    illoFg2: "#3FA8A0",
    isDark: true,
    description: "Peppery yeast spice with a dry, sparkling finish.",
    ibu: 26,
    abv: 6.2,
    uncaps: 588,
  },
  {
    id: "barleywine",
    number: "11",
    category: "Barleywine",
    title: "Old Ledger Barleywine",
    brewery: "Vault & Cask",
    capImageUrl: "/beer-caps/barleywine.svg",
    shape: "square",
    artVariant: "barrelStripes",
    cardBgClass: "bg-[#331019]",
    borderColor: "border-[#B0384F]",
    accentColor: "bg-[#E85C77] text-[#331019]",
    accentHex: "#E85C77",
    illoBg: "#230A11",
    illoFg1: "#5C1826",
    illoFg2: "#E85C77",
    isDark: true,
    description: "Dried fruit, toffee, and a warming brandy-like heat.",
    ibu: 62,
    abv: 10.5,
    uncaps: 233,
  },
  {
    id: "special",
    number: "12",
    category: "Craft Special",
    title: "Cellar Reserve No. 12",
    brewery: "The Quiet Room",
    capImageUrl: "/beer-caps/special.svg",
    shape: "square",
    artVariant: "inkBrush",
    cardBgClass: "bg-[#EDEAE1]",
    borderColor: "border-[#9C8B3A]",
    accentColor: "bg-[#191919] text-[#E4BE4F]",
    accentHex: "#191919",
    illoBg: "#E4E0D2",
    illoFg1: "#C9A227",
    illoFg2: "#1C1C1C",
    isDark: false,
    description: "A rotating small-batch blend — ask the cellar what's pouring.",
    ibu: 40,
    abv: 8.1,
    uncaps: 129,
  },
];