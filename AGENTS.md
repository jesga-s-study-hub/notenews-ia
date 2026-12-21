# Instruções para agentes — notenews-ia

Este arquivo é a fonte central de contexto e instruções do projeto. Consulte-o
antes de alterar o código e atualize-o quando funcionalidades, arquitetura ou
comandos mudarem. Confirme os detalhes nos arquivos atuais; não trate documentação
histórica como evidência de comportamento ou resultados de verificações.

## Comunicação e colaboração

- A desenvolvedora tem experiência em React, TypeScript, Next.js, Node.js, NestJS e
  PostgreSQL. Evite explicar conceitos básicos sem necessidade.
- Questione decisões quando houver alternativas melhores e explique decisões
  arquiteturais relevantes. Sugira melhorias sem implementar funcionalidades
  extras sem autorização.
- Priorize código limpo, legível, tipado e sustentável. Respeite as convenções
  existentes e seja rigoroso em revisões.
- Ao configurar ferramentas, siga a documentação oficial da versão instalada.
  Confira as versões com `npm ls` e valide as opções na CLI local quando aplicável.
- Informe o que mudou, como foi validado e eventuais limitações. Nunca invente
  resultados de testes ou verificações.

## Produto e escopo atual

A página `/` é uma tela **Em construção**, preparando um novo site para estudos
com agentes IA. A frase principal é “Estamos nesse exato momento construindo um
site novo para facilitar meus estudos com agentes IA”.

- Visual sombrio inspirado em jogos retrô: preto, roxo, textura de scanlines,
  cenário vetorial em pixel art com lua, ruínas e caveira.
- Cabeçalho com assinatura “jesga” e “Construindo um novo mundo”; conteúdo
  centralizado com título “Em construção”, frase principal e aviso “A próxima
  aventura começa em breve.”. O crédito “Feito por Jesga <3” no rodapé é um
  link para `https://www.jessicamarquesdev.com.br/`, aberto na mesma aba,
  com sublinhado e foco visível para navegação por teclado.
- A barra segmentada é decorativa: os quatro primeiros segmentos ficam acesos
  e o quinto pisca. Panes periódicas de deslocamento e brilho afetam a barra,
  que depois volta ao normal. Não representa progresso real nem carregamento de dados. Não há botões
  na página atual.
- Ao carregar, uma camada decorativa de sangue pixelado desce até metade da
  altura da tela, permanece por alguns segundos e sobe até desaparecer.
  A sequência CSS dura seis segundos, acontece uma vez por carregamento e é
  desativada com `prefers-reduced-motion: reduce`.
- Os metadados usam o título `Em construção | Jesga` e a frase principal como
  descrição. O documento mantém `lang="pt-BR"`.
- Página e layout são Server Components. Não há estado, APIs, persistência ou
  dependências externas de imagens e fontes na tela atual.
- O jogo anterior e seus testes foram removidos; o código atual contém apenas
  a tela Em construção.

## Stack e ambiente

- Node.js `>=22.18.0`; `.nvmrc` seleciona a linha 22.
- npm, com `package-lock.json` versionado. Use `npm ci` para instalação reproduzível.
- Next.js `16.2.12` e `eslint-config-next` `16.2.12`, ambos fixados.
- React e React DOM `^19.2.0`; TypeScript `^5.9.0`.
- App Router, módulos ESM (`"type": "module"`) e Turbopack. `next.config.ts`
  define a raiz do Turbopack como a pasta do projeto.
- TypeScript estrito, sem arquivos JavaScript, resolução de módulos `bundler` e
  alias `@/*` para `src/*`.
- CSS global puro, sem Tailwind ou biblioteca de componentes.
- ESLint 9 com configuração flat, presets de Core Web Vitals e TypeScript do
  Next.js; Prettier 3 para formatação e `eslint-config-prettier` para evitar
  conflitos entre as regras do ESLint e a formatação.

## Mapa do código

| Arquivo               | Responsabilidade                                                          |
| --------------------- | ------------------------------------------------------------------------- |
| `src/app/layout.tsx`  | Layout raiz, import do CSS, `lang="pt-BR"` e metadados pela Metadata API. |
| `src/app/page.tsx`    | Server Component da tela Em construção, com cenário SVG e rodapé.         |
| `src/app/globals.css` | Visual retrô, cenário, animação de sangue e adaptações responsivas.       |
| `next.config.ts`      | Configuração do Next.js e raiz do Turbopack.                              |
| `tsconfig.json`       | Tipagem estrita, alias e inclusão dos tipos gerados pelo Next.js.         |
| `eslint.config.mjs`   | Configuração de lint e arquivos ignorados.                                |
| `.prettierrc.json`    | Convenções de formatação.                                                 |
| `README.md`           | Apresentação, execução e contexto da migração.                            |

