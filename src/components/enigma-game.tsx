"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  CIPHER,
  HINTS,
  LETTERS,
  WORDS,
  isSolved,
  normalizeGuess,
  type CipherLetter,
  type Guesses,
} from "@/lib/enigma";

export function EnigmaGame() {
  const [guesses, setGuesses] = useState<Guesses>({});
  const [hintCount, setHintCount] = useState(0);
  const [message, setMessage] = useState("");
  const [solved, setSolved] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);
  const puzzleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (solved) {
      successRef.current?.focus({ preventScroll: true });
      successRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
  }, [solved]);

  function updateGuess(letter: CipherLetter, input: HTMLInputElement) {
    const value = normalizeGuess(input.value);
    const nextGuesses = { ...guesses, [letter]: value };
    setGuesses(nextGuesses);
    setMessage("");
    setSolved(false);

    if (!value) return;

    const inputs = Array.from(
      puzzleRef.current?.querySelectorAll<HTMLInputElement>("input") ?? [],
    );
    const currentIndex = inputs.indexOf(input);
    const orderedInputs = [
      ...inputs.slice(currentIndex + 1),
      ...inputs.slice(0, currentIndex),
    ];
    const nextEmpty = orderedInputs.find(
      (field) => !nextGuesses[field.dataset.letter as CipherLetter],
    );
    nextEmpty?.focus();
  }

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const correct = isSolved(guesses);
    setSolved(correct);
    setMessage(
      correct
        ? ""
        : "🔒 Ainda existem símbolos incorretos ou não decifrados. Tente novamente!",
    );
  }

  function resetGame() {
    setGuesses({});
    setHintCount(0);
    setMessage("");
    setSolved(false);
  }

  return (
    <div className="game">
      <section
        className="alphabet-reference"
        aria-labelledby="alphabet-heading"
      >
        <h2 id="alphabet-heading">Alfabeto de apoio</h2>
        <div
          className="alphabet-letters"
          aria-label="Símbolos e letras correspondentes"
        >
          {LETTERS.map((letter) => (
            <div
              className="reference-pair"
              key={letter}
              aria-label={`${CIPHER[letter]} representa ${letter}`}
            >
              <span className="symbol" aria-hidden="true">
                {`${CIPHER[letter]}\uFE0E`}
              </span>
              <span className="reference-letter" aria-hidden="true">
                {letter}
              </span>
            </div>
          ))}
        </div>
      </section>
      <form onSubmit={checkAnswer} aria-labelledby="puzzle-heading">
        <div className="puzzle-heading-row">
          <h2 id="puzzle-heading">Descubra a mensagem</h2>
          <button
            type="button"
            className="hint-button"
            aria-controls="hint"
            onClick={() =>
              setHintCount((count) => Math.min(count + 1, HINTS.length))
            }
          >
            Dica
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18h6M10 22h4M9 15c0-2-4-3-4-7a7 7 0 0 1 14 0c0 4-4 5-4 7v1H9z" />
            </svg>
          </button>
        </div>
        <div
          className="words"
          id="puzzle"
          ref={puzzleRef}
          role="group"
          aria-label="Mensagem cifrada"
        >
          {WORDS.map((word, wordIndex) => (
            <div
              className="word"
              key={wordIndex}
              role="group"
              aria-label={`Palavra ${wordIndex + 1}`}
            >
              {word.map((letter, letterIndex) => (
                <label className="tile" key={letterIndex}>
                  <span className="symbol" aria-hidden="true">
                    {`${CIPHER[letter]}\uFE0E`}
                  </span>
                  <input
                    data-letter={letter}
                    aria-label={`Palavra ${wordIndex + 1}, letra ${letterIndex + 1}: símbolo ${CIPHER[letter]}`}
                    autoComplete="off"
                    autoCapitalize="characters"
                    spellCheck={false}
                    maxLength={1}
                    value={guesses[letter] ?? ""}
                    onChange={(event) =>
                      updateGuess(letter, event.currentTarget)
                    }
                  />
                </label>
              ))}
            </div>
          ))}
        </div>
        <div className="actions">
          <button type="submit">Decifrar mensagem</button>
          <button type="button" className="secondary" onClick={resetGame}>
            Limpar
          </button>
        </div>
      </form>
      <div className="hint" id="hint" role="status">
        {hintCount > 0 ? `💡 ${HINTS[hintCount - 1]}` : ""}
      </div>
      <div id="message" role="status">
        {message}
      </div>
      {solved && (
        <div
          className="success"
          id="success"
          ref={successRef}
          tabIndex={-1}
          aria-labelledby="success-heading"
        >
          <div className="reward-emoji" aria-hidden="true">
            🎉
          </div>
          <h2 id="success-heading">Missão cumprida!</h2>
          <p>Você decifrou a mensagem secreta!</p>
        </div>
      )}
    </div>
  );
}
