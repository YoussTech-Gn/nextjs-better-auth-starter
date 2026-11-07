type MetricCardProps = {
  label: string;
  value: string;
  tone?: "dark" | "light" | "soft";
};

export function MetricCard({ label, value, tone = "light" }: MetricCardProps) {
  const toneClasses = {
    dark: "bg-slate-900 text-white",
    light: "bg-white text-slate-900",
    soft: "bg-slate-100 text-slate-900",
  };

  return (
    <div className={`rounded-[24px] border border-slate-200 p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)] ${toneClasses[tone]}`}>
      <p className="text-sm opacity-70">{label}</p>
      <p className="mt-4 text-3xl font-semibold tracking-[-0.05em]">{value}</p>
    </div>
  );
}
