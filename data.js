// Pekasú Character Data
const CHARACTERS = [
  // Legendary (1-10)
  { number: 1, name: "Duke", movement: "Baroque", artist: "Leonardo da Vinci", rarity: "legendary", symbol: "✦" },
  { number: 2, name: "Stormy", movement: "Expressionist", artist: "Vincent van Gogh", rarity: "legendary", symbol: "✦" },
  { number: 3, name: "Prism", movement: "Cubist", artist: "Pablo Picasso", rarity: "legendary", symbol: "✦" },
  { number: 4, name: "Ziggy", movement: "Surrealist", artist: "Frida Kahlo", rarity: "legendary", symbol: "✦" },
  { number: 5, name: "Dash", movement: "Street", artist: "Jean-Michel Basquiat", rarity: "legendary", symbol: "✦" },
  { number: 6, name: "Poppy", movement: "Pop Art", artist: "Andy Warhol", rarity: "legendary", symbol: "✦" },
  { number: 7, name: "Dizzy", movement: "Surrealist", artist: "Salvador Dalí", rarity: "legendary", symbol: "✦" },
  { number: 8, name: "Misty", movement: "Impressionist", artist: "Claude Monet", rarity: "legendary", symbol: "✦" },
  { number: 9, name: "Moody", movement: "Expressionist", artist: "Jackson Pollock", rarity: "legendary", symbol: "✦" },
  { number: 10, name: "Velvet", movement: "Baroque", artist: "Raphael", rarity: "legendary", symbol: "✦" },

  // Rare (11-25)
  { number: 11, name: "Ivy", movement: "Art Nouveau", artist: "Gustav Klimt", rarity: "rare", symbol: "★" },
  { number: 12, name: "Shadow", movement: "Expressionist", artist: "Edvard Munch", rarity: "rare", symbol: "★" },
  { number: 13, name: "Flash", movement: "Pop Art", artist: "Roy Lichtenstein", rarity: "rare", symbol: "★" },
  { number: 14, name: "Lily", movement: "Impressionist", artist: "Henri Matisse", rarity: "rare", symbol: "★" },
  { number: 15, name: "Dewey", movement: "Impressionist", artist: "Pierre-Auguste Renoir", rarity: "rare", symbol: "★" },
  { number: 16, name: "Sparky", movement: "Expressionist", artist: "Wassily Kandinsky", rarity: "rare", symbol: "★" },
  { number: 17, name: "Temper", movement: "Expressionist", artist: "Egon Schiele", rarity: "rare", symbol: "★" },
  { number: 18, name: "Fern", movement: "Art Nouveau", artist: "Alphonse Mucha", rarity: "rare", symbol: "★" },
  { number: 19, name: "Loopy", movement: "Surrealist", artist: "René Magritte", rarity: "rare", symbol: "★" },
  { number: 20, name: "Blaze", movement: "Expressionist", artist: "Ernst Ludwig Kirchner", rarity: "rare", symbol: "★" },
  { number: 21, name: "Goldie", movement: "Art Nouveau", artist: "Gustav Klimt", rarity: "rare", symbol: "★" },
  { number: 22, name: "Plush", movement: "Baroque", artist: "Johannes Vermeer", rarity: "rare", symbol: "★" },
  { number: 23, name: "Sunny", movement: "Impressionist", artist: "Camille Pissarro", rarity: "rare", symbol: "★" },
  { number: 24, name: "Topsy", movement: "Surrealist", artist: "Max Ernst", rarity: "rare", symbol: "★" },
  { number: 25, name: "Puddles", movement: "Impressionist", artist: "Mary Cassatt", rarity: "rare", symbol: "★" },

  // Uncommon (26-39)
  { number: 26, name: "Petal", movement: "Impressionist", artist: "Berthe Morisot", rarity: "uncommon", symbol: "◆" },
  { number: 27, name: "Muddle", movement: "Surrealist", artist: "Yves Tanguy", rarity: "uncommon", symbol: "◆" },
  { number: 28, name: "Daisy", movement: "Art Nouveau", artist: "Louis Comfort Tiffany", rarity: "uncommon", symbol: "◆" },
  { number: 29, name: "Wacky", movement: "Surrealist", artist: "Joan Miró", rarity: "uncommon", symbol: "◆" },
  { number: 30, name: "Rusty", movement: "Expressionist", artist: "Emil Nolde", rarity: "uncommon", symbol: "◆" },
  { number: 31, name: "Smudge", movement: "Impressionist", artist: "Alfred Sisley", rarity: "uncommon", symbol: "◆" },
  { number: 32, name: "Curly", movement: "Art Nouveau", artist: "Aubrey Beardsley", rarity: "uncommon", symbol: "◆" },
  { number: 33, name: "Scorch", movement: "Expressionist", artist: "Franz Marc", rarity: "uncommon", symbol: "◆" },
  { number: 34, name: "Dreamy", movement: "Surrealist", artist: "Paul Delvaux", rarity: "uncommon", symbol: "◆" },
  { number: 35, name: "Fancy", movement: "Baroque", artist: "Peter Paul Rubens", rarity: "uncommon", symbol: "◆" },
  { number: 36, name: "Royal", movement: "Baroque", artist: "Anthony van Dyck", rarity: "uncommon", symbol: "◆" },
  { number: 37, name: "Queenie", movement: "Baroque", artist: "Diego Velázquez", rarity: "uncommon", symbol: "◆" },
  { number: 38, name: "Puzzle", movement: "Surrealist", artist: "Giorgio de Chirico", rarity: "uncommon", symbol: "◆" },
  { number: 39, name: "Riddle", movement: "Surrealist", artist: "Leonora Carrington", rarity: "uncommon", symbol: "◆" },
];

