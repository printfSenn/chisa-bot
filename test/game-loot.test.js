const test = require("node:test")
const assert = require("node:assert/strict")
const { RARITIES, SECRET_SCAVENGE_CHANCE, LOOT_POOLS, GAME_LOOT_ITEMS, pickLoot, pickChestLoot, lootLabel } = require("../lib/game-loot")

test("fish and scavenge have the requested rarity pool sizes", () => {
  const expected = [10, 7, 5, 3, 2, 1]
  for (const activity of ["fish", "scavenge"]) {
    assert.deepEqual(RARITIES.map(rarity => LOOT_POOLS[activity][rarity.id].length), expected)
    assert.equal(new Set(Object.values(LOOT_POOLS[activity]).flat().map(item => item.id)).size, 28)
  }
})

test("loot items have rarity values and readable labels", () => {
  const item = GAME_LOOT_ITEMS.scavenge_mythic_zeta_plushie
  assert.equal(item.value, 5000)
  assert.match(lootLabel(item), /Mythic/)
})

test("secret scavenge chance and chest loot stay rare and high tier", () => {
  assert.equal(SECRET_SCAVENGE_CHANCE, 0.00007)
  for (let i = 0; i < 20; i++) assert.ok(["epic", "legendary", "mythic"].includes(pickChestLoot(() => i / 20).rarity))
})

test("pickLoot respects weighted rarity boundaries", () => {
  assert.equal(pickLoot("fish", () => 0).rarity, "common")
  assert.equal(pickLoot("fish", () => 0.56).rarity, "uncommon")
  assert.equal(pickLoot("fish", () => 0.999).rarity, "mythic")
})
