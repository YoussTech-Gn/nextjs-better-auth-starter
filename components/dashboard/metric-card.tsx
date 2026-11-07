type MetricCardProps = {
  label: string;
  value: string;
  tone?: "dark" | "light" | "soft";
};

export function MetricCard({ label, value, tone = "light" }: MetricCardProps) {
  const toneClasses = {
    dark: "bg-sidebar text-white",
    light: "bg-surface text-main",
    soft: "bg-surface-muted text-main",
  };

  return (
    <div className={`rounded-[24px] border border-outline p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)] ${toneClasses[tone]}`}>
      <p className="text-sm opacity-70">{label}</p>
      <p className="mt-4 text-3xl font-semibold tracking-[-0.05em]">{value}</p>
    </div>
  );
}
