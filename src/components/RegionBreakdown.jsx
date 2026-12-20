import React from "react";
import { formatCurrency } from "../data/salesData.js";

export default function RegionBreakdown({ regions }) {
  return (
    <div className="card">
      <div className="card-header">
        <h2>Regional Target Attainment</h2>
      </div>
      {regions.length === 0 ? (
        <div className="empty-state">No regional data available.</div>
      ) : (
        <div className="region-list">
          {regions.map((item) => {
            const width = Math.min(100, Math.round(item.ratio));
            return (
              <div key={item.region} className="region-row">
                <div className="region-head">
                  <strong>{item.region}</strong>
                  <span>{formatCurrency(item.revenue)} / {formatCurrency(item.target)} ({item.ratio.toFixed(1)}%)</span>
                </div>
                <div className="progress-track">
                  <div
                    className={`progress-fill ${item.ratio >= 100 ? "met" : "below"}`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
