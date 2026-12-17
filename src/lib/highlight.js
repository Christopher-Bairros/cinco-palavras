const escape = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/**
 * Divide a frase em trechos e marca onde a palavra estudada aparece,
 * aceitando flexões comuns: whisper/whispered, achieve/achieving, study/studies.
 */
export function splitByWord(sentence, word) {
  const stem = word.length > 3 ? word.replace(/[ey]$/i, '') : word
  const pattern = new RegExp(`\\b(${escape(stem)}(?:e|y|s|es|ies|d|ed|ied|ing|ying|er|ly)?)\\b`, 'gi')
  return sentence
    .split(pattern)
    .map((text, index) => ({ text, match: index % 2 === 1 }))
    .filter((part) => part.text !== '')
}