## Regras e cuidados ao alterar

- Preserve página e layout como Server Components enquanto não houver interação
  que exija estado ou acesso ao navegador.
- Mantenha textos de interface em português e nomes de código em inglês.
- Preserve a responsividade, o contraste e o suporte a movimento reduzido.
- A animação de sangue é decorativa, tem `aria-hidden` e não bloqueia cliques.
  Preserve o limite de metade da viewport e a execução única por carregamento.
- `BLOOD_EDGE` define o contorno pixelado em SVG; `.blood-intro` ocupa `50svh`.
  O keyframe `blood-bath` desce entre 0% e 22%, permanece até 65% e recolhe
  até 100%, terminando com `visibility: hidden`. Não adicione repetição contínua.
- `HauntedLandscape` é um componente local de `src/app/page.tsx`; o cenário,
  a lua, as estrelas e o sangue são decorativos e ficam fora da árvore acessível.
- Preserve a paleta das variáveis CSS, a tipografia local Courier e o breakpoint
  de `500px`. As scanlines usam `body::after` sem interceptar eventos de ponteiro.
- A barra usa apenas CSS: `loading-blink` alterna a opacidade de uma camada
  no pseudo-elemento `::after` do quinto segmento a cada 0,6 segundo, evitando
  animar a cor de fundo. `loading-glitch` aplica panes em um ciclo de 9,6 segundos.
  Os quatro primeiros segmentos permanecem acesos e os demais ficam apagados.
  Com `prefers-reduced-motion: reduce`, ambas as animações param e os cinco
  primeiros segmentos ficam acesos, sem pane.
- Não edite artefatos gerados como `.next/`, `node_modules/`, `next-env.d.ts` ou
  `tsconfig.tsbuildinfo`. Não sobrescreva alterações preexistentes.

Em pull requests, `.github/workflows/quality.yml` executa `npm run lint`,
`npm run format:check` e `npm run test` em paralelo no GitHub Actions. Cada job usa o Node.js
do `.nvmrc` e instala as dependências com `npm ci` e `HUSKY=0`.

O `vercel.json` permite deploys automáticos via Git somente na `main`.
Mantenha essa configuração nas branches para evitar previews da Vercel.

## Comandos

```bash
nvm use
npm ci
npm run dev
```

O servidor local usa normalmente `http://localhost:3000`.

O script `prepare` instala os hooks do Husky durante o `npm ci`. Antes de cada
commit, `.husky/pre-commit` executa o lint-staged conforme o `package.json`.
Somente arquivos em stage são verificados, sem correções automáticas. O ESLint
exige zero avisos em JavaScript e TypeScript e o Prettier verifica a formatação
dos formatos reconhecidos, respeitando o `.prettierignore`.

| Comando                | Finalidade                                                                       |
| ---------------------- | -------------------------------------------------------------------------------- |
| `npm run dev`          | Executar Next.js em desenvolvimento.                                             |
| `npm run build`        | Gerar o build de produção.                                                       |
| `npm test`             | Gerar o build e rodar os testes HTTP do Vitest.                                  |
| `npm start`            | Servir um build de produção já gerado.                                           |
| `npm run lint`         | Executar ESLint com zero avisos permitidos.                                      |
| `npm run typecheck`    | Gerar tipos de rotas com `next typegen` e executar `tsc --noEmit`.               |
| `npm run format:check` | Verificar formatação com Prettier.                                               |
| `npm run format`       | Aplicar Prettier ao projeto inteiro; revise o diff para evitar mudanças alheias. |

## Validação

Para alterações de código, execute as verificações pertinentes. A sequência
completa disponível é:

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
```

O lint é separado do build. O `npm test` executa o build e o Vitest 5.
Em `tests/routes.test.ts`, a suíte inicia o Next.js em uma porta local dinâmica,
valida o status 200 e a mensagem do cabeçalho de `/` e o 404 de uma rota
inexistente. O `afterAll` encerra o servidor e a aplicação mesmo em caso de falha.
Não há suíte de navegador. Ao alterar a tela,
valide também no navegador: animação na entrada e retirada, viewport pequena,
legibilidade e preferência de movimento reduzido. Para mudanças apenas de
documentação, confira conteúdo, referências, diff e formatação dos arquivos
alterados; não é necessário criar testes de código.

O README registra alertas de dependências encontrados na migração. Esse registro
é histórico, não uma auditoria atual. Se a tarefa envolver dependências ou
publicação, execute `npm audit` para avaliar o estado naquele momento; não
considere um build bem-sucedido como evidência de ausência de vulnerabilidades.

## Compatibilidade entre agentes

`CLAUDE.md` importa este arquivo com `@AGENTS.md`. Mantenha as instruções de
projeto aqui para evitar cópias divergentes entre agentes.
