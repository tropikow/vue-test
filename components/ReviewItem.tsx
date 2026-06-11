import type { QuestionReview } from "@/lib/types";
import Badge from "./Badge";

const optionLabels = ["A", "B", "C", "D"];

export default function ReviewItem({
  review,
  number,
}: {
  review: QuestionReview;
  number: number;
}) {
  const answered = review.userAnswer !== null;
  return (
    <article className="rounded-xl border border-night-900/10 bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="text-sm font-bold text-night-800/60">#{number}</span>
        <Badge>{review.topic}</Badge>
        {answered ? (
          review.isCorrect ? (
            <Badge tone="success">Correcta</Badge>
          ) : (
            <Badge tone="error">Incorrecta</Badge>
          )
        ) : (
          <Badge tone="warning">Sin responder</Badge>
        )}
      </div>
      <p className="mb-3 whitespace-pre-line text-sm font-medium text-night-900">
        {review.question}
      </p>
      <ul className="flex flex-col gap-1.5">
        {review.options.map((option, i) => {
          const isCorrect = i === review.answerIndex;
          const isUser = i === review.userAnswer;
          return (
            <li
              key={i}
              className={`flex items-start gap-2 rounded-lg px-3 py-1.5 text-sm ${
                isCorrect
                  ? "bg-vue-100 font-semibold text-vue-700"
                  : isUser
                    ? "bg-red-100 text-red-700"
                    : "text-night-800/80"
              }`}
            >
              <span className="font-bold">{optionLabels[i]}.</span>
              <span className="whitespace-pre-line">{option}</span>
              {isCorrect && <span aria-hidden>✓</span>}
              {isUser && !isCorrect && <span aria-hidden>✗</span>}
            </li>
          );
        })}
      </ul>
    </article>
  );
}
