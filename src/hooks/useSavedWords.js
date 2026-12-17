import { useEffect, useState } from 'react'
import { cleanWords } from '../lib/api.js'

const KEY = 'cinco-palavras:guardadas'

function read() {
  try {
    return cleanWords(JSON.parse(localStorage.getItem(KEY)))
  } catch {
    return []
  }
}

export function useSavedWords() {
  const [saved, setSaved] = useState(read)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(saved))
    } catch {
      // Navegação privada pode bloquear o armazenamento; a lista vale só nesta visita.
    }
  }, [saved])

  const isSaved = (item) => saved.some(({ word }) => word === item.word)
  const toggle = (item) =>
    setSaved((list) =>
      list.some(({ word }) => word === item.word)
        ? list.filter(({ word }) => word !== item.word)
        : [...list, item],
    )

  return { saved, isSaved, toggle }
}
