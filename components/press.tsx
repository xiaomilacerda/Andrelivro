"use client";

import Image from "next/image";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useRef, useState } from "react";

const id = "DlKDlWARlrs";
const youtube = "https://www.youtube.com/watch?v=" + id;
const title = "Os 35 anos do Instituto do Câncer Infantil";

export function Press() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [fallback, setFallback] = useState(false);
  return (
    <div className="press" id="imprensa">
      <a
        className="press-story"
        href={youtube}
        target="_blank"
        rel="noopener noreferrer"
        aria-haspopup="dialog"
        onClick={(event) => {
          if (
            event.ctrlKey ||
            event.shiftKey ||
            event.metaKey ||
            event.altKey ||
            !dialog.current?.showModal
          )
            return;
          event.preventDefault();
          dialog.current.showModal();
          setPlaying(true);
        }}
      >
        <span className="press-cover">
          <Image
            alt=""
            fill
            sizes="(max-width: 520px) 32vw, 174px"
            src={
              fallback
                ? "/art/14.webp"
                : "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"
            }
            style={{ objectPosition: fallback ? "50% 12%" : "center" }}
            onError={() => setFallback(true)}
          />
          <span>
            <Play size={15} fill="currentColor" aria-hidden="true" />
          </span>
        </span>
        <span className="press-caption">
          <span>Rio Grande Record</span>
          <strong>{title}</strong>
          <span>Assistir à entrevista</span>
        </span>
      </a>
      <a
        className="press-ig"
        target="_blank"
        rel="noopener noreferrer"
        href="https://www.instagram.com/p/DajQyrmSPef/"
      >
        Ver outra reportagem no Instagram{" "}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <dialog
        ref={dialog}
        className="press-dialog"
        aria-labelledby="press-heading"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setPlaying(false)}
      >
        <div>
          <div className="press-bar">
            <strong id="press-heading">
              André Brunetto no Rio Grande Record
            </strong>
            <button
              type="button"
              aria-label="Fechar vídeo"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" />
            </button>
          </div>
          {playing && (
            <iframe
              src={
                "https://www.youtube-nocookie.com/embed/" +
                id +
                "?autoplay=1&playsinline=1&rel=0"
              }
              title={title + " — entrevista com André Brunetto"}
              referrerPolicy="strict-origin-when-cross-origin"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
          <div className="press-foot">
            <a href={youtube} target="_blank" rel="noopener noreferrer">
              Abrir no YouTube <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}
