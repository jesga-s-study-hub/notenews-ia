export const SECRET = "DESCRIPTOGRAFOU PORQUE HEIN";

export const CIPHER = {
  A: "△",
  C: "☾",
  D: "♣",
  E: "◇",
  F: "⚡",
  G: "♜",
  H: "♠",
  I: "☀",
  N: "☆",
  O: "◉",
  P: "□",
  Q: "◆",
  R: "✦",
  S: "☘",
  T: "⚑",
  U: "☂",
} as const;

export type CipherLetter = keyof typeof CIPHER;
export type Guesses = Partial<Record<CipherLetter, string>>;

export const LETTERS = (Object.keys(CIPHER) as CipherLetter[]).sort();
export const WORDS = SECRET.split(" ").map(
  (word) => word.split("") as CipherLetter[],
);

export const HINTS = [
  "A primeira palavra descreve o que você está fazendo com a mensagem.",
  `A mensagem contém ${WORDS.length} palavras.`,
  "A última palavra é uma interjeição usada em perguntas.",
  "O símbolo ♠ representa a letra H.",
  "O símbolo ◉ representa a letra O.",
] as const;

export function normalizeGuess(value: string): string {
  return value
    .toUpperCase()
    .replace(/[^A-Z]/g, "")
    .slice(0, 1);
}

export function isSolved(guesses: Guesses): boolean {
  return LETTERS.every((letter) => guesses[letter] === letter);
}
