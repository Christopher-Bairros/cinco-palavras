const CLASS_BFF = 'https://one1aojr-bff.onrender.com'
const API_URL = (import.meta.env.VITE_API_URL || CLASS_BFF).replace(/\/+$/, '')

const isText = (value) => typeof value === 'string' && value.trim() !== ''

/** Descarta itens fora do contrato { word, description, useCase } e repetidos. */
export function cleanWords(data) {
  if (!Array.isArray(data)) return []
  const seen = new Set()
  return data.filter((item) => {
    if (!isText(item?.word) || !isText(item.description) || !isText(item.useCase)) return false
    const key = item.word.toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export async function fetchWords(signal) {
  let response
  try {
    response = await fetch(`${API_URL}/ask`, { signal })
  } catch (err) {
    if (err.name === 'AbortError') throw err
    throw new Error('O servidor não respondeu. Confira sua conexão e tente de novo.', { cause: err })
  }

  if (response.status === 429) {
    throw new Error('Você trocou de palavras muitas vezes seguidas. Espere alguns minutos.')
  }
  if (!response.ok) throw new Error('O servidor não conseguiu gerar as palavras. Tente de novo.')

  const words = cleanWords(await response.json().catch(() => null))
  if (words.length === 0) throw new Error('A resposta veio sem palavras. Tente de novo.')
  return words
}
