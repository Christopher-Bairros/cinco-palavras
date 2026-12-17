import { useId } from 'react'
import { splitByWord } from '../lib/highlight.js'
import { canSpeak, speak } from '../lib/speech.js'
import { BANDS } from './bandStyles.js'

const actionClass =
  'min-h-11 rounded-full border-2 border-current px-5 text-lg font-medium active:scale-95 transition-transform'

export default function WordBand({ item, index, open, onToggle, saved, onSave }) {
  const panelId = useId()
  const step = index % BANDS.length

  return (
    <li
      className={`flex flex-col justify-center ${BANDS[step]} ${open ? 'grow-[2]' : 'grow'} transition-[flex-grow] duration-300`}
      style={{ '--degrau': step }}
    >
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="escada flex w-full items-center justify-between gap-4 py-3 text-left focus-visible:-outline-offset-4"
        >
          <span
            lang="en"
            className="min-w-0 text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.1] font-semibold tracking-[-0.035em] wrap-anywhere lowercase md:text-[clamp(3.5rem,7vw,6rem)]"
          >
            {item.word}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className={`size-7 shrink-0 fill-none stroke-current stroke-[2.5] transition-transform duration-300 md:size-10 ${open ? 'rotate-180' : ''}`}
          >
            <path d="m5 9 7 7 7-7" />
          </svg>
        </button>
      </h2>

      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="escada pt-1 pb-6">
            <p className="max-w-[38ch] text-xl leading-snug font-medium md:text-2xl">{item.description}</p>
            <p lang="en" className="mt-3 max-w-[50ch] text-lg leading-snug md:text-xl">
              {splitByWord(item.useCase, item.word).map(({ text, match }, i) =>
                match ? (
                  <mark key={i} className="bg-transparent font-bold text-current underline decoration-2 underline-offset-4">
                    {text}
                  </mark>
                ) : (
                  text
                ),
              )}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {canSpeak && (
                <button type="button" className={actionClass} onClick={() => speak(`${item.word}. ${item.useCase}`)}>
                  Ouvir
                </button>
              )}
              <button type="button" className={actionClass} aria-pressed={saved} onClick={onSave}>
                {saved ? 'Guardada' : 'Guardar'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
