export interface Question {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
}

export interface PublicQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
}

export interface Session {
  id: string;
  startedAt: number;
  durationMs: number;
  questionOrder: string[];
  answers: Record<string, number>;
  finishedAt: number | null;
}

export interface QuestionReview {
  id: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  userAnswer: number | null;
  isCorrect: boolean;
}

export interface TestResults {
  sessionId: string;
  totalQuestions: number;
  answeredQuestions: number;
  correctAnswers: number;
  scoreOverAnswered: number;
  scoreOverTotal: number;
  finalScore: number;
  finishedAt: number;
  expiredByTimeout: boolean;
  review: QuestionReview[];
}
