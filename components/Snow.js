"use client";
import { useEffect, useState } from "react";

export default function Snow({ count = 45 }) {
  const [flakes, setFlakes] = useState([]);

  // Random values client eke witharai hadanne (hydration error nathi wenna)
  useEffect(() => {
    setFlakes(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 4 + Math.random() * 8,
        duration: 8 + Math.random() * 10,
        delay: -Math.random() * 15,
        opacity: 0.4 + Math.random() * 0.6,
      }))
    );
  }, [count]);

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f) => (
        <span
          key={f.id}
          style={{
            left: `${f.left}%`,
            width: f.size,
            height: f.size,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
