import { getSession, isLocked, saveAnswer } from "@/lib/store";
import { getQuestion } from "@/lib/questions";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const session = getSession(id);
  if (!session) {
    return Response.json({ error: "Sesión no encontrada" }, { status: 404 });
  }
  if (isLocked(session)) {
    return Response.json(
      { error: "El tiempo del test ha finalizado, no se admiten más respuestas" },
      { status: 410 },
    );
  }

  const body = await request.json().catch(() => null);
  const questionId = body?.questionId;
  const optionIndex = body?.optionIndex;

  const question = typeof questionId === "string" ? getQuestion(questionId) : undefined;
  if (
    !question ||
    !session.questionOrder.includes(question.id) ||
    !Number.isInteger(optionIndex) ||
    optionIndex < 0 ||
    optionIndex >= question.options.length
  ) {
    return Response.json({ error: "Respuesta inválida" }, { status: 400 });
  }

  saveAnswer(session, question.id, optionIndex);
  return Response.json({ saved: true, answeredCount: Object.keys(session.answers).length });
}
