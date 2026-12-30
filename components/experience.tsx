"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

const photos = [
  ["3", "Espaço de convivência"],
  ["2", "Encontro no salão"],
  ["0", "Almoço em equipe"],
  ["1", "Atividade em grupo"],
];
export function Gallery() {
  const [i, set] = useState(0);
  const [shown, show] = useState(0);
  return (
    <div className="gallery reveal" role="region" aria-label="Fotos do Esphera">
      <div className="frame">
        {(shown === i ? [shown] : [shown, i]).map((n) => (
          <Image
            key={n}
            className={shown === n ? "current" : "pending"}
            aria-hidden={shown !== n}
            onLoad={() => {
              if (n === i) show(n);
            }}
            onError={() => set(shown)}
            fill
            src={"/art/" + photos[n][0] + ".webp"}
            sizes="(max-width:760px) 88vw, (max-width:1400px) 43vw, 601px"
            alt={photos[n][1] + " no Esphera"}
          />
        ))}
      </div>
      <div className="controls">
        <button
          aria-label="Foto anterior"
          onClick={() => set((i + photos.length - 1) % photos.length)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {photos[shown][1]} · {shown + 1}/{photos.length}
        </span>
        <button
          aria-label="Próxima foto"
          onClick={() => set((i + 1) % photos.length)}
        >
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

const passages = [
  {
    source: "Capítulo 1 · p. 19",
    title: "O telefone tocou",
    lines: [
      "O telefone tocou no meio da tarde. Era meu pai.",
      "A voz dele, sempre firme, parecia carregada de um peso que na hora eu reconheci.",
      "— O Boromeu não está bem. Eu preciso falar contigo.",
      "O tom era diferente. Denso. Pesado. O tipo de voz que antecede uma notícia ruim.",
    ],
  },
  {
    source: "Introdução · p. 5",
    title: "O dente-de-leão",
    lines: [
      "A capa do livro, inspirada no dente-de-leão, simboliza a leveza do conhecimento sendo espalhado como sementes ao vento, levando novas possibilidades para quem busca compreender melhor a saúde e a prevenção.",
      "O fundo verde remete à natureza e à conexão com o universo, reforçando a ideia de que a cura não se limita ao corpo.",
    ],
  },
];

export function Reading() {
  const [index, setIndex] = useState(0);

  return (
    <div className="reading" id="trecho" tabIndex={-1}>
      <div className="excerpts" aria-live="polite" aria-atomic="true">
        {passages.map((passage, n) => (
          <div key={passage.source} aria-hidden={n !== index}>
            <small>{passage.source}</small>
            <h3>{passage.title}</h3>
            <blockquote>
              {passage.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </blockquote>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="link"
        onClick={() => setIndex((index + 1) % passages.length)}
      >
        {index ? "Voltar ao primeiro trecho" : "Ler outro trecho"}{" "}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
