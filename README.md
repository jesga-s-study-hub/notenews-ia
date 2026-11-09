# O Enigma Secreto — notenews-ia

Projeto de estudos do curso Dev IA: jogo de substituição de símbolos por letras,
migrado do HTML original para **Next.js 16.2.12**, React 19 e TypeScript.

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
- `src/app/globals.css`: fundo preto, textos brancos, destaques roxos e layout responsivo.
- `src/components/enigma-game.tsx`: fronteira `"use client"` para estado, eventos e foco.
- `src/lib/enigma.ts`: alfabeto tipado, dicas, normalização e validação da solução.
- `src/lib/enigma.test.ts`: testes das regras com o runner nativo do Node.js.

O projeto usa App Router, TypeScript estrito, imports com `@/*`, configuração flat
do ESLint com Core Web Vitals e TypeScript, e Prettier. Turbopack é o bundler
padrão do Next.js 16. O lockfile fixa as dependências instaladas; use `npm ci`
para reproduzi-las. O Next.js e seu preset ESLint estão fixados em 16.2.12.

O jogo continua inteiramente local, sem backend ou persistência: recarregar a
página reinicia a partida. A frase e a validação estão no cliente, como no projeto
original. A mensagem atual é "descriptografou porque hein".
O alfabeto de apoio mostra cada símbolo usado na mensagem com sua letra
correspondente logo abaixo. As letras são preenchidas diretamente na mensagem
cifrada, abaixo de cada símbolo; símbolos repetidos são atualizados juntos.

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
