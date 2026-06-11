"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "./Button";

export default function StartTestButton() {
  const router = useRouter();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState(false);

  const start = async () => {
    setStarting(true);
    setError(false);
    try {
      const res = await fetch("/api/session", { method: "POST" });
      if (!res.ok) throw new Error();
      const { sessionId } = await res.json();
      router.push(`/test/${sessionId}`);
    } catch {
      setError(true);
      setStarting(false);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={start} disabled={starting} className="px-8 py-3 text-base">
        {starting ? "Preparando test…" : "Comenzar test"}
      </Button>
      {error && (
        <p className="text-sm text-red-600">No se pudo iniciar el test, intenta de nuevo.</p>
      )}
    </div>
  );
}
