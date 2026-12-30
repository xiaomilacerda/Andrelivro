"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function Dandelion() {
  const flower = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const node = flower.current;
    if (!node) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      node.disabled = motion.matches;
    };
    sync();
    motion.addEventListener("change", sync);
    if (!("IntersectionObserver" in window))
      return () => motion.removeEventListener("change", sync);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("breeze");
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <button
      type="button"
      ref={flower}
      className="dandelion"
      aria-label="Soprar as sementes do dente-de-leão"
      onClick={(event) => {
        const node = event.currentTarget;
        node.classList.add("breeze");
        node.getAnimations?.({ subtree: true }).forEach((motion) => {
          motion.currentTime = 0;
          motion.play();
        });
      }}
    >
      <Image
        src="/art/flor.webp"
        alt=""
        width={500}
        height={680}
        sizes="(max-width:760px) 32vw, 245px"
      />
      {[0, 1, 2, 3, 4].map((n) => (
        <svg
          key={n}
          className={"seed seed-" + n}
          aria-hidden="true"
          viewBox="0 0 48 62"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M24 23Q24 37 16 51" strokeWidth="1.25" />
          <path
            d="M17 49Q17 56 11 60Q11 54 17 49"
            fill="#98723e"
            stroke="#806132"
          />
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + (i - 9) * 10 + " 24 23)"}
              d={
                i % 2
                  ? "M24 23Q21 14 24 5m0 3 -2 -3"
                  : "M24 23Q27 12 24 2m0 4 2 -3"
              }
            />
          ))}
        </svg>
      ))}
    </button>
  );
}
