const RARITIES = [
  { id: "common", name: "Common", emoji: "⚪", chance: 0.55, value: 250 },
  { id: "uncommon", name: "Uncommon", emoji: "🟢", chance: 0.25, value: 600 },
  { id: "rare", name: "Rare", emoji: "🔵", chance: 0.12, value: 1500 },
  { id: "epic", name: "Epic", emoji: "🟣", chance: 0.055, value: 4000 },
  { id: "legendary", name: "Legendary", emoji: "🟠", chance: 0.02, value: 12000 },
  { id: "mythic", name: "Mythic", emoji: "🔴", chance: 0.005, value: 50000 }
]
const SECRET_SCAVENGE_CHANCE = 0.00007

const LOOT_NAMES = {
  fish: {
    common: ["silver sardine", "river carp", "tiny perch", "mudskipper", "bluegill", "pond minnow", "striped dace", "little mackerel", "plain trout", "soggy bootfish"],
    uncommon: ["glowfin tetra", "moonlit bass", "electric eel", "crystal shrimp", "sunscale koi", "fogwater pike", "coral catfish"],
    rare: ["starfall salmon", "deepsea lanternfish", "singing koi", "frostjaw piranha", "rainbow manta"],
    epic: ["abyssal angler", "thunder tuna", "ghost whale calf"],
    legendary: ["celestial leviathan", "king of the midnight tide"],
    mythic: ["the first fish"]
  },
  scavenge: {
    common: ["bent key", "old battery", "forgotten button", "crumpled receipt", "rusty screw", "mystery cable", "half a map", "empty card sleeve", "dusty marble", "slightly cursed spoon"],
    uncommon: ["working flashlight", "sealed snack", "vintage game token", "silver bookmark", "encrypted note", "tiny music box", "lucky paperclip"],
    rare: ["lost access card", "collector coin", "ancient USB drive", "blue crystal shard", "prototype gadget"],
    epic: ["archivist compass", "royal server key", "pocket dimension folder"],
    legendary: ["original Zeta badge", "the forbidden master key"],
    mythic: ["Zeta plushie"]
  },
  hunt: {
    common: ["slime core", "broken arrow", "goblin button", "wolf fur", "rusted badge", "beetle shell", "mushroom cap", "old trap", "bat wing", "suspicious claw"],
    uncommon: ["silver fang", "enchanted bone", "goblin map", "hunter's compass", "cursed coin", "beast scale", "shadow feather"],
    rare: ["moonfang", "troll heartstone", "phantom eye", "dragon glass", "void antler"],
    epic: ["chimera crest", "ancient boss key", "storm wyvern scale"],
    legendary: ["elder dragon core", "crown of the hunt"],
    mythic: ["Zeta's secret boss drop"]
  }
}

const LOOT_VALUES = {
  fish: {
    common: [250, 275, 300, 325, 350, 375, 400, 425, 450, 500],
    uncommon: [600, 650, 700, 750, 800, 850, 900],
    rare: [1500, 1650, 1800, 1950, 2150],
    epic: [4000, 4750, 5500],
    legendary: [12000, 15000],
    mythic: [50000]
  },
  scavenge: {
    common: [260, 290, 310, 340, 360, 390, 420, 440, 470, 520],
    uncommon: [620, 680, 720, 780, 840, 880, 950],
    rare: [1550, 1700, 1850, 2050, 2300],
    epic: [4200, 5000, 6000],
    legendary: [13000, 18000],
    mythic: [60000]
  },
  hunt: {
    common: [280, 310, 340, 370, 400, 430, 460, 490, 520, 550],
    uncommon: [650, 700, 760, 820, 880, 940, 1000],
    rare: [1600, 1800, 2000, 2250, 2500],
    epic: [4500, 5250, 6500],
    legendary: [14000, 20000],
    mythic: [70000]
  }
}

function slugify(value) {
  return String(value).replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "").toLowerCase()
}

function buildLootPools() {
  const pools = { fish: {}, scavenge: {}, hunt: {} }
  const items = {}
  for (const activity of Object.keys(pools)) {
    for (const rarity of RARITIES) {
      pools[activity][rarity.id] = LOOT_NAMES[activity][rarity.id].map((name, index) => {
        const item = {
          id: `${activity}_${rarity.id}_${slugify(name)}`,
          name,
          activity,
          rarity: rarity.id,
          rarityName: rarity.name,
          emoji: rarity.emoji,
          value: LOOT_VALUES[activity][rarity.id][index],
          dropChance: rarity.chance / LOOT_NAMES[activity][rarity.id].length
        }
        items[item.id] = item
        return item
      })
    }
  }
  return { pools, items }
}

const { pools: LOOT_POOLS, items: GAME_LOOT_ITEMS } = buildLootPools()

function pickLoot(activity, rng = Math.random) {
  const roll = rng()
  let cursor = 0
  let rarity = RARITIES[RARITIES.length - 1]
  for (const candidate of RARITIES) {
    cursor += candidate.chance
    if (roll < cursor) {
      rarity = candidate
      break
    }
  }
  const pool = LOOT_POOLS[activity]?.[rarity.id] || []
  return pool[Math.floor(rng() * pool.length)] || null
}

function pickChestLoot(rng = Math.random) {
  const highTier = RARITIES.slice(3).flatMap(rarity => ["fish", "scavenge", "hunt"].flatMap(activity => LOOT_POOLS[activity][rarity.id]))
  return highTier[Math.floor(rng() * highTier.length)] || null
}

function lootLabel(item) {
  return `${item.emoji} **${item.name}** [${item.rarityName}] worth **${item.value}** coins`
}

module.exports = { RARITIES, SECRET_SCAVENGE_CHANCE, LOOT_POOLS, GAME_LOOT_ITEMS, pickLoot, pickChestLoot, lootLabel }
