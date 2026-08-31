"use client";

import { useCallback, useRef, useState } from "react";

type Particle = {
  id: number;
  x: number;
  y: number;
  color: string;
  shape: "square" | "pill" | "triangle";
  size: number;
  dx: number;
  dy: number;
  rotation: number;
  delay: number;
};

const COLORS = ["coral", "lilac", "mint", "sun"] as const;
const SHAPES: Particle["shape"][] = ["square", "pill", "triangle"];
const PARTICLES_PER_BURST = 26;

function createBurst(x: number, y: number, burstId: number): Particle[] {
  return Array.from({ length: PARTICLES_PER_BURST }, (_, index) => {
    const angle = (360 / PARTICLES_PER_BURST) * index + ((burstId * 13) % 20);
    const distance = 70 + ((burstId * 17 + index * 9) % 130);
    const radians = (angle * Math.PI) / 180;

    return {
      id: burstId * PARTICLES_PER_BURST + index,
      x,
      y,
      color: COLORS[(burstId + index) % COLORS.length],
      shape: SHAPES[(burstId + index) % SHAPES.length],
      size: 6 + ((burstId * 3 + index) % 7),
      dx: Math.cos(radians) * distance,
      dy: Math.sin(radians) * distance,
      rotation: 180 + ((burstId + index) % 4) * 90,
      delay: (index % 5) * 18,
    };
  });
}

export default function Home() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [bursts, setBursts] = useState(0);
  const nextBurst = useRef(0);

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if ((event.target as HTMLElement).closest("button")) {
        return;
      }

      const burstId = nextBurst.current;
      nextBurst.current += 1;
      const newParticles = createBurst(event.clientX, event.clientY, burstId);

      setParticles((current) => [...current, ...newParticles]);
      setBursts((current) => current + 1);

      window.setTimeout(() => {
        setParticles((current) =>
          current.filter((particle) => !newParticles.some(({ id }) => id === particle.id)),
        );
      }, 1500);
    },
    [],
  );

  const reset = () => {
    setParticles([]);
    setBursts(0);
  };

  return (
    <main className="stage" onPointerDown={handlePointerDown}>
      <div className="stage-grid" aria-hidden="true" />
      <div className="orb orb-coral" aria-hidden="true" />
      <div className="orb orb-lilac" aria-hidden="true" />

      <header className="topbar">
        <p className="wordmark">
          <span className="wordmark-mark" aria-hidden="true">✦</span>
          confetti / playground
        </p>
        <button className="reset-button" type="button" onClick={reset}>
          <span aria-hidden="true">↺</span>
          Reset stage
        </button>
      </header>

      <section className="hero" aria-labelledby="page-title">
        <p className="eyebrow">A tiny moment of joy</p>
        <h1 id="page-title">
          Make a little
          <span>noise.</span>
        </h1>
        <p className="instruction">Click anywhere to make the moment yours.</p>
      </section>

      <aside className="counter" aria-live="polite" aria-label={`${bursts} celebrations`}>
        <span className="counter-label">Celebrations</span>
        <strong>{String(bursts).padStart(2, "0")}</strong>
        <span className="counter-note">{bursts === 0 ? "Waiting for your spark" : bursts === 1 ? "That was a good one" : "Keep going"}</span>
      </aside>

      <p className="footer-note">Every click lands differently <span aria-hidden="true">↗</span></p>

      <div className="particle-layer" aria-hidden="true">
        {particles.map((particle) => (
          <span
            className={`particle particle-${particle.color} particle-${particle.shape}`}
            key={particle.id}
            style={{
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.shape === "pill" ? particle.size * 1.8 : particle.size,
              ["--dx" as string]: `${particle.dx}px`,
              ["--dy" as string]: `${particle.dy}px`,
              ["--rotation" as string]: `${particle.rotation}deg`,
              ["--delay" as string]: `${particle.delay}ms`,
            }}
          />
        ))}
      </div>
    </main>
  );
}
