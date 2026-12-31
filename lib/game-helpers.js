function cleanGameNumber(value, min, max, fallback = min) {
  const n = Math.floor(Number(value))
  if (!Number.isFinite(n)) return fallback
  return Math.min(max, Math.max(min, n))
}

function xpNeeded(level) {
  return level * 120
}

function progressBar(current, total, length = 14) {
  const safeTotal = Number(total)
  const safeLength = Math.max(1, Math.floor(Number(length)) || 14)
  const ratio = Number.isFinite(safeTotal) && safeTotal > 0
    ? Math.min(1, Math.max(0, Number(current) / safeTotal))
    : 0
  const filled = Math.round(ratio * safeLength)
  return `${"▰".repeat(filled)}${"▱".repeat(safeLength - filled)}`
}

function cooldownText(ms) {
  if (ms <= 0) return "ready"
  const totalSeconds = Math.ceil(ms / 1000)
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  if (hours) return `${hours}h ${minutes}m`
  if (minutes) return `${minutes}m ${seconds}s`
  return `${seconds}s`
}

function parseChoices(text) {
  return String(text || "").split(/[|,]/).map(choice => choice.trim()).filter(Boolean).slice(0, 20)
}

function rollDice(input = "d6") {
  const raw = String(input || "d6").trim().toLowerCase()
  const match = raw.match(/^(?:(\d{1,2})d)?(\d{1,4})$/)
  if (!match) return null
  const count = Math.min(parseInt(match[1] || "1", 10), 20)
  const sides = parseInt(match[2], 10)
  if (!Number.isInteger(sides) || sides < 2 || sides > 1000) return null
  const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * sides) + 1)
  const total = rolls.reduce((sum, n) => sum + n, 0)
  return { count, sides, rolls, total }
}

module.exports = { cleanGameNumber, xpNeeded, progressBar, cooldownText, parseChoices, rollDice }
