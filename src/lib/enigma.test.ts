import assert from "node:assert/strict";
import test from "node:test";
import {
  CIPHER,
  HINTS,
  LETTERS,
  SECRET,
  WORDS,
  isSolved,
  normalizeGuess,
} from "./enigma.ts";

test("o alfabeto cobre exatamente as letras da mensagem e tem símbolos únicos", () => {
  assert.deepEqual(LETTERS, [...new Set(SECRET.replaceAll(" ", ""))].sort());
  assert.equal(new Set(Object.values(CIPHER)).size, LETTERS.length);
  assert.equal(WORDS.length, 3);
  assert.ok(HINTS[1].includes(String(WORDS.length)));
});

test("somente uma solução completa e correta conclui o jogo", () => {
  assert.equal(isSolved({}), false);
  assert.equal(isSolved({ A: "A" }), false);
  const correct = Object.fromEntries(LETTERS.map((letter) => [letter, letter]));
  assert.equal(isSolved(correct), true);
  assert.equal(isSolved({ ...correct, H: "A" }), false);
});

test("entradas aceitam somente uma letra latina maiúscula", () => {
  assert.equal(normalizeGuess("h"), "H");
  assert.equal(normalizeGuess("1!"), "");
  assert.equal(normalizeGuess(""), "");
  assert.equal(normalizeGuess("ab"), "A");
});
