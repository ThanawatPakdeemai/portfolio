"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Each flap cycles through a few letters and lands left-to-right, like a departure board.
const FlapTitle = ({ text }: { text: string }) => {
  const [shown, setShown] = useState(text);
  const prev = useRef(text);

  useEffect(() => {
    // First paint shows the real word; the cascade only runs when the text changes.
    if (prev.current === text) return;
    prev.current = text;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let tick = 0;
    const id = setInterval(() => {
      tick++;
      setShown(
        [...text]
          .map((ch, i) =>
            tick > i * 2 + 4 || ch === " "
              ? ch
              : GLYPHS[(tick * 7 + i * 3) % GLYPHS.length],
          )
          .join(""),
      );
      if (tick > text.length * 2 + 4) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
  }, [text]);

  return (
    <h2 className="flap-row" aria-label={text}>
      {[...shown].map((ch, i) => (
        <span key={i} className="flap" aria-hidden="true">
          {ch}
        </span>
      ))}
    </h2>
  );
};

export default FlapTitle;
