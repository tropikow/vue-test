export default function ProgressBar({
  value,
  max,
  className = "",
}: {
  value: number;
  max: number;
  className?: string;
}) {
  const percent = max === 0 ? 0 : Math.min(100, (value / max) * 100);
  return (
    <div className={`h-2 w-full overflow-hidden rounded-full bg-night-900/10 ${className}`}>
      <div
        className="h-full rounded-full bg-vue-500 transition-[width] duration-300"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
