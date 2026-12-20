import React from "react";
import { formatCurrency } from "../data/salesData.js";

const COLORS = ["#2563eb", "#0d9488", "#d97706", "#64748b", "#7c3aed"];

export default function CategoryDonut({ categories }) {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="card">
      <div className="card-header">
        <h2>Sales by Category</h2>
      </div>
      {categories.length === 0 ? (
        <div className="empty-state">No category data available.</div>
      ) : (
        <div className="donut-layout">
          <svg viewBox="0 0 180 180" className="donut-svg" role="img" aria-label="Sales distribution by category">
            <g transform="translate(90,90) rotate(-90)">
              {categories.map((item, idx) => {
                const dash = (item.share / 100) * circumference;
                const currentOffset = offset;
                offset += dash;
                return (
                  <circle
                    key={item.category}
                    r={radius}
                    cx="0"
                    cy="0"
                    fill="transparent"
                    stroke={COLORS[idx % COLORS.length]}
                    strokeWidth="24"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    strokeDashoffset={-currentOffset}
                  />
                );
              })}
            </g>
          </svg>
          <ul className="category-list">
            {categories.map((item, idx) => (
              <li key={item.category}>
                <span className="cat-name">
                  <i className="dot" style={{ background: COLORS[idx % COLORS.length] }} />
                  {item.category}
                </span>
                <span className="cat-meta">
                  {formatCurrency(item.amount)} ({item.share.toFixed(1)}%)
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
