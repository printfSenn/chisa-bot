const test = require("node:test")
const assert = require("node:assert/strict")
const { cleanGameNumber, xpNeeded, progressBar, cooldownText, parseChoices, rollDice } = require("../lib/game-helpers")

test("cleanGameNumber clamps values and uses fallbacks", () => {
  assert.equal(cleanGameNumber(120, 0, 100), 100)
  assert.equal(cleanGameNumber(-5, 0, 100), 0)
  assert.equal(cleanGameNumber("bad", 0, 100, 42), 42)
})

test("xpNeeded scales with level", () => {
  assert.equal(xpNeeded(1), 120)
  assert.equal(xpNeeded(10), 1200)
})

test("progressBar clamps progress and keeps a fixed width", () => {
  assert.equal(progressBar(0, 100, 10), "▱▱▱▱▱▱▱▱▱▱")
  assert.equal(progressBar(50, 100, 10), "▰▰▰▰▰▱▱▱▱▱")
  assert.equal(progressBar(200, 100, 10), "▰▰▰▰▰▰▰▰▰▰")
})

test("cooldownText produces readable durations", () => {
  assert.equal(cooldownText(0), "ready")
  assert.equal(cooldownText(10_000), "10s")
  assert.equal(cooldownText(125_000), "2m 5s")
  assert.equal(cooldownText(3_700_000), "1h 1m")
})

test("parseChoices accepts commas and pipes", () => {
  assert.deepEqual(parseChoices("red, blue | green"), ["red", "blue", "green"])
})

test("rollDice rejects invalid dice and returns bounded rolls", () => {
  assert.equal(rollDice("not dice"), null)
  assert.equal(rollDice("d1"), null)
  const result = rollDice("2d6")
  assert.equal(result.count, 2)
  assert.equal(result.sides, 6)
  assert.equal(result.rolls.length, 2)
  assert.ok(result.rolls.every(roll => roll >= 1 && roll <= 6))
  assert.equal(result.total, result.rolls[0] + result.rolls[1])
})
