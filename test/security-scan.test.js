const test = require("node:test")
const assert = require("node:assert/strict")
const { scanText } = require("../scripts/security-scan")

test("allows empty environment templates", () => {
  assert.deepEqual(scanText(".env.example", "DISCORD_TOKEN_ZETA=\nAI_API_KEY=\n"), [])
})

test("finds a Discord token pattern", () => {
  const token = ["MT", "12345678901234567890", "ABCD", "1234567890"].join(".").replace("MT.", "MT")
  const findings = scanText("bad.txt", `DISCORD_TOKEN=${token}`)
  assert.ok(findings.some(finding => finding.includes("Discord token")))
})

test("finds an API key pattern", () => {
  const apiKey = ["gsk_", "12345678901234567890"].join("")
  const findings = scanText("bad.txt", `AI_API_KEY=${apiKey}`)
  assert.ok(findings.some(finding => finding.includes("API key")))
})

test("accepts normal source text", () => {
  assert.deepEqual(scanText("app.js", "const message = 'hello world'\n"), [])
})
