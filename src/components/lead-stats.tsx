"use client";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Cifras de Coordinación y liderazgo con el mismo lenguaje del video del hero:
// marco de cámara (REC + timecode), número que sube con máscara, línea naranja y palabras clave en chips.
type Stat = { value: number; suffix: string; label: string; tags: string[] };

const ease = [0.22, 1, 0.36, 1] as const;

function Counter({ to, start, delay }: { to: number; start: boolean; delay: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const controls = animate(0, to, { duration: 1.4, delay, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [start, to, delay]);
  return <>{n}</>;
}

function Timecode({ run }: { run: boolean }) {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    if (!run) return;
    const t0 = performance.now();
    const id = window.setInterval(() => setFrames(Math.floor(((performance.now() - t0) / 1000) * 30)), 1000 / 30);
    return () => window.clearInterval(id);
  }, [run]);
  const ff = frames % 30, s = Math.floor(frames / 30) % 60, m = Math.floor(frames / 1800) % 60;
  const p = (v: number) => String(v).padStart(2, "0");
  return <span className="ml-stats-tc" aria-hidden="true">00:{p(m)}:{p(s)}:{p(ff)}</span>;
}

export function LeadStats({ stats, aria }: { stats: Stat[]; aria: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduce = useReducedMotion();
  const go = inView || !!reduce;
  const step = 0.45;

  return (
    <div ref={ref} className="ml-stats" role="group" aria-label={aria}>
      <span className="ml-stats-corner tl" aria-hidden="true" /><span className="ml-stats-corner tr" aria-hidden="true" />
      <span className="ml-stats-corner bl" aria-hidden="true" /><span className="ml-stats-corner br" aria-hidden="true" />
      <div className="ml-stats-bar" aria-hidden="true"><span className="ml-stats-rec"><i />REC</span><Timecode run={inView && !reduce} /></div>
      <ol className="ml-stats-list">
        {stats.map((s, i) => {
          const d = reduce ? 0 : i * step;
          return (
            <li key={s.label}>
              <p className="ml-stats-index" aria-hidden="true">
                {String(i + 1).padStart(2, "0")} / {String(stats.length).padStart(2, "0")}
                <span>{stats.map((_, j) => <motion.i key={j} initial={false} animate={{ opacity: go && j <= i ? 1 : 0.25 }} transition={{ delay: d + 0.1 }} />)}</span>
              </p>
              <div className="ml-stats-mask">
                <motion.strong initial={reduce ? false : { y: "105%" }} animate={go ? { y: "0%" } : undefined} transition={{ duration: 0.7, delay: d, ease }}>
                  {reduce ? s.value : <Counter to={s.value} start={go} delay={d} />}{s.suffix}
                </motion.strong>
              </div>
              <motion.span className="ml-stats-line" aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} animate={go ? { scaleX: 1 } : undefined} transition={{ duration: 0.6, delay: d + 0.35, ease }} />
              <motion.p className="ml-stats-label" initial={reduce ? false : { opacity: 0, y: 10 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.5, delay: d + 0.45 }}>{s.label}</motion.p>
              <ul className="ml-stats-tags">
                {s.tags.map((tag, k) => (
                  <motion.li key={tag} initial={reduce ? false : { opacity: 0, scale: 0.85 }} animate={go ? { opacity: 1, scale: 1 } : undefined} transition={{ duration: 0.35, delay: d + 0.65 + k * 0.12, ease }}>{tag}</motion.li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// "15+ años" del inicio: misma entrada que las cifras (máscara + conteo + línea naranja).
export function HeroYears({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const go = inView || !!reduce;
  return (
    <p ref={ref} className="ml-hero-years">
      <span className="ml-stats-mask">
        <motion.strong initial={reduce ? false : { y: "105%" }} animate={go ? { y: "0%" } : undefined} transition={{ duration: 0.7, delay: 0.2, ease }}>
          {reduce ? value : <Counter to={value} start={go} delay={0.2} />}{suffix}
        </motion.strong>
      </span>
      <motion.span className="ml-stats-line" aria-hidden="true" initial={reduce ? false : { scaleX: 0 }} animate={go ? { scaleX: 1 } : undefined} transition={{ duration: 0.6, delay: 0.55, ease }} />
      <motion.span className="ml-hero-years-label" initial={reduce ? false : { opacity: 0, y: 8 }} animate={go ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.5, delay: 0.7 }}>{label}</motion.span>
    </p>
  );
}
