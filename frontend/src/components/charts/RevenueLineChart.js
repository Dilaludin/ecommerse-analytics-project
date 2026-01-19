import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from "recharts";

const RevenueLineChart = ({ data = [] }) => {
  /* 🛡️ Normalize data (backend-safe) */
  const chartData = data.map(item => ({
    month: item.month || item._id,          // Jan / Feb
    revenue: Number(item.revenue ?? item.total ?? 0)
  }));

  const formatYAxis = (value) => {
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}k`;
    return `₹${value}`;
  };

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0f172a, #020617)",
        padding: "24px",
        borderRadius: "20px",
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
        marginBottom: "50px"
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ color: "#f8fafc", fontSize: "1.25rem", fontWeight: 700 }}>
          Revenue Overview
        </h3>
        <p style={{ color: "#64748b", fontSize: "0.875rem" }}>
          Monthly revenue performance
        </p>
      </div>

      <div style={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="rgba(255,255,255,0.05)" vertical={false} />

            <XAxis
              dataKey="month"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tickFormatter={formatYAxis}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "#020617",
                border: "1px solid #1e293b",
                borderRadius: "10px"
              }}
              labelStyle={{ color: "#94a3b8" }}
              formatter={(value) => [`₹${value.toLocaleString()}`, "Revenue"]}
            />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10b981"
              strokeWidth={3}
              fill="url(#revenueGradient)"
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueLineChart;
