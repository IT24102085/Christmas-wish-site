export default function Santa() {
  return (
    <svg viewBox="0 0 220 230" className="santa" role="img" aria-label="Santa Claus">
      {/* body */}
      <path d="M30 230 Q30 152 100 152 Q170 152 170 230Z" fill="#d32f2f" />
      <rect x="92" y="152" width="16" height="78" fill="#fff" />
      <rect x="30" y="196" width="140" height="12" fill="#222" opacity=".85" />
      <rect x="90" y="193" width="20" height="18" rx="3" fill="#f6c453" />
      {/* waving arm (animated) */}
      <g className="santa-hand">
        <path d="M160 200 L186 148" stroke="#d32f2f" strokeWidth="22" strokeLinecap="round" />
        <circle cx="187" cy="142" r="13" fill="#fff" />
        <circle cx="190" cy="128" r="11" fill="#2b2b2b" />
      </g>
      {/* face */}
      <circle cx="100" cy="90" r="38" fill="#f9d3b4" />
      <circle cx="78" cy="102" r="7" fill="#f4a5a5" opacity=".6" />
      <circle cx="122" cy="102" r="7" fill="#f4a5a5" opacity=".6" />
      {/* beard */}
      <path d="M44 94 Q42 192 100 198 Q158 192 156 94 Q100 122 44 94Z" fill="#fff" />
      {/* eyes */}
      <circle cx="85" cy="88" r="4.5" fill="#2b2b2b" className="santa-eye" />
      <circle cx="115" cy="88" r="4.5" fill="#2b2b2b" className="santa-eye" />
      <path d="M78 78 Q85 73 92 78" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M108 78 Q115 73 122 78" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* nose + mustache + smile */}
      <circle cx="100" cy="102" r="7" fill="#f0a58a" />
      <path d="M100 108 Q80 100 66 114 Q84 128 100 117 Q116 128 134 114 Q120 100 100 108Z" fill="#fff" stroke="#ececec" strokeWidth="1.5" />
      <path d="M92 128 Q100 135 108 128" stroke="#b33a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* hat */}
      <path d="M56 70 Q58 14 104 12 Q142 12 146 70Z" fill="#d32f2f" />
      <path d="M140 30 Q168 30 170 62" stroke="#d32f2f" strokeWidth="16" fill="none" strokeLinecap="round" />
      <circle cx="170" cy="66" r="11" fill="#fff" />
      <rect x="48" y="62" width="104" height="24" rx="12" fill="#fff" />
    </svg>
  );
}
