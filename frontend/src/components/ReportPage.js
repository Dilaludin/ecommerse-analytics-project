import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./ReportPage.css";

export default function ReportPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/analytics")
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Report error", err);
        setLoading(false);
      });
  }, []);

  /* ===== SAFE HELPERS ===== */
  const safeNumber = (v) =>
    typeof v === "number" ? v.toLocaleString() : "0";

  if (loading) {
    return (
      <div className="report-loader">
        <div className="loader-spinner"></div>
        <span>Generating System Report...</span>
      </div>
    );
  }

  if (!data) return null;

  const summary = data.summary || {};
  const categoryData = data.charts?.categoryBreakdown || [];
  const topProducts = data.charts?.topProducts || [];

  return (
    <div className="report-page">
      <header className="report-header">
        <div className="header-meta">Ecommerce</div>
        <h2 className="report-title">Sales Analytics Report</h2>
      </header>

      {/* ===== SUMMARY ===== */}
      <div className="glass-summary-card">
        <div className="summary-item">
          <span className="summary-label">TOTAL REVENUE</span>
          <span className="summary-value revenue">
            ₹{safeNumber(summary.totalRevenue)}
          </span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <span className="summary-label">TOTAL ORDERS</span>
          <span className="summary-value">
            {safeNumber(summary.totalOrders)}
          </span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-item">
          <span className="summary-label">TOTAL CUSTOMERS</span>
          <span className="summary-value">
            {safeNumber(summary.totalCustomers)}
          </span>
        </div>
      </div>

      {/* ===== TABLE GRID ===== */}
      <div className="report-grid">

        {/* CATEGORY TABLE */}
        <section className="glass-table-container">
          <h3 className="table-heading">Category Performance</h3>

          <table className="glass-table">
            <thead>
              <tr>
                <th>Category</th>
                <th className="text-right">Revenue (₹)</th>
              </tr>
            </thead>
            <tbody>
              {categoryData.length === 0 && (
                <tr>
                  <td colSpan="2" className="text-center">
                    No category data available
                  </td>
                </tr>
              )}

              {categoryData.map((c, i) => (
                <tr key={i}>
                  <td className="font-medium">{c.name}</td>
                  <td className="text-right tabular-nums">
                    ₹{safeNumber(c.value)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ✅ TOP PRODUCTS TABLE */}
        <section className="glass-table-container">
          <h3 className="table-heading">Top Products</h3>

          <table className="glass-table">
            <thead>
              <tr>
                <th>Product</th>
                <th className="text-right">Orders</th>
                <th className="text-right">Revenue (₹)</th>
              </tr>
            </thead>

            <tbody>
              {topProducts.length === 0 && (
                <tr>
                  <td colSpan="3" className="text-center">
                    No product data available
                  </td>
                </tr>
              )}

              {topProducts.map((p, i) => (
                <tr key={i}>
                  <td className="font-medium">{p._id}</td>
                  <td className="text-right tabular-nums">
                    {safeNumber(p.salesCount)}
                  </td>
                  <td className="text-right tabular-nums">
                    ₹{safeNumber(p.revenue)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

      </div>
    </div>
  );
}
