// ---------------------------------------------------------------------------
// Site content. Everything brand-specific lives here so it can be swapped in
// one place. To use real thumbnails, put licensed images in /public/games and
// set `image: "/games/<file>.webp"` on a game – the card will render the image
// instead of the generated art.
// ---------------------------------------------------------------------------

export const BRAND = {
  name: "Nimbus",
  domain: "nimbus.example",
  supportEmail: "support@nimbus.example",
  marketingEmail: "marketing@nimbus.example",
  description:
    "Nimbus, recognized among the best crypto casino options, is a brand name of Your Company Ltd. Company Address: Your registered address, City, Region, Country",
};

export type Game = {
  title: string;
  /** Optional second, smaller title line */
  sub?: string;
  provider: string;
  /** Two gradient stops for the generated art */
  colors: [string, string];
  /** Emoji / glyph used as the hero art */
  art?: string;
  exclusive?: boolean;
  unavailable?: boolean;
  image?: string;
  /** Background photo under the generated title (used for operator-branded tables) */
  photo?: string;
};

export type Original = {
  title: string;
  colors: [string, string];
  /** Generated SVG art, used only when there is no `image` */
  icon?: OriginalIcon;
  image?: string;
  /** Background photo under the generated title (used for operator-branded tables) */
  photo?: string;
};

export type OriginalIcon =
  | "cluster"
  | "cards"
  | "coin"
  | "roulette"
  | "war"
  | "blackjack"
  | "keno"
  | "plinko"
  | "dice"
  | "mines"
  | "limbo";

const originalImg = (slug: string) => `https://static.raincdn.com/cdn/max-w-3840/originals/${slug}-christmas.webp`;

export const originals: Original[] = [
  { title: "Cluster", colors: ["#f8466b", "#d7142f"], icon: "cluster", image: originalImg("cluster") },
  { title: "Baccarat", colors: ["#f2373a", "#c3121c"], icon: "cards", image: originalImg("baccarat") },
  { title: "Coinflip", colors: ["#ffcf3a", "#f0a414"], icon: "coin", image: originalImg("coinflip") },
  { title: "Roulette", colors: ["#f2373a", "#c3121c"], icon: "roulette", image: originalImg("roulette") },
  { title: "War", colors: ["#3aa4ff", "#1257e0"], icon: "war", image: originalImg("war") },
  { title: "Blackjack", colors: ["#b44dff", "#6c1fd6"], icon: "blackjack", image: originalImg("blackjack") },
  { title: "Keno", colors: ["#a55bff", "#6a2fe6"], icon: "keno", image: originalImg("keno") },
  { title: "Plinko", colors: ["#58b6ff", "#2a74e8"], icon: "plinko", image: originalImg("plinko") },
  { title: "Dice", colors: ["#ff7a2f", "#f04714"], icon: "dice", image: originalImg("dice") },
  { title: "Mines", colors: ["#d0267a", "#e42e3c"], icon: "mines", image: originalImg("mines") },
  { title: "Moles", colors: ["#58b6ff", "#2a74e8"], image: originalImg("moles") },
  { title: "Chicken Cross", colors: ["#ffcf3a", "#f0a414"], image: originalImg("chicken-cross") },
  { title: "HiLo", colors: ["#b44dff", "#6c1fd6"], image: originalImg("hilo") },
  { title: "Limbo", colors: ["#f6c072", "#eea84f"], icon: "limbo", image: originalImg("limbo") },
  { title: "Tower", colors: ["#f2373a", "#c3121c"], image: originalImg("tower") },
  { title: "Rock Paper Scissors", colors: ["#3aa4ff", "#1257e0"], image: originalImg("rock-paper-scissors") },
];

/**
 * Thumbnail helper. Images in /public/games are TEMPORARY placeholders cropped from
 * the reference screenshot – replace them with artwork you are licensed to use.
 * `image` also accepts a full URL.
 */
const img = (title: string, provider: string, file: string, extra: Partial<Game> = {}): Game => ({
  title,
  provider,
  colors: ["#283152", "#1b203c"],
  image: file.startsWith("http") ? file : `/games/${file}.webp`,
  ...extra,
});

