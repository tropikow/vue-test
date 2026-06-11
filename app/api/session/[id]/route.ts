import { expiresAt, getSession, isLocked } from "@/lib/store";
import { getQuestion, toPublicQuestion } from "@/lib/questions";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const session = getSession(id);
  if (!session) {
    return Response.json({ error: "Sesión no encontrada" }, { status: 404 });
  }

  const questions = session.questionOrder
    .map((questionId) => getQuestion(questionId))
    .filter((q) => q !== undefined)
    .map(toPublicQuestion);

  return Response.json({
    sessionId: session.id,
    serverNow: Date.now(),
    expiresAt: expiresAt(session),
    locked: isLocked(session),
    answers: session.answers,
    questions,
  });
}
