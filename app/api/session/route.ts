import { createSession, expiresAt } from "@/lib/store";

export async function POST() {
  const session = createSession();
  return Response.json(
    {
      sessionId: session.id,
      expiresAt: expiresAt(session),
      totalQuestions: session.questionOrder.length,
    },
    { status: 201 },
  );
}
