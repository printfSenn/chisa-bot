const EMOJI_SEQUENCE_RE = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})(?:\uFE0F|\p{Emoji_Modifier}|\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})|\u20E3)*/gu
const KAOMOJI_OPTIONS = [
  ":3", ":>", ":)", ":D", ";)", ":P", "^_^", "^.^", "^w^", ">_<", ">///<", ">w<", "._.", "-_-", "o_o", "O_O", "T_T", "ToT", "Q_Q", ";_;", "x_x", "X_X", "UwU", "OwO", "u_u", "v_v", "(-_-)", "(>_<)", "(._.)", "(//_//)", "(*^_^*)", "8D", "D:"
]
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
const KAOMOJI_RE = new RegExp(KAOMOJI_OPTIONS.slice().sort((a, b) => b.length - a.length).map(escapeRegex).join("|"), "g")

function sanitizeCuteText(value, previousCuteToken = null, random = Math.random) {
  const parts = String(value || "").split(/(```[\s\S]*?```)/g)
  const hasKaomoji = parts.some((part, index) => {
    if (index % 2 === 1) return false
    KAOMOJI_RE.lastIndex = 0
    return KAOMOJI_RE.test(part)
  })
  let cuteToken = null
  let emojiUsed = false
  const allowUnicodeEmoji = random() < 0.25
  const seenKaomojis = new Set()
  const clean = parts.map((part, index) => {
    if (index % 2 === 1) return part
    let output = part
    if (hasKaomoji) {
      output = output.replace(EMOJI_SEQUENCE_RE, "")
      output = output.replace(KAOMOJI_RE, token => {
        if (cuteToken) return ""
        let selected = token
        if (token === previousCuteToken || seenKaomojis.has(token)) {
          const alternatives = KAOMOJI_OPTIONS.filter(option => option !== previousCuteToken && !seenKaomojis.has(option))
          selected = alternatives[Math.floor(random() * alternatives.length)] || token
        }
        cuteToken = selected
        seenKaomojis.add(selected)
        return ` ${selected} `
      })
      return output
    }
    return output.replace(EMOJI_SEQUENCE_RE, token => {
      if (!allowUnicodeEmoji || emojiUsed || token === previousCuteToken) return ""
      emojiUsed = true
      cuteToken = token
      return token
    })
  }).join("")

  const text = clean
    .replace(/[ \t]{2,}/g, " ")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\s+([,.!?])(?![_-])/g, "$1")
    .trim()
  return { text, cuteToken }
}

module.exports = { sanitizeCuteText }
