'use client';

import { useState } from 'react';

type Pair = [string, string];

/**
 * Botones de herramientas: al pasar el cursor, enfocar o tocar, el botón
 * invierte sus colores con un barrido y se despliega su descripción con un
 * deslizamiento tipo "wipe".
 */
export function ToolChips({ items, aria, hint }: { items: Pair[]; aria: string; hint: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [alignRight, setAlignRight] = useState(false);
  // Si la descripción no cabe a la derecha del botón, se alinea al borde derecho.
  const show = (i: number, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    setAlignRight(r.left + Math.min(300, window.innerWidth - 32) > window.innerWidth - 16);
    setActive(i);
  };
  return (
    <div className="tool-chips" role="group" aria-label={aria} onMouseLeave={() => setActive(null)}>
      <p className="tool-chips-hint">{hint}</p>
      <ul>
        {items.map(([name, desc], i) => {
          const id = `tool-chip-${i}`;
          const on = active === i;
          return (
            <li key={name} className={on ? (alignRight ? 'is-on is-right' : 'is-on') : undefined}>
              <button
                type="button"
                aria-expanded={on}
                aria-describedby={id}
                onMouseEnter={(e) => show(i, e.currentTarget)}
                onFocus={(e) => show(i, e.currentTarget)}
                onBlur={() => setActive(null)}
                onClick={(e) => show(i, e.currentTarget)}
              >
                <span className="tool-chip-label">{name}</span>
              </button>
              <span id={id} role="tooltip" className="tool-chip-tip"><span>{desc}</span></span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
