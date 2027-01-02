const GAME_MAX_COINS = 1_000_000_000
const GAME_MAX_LEVEL = 1000
const GAME_MAX_TRANSFER = 100_000

const GAME_ITEMS = {
  potion: { name: "Potion", emoji: "🧪", price: 150, description: "softens your next bad adventure" },
  charm: { name: "Lucky Charm", emoji: "🍀", price: 500, description: "tiny luck boost for hunts and adventures" },
  energy: { name: "Energy Drink", emoji: "⚡", price: 100, description: "use it to cut active game cooldowns by 60 seconds" },
  bait: { name: "Glowing Bait", emoji: "🪱", price: 75, description: "automatically boosts your next fishing catch" },
  mystery: { name: "Mystery Box", emoji: "📦", price: 180, description: "open it for a random reward" },
  treasure_chest: { name: "Treasure Chest", emoji: "🧰", price: 750_000, description: "open for high-tier loot and a very lucky cash roll", secret: true },
  crown: { name: "Royal Flex Crown", emoji: "👑", price: 100_000, description: "purely cosmetic. announces that you have too many coins", cosmetic: true },
  vault: { name: "Diamond Vault", emoji: "💎", price: 1_000_000, description: "purely cosmetic. an absurd wealth flex", cosmetic: true },
  zeta_throne: { name: "Zeta Golden Throne", emoji: "🏛️", price: 100_000_000, description: "purely cosmetic. a monument to unreasonable grinding", cosmetic: true }
}

const GAME_COOLDOWNS = {
  daily: 24 * 60 * 60 * 1000,
  work: 10 * 60 * 1000,
  hunt: 5 * 60 * 1000,
  adventure: 20 * 60 * 1000,
  fish: 3 * 60 * 1000,
  scavenge: 2 * 60 * 1000,
  beg: 10 * 1000
}

const GAME_ACTION_STYLES = {
  daily: { title: "Daily reward", emoji: "🎁", color: 0xf2c94c },
  work: { title: "Work complete", emoji: "🛠️", color: 0x4f8cff },
  hunt: { title: "Hunt results", emoji: "🏹", color: 0xe67e22 },
  adventure: { title: "Adventure results", emoji: "🗺️", color: 0x9b59b6 },
  fish: { title: "Fishing results", emoji: "🎣", color: 0x3498db },
  scavenge: { title: "Scavenge results", emoji: "🔎", color: 0x2ecc71 },
  beg: { title: "Begging results", emoji: "🥺", color: 0xf48fb1 },
  slots: { title: "Slot results", emoji: "🎰", color: 0xe74c3c }
}

module.exports = {
  GAME_MAX_COINS,
  GAME_MAX_LEVEL,
  GAME_MAX_TRANSFER,
  GAME_ITEMS,
  GAME_COOLDOWNS,
  GAME_ACTION_STYLES
}
