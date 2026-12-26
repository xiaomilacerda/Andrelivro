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
  return (
    <div className="gallery reveal" role="region" aria-label="Fotos do Esphera">
      <div className="frame">
        <Image
          key={i}
          fill
          src={"/art/" + photos[i][0] + ".webp"}
          sizes="(max-width:760px) 90vw, 44vw"
          alt={photos[i][1] + " no Esphera"}
        />
      </div>
      <div className="controls">
        <button
          aria-label="Foto anterior"
          onClick={() => set((i + photos.length - 1) % photos.length)}
        >
          <ArrowLeft />
        </button>
        <span aria-live="polite">
          {photos[i][1]} · {i + 1}/{photos.length}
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
export function Reading() {
  const [second, set] = useState(false);
  return (
    <div className="reading">
      <blockquote aria-live="polite">
        {second
          ? "“No fim das contas, viver é mover-se. E mover-se bem é uma escolha diária.”"
          : "“O que realmente determina nosso destino?”"}
      </blockquote>
      <button className="link" onClick={() => set(!second)}>
        {second ? "Voltar ao primeiro trecho" : "Ler outro trecho"}{" "}
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
