"use client";

import { useEffect, useId, useRef } from "react";

// Contornos das quatro sementes já soltas na fotografia de 500 × 680.
const seeds = [
  {
    path: "M29 400 L74 402 Q93 360 143 387 L149 430 L123 448 L93 451 L82 423 L32 420Z",
    x: 105,
    y: 415,
    dx: -273,
    dy: -242,
    angle: 56,
    delay: 0,
  },
  {
    path: "M42 463 L74 445 L108 459 L149 446 L149 463 L117 468 L111 495 L76 515 L61 487 L40 492Z",
    x: 84,
    y: 475,
    dx: -245,
    dy: -196,
    angle: -18,
    delay: 510,
  },
  {
    path: "M0 469 L24 491 L59 491 L72 528 L49 547 L21 560 L0 541Z",
    x: 40,
    y: 520,
    dx: -185,
    dy: -120,
    angle: 28,
    delay: 840,
  },
  {
    path: "M172 477 L240 476 L250 501 L280 499 L280 512 L242 511 L237 543 L193 549 L172 527Z",
    x: 211,
    y: 505,
    dx: -235,
    dy: -195,
    angle: 49,
    delay: 1120,
  },
];

function blow(node: HTMLButtonElement) {
  const mobile = window.matchMedia("(max-width: 760px)").matches;
  // Limita o percurso à margem da composição, sem invadir a área de leitura.
  const book = !!node.closest(".paper");
  node.querySelectorAll<SVGGElement>("[data-seed]").forEach((layer, i) => {
    layer.getAnimations().forEach((animation) => animation.cancel());
    const { dx, dy, angle, delay } = seeds[i];
    const frames = Array.from({ length: 41 }, (_, j) => {
      const t = j / 40;
      const wind = t * t * (3 - 2 * t);
      const wave = Math.sin(t * Math.PI * 3 + i) * Math.sin(t * Math.PI);
      const x = dx * wind * (mobile ? 0.55 : book ? 0.82 : 0.45) + wave * 9;
      const y = dy * wind * (mobile ? 1.18 : 1) + wave * 22;
      return {
        transform:
          "translate(" +
          x +
          "px," +
          y +
          "px) rotate(" +
          (angle * wind + wave * 13) +
          "deg)",
        opacity: Math.min(1, (1 - t) / 0.27),
      };
    });
    layer.animate(frames, { duration: 3340 + i * 120, delay, fill: "both" });
  });
}

export function Dandelion() {
  const flower = useRef<HTMLButtonElement>(null);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const node = flower.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      node.disabled = motion.matches || typeof node.animate !== "function";
      if (node.disabled)
        node
          .getAnimations?.({ subtree: true })
          .forEach((animation) => animation.cancel());
    };
    sync();
    motion.addEventListener("change", sync);
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            ([entry]) => {
              if (entry.intersectionRatio < 0.5) return;
              observer?.disconnect();
              const image = new Image();
              image.src = "/art/flor.webp";
              const start = () => {
                if (
                  !node.disabled &&
                  node.isConnected &&
                  node.getAnimations({ subtree: true }).length === 0
                )
                  blow(node);
              };
              void image.decode().then(start, () => {});
            },
            { threshold: 0.5 },
          )
        : null;
    observer?.observe(node);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  // Atribui cada pixel a uma única camada, mesmo onde dois recortes se cruzam.
  function piece(index: number) {
    let content = <use href={"#" + id + "-photo"} />;
    for (let i = 0; i < index; i++) {
      content = (
        <g clipPath={"url(#" + id + "-outside-" + i + ")"}>{content}</g>
      );
    }
    return content;
  }

  return (
    <button
      type="button"
      ref={flower}
      className="dandelion"
      aria-label="Soprar as sementes do dente-de-leão"
      onClick={(event) => blow(event.currentTarget)}
    >
      <svg viewBox="0 0 500 680" aria-hidden="true" focusable="false">
        <defs>
          <image
            id={id + "-photo"}
            href="/art/flor.webp"
            width="500"
            height="680"
          />
          {seeds.map(({ path }, i) => (
            <clipPath key={i} id={id + "-outside-" + i}>
              <path clipRule="evenodd" d={"M0 0H500V680H0Z" + path} />
            </clipPath>
          ))}
          {seeds.map(({ path }, i) => (
            <clipPath key={i} id={id + "-inside-" + i}>
              <path d={path} />
            </clipPath>
          ))}
        </defs>
        {piece(seeds.length)}
        {seeds.map(({ x, y }, i) => (
          <g
            key={i}
            data-seed={i}
            style={{ transformOrigin: x + "px " + y + "px" }}
          >
            <g clipPath={"url(#" + id + "-inside-" + i + ")"}>{piece(i)}</g>
          </g>
        ))}
      </svg>
    </button>
  );
}
