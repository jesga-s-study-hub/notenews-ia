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
- Informe o que mudou, como foi validado e eventuais limitações. Nunca invente
  resultados de testes ou verificações.

## Produto e escopo atual

**O Enigma Secreto** é um projeto de estudos do curso Dev IA, migrado de HTML
para Next.js. Apesar do nome do repositório, o código atual implementa um jogo de
substituição de símbolos por letras; não há funcionalidades de notícias ou
integração com modelos de IA.

- A única página implementada é `/`, com título, instruções, jogo e crédito
  “Feito por Jesga <3”. Interface e metadados estão em português brasileiro.
- A mensagem fixa é `DESCRIPTOGRAFOU PORQUE HEIN`, dividida em três palavras.
- O alfabeto de apoio exibe os 16 símbolos usados na mensagem e suas letras
  correspondentes, ordenadas alfabeticamente.
- Cada ocorrência de um símbolo tem um campo de resposta abaixo dele. Respostas
  são compartilhadas por letra: editar uma ocorrência atualiza todas as iguais.
- A entrada aceita uma única letra de `A` a `Z`, convertida para maiúscula;
  números, pontuação e caracteres acentuados são removidos, sem transliteração.
- Ao preencher uma letra válida, o foco segue para o próximo campo cuja letra
  ainda esteja vazia, voltando ao início da mensagem quando necessário.
- “Decifrar mensagem” valida a solução no envio do formulário. Respostas
  incompletas ou incorretas exibem uma mensagem de tentativa; acertar exibe
  “Missão cumprida!”. Não há conclusão automática ao preencher o último campo.
- Editar uma resposta limpa o aviso anterior e o estado de vitória.
- “Dica” avança por cinco dicas, mostrando apenas a atual e permanecendo na
  última quando a sequência termina. As dicas cobrem a primeira palavra, a
  quantidade de palavras, a última palavra e os símbolos de H e O.
- “Limpar” apaga respostas, dicas, aviso e vitória.
- Todo o estado vive em memória no navegador. Recarregar reinicia a partida.
  Não há backend próprio, API, autenticação, banco de dados, armazenamento local
  ou variáveis de ambiente necessárias para o funcionamento atual.
- A solução e a validação são entregues ao cliente. O jogo é educativo e não
  oferece proteção contra inspeção da resposta pelo navegador.

## Stack e ambiente

- Node.js `>=22.18.0`; `.nvmrc` seleciona a linha 22.
- npm, com `package-lock.json` versionado. Use `npm ci` para instalação reproduzível.
- Next.js `16.2.12` e `eslint-config-next` `16.2.12`, ambos fixados.
- React e React DOM `^19.2.0`; TypeScript `^5.9.0`.
- App Router, módulos ESM (`"type": "module"`) e Turbopack. `next.config.ts`
  define a raiz do Turbopack como a pasta do projeto.
- TypeScript estrito, sem arquivos JavaScript, resolução de módulos `bundler` e
  alias `@/*` para `src/*`. Extensões `.ts` em imports são permitidas para os testes.
- CSS global puro, sem Tailwind ou biblioteca de componentes.
- ESLint 9 com configuração flat, presets de Core Web Vitals e TypeScript do
  Next.js; Prettier 3 para formatação.

## Mapa do código

| Arquivo                          | Responsabilidade                                                                     |
| -------------------------------- | ------------------------------------------------------------------------------------ |
| `src/app/layout.tsx`             | Layout raiz, import do CSS, `lang="pt-BR"` e metadados pela Metadata API.            |
| `src/app/page.tsx`               | Server Component da página inicial; compõe cabeçalho, jogo e rodapé.                 |
| `src/app/globals.css`            | Tokens de cor, layout, campos, botões, foco e adaptações para telas pequenas.        |
| `src/components/enigma-game.tsx` | Client Component com estado, eventos, formulário, dicas, foco e vitória.             |
| `src/lib/enigma.ts`              | Mensagem, cifra, tipos, palavras, dicas e funções puras de normalização e validação. |
| `src/lib/enigma.test.ts`         | Testes de regras com `node:test` e `node:assert/strict`.                             |
| `next.config.ts`                 | Configuração do Next.js e raiz do Turbopack.                                         |
| `tsconfig.json`                  | Tipagem estrita, alias e inclusão dos tipos gerados pelo Next.js.                    |
| `eslint.config.mjs`              | Configuração de lint e arquivos ignorados.                                           |
| `.prettierrc.json`               | Convenções de formatação.                                                            |
| `README.md`                      | Apresentação, execução e contexto da migração.                                       |

