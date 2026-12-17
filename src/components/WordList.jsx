import { useState } from 'react'
import WordBand from './WordBand.jsx'

export default function WordList({ words, isSaved, onSave }) {
  const [openWord, setOpenWord] = useState(null)

  return (
    <ul className="flex grow flex-col">
      {words.map((item, index) => (
        <WordBand
          key={item.word}
          item={item}
          index={index}
          open={openWord === item.word}
          onToggle={() => setOpenWord(openWord === item.word ? null : item.word)}
          saved={isSaved(item)}
          onSave={() => onSave(item)}
        />
      ))}
    </ul>
  )
}
