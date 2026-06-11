import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Badge from "@/components/Badge";
import Card from "@/components/Card";
import ReviewItem from "@/components/ReviewItem";
import ScoreCard from "@/components/ScoreCard";
import { gradeSession } from "@/lib/grading";
import { finishSession, getSession, isLocked } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function ResultsPage({ params }: PageProps<"/results/[id]">) {
  const { id } = await params;
  const session = getSession(id);
  if (!session) notFound();
  if (!isLocked(session)) redirect(`/test/${id}`);
  if (session.finishedAt === null) finishSession(session);

  const results = gradeSession(session);
  const answered = results.review.filter((r) => r.userAnswer !== null);
  const unanswered = results.review.filter((r) => r.userAnswer === null);
  const numberOf = new Map(results.review.map((r, i) => [r.id, i + 1]));

  return (
    <main className="min-h-screen bg-slate-50 p-4 sm:p-6">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-night-900 sm:text-3xl">Resultados del test</h1>
            <p className="mt-1 text-sm text-night-800/60">
              Test técnico Vue 3 · Mid-Senior ·{" "}
              {results.expiredByTimeout
                ? "finalizado automáticamente al agotarse el tiempo"
                : "finalizado por el candidato"}
            </p>
          </div>
          <Link
            href="/"
            className="rounded-xl bg-night-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-night-700"
          >
            Intentar de nuevo
          </Link>
        </header>

        <div className="grid gap-4 sm:grid-cols-3">
          <ScoreCard
            label="Sobre respondidas"
            value={`${results.scoreOverAnswered}%`}
            detail={`${results.correctAnswers} correctas de ${results.answeredQuestions} respondidas`}
          />
          <ScoreCard
            label="Sobre el total"
            value={`${results.scoreOverTotal}%`}
            detail={`${results.correctAnswers} correctas de ${results.totalQuestions} preguntas`}
          />
          <ScoreCard
            label="Nota final"
            value={`${results.finalScore}%`}
            detail="Promedio de ambas evaluaciones"
            highlight
          />
        </div>

        <Card className="flex flex-wrap items-center gap-3 text-sm text-night-800">
          <Badge tone="success">{results.correctAnswers} correctas</Badge>
          <Badge tone="error">
            {results.answeredQuestions - results.correctAnswers} incorrectas
          </Badge>
          <Badge tone="warning">
            {results.totalQuestions - results.answeredQuestions} sin responder
          </Badge>
        </Card>

        <section className="flex flex-col gap-3">
          <h2 className="text-lg font-bold text-night-900">
            Revisión de respuestas ({answered.length})
          </h2>
          {answered.length === 0 && (
            <Card>
              <p className="text-sm text-night-800/70">No respondiste ninguna pregunta.</p>
            </Card>
          )}
          {answered.map((review) => (
            <ReviewItem key={review.id} review={review} number={numberOf.get(review.id)!} />
          ))}
        </section>

        {unanswered.length > 0 && (
          <details className="group">
            <summary className="cursor-pointer text-lg font-bold text-night-900">
              Preguntas sin responder ({unanswered.length})
            </summary>
            <div className="mt-3 flex flex-col gap-3">
              {unanswered.map((review) => (
                <ReviewItem key={review.id} review={review} number={numberOf.get(review.id)!} />
              ))}
            </div>
          </details>
        )}
      </div>
    </main>
  );
}
