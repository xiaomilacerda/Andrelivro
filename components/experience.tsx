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
    source: "Página 33",
    title: "Começar a mudar",
    lines: [
      "“Não quero que você precise de um diagnóstico para começar a mudar. Não quero que espere por um susto para entender o que realmente importa.”",
    ],
  },
  {
    source: "Página 32",
    title: "Em um instante",
    lines: [
      "“Durante esse período, entendi na prática algo que sempre soube na teoria: a vida pode mudar em um instante. E quando isso acontece, tudo aquilo que parecia importante perde o sentido, dando espaço para o que realmente importa.”",
    ],
  },
  {
    source: "Página 139",
    title: "Compartilhar o conhecimento",
    lines: [
      "“A verdadeira transformação nasce do conhecimento, e o conhecimento precisa ser acessível, vivido e compartilhado.”",
    ],
  },
  {
    source: "Página 88",
    title: "O tempo que vivemos",
    lines: [
      "“Porque, no final, o que realmente importa não é exatamente quanto tempo vivemos, mas como escolhemos viver esse tempo.”",
    ],
  },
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
      <div className="passage-nav">
        <button
          type="button"
          aria-label="Trecho anterior"
          onClick={() =>
            setIndex((index + passages.length - 1) % passages.length)
          }
        >
          <ArrowLeft size={18} />
        </button>
        <span>
          {index + 1} de {passages.length}
        </span>
        <button
          type="button"
          aria-label="Próximo trecho"
          onClick={() => setIndex((index + 1) % passages.length)}
        >
          <ArrowRight size={18} />
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div key={index} className="passage">
          <small>{passages[index].source}</small>
          <h3>{passages[index].title}</h3>
          <blockquote>
            {passages[index].lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </blockquote>
          <cite>André Brunetto · A Jornada em Busca da Cura</cite>
        </div>
      </div>
    </div>
  );
}
