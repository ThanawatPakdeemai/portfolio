function strand(i: number) {
  return `M-5 ${26 + 14 * i}
    C80 ${261 + 3 * i} 305 ${207 + 5 * i} 410 ${240 + 4 * i}
    S556 ${340 + 6 * i} 705 ${368 + 3 * i}
    S870 ${311 + 8 * i} 1080 ${351 + 6 * i}
    S1300 ${362 + 5 * i} 1500 ${244 + 5 * i}`;
}

function swell(i: number) {
  return `M355 ${407 + 2 * i} C660 ${366 + 3 * i} 685 ${347 + 4 * i} 925 ${420 + 5 * i}
    C1100 ${382 + 5 * i} 1320 ${298 + 3 * i} 1500 ${260 + 3 * i}`;
}

export default function GoldWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1490 414"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <linearGradient id="gold">
          <stop stopColor="#b2671a" />
          <stop offset=".06" stopColor="#ffcd66" />
          <stop offset=".24" stopColor="#995113" />
          <stop offset=".4" stopColor="#ffca5c" />
          <stop offset=".53" stopColor="#ad641d" />
          <stop offset=".66" stopColor="#8b4b15" />
          <stop offset=".76" stopColor="#ffcb60" />
          <stop offset="1" stopColor="#63300c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="glow">
          <stop stopColor="#ff9624" />
          <stop offset=".1" stopColor="#fff1a4" />
          <stop offset=".2" stopColor="#ffad38" stopOpacity=".15" />
          <stop offset=".37" stopColor="#ffe18a" />
          <stop offset=".49" stopColor="#ff9e36" />
          <stop offset=".58" stopColor="#e5821a" stopOpacity=".12" />
          <stop offset=".76" stopColor="#ffd766" />
          <stop offset=".95" stopColor="#c17316" stopOpacity="0" />
        </linearGradient>
        <path id="crest" d={strand(0) + swell(0)} />
      </defs>
      <g stroke="url(#gold)">
        {Array.from({ length: 22 }, (_, i) => (
          <path
            key={i}
            d={strand(i) + swell(i)}
            strokeWidth=".8"
            opacity={0.65 - i * 0.027}
          />
        ))}
      </g>
      <g stroke="url(#glow)">
        <use href="#crest" strokeWidth="18" filter="blur(18px)" />
        <use href="#crest" strokeWidth="6" filter="blur(4px)" />
        <use href="#crest" strokeWidth="2.5" />
        <use
          href="#crest"
          strokeWidth="1.2"
          style={{ filter: "brightness(1.65)" }}
        />
      </g>
    </svg>
  );
}
