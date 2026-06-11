"use client";

import type { PublicQuestion } from "@/lib/types";
import Badge from "./Badge";
import Card from "./Card";

const optionLabels = ["A", "B", "C", "D"];

export default function QuestionCard({
  question,
  index,
  total,
  selected,
  disabled,
  onSelect,
}: {
  question: PublicQuestion;
  index: number;
  total: number;
  selected: number | null;
  disabled: boolean;
  onSelect: (optionIndex: number) => void;
}) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-night-800/60">
          Pregunta {index + 1} de {total}
        </span>
        <Badge>{question.topic}</Badge>
      </div>
      <p className="whitespace-pre-line text-lg font-medium text-night-900">
        {question.question}
      </p>
      <div className="flex flex-col gap-3" role="radiogroup" aria-label="Opciones de respuesta">
        {question.options.map((option, optionIndex) => {
          const isSelected = selected === optionIndex;
          return (
            <button
              key={optionIndex}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={disabled}
              onClick={() => onSelect(optionIndex)}
              className={`flex items-start gap-3 rounded-xl border-2 px-4 py-3 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                isSelected
                  ? "border-vue-500 bg-vue-50 text-night-900"
                  : "border-night-900/10 bg-white text-night-800 hover:border-vue-400 hover:bg-vue-50/50"
              }`}
            >
              <span
                className={`flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  isSelected ? "bg-vue-500 text-white" : "bg-night-900/10 text-night-800"
                }`}
              >
                {optionLabels[optionIndex]}
              </span>
              <span className="whitespace-pre-line pt-0.5">{option}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
