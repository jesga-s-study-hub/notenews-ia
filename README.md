# Jesga — Em construção

Página temporária do novo site de estudos com agentes IA, feita com
**Next.js 16.2.12**, React 19 e TypeScript.

O visual se inspira em jogos retrô sombrios, com cenário em pixel art, tons de
roxo e textura de monitor antigo. Ao carregar, sangue pixelado desce até metade
da tela, permanece por alguns segundos e se recolhe. A animação dura seis segundos
e respeita a preferência de movimento reduzido.

## Executar localmente

Use Node.js **22.18 ou superior** e npm. O arquivo `.nvmrc` seleciona Node 22 com `nvm use`.

```bash
npm ci
npm run dev
```

Acesse <http://localhost:3000>. Para executar a versão de produção:

```bash
npm run build
npm start
```

## Estrutura e convenções

- `src/app/layout.tsx`: layout raiz, idioma e metadados com a Metadata API.
- `src/app/page.tsx`: página inicial como Server Component.
- `src/app/globals.css`: visual retrô responsivo e animação de entrada.
- `src/components/enigma-game.tsx`: jogo anterior preservado, fora da página inicial.
- `src/lib/enigma.ts` e `src/lib/enigma.test.ts`: regras e testes do jogo anterior.

A página atual é um Server Component sem JavaScript de interação, backend ou
persistência. O cenário usa SVG local e a animação usa CSS, sem imagens, fontes
remotas ou novas dependências.

O projeto usa App Router, TypeScript estrito, imports com `@/*`, ESLint e Prettier.
Use `npm ci` para reproduzir as dependências do lockfile.

## Verificações

```bash
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

Use `npm run format` para aplicar a formatação. O lint é executado separadamente
do build, conforme a convenção do Next.js 16.

## Dependências e segurança

A auditoria realizada na migração apontou 11 dependências com alertas
(8 moderados, 2 altos e 1 crítico), incluindo o próprio Next.js 16.2.12.
A versão solicitada foi mantida; passar no build não elimina esses alertas.
Antes de publicar, revise `npm audit` e atualize para uma versão corrigida.

## Referências oficiais

- [Instalação e requisitos do Next.js](https://nextjs.org/docs/app/getting-started/installation)
- [Server e Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Guia do Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16)
