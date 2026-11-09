import { EnigmaGame } from "@/components/enigma-game";

export default function HomePage() {
  return (
    <main>
      <header>
        <h1>Enigma secreto</h1>
        <p className="subtitle">
          Cada símbolo é uma letra. Use o alfabeto de apoio e descubra a
          mensagem.
        </p>
      </header>
      <EnigmaGame />
      <footer>Feito por Jesga &lt;3</footer>
    </main>
  );
}
