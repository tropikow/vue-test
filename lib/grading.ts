import type { QuestionReview, Session, TestResults } from "./types";
import { expiresAt } from "./store";
import { getQuestion } from "./questions";

export function gradeSession(session: Session): TestResults {
  const review: QuestionReview[] = session.questionOrder.flatMap((id) => {
    const question = getQuestion(id);
    if (!question) return [];
    const userAnswer = session.answers[id] ?? null;
    return [
      {
        ...question,
        userAnswer,
        isCorrect: userAnswer === question.answerIndex,
      },
    ];
  });

  const totalQuestions = review.length;
  const answeredQuestions = review.filter((r) => r.userAnswer !== null).length;
  const correctAnswers = review.filter((r) => r.isCorrect).length;

  const scoreOverAnswered =
    answeredQuestions === 0 ? 0 : (correctAnswers / answeredQuestions) * 100;
  const scoreOverTotal =
    totalQuestions === 0 ? 0 : (correctAnswers / totalQuestions) * 100;

  const deadline = expiresAt(session);
  const finishedAt = session.finishedAt ?? deadline;

  return {
    sessionId: session.id,
    totalQuestions,
    answeredQuestions,
    correctAnswers,
    scoreOverAnswered: round2(scoreOverAnswered),
    scoreOverTotal: round2(scoreOverTotal),
    finalScore: round2((scoreOverAnswered + scoreOverTotal) / 2),
    finishedAt,
    expiredByTimeout: finishedAt >= deadline,
    review,
  };
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
