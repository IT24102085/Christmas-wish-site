// Rose mal boki saha chocolate box eka SVG walin hadapu ewa

function Rose({ x, y, s = 1, color = "#d6203a", dark = "#9c1228" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="26" fill={color} />
      <path d="M-18 -4 Q0 -30 18 -4 Q0 -14 -18 -4Z" fill={dark} opacity=".55" />
      <circle r="17" fill={dark} opacity=".35" />
      <path d="M-12 2 Q0 -18 12 2 Q0 -6 -12 2Z" fill={color} />
      <path d="M-6 -2 Q0 -12 6 -2 Q0 -5 -6 -2Z" fill={dark} />
      <circle r="4" fill={dark} />
      <path d="M-20 10 Q0 28 20 10" fill="none" stroke={dark} strokeWidth="2" opacity=".5" />
    </g>
  );
}

export function RoseBouquet() {
  return (
    <svg viewBox="0 0 300 330" className="art" role="img" aria-label="Rose flower bouquet">
      {/* stems */}
      <g stroke="#2e7d32" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M150 300 L70 110" />
        <path d="M150 300 L115 70" />
        <path d="M150 300 L150 55" />
        <path d="M150 300 L185 70" />
        <path d="M150 300 L230 110" />
      </g>
      {/* leaves */}
      <g fill="#388e3c">
        <ellipse cx="105" cy="170" rx="28" ry="10" transform="rotate(-35 105 170)" />
        <ellipse cx="195" cy="170" rx="28" ry="10" transform="rotate(35 195 170)" />
        <ellipse cx="125" cy="130" rx="22" ry="8" transform="rotate(-60 125 130)" />
        <ellipse cx="175" cy="130" rx="22" ry="8" transform="rotate(60 175 130)" />
      </g>
      {/* wrapping paper */}
      <path d="M85 190 L215 190 L170 320 L130 320Z" fill="#f8e1e7" stroke="#e8a5b5" strokeWidth="2" />
      <path d="M85 190 L150 215 L215 190" fill="#fff" opacity=".6" />
      <path d="M118 230 L182 230" stroke="#e8a5b5" strokeWidth="2" />
      {/* ribbon */}
      <path d="M150 226 q-26 -22 -28 4 q22 8 28 -4Z M150 226 q26 -22 28 4 q-22 8 -28 -4Z" fill="#c62828" />
      <circle cx="150" cy="228" r="6" fill="#8e0000" />
      <path d="M146 232 L132 262 M154 232 L168 262" stroke="#c62828" strokeWidth="5" strokeLinecap="round" />
      {/* roses */}
      <Rose x={70} y={105} s={0.85} color="#e53950" />
      <Rose x={230} y={105} s={0.85} color="#e53950" />
      <Rose x={115} y={68} s={0.95} color="#d6203a" />
      <Rose x={185} y={68} s={0.95} color="#d6203a" />
      <Rose x={150} y={50} s={1.1} color="#c4122e" dark="#8a0e22" />
      {/* baby's breath */}
      <g fill="#fff">
        <circle cx="45" cy="150" r="4" /><circle cx="255" cy="150" r="4" />
        <circle cx="95" cy="30" r="4" /><circle cx="205" cy="30" r="4" />
        <circle cx="35" cy="75" r="3" /><circle cx="265" cy="75" r="3" />
      </g>
    </svg>
  );
}

export function ChocolateBox() {
  const choc = [
    { c: "#4e2a1a", t: "swirl" }, { c: "#6b3a22", t: "dot" }, { c: "#3b1f12", t: "swirl" },
    { c: "#6b3a22", t: "dot" }, { c: "#3b1f12", t: "swirl" }, { c: "#4e2a1a", t: "dot" },
    { c: "#3b1f12", t: "dot" }, { c: "#4e2a1a", t: "swirl" }, { c: "#6b3a22", t: "swirl" },
  ];
  return (
    <svg viewBox="0 0 300 260" className="art" role="img" aria-label="Box of chocolates">
      {/* lid leaning back */}
      <g transform="rotate(-8 60 80)">
        <rect x="30" y="20" width="180" height="70" rx="8" fill="#7b1e2b" stroke="#4a0f18" strokeWidth="2" />
        <rect x="30" y="48" width="180" height="14" fill="#d4af37" />
        <text x="120" y="42" textAnchor="middle" fontSize="16" fill="#f5e6c8" fontFamily="serif" fontStyle="italic">
          Sweet Wishes
        </text>
      </g>
      {/* box */}
      <path d="M40 110 L260 110 L245 230 L55 230Z" fill="#7b1e2b" stroke="#4a0f18" strokeWidth="2" />
      <path d="M52 120 L248 120 L236 220 L64 220Z" fill="#2b140c" />
      {/* chocolates */}
      {choc.map((ch, i) => {
        const col = i % 3, row = Math.floor(i / 3);
        const cx = 98 + col * 52 + row * -3;
        const cy = 142 + row * 32;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r="19" fill="#1d0e08" />
            <circle cx={cx} cy={cy} r="16" fill={ch.c} />
            <ellipse cx={cx - 5} cy={cy - 6} rx="6" ry="3" fill="#fff" opacity=".25" />
            {ch.t === "swirl" ? (
              <path d={`M${cx - 8} ${cy + 3} q4 -9 8 0 q4 9 8 0`} stroke="#e9c9a0" strokeWidth="2" fill="none" />
            ) : (
              <circle cx={cx + 2} cy={cy + 2} r="4" fill="#e9c9a0" />
            )}
          </g>
        );
      })}
      {/* gold ribbon */}
      <rect x="140" y="110" width="20" height="120" fill="#d4af37" opacity=".0" />
    </svg>
  );
}
