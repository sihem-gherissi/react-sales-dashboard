import React, { useState } from "react";
import { formatCurrency } from "../data/salesData.js";

export default function RevenueChart({ rows }) {
  const [hovered, setHovered] = useState(null);
  const maxVal = Math.max(1, ...rows.map((r) => Math.max(r.revenue, r.target)));
  const chartHeight = 200;
  const barWidth = 22;
  const gap = 36;
  const width = Math.max(420, rows.length * (barWidth * 2 + gap) + 40);

  return (
    <div className="card chart-card">
      <div className="card-header">
        <h2>Revenue vs Target</h2>
        <div className="legend">
          <span className="legend-item"><i className="swatch swatch-primary" />Revenue</span>
          <span className="legend-item"><i className="swatch swatch-muted" />Target</span>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="empty-state">No data for the selected filters.</div>
      ) : (
        <div className="chart-scroll">
          <svg viewBox={`0 0 ${width} ${chartHeight + 48}`} className="revenue-svg" role="img" aria-label="Monthly revenue versus target chart">
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
              const y = chartHeight - tick * (chartHeight - 16) + 8;
              return (
                <line key={tick} x1="12" x2={width - 12} y1={y} y2={y} className="grid-line" />
              );
            })}
            {rows.map((row, idx) => {
              const xBase = 24 + idx * (barWidth * 2 + gap);
              const revH = (row.revenue / maxVal) * (chartHeight - 20);
              const tgtH = (row.target / maxVal) * (chartHeight - 20);
              const revY = chartHeight - revH + 8;
              const tgtY = chartHeight - tgtH + 8;
              const isActive = hovered === row.month;

              return (
                <g
                  key={row.month}
                  onMouseEnter={() => setHovered(row.month)}
                  onMouseLeave={() => setHovered(null)}
                  className="bar-group"
                >
                  <rect
                    x={xBase}
                    y={revY}
                    width={barWidth}
                    height={revH}
                    rx="4"
                    className={isActive ? "bar-primary active" : "bar-primary"}
                  />
                  <rect
                    x={xBase + barWidth + 4}
                    y={tgtY}
                    width={barWidth}
                    height={tgtH}
                    rx="4"
                    className="bar-target"
                  />
                  <text x={xBase + barWidth} y={chartHeight + 28} textAnchor="middle" className="axis-label">
                    {row.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {hovered && rows.find((r) => r.month === hovered) && (() => {
        const active = rows.find((r) => r.month === hovered);
        return (
          <div className="tooltip-bar">
            <strong>{active.month} ({active.region})</strong>
            <span>Revenue: {formatCurrency(active.revenue)}</span>
            <span>Target: {formatCurrency(active.target)}</span>
            <span>Orders: {active.orders}</span>
          </div>
        );
      })()}
    </div>
  );
}