const G = {
  thors: img("Thor's Adventure", "Pragmatic Play", "thors-adventure"),
  oni: img("Oni Drop", "One Tick Gaming", "oni-drop"),
  viking: img("Viking Dash", "One Tick Gaming", "viking-dash"),
  bigBassCluster: img("Big Bass Cluster Catch", "Pragmatic Play", "big-bass-cluster-catch"),
  giftGrabber: img("Le Gift Grabber", "Hacksaw", "le-gift-grabber"),
  sugar: img("Sugar Megarush", "Pragmatic Play", "sugar-megarush"),
  duck: img("Duck Hunters 2", "Nolimit", "duck-hunters-2"),
  wanted: img("Wanted Dead or a Wild", "Hacksaw", "wanted-dead-or-a-wild"),
  eclipse: img("Eclipse Princess", "Hacksaw", "eclipse-princess"),
  bandit: img("Le Bandit", "Hacksaw", "le-bandit"),
  ghosts: img("Great Great Ghosts", "Pragmatic Play", "great-great-ghosts"),
  olympus: img("Gates of Olympus Super Scatter", "Pragmatic Play", "gates-of-olympus-super-scatter"),
  bonanza: img("Sweet Bonanza 2500", "Pragmatic Play", "sweet-bonanza-2500"),
  xmasDrop: img("Xmas Drop", "Hacksaw", "xmas-drop"),
  frosty: img("Frosty Multi", "Due Slots", "frosty-multi"),
  fatStacks: img("Fat Stacks", "Junkie Studios", "fat-stacks"),
  beeserk: img("Beeserk", "Black Coffee Studios", "beserk"),
  archAngel: img("Arch Angel", "Donut Gaming", "arch-angel"),
  santaKramp: img("Santa vs Kramp", "Due Slots", "santa-vs-kramp"),
  midas: img("Midas Multiplier", "Valkyrie", "midas-multiplier"),
  ravens: img("Ravens Revenge", "Valkyrie", "ravens-revenge"),
  manApe: img("Man vs Ape", "Pragmatic Play", "man-vs-ape"),
  submission: img("Submission", "Donut Gaming", "submission"),
  capy: img("Capy's Xmas", "Delulu", "capys-xmas"),
  pigs: img("Pigs on the Run", "Popiplay", "pigs-on-the-run"),
  queen: img("Queen Has Risen", "Nownow", "queen-has-risen"),
  donny: img("Donny Dough OG", "Hacksaw", "donny-dough-og"),
  jokers: img("Jokers", "Retro Gaming", "jokers", { unavailable: true }), // overlay is baked into the image
  santaPaws: img("Santa Paws", "Valkyrie", "santa-paws"),
  lightningBj: img("Lightning Blackjack", "Evolution", "lightning-blackjack"),
  olympusRoulette: img("Gates of Olympus Roulette", "Pragmatic Play", "gates-of-olympus-roulette"),
  roulette: img("Roulette", "Evolution", "roulette"),
  megaRoulette: img("Mega Roulette", "Pragmatic Play", "mega-roulette"),
  lightningRoulette: img("Lightning Roulette", "Evolution", "lightning-roulette"),
  dragonTiger: img("Lightning Dragon Tiger", "Evolution", "lightning-dragon-tiger"),
  crazyTime: img("Crazy Time", "Evolution", "crazy-time"),
  coinFlip: img("Crazy Coin Flip", "Evolution", "crazy-coin-flip"),
  pachinko: img("Crazy Pachinko", "Evolution", "crazy-pachinko"),
  megaBaccarat: img("Mega Baccarat", "Pragmatic Play", "mega-baccarat"),
};

/* The first 8 of each row match the reference; the rest let the carousel scroll. */
export const recommendedSlots: Game[] = [
  G.thors, G.oni, G.viking, G.bigBassCluster, G.giftGrabber, G.sugar, G.duck, G.wanted,
  G.bonanza, G.olympus, G.midas, G.donny,
];
export const trendingSlots: Game[] = [
  G.eclipse, G.wanted, G.bandit, G.ghosts, G.olympus, G.bonanza, G.xmasDrop, G.frosty,
  G.thors, G.sugar, G.giftGrabber, G.ravens,
];
export const engineGames: Game[] = [
  G.oni, G.viking, G.fatStacks, G.beeserk, G.archAngel, G.santaKramp, G.midas, G.ravens,
  G.submission, G.santaPaws, G.frosty, G.capy,
];
export const newReleases: Game[] = [
  G.manApe, G.submission, G.capy, G.pigs, G.queen, G.donny, G.jokers, G.santaPaws,
  G.xmasDrop, G.eclipse, G.fatStacks, G.archAngel,
];

