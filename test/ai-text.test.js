const test = require("node:test")
const assert = require("node:assert/strict")
const { sanitizeCuteText } = require("../lib/ai-text")

test("prioritizes one kaomoji over Unicode emojis", () => {
  const result = sanitizeCuteText("that's wild 🔥🔥 :3", null, () => 0)
  assert.equal(result.text, "that's wild :3")
  assert.equal(result.cuteToken, ":3")
})

test("allows one Unicode emoji only occasionally", () => {
  const result = sanitizeCuteText("that's wild 🔥🔥", null, () => 0)
  assert.equal(result.text, "that's wild 🔥")
  assert.equal(sanitizeCuteText("that's wild 🔥", null, () => 1).text, "that's wild")
})

test("does not repeat the previous kaomoji and keeps code blocks intact", () => {
  const input = "try this 🔥 ._.\n```js\nconst fire = '🔥'\n```"
  const result = sanitizeCuteText(input, "._.", () => 0)
  assert.equal(result.text, "try this :3\n```js\nconst fire = '🔥'\n```")
  assert.equal(result.cuteToken, ":3")
})

test("separates kaomoji from punctuation", () => {
  assert.equal(sanitizeCuteText("oh wow...._.-", null, () => 0).text, "oh wow... ._. -")
})
