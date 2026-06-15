import type { LucideIcon } from "lucide-react";

const gradients = [
  "from-brand-500 to-brand-600",
  "from-emerald-500 to-teal-500",
  "from-brand-600 to-brand-700",
  "from-teal-500 to-emerald-500",
];

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  index = 0,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number;
  hint?: string;
  index?: number;
}) {
  const gradient = gradients[index % gradients.length];

  return (
    <div className="card-solid group">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-400">{label}</span>
        <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <div className="mt-3 font-display text-3xl font-extrabold text-brand-900">
        {value}
      </div>
      {hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}
