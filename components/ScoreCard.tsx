import Card from "./Card";

export default function ScoreCard({
  label,
  value,
  detail,
  highlight = false,
}: {
  label: string;
  value: string;
  detail: string;
  highlight?: boolean;
}) {
  return (
    <Card
      className={`flex flex-col gap-1 text-center ${
        highlight ? "border-2 border-vue-500 bg-vue-50" : ""
      }`}
    >
      <span className="text-sm font-semibold text-night-800/60">{label}</span>
      <span className={`text-4xl font-black ${highlight ? "text-vue-600" : "text-night-900"}`}>
        {value}
      </span>
      <span className="text-xs text-night-800/60">{detail}</span>
    </Card>
  );
}
