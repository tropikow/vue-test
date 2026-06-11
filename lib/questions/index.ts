import type { PublicQuestion, Question } from "../types";
import { reactivityQuestions } from "./bank-reactivity";
import { componentQuestions } from "./bank-components";
import { ecosystemQuestions } from "./bank-ecosystem";
import { advancedQuestions } from "./bank-advanced";

export const allQuestions: Question[] = [
  ...reactivityQuestions,
  ...componentQuestions,
  ...ecosystemQuestions,
  ...advancedQuestions,
];

const questionsById = new Map(allQuestions.map((q) => [q.id, q]));

export function getQuestion(id: string): Question | undefined {
  return questionsById.get(id);
}

export function toPublicQuestion(question: Question): PublicQuestion {
  return {
    id: question.id,
    topic: question.topic,
    question: question.question,
    options: question.options,
  };
}

export function shuffledQuestionIds(): string[] {
  const ids = allQuestions.map((q) => q.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  return ids;
}
