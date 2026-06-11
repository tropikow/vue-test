"use client";

import { useEffect, useRef, useState } from "react";

function format(ms: number): string {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export default function Timer({
  expiresAt,
  serverOffset,
  onExpire,
}: {
  expiresAt: number;
  serverOffset: number;
  onExpire: () => void;
}) {
  const [msLeft, setMsLeft] = useState(() => expiresAt - (Date.now() + serverOffset));
  const expiredRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const left = expiresAt - (Date.now() + serverOffset);
      setMsLeft(left);
      if (left <= 0 && !expiredRef.current) {
        expiredRef.current = true;
        clearInterval(interval);
        onExpire();
      }
    }, 500);
    return () => clearInterval(interval);
  }, [expiresAt, serverOffset, onExpire]);

  const tone =
    msLeft <= 2 * 60 * 1000
      ? "bg-red-100 text-red-700 border-red-300"
      : msLeft <= 10 * 60 * 1000
        ? "bg-amber-100 text-amber-700 border-amber-300"
        : "bg-vue-50 text-vue-700 border-vue-400/40";

  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-lg font-bold tabular-nums ${tone}`}
      role="timer"
      aria-label="Tiempo restante"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden>
        <circle cx="12" cy="13" r="8" stroke="currentColor" strokeWidth="2" />
        <path d="M12 9v4l2.5 2.5M9 2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {format(msLeft)}
    </div>
  );
}
