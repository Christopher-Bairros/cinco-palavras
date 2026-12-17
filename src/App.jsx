import { useState } from 'react'
import LoadingBands from './components/LoadingBands.jsx'
import Message from './components/Message.jsx'
import WordList from './components/WordList.jsx'
import { useSavedWords } from './hooks/useSavedWords.js'
import { useWords } from './hooks/useWords.js'

export default function App() {
  const { status, words, error, slow, reload } = useWords()
  const { saved, isSaved, toggle } = useSavedWords()
  const [showSaved, setShowSaved] = useState(false)

  function handleMainAction() {
    if (showSaved) setShowSaved(false)
    else reload()
  }

  let content
  if (showSaved) {
    content = saved.length ? (
      <WordList key="saved" words={saved} isSaved={isSaved} onSave={toggle} />
    ) : (
      <Message title="Nenhuma palavra guardada">
        Abra uma palavra e toque em Guardar para revisar depois. Elas ficam salvas neste navegador.
      </Message>
    )
  } else if (status === 'loading') {
    content = <LoadingBands slow={slow} />
  } else if (status === 'error') {
    content = (
      <Message role="alert" title="As palavras não chegaram">
        {error}
      </Message>
    )
  } else {
    content = <WordList key="current" words={words} isSaved={isSaved} onSave={toggle} />
  }

  let mainLabel = 'Trocar palavras'
  if (showSaved) mainLabel = 'Voltar às cinco palavras'
  else if (status === 'error') mainLabel = 'Tentar de novo'

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex items-center justify-between gap-4 px-5 py-3 md:px-10">
        <div>
          <h1 className="text-2xl leading-tight font-semibold tracking-tight">Cinco palavras</h1>
          <p className="leading-tight">Tente lembrar o significado antes de abrir.</p>
        </div>
        <button
          type="button"
          aria-pressed={showSaved}
          onClick={() => setShowSaved(!showSaved)}
          className={`min-h-11 shrink-0 rounded-full border-2 border-ink px-4 text-lg font-medium ${showSaved ? 'bg-ink text-white' : ''}`}
        >
          Guardadas {saved.length}
        </button>
      </header>

      <main className="flex grow flex-col">{content}</main>

      <div className="sticky bottom-0 bg-white px-5 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:px-10">
        <button
          type="button"
          onClick={handleMainAction}
          disabled={!showSaved && status === 'loading'}
          className="min-h-13 w-full rounded-full bg-ink px-8 text-xl font-medium text-white outline-ink transition-transform active:scale-[0.98] disabled:cursor-wait md:w-auto"
        >
          {mainLabel}
        </button>
      </div>
    </div>
  )
}
