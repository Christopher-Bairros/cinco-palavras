import { BANDS } from './bandStyles.js'

export default function LoadingBands({ slow }) {
  return (
    <div className="flex grow flex-col" aria-busy="true">
      {BANDS.map((colors, index) => (
        <div key={colors} style={{ '--degrau': index }} className={`escada flex grow flex-col justify-center py-3 ${colors}`}>
          {index === 0 && (
            <p role="status" className="max-w-[30ch] text-2xl leading-snug font-medium">
              {slow
                ? 'O servidor estava dormindo e está acordando. Pode levar até um minuto.'
                : 'Escolhendo cinco palavras…'}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}
