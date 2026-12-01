"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "kb-font-scale";
const STEPS = [0.9, 1, 1.15, 1.3, 1.5];
const DEFAULT_INDEX = 1;

function applyScale(index: number) {
  const scale = STEPS[index] ?? 1;
  document.documentElement.style.fontSize = `${scale * 100}%`;
}

export function FontSizeControl() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(DEFAULT_INDEX);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw !== null) {
        const parsed = parseInt(raw, 10);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < STEPS.length) {
          setIndex(parsed);
          applyScale(parsed);
        }
      }
    } catch {
      // localStorage nicht verfügbar - kein Problem
    }
    setMounted(true);
  }, []);

  function updateIndex(next: number) {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, next));
    setIndex(clamped);
    applyScale(clamped);
    try {
      localStorage.setItem(STORAGE_KEY, String(clamped));
    } catch {
      // ignorieren
    }
  }

  if (!mounted) return null;

  const scalePercent = Math.round((STEPS[index] ?? 1) * 100);

  return (
    <div
      className="fixed bottom-4 right-4 z-[60] print:hidden"
      aria-label="Schriftgröße anpassen"
    >
      {open ? (
        <div className="flex items-center gap-2 rounded-full border border-black/15 bg-white px-3 py-2 shadow-lg">
          <span className="pl-1 pr-2 text-xs font-semibold uppercase tracking-wider text-neutral-600">
            Schrift
          </span>
          <button
            type="button"
            onClick={() => updateIndex(index - 1)}
            disabled={index === 0}
            aria-label="Schrift verkleinern"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-base font-semibold text-neutral-800 transition hover:border-red-500 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            A−
          </button>
          <button
            type="button"
            onClick={() => updateIndex(DEFAULT_INDEX)}
            aria-label="Schriftgröße zurücksetzen"
            className="flex h-9 min-w-[3.25rem] items-center justify-center rounded-full border border-black/10 bg-white px-2 text-xs font-semibold text-neutral-700 transition hover:border-red-500 hover:text-red-600"
          >
            {scalePercent}%
          </button>
          <button
            type="button"
            onClick={() => updateIndex(index + 1)}
            disabled={index === STEPS.length - 1}
            aria-label="Schrift vergrößern"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white text-lg font-semibold text-neutral-800 transition hover:border-red-500 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
          >
            A+
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Schriftgrößen-Leiste schließen"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:text-neutral-900"
          >
            ×
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Schriftgröße anpassen"
          title="Schriftgröße anpassen"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-black/15 bg-white text-lg font-semibold text-neutral-800 shadow-lg transition hover:border-red-500 hover:text-red-600"
        >
          <span aria-hidden="true">
            A<span className="text-xs align-super">+</span>
          </span>
        </button>
      )}
    </div>
  );
}
