import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWords } from '../lib/api.js'

const SLOW_AFTER_MS = 4000

export function useWords() {
  const [state, setState] = useState({ status: 'loading', words: [], error: '' })
  const [slow, setSlow] = useState(false)
  const controller = useRef(null)

  const request = useCallback(async () => {
    controller.current?.abort()
    const current = new AbortController()
    controller.current = current
    // Servidores gratuitos hibernam; avisamos quando a espera passa do normal.
    const timer = setTimeout(() => setSlow(true), SLOW_AFTER_MS)

    try {
      const words = await fetchWords(current.signal)
      if (!current.signal.aborted) setState({ status: 'ready', words, error: '' })
    } catch (err) {
      if (!current.signal.aborted) setState({ status: 'error', words: [], error: err.message })
    } finally {
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    // Falso positivo: request só altera o estado depois do await.
    // oxlint-disable-next-line react/set-state-in-effect
    request()
    return () => controller.current?.abort()
  }, [request])

  const reload = () => {
    setState({ status: 'loading', words: [], error: '' })
    setSlow(false)
    request()
  }

  return { ...state, slow, reload }
}
