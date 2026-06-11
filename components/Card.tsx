import type { ReactNode } from "react";

export default function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-night-900/10 bg-white p-6 shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