/* Operator-branded tables: studio photo + your own brand title (the reference's
   baked-in operator lettering is faded out of the temporary crops). */
const table = (sub: string, file: string, colors: [string, string]): Game => ({
  title: BRAND.name,
  sub,
  provider: "Pragmatic Play",
  colors,
  photo: `/games/live-${file}.webp`,
});

export const liveTables: Game[] = [
  table("Blackjack", "blackjack", ["#6b4a2a", "#2a1a10"]),
  table("Roulette", "roulette", ["#1a3a7a", "#0a1530"]),
  table("Baccarat", "baccarat", ["#1a6b5c", "#0a2a24"]),
  table("Speed Baccarat", "speed-baccarat", ["#1a6b5c", "#0a2a24"]),
  G.lightningBj,
  table("Auto Mega Roulette", "auto-mega-roulette", ["#1a6bd6", "#0a2a5c"]),
  G.olympusRoulette,
  G.roulette,
  G.megaRoulette,
  G.megaBaccarat,
  G.dragonTiger,
];
export const gameShows: Game[] = [
  { title: BRAND.name, sub: "Ice Fishing", provider: "Evolution", colors: ["#7fc8ff", "#2a6bd6"], art: "🎣", exclusive: true },
  G.megaRoulette, G.lightningRoulette, G.dragonTiger, G.crazyTime, G.coinFlip, G.pachinko, G.megaBaccarat,
  G.lightningBj, G.roulette, G.olympusRoulette,
];

export type Provider = {
  name: string;
  style: "script" | "badge" | "block" | "stencil" | "arrow" | "small" | "spaced" | "graffiti";
  /** Temporary logo tile cropped from the reference – replace with licensed assets */
  image?: string;
};

const prov = (name: string, file: string): Provider => ({ name, style: "small", image: `/providers/${file}.webp` });

export const providers: Provider[] = [
  { name: BRAND.name, style: "script" },
  prov("Pragmatic Play", "pragmatic-play"),
  prov("Nolimit City", "nolimit-city"),
  prov("Hacksaw Gaming", "hacksaw"),
  prov("Evolution", "evolution"),
  prov("Peter & Sons", "peter-and-sons"),
  prov("BGaming", "bgaming"),
  prov("Sneaky Slots", "sneaky-slots"),
  { name: "Live Studio", style: "stencil" },
  { name: "Wildcard", style: "graffiti" },
];

/** Games shown in the live wins strip – either an original or a slot card */
export type LiveWinGame = { kind: "original"; game: Original } | { kind: "slot"; game: Game };

const orig = (t: string) => originals.find((o) => o.title === t)!;

export const liveWinGames: LiveWinGame[] = [
  { kind: "original", game: orig("Plinko") }, // 0
  { kind: "original", game: orig("Keno") }, // 1
  { kind: "original", game: orig("Limbo") }, // 2
  { kind: "slot", game: img("Krakens Hunger", "BGaming", "lw-krakens-hunger") }, // 3
  { kind: "slot", game: img("Sweet Bonanza 2500", "Pragmatic Play", "lw-sweet-bonanza-2500") }, // 4
  { kind: "slot", game: img("TNT Tumble", "Relax", "lw-tnt-tumble") }, // 5
  { kind: "original", game: orig("Dice") }, // 6
  { kind: "original", game: orig("Mines") }, // 7
  { kind: "slot", game: img("Big Bass Halloween Splash 1000", "Pragmatic Play", "lw-big-bass-halloween-splash") }, // 8
  { kind: "slot", game: img("Big Bass Reel Repeat", "Pragmatic Play", "lw-big-bass-reel-repeat") }, // 9
  { kind: "slot", game: img("Big Bass Halloween", "Pragmatic Play", "lw-big-bass-halloween") }, // 10
];

/** "none" = user without a VIP rank (no badge) */
export type Rank = "gold" | "silver" | "ruby" | "bronze" | "diamond" | "none";

