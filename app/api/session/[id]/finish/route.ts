import { finishSession, getSession } from "@/lib/store";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const session = getSession(id);
  if (!session) {
    return Response.json({ error: "Sesión no encontrada" }, { status: 404 });
  }
  if (session.finishedAt === null) {
    finishSession(session);
  }
  return Response.json({ finished: true, sessionId: session.id });
}
