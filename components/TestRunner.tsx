"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { PublicQuestion } from "@/lib/types";
import Button from "./Button";
import Card from "./Card";
import ProgressBar from "./ProgressBar";
import QuestionCard from "./QuestionCard";
import QuestionNav from "./QuestionNav";
import Timer from "./Timer";

interface SessionState {
  questions: PublicQuestion[];
  answers: Record<string, number>;
  expiresAt: number;
  serverOffset: number;
  locked: boolean;
}

export default function TestRunner({ sessionId }: { sessionId: string }) {
  const router = useRouter();
  const [state, setState] = useState<SessionState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [finishing, setFinishing] = useState(false);
  const finishRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/session/${sessionId}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Sesión no encontrada");
        const data = await res.json();
        if (cancelled) return;
        if (data.locked) {
          router.replace(`/results/${sessionId}`);
          return;
        }
        setState({
          questions: data.questions,
          answers: data.answers,
          expiresAt: data.expiresAt,
          serverOffset: data.serverNow - Date.now(),
          locked: false,
        });
      })
      .catch((e: Error) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
    };
  }, [sessionId, router]);

  const finishTest = useCallback(async () => {
    if (finishRef.current) return;
    finishRef.current = true;
    setFinishing(true);
    await fetch(`/api/session/${sessionId}/finish`, { method: "POST" }).catch(() => null);
    router.replace(`/results/${sessionId}`);
  }, [sessionId, router]);

  const selectAnswer = useCallback(
    async (questionId: string, optionIndex: number) => {
      setState((prev) =>
        prev ? { ...prev, answers: { ...prev.answers, [questionId]: optionIndex } } : prev,
      );
      const res = await fetch(`/api/session/${sessionId}/answers`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId, optionIndex }),
      }).catch(() => null);
      if (res?.status === 410) finishTest();
    },
    [sessionId, finishTest],
  );

  const answeredIds = useMemo(
    () => new Set(Object.keys(state?.answers ?? {})),
    [state?.answers],
  );

  if (error) {
    return (
      <Card className="mx-auto mt-20 max-w-md text-center">
        <p className="text-lg font-semibold text-night-900">{error}</p>
        <Button className="mt-4" onClick={() => router.push("/")}>
          Volver al inicio
        </Button>
      </Card>
    );
  }

  if (!state) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="size-10 animate-spin rounded-full border-4 border-vue-500 border-t-transparent" />
      </div>
    );
  }

  const { questions, answers, expiresAt, serverOffset } = state;
  const question = questions[currentIndex];
  const questionIds = questions.map((q) => q.id);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 p-4 sm:p-6">
      <header className="sticky top-0 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 border-b border-night-900/10 bg-slate-50/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div>
          <h1 className="text-lg font-bold text-night-900">Test técnico Vue 3 · Mid-Senior</h1>
          <p className="text-sm text-night-800/60">
            {answeredIds.size} de {questions.length} respondidas
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Timer expiresAt={expiresAt} serverOffset={serverOffset} onExpire={finishTest} />
          <Button variant="danger" onClick={finishTest} disabled={finishing}>
            {finishing ? "Finalizando…" : "Finalizar test"}
          </Button>
        </div>
      </header>

      <ProgressBar value={answeredIds.size} max={questions.length} />

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-4">
          <QuestionCard
            question={question}
            index={currentIndex}
            total={questions.length}
            selected={answers[question.id] ?? null}
            disabled={finishing}
            onSelect={(optionIndex) => selectAnswer(question.id, optionIndex)}
          />
          <div className="flex justify-between">
            <Button
              variant="secondary"
              disabled={currentIndex === 0 || finishing}
              onClick={() => setCurrentIndex((i) => i - 1)}
            >
              ← Anterior
            </Button>
            <Button
              disabled={currentIndex === questions.length - 1 || finishing}
              onClick={() => setCurrentIndex((i) => i + 1)}
            >
              Siguiente →
            </Button>
          </div>
        </div>

        <Card className="h-fit lg:sticky lg:top-24">
          <h2 className="mb-3 text-sm font-bold text-night-900">Mapa de preguntas</h2>
          <QuestionNav
            total={questions.length}
            currentIndex={currentIndex}
            answeredIds={answeredIds}
            questionIds={questionIds}
            onNavigate={setCurrentIndex}
          />
          <div className="mt-4 flex flex-col gap-1.5 text-xs text-night-800/70">
            <span className="flex items-center gap-2">
              <span className="size-3 rounded bg-vue-500" /> Respondida
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded bg-night-900/10" /> Sin responder
            </span>
            <span className="flex items-center gap-2">
              <span className="size-3 rounded bg-night-800 ring-2 ring-vue-500" /> Actual
            </span>
          </div>
        </Card>
      </div>
    </div>
  );
}
