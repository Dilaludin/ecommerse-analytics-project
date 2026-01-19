import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#a855f7", "#ec4899"];

export default function SalesPieChart({ data = [] }) {

  /* 🛡 Normalize backend data */
  const chartData = data.map(item => ({
    label: item.name || item._id || "Unknown",
    count: Number(item.value ?? item.count ?? 0)
  }));

  const total = chartData.reduce((sum, item) => sum + item.count, 0);

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #0f172a, #1e293b)",
        padding: "24px",
        borderRadius: "20px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        color: "#fff"
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <h3 style={{ fontSize: "1.1rem", fontWeight: 600, margin: 0 }}>
          Sales by Category
        </h3>
        <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginTop: "4px" }}>
          Distribution across categories
        </p>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap"
        }}
      >
        {/* PIE */}
        <div style={{ position: "relative", width: 220, height: 220 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15,23,42,0.9)",
                  border: "1px solid #1e293b",
                  borderRadius: "10px",
                  fontSize: "12px",
                  color: "#10b981"
                }}
                formatter={(value, _, payload) => [
                  `₹${value.toLocaleString()}`,
                  payload.payload.label
                ]}
              />

              <Pie
                data={chartData}
                dataKey="count"
                innerRadius={75}
                outerRadius={95}
                paddingAngle={8}
                cornerRadius={6}
                stroke="none"
                animationDuration={1200}
              >
                {chartData.map((_, i) => (
                  <Cell
                    key={i}
                    fill={COLORS[i % COLORS.length]}
                    style={{
                      filter: `drop-shadow(0 0 8px ${
                        COLORS[i % COLORS.length]
                      }55)`
                    }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* CENTER TOTAL */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
              pointerEvents: "none"
            }}
          >
            <span
              style={{
                color: "#64748b",
                fontSize: "12px",
                display: "block"
              }}
            >
              TOTAL
            </span>
            <span
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#f8fafc"
              }}
            >
              ₹{total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* LEGEND */}
        <div style={{ flex: 1, minWidth: "160px", marginLeft: "20px" }}>
          {chartData.map((item, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom:
                  i !== chartData.length - 1
                    ? "1px solid rgba(255,255,255,0.05)"
                    : "none"
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: COLORS[i % COLORS.length]
                  }}
                />
                <span style={{ color: "#cbd5e1", fontSize: "13px" }}>
                  {item.label}
                </span>
              </div>

              <span style={{ fontWeight: 600, fontSize: "13px" }}>
                {total > 0
                  ? Math.round((item.count / total) * 100)
                  : 0}
                %
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
