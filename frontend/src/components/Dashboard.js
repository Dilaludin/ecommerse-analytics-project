import React, { useEffect, useState, useCallback } from "react";
import API from "../services/api";

import ModernCategoryChart from "./charts/ModernCategoryChart";
import RevenueLineChart from "./charts/RevenueLineChart";
import SalesPieChart from "./charts/SalesPieChart";
import AnimatedCounter from "./AnimatedCounter";

const ICONS = {
  revenue: <span>₹</span>,
  orders: <span>🛒</span>,
  trend: <span>📈</span>,
  users: <span>👥</span>
};

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH ANALYTICS ================= */
  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get("/analytics");
      setData(res.data);
    } catch (err) {
      console.error("Analytics error", err);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  /* ================= REFRESH AFTER CSV UPLOAD ================= */
  useEffect(() => {
    const refreshHandler = () => {
      fetchAnalytics();
    };

    window.addEventListener("refresh-dashboard", refreshHandler);

    return () => {
      window.removeEventListener("refresh-dashboard", refreshHandler);
    };
  }, [fetchAnalytics]);

  /* ================= LOADING ================= */
  if (loading) {
    return <div style={styles.loader}>Loading analytics…</div>;
  }

  if (!data) return null;

  /* ================= HELPERS ================= */
  const safe = (v, d = 0) =>
    typeof v === "number" && !isNaN(v) ? v : d;

  const summary = data.summary || {};
  const charts = data.charts || {};

  const monthlySales = (charts.monthlyRevenue || []).map(m => ({
    _id: m.month,
    total: safe(m.revenue)
  }));

  const categoryData = charts.categoryBreakdown || [];

  console.log("Category Data:", categoryData);

  /* ================= RENDER ================= */
  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Executive Overview</h2>

      {/* KPI GRID */}
      <div style={styles.kpiGrid}>
        <StatCard title="Total Revenue" icon={ICONS.revenue} color="#10b981">
          <AnimatedCounter value={safe(summary.totalRevenue)} prefix="₹" />
        </StatCard>

        <StatCard title="Total Orders" icon={ICONS.orders} color="#3b82f6">
          <AnimatedCounter value={safe(summary.totalOrders)} />
        </StatCard>

        <StatCard title="Avg Order Value" icon={ICONS.trend} color="#f59e0b">
          <AnimatedCounter
            value={safe(summary.avgOrderValue)}
            prefix="₹"
            decimals={2}
          />
        </StatCard>

        <StatCard title="Total Customers" icon={ICONS.users} color="#06b6d4">
          <AnimatedCounter value={safe(summary.totalCustomers)} />
        </StatCard>
      </div>

      {/* LINE CHART */}
      <div style={{ marginBottom: "30px" }}>
        <RevenueLineChart data={monthlySales} />
      </div>

      {/* BAR + PIE */}
      <div style={styles.chartGrid}>
        <ModernCategoryChart data={categoryData} />
        <SalesPieChart data={categoryData} />
      </div>
    </div>
  );
}

/* ================= STAT CARD ================= */

function StatCard({ title, icon, color, children }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardTop}>
        <div style={{ ...styles.icon, background: `${color}22`, color }}>
          {icon}
        </div>
      </div>
      <p style={styles.cardTitle}>{title}</p>
      <h3 style={styles.cardValue}>{children}</h3>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    padding: "40px",
    background: "#020617",
    minHeight: "100vh"
  },
  heading: {
    color: "#fff",
    marginBottom: "30px"
  },
  loader: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#020617",
    color: "#94a3b8"
  },
  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "20px",
    marginBottom: "30px"
  },
  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: "20px"
  },
  card: {
    background: "rgba(30,41,59,0.35)",
    padding: "20px",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.05)"
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "18px"
  },
  icon: {
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "12px",
    fontWeight: "bold"
  },
  cardTitle: {
    color: "#94a3b8",
    fontSize: "14px",
    margin: 0
  },
  cardValue: {
    color: "#fff",
    fontSize: "26px",
    margin: "6px 0 0"
  }
};
