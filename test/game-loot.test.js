const test = require("node:test")
const assert = require("node:assert/strict")
const { RARITIES, SECRET_SCAVENGE_CHANCE, LOOT_POOLS, GAME_LOOT_ITEMS, pickLoot, pickChestLoot, lootLabel } = require("../lib/game-loot")

test("fish and scavenge have the requested rarity pool sizes", () => {
  const expected = [10, 7, 5, 3, 2, 1]
  for (const activity of ["fish", "scavenge", "hunt"]) {
    assert.deepEqual(RARITIES.map(rarity => LOOT_POOLS[activity][rarity.id].length), expected)
    assert.equal(new Set(Object.values(LOOT_POOLS[activity]).flat().map(item => item.id)).size, 28)
  }
})

test("loot items have rarity values and readable labels", () => {
  const item = GAME_LOOT_ITEMS.scavenge_mythic_zeta_plushie
  assert.equal(item.value, 60000)
  assert.match(lootLabel(item), /Mythic/)
})

test("every loot price is at least ten times the old rarity baseline and varies within pools", () => {
  const minimums = { common: 250, uncommon: 600, rare: 1500, epic: 4000, legendary: 12000, mythic: 50000 }
  for (const activity of ["fish", "scavenge", "hunt"]) {
    for (const rarity of RARITIES) {
      const values = LOOT_POOLS[activity][rarity.id].map(item => item.value)
      assert.ok(values.every(value => value >= minimums[rarity.id]))
      if (values.length > 1) assert.ok(new Set(values).size > 1)
    }
  }
})

test("secret scavenge chance and chest loot stay rare and high tier", () => {
  assert.equal(SECRET_SCAVENGE_CHANCE, 0.00007)
  for (let i = 0; i < 20; i++) assert.ok(["epic", "legendary", "mythic"].includes(pickChestLoot(() => i / 20).rarity))
})

test("each loot item has the rarity chance split across its pool", () => {
  assert.ok(Math.abs(GAME_LOOT_ITEMS.fish_common_silver_sardine.dropChance - 0.055) < Number.EPSILON)
  assert.ok(Math.abs(GAME_LOOT_ITEMS.scavenge_mythic_zeta_plushie.dropChance - 0.005) < Number.EPSILON)
  assert.ok(Math.abs(GAME_LOOT_ITEMS.hunt_epic_chimera_crest.dropChance - 0.055 / 3) < Number.EPSILON)
})

test("pickLoot respects weighted rarity boundaries", () => {
  assert.equal(pickLoot("fish", () => 0).rarity, "common")
  assert.equal(pickLoot("fish", () => 0.56).rarity, "uncommon")
  assert.equal(pickLoot("fish", () => 0.999).rarity, "mythic")
})