## Regras e cuidados ao alterar

- Preserve a página e o layout como Server Components; mantenha estado, hooks e
  acesso ao navegador na fronteira `"use client"` do jogo.
- Mantenha regras puras em `src/lib/enigma.ts`, sem dependências de React ou DOM.
- `CipherLetter` deriva das chaves de `CIPHER`; `Guesses` é um mapa parcial dessas
  letras para respostas. Não substitua esse estado por respostas independentes
  por posição, pois isso quebraria a sincronização dos símbolos repetidos.
- `LETTERS` deriva das chaves ordenadas de `CIPHER`; `WORDS` deriva de `SECRET`.
  `isSolved` exige uma resposta correta para **todas** as letras de `CIPHER`.
- Ao trocar a mensagem, ajuste a cifra para cobrir exatamente as letras usadas,
  mantenha símbolos únicos e revise dicas e testes. O cast usado na construção
  de `WORDS` não valida essa correspondência em tempo de execução.
- Preserve nomes acessíveis dos campos, agrupamentos por palavra, formulário
  semântico e regiões `role="status"` para dicas e mensagens.
- Na vitória, o painel recebe foco e rolagem; a rolagem respeita
  `prefers-reduced-motion`. Preserve também os estilos de `:focus-visible`.
- Os símbolos usam o seletor Unicode `\uFE0E` e `font-variant-emoji: text` para
  favorecer apresentação textual. Evite remover isso inadvertidamente.
- Preserve a identidade visual atual: fundo preto, textos brancos e destaque
  roxo via variáveis CSS. O breakpoint de `500px` e os ajustes para palavras
  longas precisam ser considerados ao alterar o tabuleiro ou a frase.
- Siga o estilo existente: componentes funcionais, imports de tipos explícitos,
  nomes em inglês no código e textos de interface em português.
- Não edite artefatos gerados como `.next/`, `node_modules/`, `next-env.d.ts` ou
  `tsconfig.tsbuildinfo`. Altere dependências e lockfile apenas quando necessário
  para a tarefa. Não sobrescreva alterações preexistentes da desenvolvedora.

## Comandos

```bash
nvm use
npm ci
npm run dev
```

O servidor local usa normalmente `http://localhost:3000`.

| Comando                | Finalidade                                                                        |
| ---------------------- | --------------------------------------------------------------------------------- |
| `npm run dev`          | Executar Next.js em desenvolvimento.                                              |
| `npm run build`        | Gerar o build de produção.                                                        |
| `npm start`            | Servir um build de produção já gerado.                                            |
| `npm run lint`         | Executar ESLint com zero avisos permitidos.                                       |
| `npm run typecheck`    | Gerar tipos de rotas com `next typegen` e executar `tsc --noEmit`.                |
| `npm test`             | Executar `src/lib/enigma.test.ts` com o runner nativo do Node e remoção de tipos. |
| `npm run format:check` | Verificar formatação com Prettier.                                                |
| `npm run format`       | Aplicar Prettier ao projeto inteiro; revise o diff para evitar mudanças alheias.  |

## Validação

Para alterações de código, execute as verificações pertinentes. A sequência
completa disponível é:

```bash
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

O lint é separado do build. Os testes atuais cobrem correspondência entre cifra
e mensagem, unicidade dos símbolos, número de palavras, dica de contagem,
validação da solução e normalização de entradas. O script de teste aponta para
um arquivo específico; ajuste-o se adicionar novos arquivos de teste.

Não há suíte de interface ou testes end-to-end configurados. Ao alterar interação
ou layout, valide também no navegador: sincronização das letras, avanço de foco,
envio por teclado, erro e vitória, limite de dicas, limpeza e telas pequenas.
Para mudanças apenas de documentação, confira conteúdo, referências, diff e
formatação dos arquivos alterados; não é necessário criar testes de código.

O README registra alertas de dependências encontrados na migração. Esse registro
é histórico, não uma auditoria atual. Se a tarefa envolver dependências ou
publicação, execute `npm audit` para avaliar o estado naquele momento; não
considere um build bem-sucedido como evidência de ausência de vulnerabilidades.

## Compatibilidade entre agentes

`CLAUDE.md` importa este arquivo com `@AGENTS.md`. Mantenha as instruções de
projeto aqui para evitar cópias divergentes entre agentes.
