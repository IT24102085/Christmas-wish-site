"use client";
import { useRef, useState, useCallback, useEffect } from "react";

// Jingle Bells (public domain) - Web Audio API eken hadapu podi music track ekak.
// Audio file ekak oni nae. Oyata mp3 ekak use karanna ona nam README eke thiyenawa.
const N = { C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25 };
const MELODY = [
  ["E4", 1], ["E4", 1], ["E4", 2],
  ["E4", 1], ["E4", 1], ["E4", 2],
  ["E4", 1], ["G4", 1], ["C4", 1.5], ["D4", 0.5], ["E4", 4],
  ["F4", 1], ["F4", 1], ["F4", 1.5], ["F4", 0.5],
  ["F4", 1], ["E4", 1], ["E4", 1], ["E4", 0.5], ["E4", 0.5],
  ["E4", 1], ["D4", 1], ["D4", 1], ["E4", 1], ["D4", 2], ["G4", 2],
];
const BEAT = 0.3; // seconds per beat

export default function useMusic() {
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const scheduleLoop = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;
    let t = ctx.currentTime + 0.05;
    MELODY.forEach(([note, beats]) => {
      const dur = beats * BEAT;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = N[note];
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.95);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
      t += dur;
    });
    const total = MELODY.reduce((s, [, b]) => s + b * BEAT, 0);
    timerRef.current = setTimeout(scheduleLoop, (total + 1) * 1000);
  }, []);

  const start = useCallback(() => {
    if (!ctxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctxRef.current = new AC();
    }
    ctxRef.current.resume();
    clearTimeout(timerRef.current);
    scheduleLoop();
    setPlaying(true);
  }, [scheduleLoop]);

  const stop = useCallback(() => {
    clearTimeout(timerRef.current);
    if (ctxRef.current) ctxRef.current.suspend();
    setPlaying(false);
  }, []);

  const toggle = useCallback(() => (playing ? stop() : start()), [playing, start, stop]);

  useEffect(() => () => {
    clearTimeout(timerRef.current);
    if (ctxRef.current) ctxRef.current.close();
  }, []);

  return { playing, start, stop, toggle };
}
