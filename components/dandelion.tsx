"use client";

import { useEffect, useId, useRef, useState } from "react";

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

// Posição na corrente, escala, opacidade, recorte e inclinação.
const streams = [
  {
    period: 24,
    items: [
      [0.016, 0.39, 0.45, 0, -21],
      [0.32, 0.46, 0.46, 3, 151],
      [0.51, 0.31, 0.36, 0, -10],
      [0.76, 0.43, 0.51, 1, 128],
      [0.9, 0.31, 0.3, 3, 142],
    ],
  },
  {
    period: 20,
    items: [
      [0.09, 0.53, 0.6, 0, -31],
      [0.411, 0.57, 0.6, 1, 135],
      [0.72, 0.49, 0.58, 3, 167],
      [0.86, 0.43, 0.5, 0, -51],
    ],
  },
  {
    period: 17.8,
    items: [
      [0.266, 0.74, 0.71, 0, -26],
      [0.608, 0.67, 0.68, 3, 148],
      [0.947, 0.61, 0.67, 0, -13],
    ],
  },
] as const;
const flights = streams.flatMap(({ items, period }, depth) =>
  items.map(([phase, scale, alpha, cut, angle]) => ({
    phase,
    scale,
    alpha,
    cut,
    angle,
    period,
    depth,
  })),
);
const smooth = (x: number) => x * x * (3 - 2 * x);
function pose(t: number, depth: number, k: number) {
  const x = 22 + 507 * t + 5 * Math.sin(2 * Math.PI * t + depth);
  const y =
    99 -
    51 * smooth(t) +
    [16, -16, 1][depth] +
    11 * Math.sin(6.28 * t + depth * 1.6) +
    6 * Math.cos(11 * t + k * 2) +
    4 * Math.sin(21 * t + depth);
  const angle =
    13 * Math.sin(t * 10 + depth * 2 + k) + 7 * Math.sin(19 * t + 1);
  const opacity =
    smooth(Math.min(1, t / 0.18, (1 - t) / 0.18)) *
    (0.94 - 0.06 * Math.cos(12 * t + 2 * k));
  const top = Math.max(
    [29, 39, 43][depth],
    Math.min([125, 115, 118][depth], y),
  );
  return {
    transform: `translate(${x.toFixed(2)}px,${top.toFixed(2)}px) rotate(${angle.toFixed(2)}deg)`,
    opacity: +opacity.toFixed(2),
  };
}

export function SeedBreeze() {
  const id = useId().replace(/:/g, "");
  const band = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const node = band.current;
    if (!node) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let animations: Animation[] = [];
    let stopped = false;
    let visible = false,
      frame = 0,
      boost = 0,
      lastY = window.scrollY,
      previousTime = 0;
    function settle(now: number) {
      boost *= Math.pow(0.939, Math.min(64, now - previousTime) / 16.67);
      previousTime = now;
      if (boost < 0.018) boost = 0;
      for (const a of animations) a.updatePlaybackRate?.(1 + boost);
      frame = boost ? requestAnimationFrame(settle) : 0;
    }
    function scroll() {
      const delta = Math.abs(window.scrollY - lastY);
      lastY = window.scrollY;
      boost = Math.min(1.4, boost + delta * 0.006);
      if (!frame) {
        previousTime = performance.now();
        frame = requestAnimationFrame(settle);
      }
    }
    function stop() {
      window.removeEventListener("scroll", scroll);
      cancelAnimationFrame(frame);
      boost = frame = 0;
      for (const a of animations) {
        a.pause();
        a.updatePlaybackRate?.(1);
      }
    }
    function sync() {
      if (!node) return;
      node.disabled =
        reduce.matches ||
        typeof node.animate !== "function" ||
        typeof IntersectionObserver === "undefined";
      if (node.disabled || !visible || document.hidden || stopped) {
        stop();
        if (node.disabled) {
          animations.forEach((a) => a.cancel());
          animations = [];
        }
        return;
      }
      if (!animations.length) {
        animations = Array.from(
          node.querySelectorAll<SVGGElement>("[data-flight]"),
          (el, i) => {
            const { depth, period, phase } = flights[i];
            return el.animate(
              Array.from({ length: 41 }, (_, j) => pose(j / 40, depth, i)),
              {
                duration: period * 1000,
                delay: -phase * period * 1000,
                iterations: Infinity,
              },
            );
          },
        );
      }
      animations.forEach((a) => a.play());
      lastY = window.scrollY;
      window.addEventListener("scroll", scroll, { passive: true });
    }
    function toggle() {
      stopped = !stopped;
      setPaused(stopped);
      sync();
    }
    node.addEventListener("click", toggle);
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    observer?.observe(node);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    sync();
    return () => {
      stop();
      node.removeEventListener("click", toggle);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      animations.forEach((a) => a.cancel());
    };
  }, []);
  return (
    <button
      type="button"
      ref={band}
      className="seed-breeze"
      aria-label={
        paused
          ? "Retomar o movimento das sementes"
          : "Pausar o movimento das sementes"
      }
      title={paused ? "Retomar a brisa" : "Pausar a brisa"}
    >
      <svg
        viewBox="0 0 550 160"
        width="550"
        height="160"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <image
            id={id + "-print"}
            width="500"
            height="680"
            href="/art/flor.webp"
          />
          <filter id={id + "-ink"} colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 .99 0 0 0 0 .969 0 0 0 0 .88 0 0 0 1 0"
            />
            <feComponentTransfer>
              <feFuncA
                type="table"
                tableValues="0 .34 .47 .54 .585 .606 .62 .63 .64 .65 .66 .67 .68 .69 .7 .71 .72"
              />
            </feComponentTransfer>
          </filter>
          {[0, 1, 3].map((i) => (
            <clipPath key={i} id={id + "-cut" + i}>
              <path d={seeds[i].path} />
            </clipPath>
          ))}
        </defs>
        {flights.map(({ phase, depth, scale, alpha, cut, angle }, i) => (
          <g key={i} opacity={alpha}>
            <g data-flight={i} style={pose(phase, depth, i)}>
              <g
                transform={`rotate(${angle}) scale(${scale})`}
                filter={"url(#" + id + "-ink)"}
              >
                <g
                  transform={`translate(${-[107, 84, 0, 210][cut]} ${-seeds[cut].y})`}
                >
                  <use
                    href={"#" + id + "-print"}
                    clipPath={"url(#" + id + "-cut" + cut + ")"}
                  />
                </g>
              </g>
            </g>
          </g>
        ))}
      </svg>
    </button>
  );
}