/* Matches the reference strip, left to right. */
export const liveWinsSeed: { game: number; user: string; hidden: boolean; amount: number; rank: Rank }[] = [
  { game: 0, user: "Wtimmy", hidden: false, amount: 52, rank: "gold" },
  { game: 1, user: "Majin_7", hidden: false, amount: 55, rank: "ruby" },
  { game: 2, user: "Millz", hidden: false, amount: 0.4, rank: "ruby" },
  { game: 3, user: "Bluefin", hidden: false, amount: 17.1, rank: "gold" },
  { game: 4, user: "kaco91", hidden: false, amount: 0.3, rank: "none" },
  { game: 5, user: "0xa8f3", hidden: false, amount: 137.4, rank: "ruby" },
  { game: 1, user: "Kolvax", hidden: false, amount: 0.2, rank: "silver" },
  { game: 6, user: "Boldie", hidden: false, amount: 0.15, rank: "gold" },
  { game: 7, user: "Orphic", hidden: false, amount: 24.25, rank: "gold" },
  { game: 1, user: "spc3r", hidden: false, amount: 4, rank: "ruby" },
  { game: 6, user: "Boldie", hidden: false, amount: 0.15, rank: "gold" },
  { game: 1, user: "schwaz", hidden: false, amount: 0.82, rank: "gold" },
  { game: 9, user: "BRJ1999", hidden: false, amount: 2.14, rank: "silver" },
  { game: 0, user: "", hidden: true, amount: 0.5, rank: "gold" },
];

export type Bet = {
  id: number;
  game: string;
  kind: "slot" | "original";
  user: string;
  rank: Rank;
  amount: number;
  multiplier: number;
};

export const betGames: { game: string; kind: "slot" | "original" }[] = [
  { game: "Eclipse Princess", kind: "slot" },
  { game: "Stack 'Em", kind: "slot" },
  { game: "Dice", kind: "original" },
  { game: "Plinko", kind: "original" },
  { game: "Wanted Dead or a Wild", kind: "slot" },
  { game: "Keno", kind: "original" },
  { game: "Midas Multiplier", kind: "slot" },
  { game: "Sweet Bonanza 2500", kind: "slot" },
  { game: "Mines", kind: "original" },
  { game: "Le Bandit", kind: "slot" },
];

export const betUsers = ["rikoo", "Bean", "Mazey", "Wtimmy", "Hidden", "Kingpin", "Rflex", "Boldie", "Orphic", "schwaz"];

/* Matches the reference table, top to bottom. */
export const betsSeed: Bet[] = [
  { id: 1, game: "Eclipse Princess", kind: "slot", user: "rikoo", rank: "bronze", amount: 20, multiplier: 0.3155 },
  { id: 2, game: "Stack 'Em", kind: "slot", user: "Bean", rank: "diamond", amount: 20, multiplier: 0 },
  { id: 3, game: "Dice", kind: "original", user: "Mazey", rank: "gold", amount: 0.34, multiplier: 0 },
  { id: 4, game: "Stack 'Em", kind: "slot", user: "Bean", rank: "diamond", amount: 20, multiplier: 0 },
  { id: 5, game: "Dice", kind: "original", user: "Mazey", rank: "gold", amount: 0.34, multiplier: 0 },
  { id: 6, game: "Plinko", kind: "original", user: "Wtimmy", rank: "gold", amount: 2, multiplier: 0.2 },
  { id: 7, game: "Wanted Dead or a Wild", kind: "slot", user: "Hidden", rank: "diamond", amount: 9, multiplier: 0 },
  { id: 8, game: "Keno", kind: "original", user: "Hidden", rank: "gold", amount: 1.23, multiplier: 0 },
  { id: 9, game: "Keno", kind: "original", user: "Kingpin", rank: "ruby", amount: 2, multiplier: 0 },
  { id: 10, game: "Midas Multiplier", kind: "slot", user: "Rflex", rank: "silver", amount: 1.07, multiplier: 0 },
];

export const footerColumns: { title: string; links: string[] }[] = [
  { title: BRAND.name.toUpperCase(), links: ["Rewards", "Promotions", "Provably Fair", "Official Sites", "Contact Us"] },
  { title: "RESOURCES", links: ["Responsible Gambling", "Accessibility", "Code of Ethics", "Complaints Policy"] },
  {
    title: "LEGAL",
    links: ["AML", "Sportsbook Rules", "Cookie Policy", "Editorial Policy", "Disclaimer", "Privacy Policy", "Terms of Service"],
  },
];
