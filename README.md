# Cinco palavras

Site para ampliar o vocabulário de inglês. A cada rodada, mostra cinco palavras: você tenta lembrar o significado e depois abre a faixa para conferir a explicação em português e um exemplo de uso.

Trabalho da disciplina Front-end Engineering, MBA em Engenharia de Software da FIAP (turma 11AOJR).

- **Site publicado:** https://cinco-palavras.vercel.app
- **API própria:** https://cinco-palavras-api.vercel.app/ask
- **Repositório da API:** https://github.com/Christopher-Bairros/cinco-palavras-api

![Tela do site no desktop, com uma palavra aberta](docs/desktop.png)

<img src="docs/mobile.png" alt="Tela do site no celular" width="300">

## Integrantes

- Christopher Silva, RM 372721
- Dankann Weissmuller, RM 373187
- Guilherme Bigois, RM 375698
- Kayla Viana, RM 374422

## O que o site faz

- Busca cinco palavras na API e mostra significado e exemplo de uso.
- Lê a palavra e a frase em voz alta, com a síntese de voz do navegador.
- Guarda palavras para revisar depois, no próprio navegador.
- Avisa quando o servidor gratuito está acordando, quando há erro e quando o limite de requisições é atingido.
- Funciona no celular, por teclado e com leitor de tela.

## Stack

| Tecnologia | Uso |
| --- | --- |
| React 19 | Interface e estado |
| Vite | Ambiente de desenvolvimento e build |
| Tailwind CSS 4 | Estilos |
| Vitest e Testing Library | Testes automatizados |
| Node.js e Express | API de palavras, em repositório separado |

## Como executar

Você precisa do Node.js 22.12 ou mais recente.

```bash
npm install
npm run dev
```

Abra o endereço que aparece no terminal, normalmente `http://localhost:5173`.

Sem configuração, o site usa o BFF criado em aula. Para usar a sua API, copie `.env.example` para `.env` e ajuste a variável:

| Variável | Descrição |
| --- | --- |
| `VITE_API_URL` | URL da API, sem `/ask` no final |

Outros comandos:

```bash
npm test         # testes
npm run lint     # análise do código
npm run build    # gera a versão de produção em dist/
npm run preview  # serve a versão de produção
```

## Como fazer o deploy

### Vercel

1. Em [vercel.com/new](https://vercel.com/new), importe este repositório. O Vite é detectado automaticamente.
2. Em **Environment Variables**, crie `VITE_API_URL` com a URL da sua API.
3. Clique em **Deploy**.

### Netlify

1. Importe o repositório. O arquivo `netlify.toml` já define o build.
2. Crie a variável `VITE_API_URL` e publique.

O Vite grava a variável durante o build. Se mudar a URL da API, faça um novo deploy.

## Estrutura

```text
src/
├── components/   faixas de palavras, carregamento e mensagens
├── hooks/        busca das palavras e lista de guardadas
├── lib/          acesso à API, destaque da palavra e voz
├── App.jsx
└── App.test.jsx
```

## Web Vitals

Medição com o Lighthouse 13.6 no site publicado (https://cinco-palavras.vercel.app), em modo celular (Moto G Power emulado, 4G lenta), em 17/12/2026. O relatório completo está em [docs/lighthouse.pdf](docs/lighthouse.pdf).

![Relatório do Lighthouse](docs/lighthouse.png)

| Categoria | Nota |
| --- | --- |
| Desempenho | 100 |
| Acessibilidade | 100 |
| Práticas recomendadas | 100 |
| SEO | 100 |

| Métrica | Resultado |
| --- | --- |
| FCP | 0,8 s |
| LCP | 0,8 s |
| TBT | 0 ms |
| CLS | 0,001 |
| Speed Index | 0,8 s |

O que cada métrica significa:

- **First Contentful Paint (FCP):** tempo até o primeiro texto ou imagem aparecer. Bom até 1,8 s.
- **Largest Contentful Paint (LCP):** tempo até o maior elemento visível aparecer. Indica quando o conteúdo principal carregou. Bom até 2,5 s.
- **Total Blocking Time (TBT):** soma do tempo em que o JavaScript travou a página e impediu a resposta a toques e cliques. Bom até 200 ms.
- **Cumulative Layout Shift (CLS):** quanto os elementos mudam de lugar sozinhos durante o carregamento. Bom até 0,1.
- **Speed Index (SI):** rapidez com que a área visível da página é preenchida. Bom até 3,4 s.

LCP e CLS fazem parte dos Core Web Vitals. O terceiro, **Interaction to Next Paint (INP)**, mede a demora para a tela responder às interações e só pode ser medido com uso real. No carregamento testado pelo Lighthouse, o TBT serve como aproximação.
