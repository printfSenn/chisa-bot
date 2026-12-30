const fs = require("fs")
const { execFileSync } = require("child_process")

const patterns = [
  { name: "Discord token", regex: /MT[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{4,}\.[A-Za-z0-9_-]{10,}/ },
  { name: "API key", regex: /(?:gsk_|sk-or-v1-|sk-proj-)[A-Za-z0-9_-]{20,}/ },
  { name: "Database URI with credentials", regex: /(?:postgres(?:ql)?|mysql):\/\/[^/\s:@]+:[^@\s]+@/i },
  { name: "Non-empty secret environment variable", regex: /^(?:DISCORD_TOKEN(?:_ZETA)?|(?:GROQ|MISTRAL|OPENAI|AI)_API_KEY|NEON_DATABASE_URL|GAME_SAVE_SECRET)[ \t]*=[ \t]*(?!$|<|your_|replace_)\S.*$/mi }
]

function trackedFiles() {
  return execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
    .split("\0")
    .filter(Boolean)
}

function lineNumber(text, index) {
  return text.slice(0, index).split("\n").length
}

function scanText(file, text) {
  const findings = []
  for (const pattern of patterns) {
    const match = pattern.regex.exec(text)
    pattern.regex.lastIndex = 0
    if (match) findings.push(`${file}:${lineNumber(text, match.index)} ${pattern.name}`)
  }
  return findings
}

function scanFiles(files = trackedFiles()) {
  return files.flatMap(file => scanText(file, fs.readFileSync(file, "utf8")))
}

function runScan() {
  const files = trackedFiles()
  const findings = scanFiles(files)
  if (findings.length) {
    console.error("Secret scan failed. Remove these findings before committing:")
    for (const finding of findings) console.error(`- ${finding}`)
    process.exitCode = 1
    return false
  }
  console.log(`Secret scan passed. Checked ${files.length} tracked files.`)
  return true
}

if (require.main === module) runScan()

module.exports = { patterns, scanText, scanFiles, runScan }
