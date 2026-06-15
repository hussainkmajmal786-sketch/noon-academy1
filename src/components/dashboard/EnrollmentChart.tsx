"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function EnrollmentChart({
  data,
}: {
  data: { label: string; value: number }[];
}) {
  return (
    <div className="card-solid">
      <h3 className="font-display text-lg font-bold text-brand-900">
        Enrollments by category
      </h3>
      <p className="mt-1 text-xs text-gray-400">Course distribution overview</p>
      <div className="mt-4 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -16 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity={1} />
                <stop offset="100%" stopColor="#059669" stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#ecfdf5"
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#9ca3af" }}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(16, 185, 129, 0.04)" }}
              contentStyle={{
                borderRadius: 12,
                border: "1px solid #d1fae5",
                fontSize: 12,
                boxShadow: "0 4px 16px -4px rgba(6, 78, 59, 0.1)",
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(8px)",
              }}
            />
            <Bar
              dataKey="value"
              fill="url(#barGradient)"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
