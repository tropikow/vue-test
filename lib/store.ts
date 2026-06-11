import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { randomUUID } from "node:crypto";
import type { Session } from "./types";
import { shuffledQuestionIds } from "./questions";

export const TEST_DURATION_MS = 60 * 60 * 1000;

const SESSIONS_DIR = join(process.cwd(), ".data", "sessions");

function sessionPath(id: string): string {
  return join(SESSIONS_DIR, `${id}.json`);
}

function persist(session: Session): void {
  mkdirSync(SESSIONS_DIR, { recursive: true });
  writeFileSync(sessionPath(session.id), JSON.stringify(session));
}

export function createSession(): Session {
  const session: Session = {
    id: randomUUID(),
    startedAt: Date.now(),
    durationMs: TEST_DURATION_MS,
    questionOrder: shuffledQuestionIds(),
    answers: {},
    finishedAt: null,
  };
  persist(session);
  return session;
}

export function getSession(id: string): Session | null {
  if (!/^[0-9a-f-]{36}$/.test(id)) return null;
  try {
    return JSON.parse(readFileSync(sessionPath(id), "utf-8")) as Session;
  } catch {
    return null;
  }
}

export function expiresAt(session: Session): number {
  return session.startedAt + session.durationMs;
}

export function isExpired(session: Session): boolean {
  return Date.now() >= expiresAt(session);
}

export function isLocked(session: Session): boolean {
  return session.finishedAt !== null || isExpired(session);
}

export function saveAnswer(
  session: Session,
  questionId: string,
  optionIndex: number,
): Session {
  session.answers[questionId] = optionIndex;
  persist(session);
  return session;
}

export function finishSession(session: Session): Session {
  session.finishedAt = Math.min(Date.now(), expiresAt(session));
  persist(session);
  return session;
}
