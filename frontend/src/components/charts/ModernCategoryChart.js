import React, { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, ResponsiveContainer, Cell
} from "recharts";

const COLORS = {
  emerald: "#10b981",
  emeraldDark: "#059669",
  slate: "#94a3b8",
  text: "#f8fafc",
  grid: "rgba(148, 163, 184, 0.1)"
};

const ModernCategoryChart = ({ data = [] }) => {
  const hasData = useMemo(() => data && data.length > 0, [data]);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h3 style={styles.title}>Category Analytics</h3>
        <p style={styles.subtitle}>Storage distribution by file type</p>
      </header>

      <div style={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height="100%">
          {/* ✅ Fixed Margin: Added left margin so Y-axis labels aren't cut off */}
          <BarChart data={data} margin={{ top: 10, right: 10, left: 20, bottom: 20 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.emerald} stopOpacity={1} />
                <stop offset="95%" stopColor={COLORS.emeraldDark} stopOpacity={0.8} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke={COLORS.grid} vertical={false} />

            {/* ✅ Arranged X-Axis: Increased font size and added padding */}
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: COLORS.slate, fontSize: 12 }} 
              dy={15} 
              interval={0} // Ensures all labels show
            />

            {/* ✅ Arranged Y-Axis: Fixed alignment and width */}
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: COLORS.slate, fontSize: 12 }}
              width={40} 
            />

            <Tooltip
              cursor={{ fill: "rgba(255, 255, 255, 0.05)", radius: 8 }}
              contentStyle={styles.tooltipContent}
              itemStyle={styles.tooltipItem}
              labelStyle={styles.tooltipLabel}
            />

            <Bar
              dataKey="value"
              fill="url(#barGradient)"
              radius={[6, 6, 0, 0]}
              barSize={30}
              animationDuration={1500}
            >
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} style={styles.barShadow} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        {!hasData && <div style={styles.emptyState}>No data available</div>}
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: "rgba(30, 41, 59, 0.5)",
    backdropFilter: "blur(10px)",
    padding: "24px",
    borderRadius: "20px",
    border: "1px solid rgba(255, 255, 255, 0.1)",
  },
  header: { marginBottom: "20px" },
  title: { color: COLORS.text, fontSize: "1.1rem", fontWeight: "600", margin: 0 },
  subtitle: { color: COLORS.slate, fontSize: "0.85rem", marginTop: "4px" },
  chartWrapper: { width: "100%", height: 300, position: "relative" },
  tooltipContent: {
    backgroundColor: "#0f172a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    padding: "10px"
  },
  tooltipItem: { color: COLORS.emerald, fontWeight: "bold" },
  tooltipLabel: { color: COLORS.text, marginBottom: "4px" },
  barShadow: { filter: "drop-shadow(0px 4px 6px rgba(16, 185, 129, 0.2))" },
  emptyState: {
    position: "absolute", inset: 0, display: "flex", 
    alignItems: "center", justifyContent: "center", color: COLORS.slate
  }
};

export default ModernCategoryChart;