import type { ReactNode } from "react";

type Tone = "neutral" | "success" | "error" | "warning";

const toneClasses: Record<Tone, string> = {
  neutral: "bg-night-800/10 text-night-800",
  success: "bg-vue-100 text-vue-700",
  error: "bg-red-100 text-red-700",
  warning: "bg-amber-100 text-amber-700",
};

export default function Badge({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
