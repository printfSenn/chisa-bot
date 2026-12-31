const EMOJI_SEQUENCE_RE = /(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})(?:\uFE0F|\p{Emoji_Modifier}|\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})|\u20E3)*/gu
const KAOMOJI_RE = /(?:>\/\/\/<|>_<|\^_\^|[._-]_[._-]|o_o|O_O|T_T|x_x|X_X|:3|:\)|:\(|;\)|\^\^|-_-)/g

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
        if (cuteToken || token === previousCuteToken || seenKaomojis.has(token)) return ""
        cuteToken = token
        seenKaomojis.add(token)
        return token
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
    .replace(/\s+([,.!?])/g, "$1")
    .trim()
  return { text, cuteToken }
}

module.exports = { sanitizeCuteText }
