import React, { useMemo, useState } from "react";
import { formatCurrency, ordersToCsv } from "../data/salesData.js";

export default function OrdersTable({ orders, search, onSearch }) {
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  const sorted = useMemo(() => {
    const copy = [...orders];
    copy.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "number" && typeof bv === "number") {
        return sortDir === "asc" ? av - bv : bv - av;
      }
      return sortDir === "asc"
        ? String(av).localeCompare(String(bv))
        : String(bv).localeCompare(String(av));
    });
    return copy;
  }, [orders, sortKey, sortDir]);

  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  }

  function handleExport() {
    const csv = ordersToCsv(sorted);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sales-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card table-card">
      <div className="card-header">
        <h2>Recent Orders ({sorted.length})</h2>
        <div className="table-actions">
          <input
            type="search"
            className="search-input"
            placeholder="Search order, customer, status..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          <button type="button" className="btn" onClick={handleExport}>
            Export CSV
          </button>
        </div>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th><button type="button" className="th-btn" onClick={() => toggleSort("id")}>Order</button></th>
              <th><button type="button" className="th-btn" onClick={() => toggleSort("date")}>Date</button></th>
              <th><button type="button" className="th-btn" onClick={() => toggleSort("customer")}>Customer</button></th>
              <th>Region</th>
              <th>Category</th>
              <th><button type="button" className="th-btn" onClick={() => toggleSort("amount")}>Amount</button></th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-cell">No matching orders found.</td>
              </tr>
            ) : (
              sorted.map((order) => (
                <tr key={order.id}>
                  <td className="mono">{order.id}</td>
                  <td>{order.date}</td>
                  <td>{order.customer}</td>
                  <td>{order.region}</td>
                  <td>{order.category}</td>
                  <td className="mono">{formatCurrency(order.amount)}</td>
                  <td>
                    <span className={`pill pill-${order.status.toLowerCase()}`}>{order.status}</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
