import React from "react";
import UploadCSV from "./UploadCSV";
import Dashboard from "./Dashboard";

export default function OverviewPage() {
  return (
    <div style={{ padding: "30px", background: "#020617", minHeight: "100vh" }}>
      <h1
        className="headh1"
        style={{
          color: "#fff",
          marginBottom: "20px",
          fontWeight: 800
        }}
      >
        Sales Analytics Dashboard
      </h1>

      <UploadCSV />
      <Dashboard />
    </div>
  );
}
