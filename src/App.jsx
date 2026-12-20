import React, { useMemo, useState } from "react";
import KpiCard from "./components/KpiCard.jsx";
import RevenueChart from "./components/RevenueChart.jsx";
import CategoryDonut from "./components/CategoryDonut.jsx";
import RegionBreakdown from "./components/RegionBreakdown.jsx";
import OrdersTable from "./components/OrdersTable.jsx";
import {
  MONTHLY_SALES,
  ORDERS,
  QUARTERS,
  REGIONS,
  aggregateByCategory,
  aggregateByRegion,
  computeKpis,
  filterMonthlySales,
  filterOrders,
  formatCurrency
} from "./data/salesData.js";

export default function App() {
  const [quarter, setQuarter] = useState("ALL");
  const [region, setRegion] = useState("ALL");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  const filteredMonthly = useMemo(
    () => filterMonthlySales(MONTHLY_SALES, quarter, region),
    [quarter, region]
  );

  const filteredOrders = useMemo(
    () => filterOrders(ORDERS, quarter, region, search),
    [quarter, region, search]
  );

  const kpis = useMemo(
    () => computeKpis(filteredMonthly, filteredOrders),
    [filteredMonthly, filteredOrders]
  );

  const categories = useMemo(
    () => aggregateByCategory(filteredOrders),
    [filteredOrders]
  );

  const regions = useMemo(
    () => aggregateByRegion(filteredMonthly),
    [filteredMonthly]
  );

  return (
    <div className={dark ? "app theme-dark" : "app"}>
      <div className="container">
        <header className="topbar">
          <div>
            <h1>Sales Dashboard</h1>
            <p className="subtitle">Quarterly revenue, targets, regional breakdown, and order activity.</p>
          </div>
          <div className="controls">
            <select value={quarter} onChange={(e) => setQuarter(e.target.value)} aria-label="Filter by quarter">
              {QUARTERS.map((q) => (
                <option key={q} value={q}>{q === "ALL" ? "All Quarters" : q}</option>
              ))}
            </select>
            <select value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Filter by region">
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r === "ALL" ? "All Regions" : r}</option>
              ))}
            </select>
            <button type="button" className="btn btn-ghost" onClick={() => setDark((prev) => !prev)}>
              {dark ? "Light Theme" : "Dark Theme"}
            </button>
          </div>
        </header>

        <section className="kpi-grid">
          <KpiCard
            label="Total Revenue"
            value={formatCurrency(kpis.totalRevenue)}
            meta={`Target ${formatCurrency(kpis.totalTarget)}`}
            positive={kpis.attainment >= 100}
          />
          <KpiCard
            label="Target Attainment"
            value={`${kpis.attainment.toFixed(1)}%`}
            meta={kpis.attainment >= 100 ? "Above target" : "Below target"}
            positive={kpis.attainment >= 100}
          />
          <KpiCard
            label="Total Orders"
            value={kpis.totalOrders.toLocaleString("en-US")}
            meta={`Completion ${kpis.completionRate.toFixed(0)}%`}
          />
          <KpiCard
            label="Average Order Value"
            value={formatCurrency(kpis.avgOrderValue)}
            meta={`${filteredMonthly.length} active months`}
          />
        </section>

        <section className="main-grid">
          <RevenueChart rows={filteredMonthly} />
          <CategoryDonut categories={categories} />
        </section>

        <section className="lower-grid">
          <RegionBreakdown regions={regions} />
        </section>

        <section className="lower-grid">
          <OrdersTable orders={filteredOrders} search={search} onSearch={setSearch} />
        </section>
      </div>
    </div>
  );
}
