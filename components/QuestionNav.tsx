"use client";

export default function QuestionNav({
  total,
  currentIndex,
  answeredIds,
  questionIds,
  onNavigate,
}: {
  total: number;
  currentIndex: number;
  answeredIds: Set<string>;
  questionIds: string[];
  onNavigate: (index: number) => void;
}) {
  return (
    <nav aria-label="Navegación de preguntas" className="grid grid-cols-10 gap-1.5">
      {Array.from({ length: total }, (_, i) => {
        const isCurrent = i === currentIndex;
        const isAnswered = answeredIds.has(questionIds[i]);
        return (
          <button
            key={i}
            type="button"
            onClick={() => onNavigate(i)}
            aria-current={isCurrent ? "step" : undefined}
            className={`flex h-7 cursor-pointer items-center justify-center rounded-md text-[11px] font-semibold transition-colors ${
              isCurrent
                ? "bg-night-800 text-white ring-2 ring-vue-500"
                : isAnswered
                  ? "bg-vue-500 text-white hover:bg-vue-600"
                  : "bg-night-900/10 text-night-800 hover:bg-night-900/20"
            }`}
          >
            {i + 1}
          </button>
        );
      })}
    </nav>
  );
}