// Sample registry data (simulated database)
const REGISTRY = {
  "PKS-DUKE-001-001": {
    character: "Duke",
    edition: 1,
    editionTotal: 50,
    created: "2026-01-15",
    status: "registered",
    owner: "@artlover",
    history: [
      { date: "2026-01-15", event: "Created" },
      { date: "2026-01-16", event: "Sold (Etsy)" },
      { date: "2026-01-17", event: "Registered by @artlover" }
    ]
  },
  "PKS-DUKE-001-042": {
    character: "Duke",
    edition: 42,
    editionTotal: 50,
    created: "2026-01-15",
    status: "registered",
    owner: "@catcollector",
    history: [
      { date: "2026-01-15", event: "Created" },
      { date: "2026-01-18", event: "Sold (Etsy)" },
      { date: "2026-01-20", event: "Registered by @catcollector" }
    ]
  },
  "PKS-STORMY-002-015": {
    character: "Stormy",
    edition: 15,
    editionTotal: 50,
    created: "2026-01-15",
    status: "registered",
    owner: "@vangoghfan",
    history: [
      { date: "2026-01-15", event: "Created" },
      { date: "2026-01-19", event: "Sold (Whatnot)" },
      { date: "2026-01-21", event: "Registered by @vangoghfan" }
    ]
  },
  "PKS-PRISM-003-007": {
    character: "Prism",
    edition: 7,
    editionTotal: 50,
    created: "2026-01-15",
    status: "sold",
    owner: null,
    history: [
      { date: "2026-01-15", event: "Created" },
      { date: "2026-01-22", event: "Sold (Convention)" }
    ]
  },
  "PKS-ZIGGY-004-023": {
    character: "Ziggy",
    edition: 23,
    editionTotal: 50,
    created: "2026-01-15",
    status: "available",
    owner: null,
    history: [
      { date: "2026-01-15", event: "Created" }
    ]
  }
};

// Helper to get character by name
function getCharacterByName(name) {
  return CHARACTERS.find(c => c.name.toLowerCase() === name.toLowerCase());
}

// Generate print ID from parts
function generatePrintId(name, number, edition) {
  const paddedNum = String(number).padStart(3, '0');
  const paddedEd = String(edition).padStart(3, '0');
  return `PKS-${name.toUpperCase()}-${paddedNum}-${paddedEd}`;
}
