const RARITIES = [
  { id: "common", name: "Common", emoji: "⚪", chance: 0.55, value: 25 },
  { id: "uncommon", name: "Uncommon", emoji: "🟢", chance: 0.25, value: 60 },
  { id: "rare", name: "Rare", emoji: "🔵", chance: 0.12, value: 150 },
  { id: "epic", name: "Epic", emoji: "🟣", chance: 0.055, value: 400 },
  { id: "legendary", name: "Legendary", emoji: "🟠", chance: 0.02, value: 1200 },
  { id: "mythic", name: "Mythic", emoji: "🔴", chance: 0.005, value: 5000 }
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
  }
}

function slugify(value) {
  return String(value).replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "").toLowerCase()
}

function buildLootPools() {
  const pools = { fish: {}, scavenge: {} }
  const items = {}
  for (const activity of Object.keys(pools)) {
    for (const rarity of RARITIES) {
      pools[activity][rarity.id] = LOOT_NAMES[activity][rarity.id].map(name => {
        const item = {
          id: `${activity}_${rarity.id}_${slugify(name)}`,
          name,
          activity,
          rarity: rarity.id,
          rarityName: rarity.name,
          emoji: rarity.emoji,
          value: rarity.value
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
  const highTier = RARITIES.slice(3).flatMap(rarity => LOOT_POOLS.fish[rarity.id].concat(LOOT_POOLS.scavenge[rarity.id]))
  return highTier[Math.floor(rng() * highTier.length)] || null
}

function lootLabel(item) {
  return `${item.emoji} **${item.name}** [${item.rarityName}] worth **${item.value}** coins`
}

module.exports = { RARITIES, SECRET_SCAVENGE_CHANCE, LOOT_POOLS, GAME_LOOT_ITEMS, pickLoot, pickChestLoot, lootLabel }
