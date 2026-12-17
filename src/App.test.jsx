import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import App from './App.jsx'
import { cleanWords } from './lib/api.js'
import { splitByWord } from './lib/highlight.js'

const WORDS = ['achieve', 'curious', 'borrow', 'whisper', 'improve'].map((word) => ({
  word,
  description: `Significado de ${word}`,
  useCase: `An example with ${word} here.`,
}))

const reply = (body, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }))

beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('fetch', vi.fn(() => reply(WORDS)))
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test('mostra as cinco palavras e abre o significado ao tocar', async () => {
  render(<App />)
  const button = await screen.findByRole('button', { name: 'achieve' })
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(5)
  expect(button.getAttribute('aria-expanded')).toBe('false')
  await userEvent.click(button)
  expect(button.getAttribute('aria-expanded')).toBe('true')
  expect(screen.getByText('Significado de achieve')).toBeTruthy()
})

test('guarda a palavra e lista em Guardadas', async () => {
  render(<App />)
  await userEvent.click(await screen.findByRole('button', { name: 'curious' }))
  await userEvent.click(screen.getAllByRole('button', { name: 'Guardar' })[1])
  await userEvent.click(screen.getByRole('button', { name: 'Guardadas 1' }))
  expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
  expect(localStorage.getItem('cinco-palavras:guardadas')).toContain('curious')
})

test('explica o erro e permite tentar de novo', async () => {
  fetch.mockImplementationOnce(() => reply({ error: 'x' }, 500))
  render(<App />)
  expect((await screen.findByRole('alert')).textContent).toContain('não conseguiu gerar')
  await userEvent.click(screen.getByRole('button', { name: 'Tentar de novo' }))
  expect(await screen.findByRole('button', { name: 'achieve' })).toBeTruthy()
})

test('avisa quando o limite de requisições é atingido', async () => {
  fetch.mockImplementationOnce(() => reply({ error: 'x' }, 429))
  render(<App />)
  expect((await screen.findByRole('alert')).textContent).toContain('Espere alguns minutos')
})

test('descarta itens inválidos ou repetidos', () => {
  expect(cleanWords([...WORDS, WORDS[0], { word: 'x' }, null])).toHaveLength(5)
  expect(cleanWords({ error: 'x' })).toEqual([])
})

test('marca a palavra e suas flexões na frase', () => {
  const marked = (s, w) => splitByWord(s, w).filter((p) => p.match).map((p) => p.text)
  expect(marked('She whispered. I whisper.', 'whisper')).toEqual(['whispered', 'whisper'])
  expect(marked('He studies while achieving goals', 'achieve')).toEqual(['achieving'])
  expect(marked('Nobody knows', 'be')).toEqual([])
})
