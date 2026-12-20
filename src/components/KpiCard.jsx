import React from "react";

export default function KpiCard({ label, value, meta, positive }) {
  return (
    <div className="card kpi-card">
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      <div className={`kpi-meta ${positive === true ? "is-pos" : positive === false ? "is-neg" : ""}`}>
        {meta}
      </div>
    </div>
  );
}
