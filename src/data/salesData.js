export const MONTHLY_SALES = [
  { month: "Jan", quarter: "Q1", region: "MENA", revenue: 42000, target: 40000, orders: 148 },
  { month: "Feb", quarter: "Q1", region: "Europe", revenue: 38500, target: 41000, orders: 132 },
  { month: "Mar", quarter: "Q1", region: "North America", revenue: 51200, target: 48000, orders: 176 },
  { month: "Apr", quarter: "Q2", region: "MENA", revenue: 46800, target: 45000, orders: 162 },
  { month: "May", quarter: "Q2", region: "Europe", revenue: 53400, target: 50000, orders: 184 },
  { month: "Jun", quarter: "Q2", region: "Asia-Pacific", revenue: 49100, target: 47000, orders: 171 },
  { month: "Jul", quarter: "Q3", region: "North America", revenue: 58300, target: 55000, orders: 201 },
  { month: "Aug", quarter: "Q3", region: "MENA", revenue: 47900, target: 49000, orders: 165 },
  { month: "Sep", quarter: "Q3", region: "Europe", revenue: 61500, target: 58000, orders: 214 },
  { month: "Oct", quarter: "Q4", region: "Asia-Pacific", revenue: 64200, target: 60000, orders: 223 },
  { month: "Nov", quarter: "Q4", region: "North America", revenue: 72400, target: 68000, orders: 249 },
  { month: "Dec", quarter: "Q4", region: "MENA", revenue: 69800, target: 65000, orders: 238 }
];

export const ORDERS = [
  { id: "ORD-1041", date: "2026-12-03", customer: "Atlas Logistics", region: "MENA", category: "Enterprise", amount: 14200, status: "Completed", quarter: "Q4" },
  { id: "ORD-1042", date: "2026-12-06", customer: "Nordic Retail Group", region: "Europe", category: "Subscriptions", amount: 8900, status: "Completed", quarter: "Q4" },
  { id: "ORD-1043", date: "2026-11-18", customer: "Harbor Health", region: "North America", category: "Services", amount: 12450, status: "Pending", quarter: "Q4" },
  { id: "ORD-1044", date: "2026-10-22", customer: "Pacific Freight Co", region: "Asia-Pacific", category: "Hardware", amount: 19600, status: "Completed", quarter: "Q4" },
  { id: "ORD-1045", date: "2026-09-14", customer: "Maghreb Telecom", region: "MENA", category: "Enterprise", amount: 16300, status: "Completed", quarter: "Q3" },
  { id: "ORD-1046", date: "2026-08-29", customer: "Alpine Systems", region: "Europe", category: "Subscriptions", amount: 7400, status: "Refunded", quarter: "Q3" },
  { id: "ORD-1047", date: "2026-07-11", customer: "Summit Analytics", region: "North America", category: "Enterprise", amount: 21500, status: "Completed", quarter: "Q3" },
  { id: "ORD-1048", date: "2026-06-05", customer: "Kobe Instruments", region: "Asia-Pacific", category: "Hardware", amount: 11800, status: "Completed", quarter: "Q2" },
  { id: "ORD-1049", date: "2026-05-19", customer: "Iberia Commerce", region: "Europe", category: "Services", amount: 9200, status: "Completed", quarter: "Q2" },
  { id: "ORD-1050", date: "2026-04-08", customer: "Sahara Energy", region: "MENA", category: "Subscriptions", amount: 6750, status: "Pending", quarter: "Q2" },
  { id: "ORD-1051", date: "2026-03-21", customer: "Beacon Financial", region: "North America", category: "Enterprise", amount: 18400, status: "Completed", quarter: "Q1" },
  { id: "ORD-1052", date: "2026-02-12", customer: "Rhine Industrial", region: "Europe", category: "Hardware", amount: 10300, status: "Completed", quarter: "Q1" }
];

export const QUARTERS = ["ALL", "Q1", "Q2", "Q3", "Q4"];
export const REGIONS = ["ALL", "MENA", "Europe", "North America", "Asia-Pacific"];

export function filterMonthlySales(rows, quarter, region) {
  return rows.filter((row) => {
    const matchQ = quarter === "ALL" || row.quarter === quarter;
    const matchR = region === "ALL" || row.region === region;
    return matchQ && matchR;
  });
}

export function filterOrders(rows, quarter, region, search = "") {
  const q = search.trim().toLowerCase();
  return rows.filter((row) => {
    const matchQ = quarter === "ALL" || row.quarter === quarter;
    const matchR = region === "ALL" || row.region === region;
    const matchS =
      !q ||
      row.id.toLowerCase().includes(q) ||
      row.customer.toLowerCase().includes(q) ||
      row.category.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q);
    return matchQ && matchR && matchS;
  });
}

export function computeKpis(monthlyRows, orderRows) {
  const totalRevenue = monthlyRows.reduce((acc, row) => acc + row.revenue, 0);
  const totalTarget = monthlyRows.reduce((acc, row) => acc + row.target, 0);
  const totalOrders = monthlyRows.reduce((acc, row) => acc + row.orders, 0);
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
  const attainment = totalTarget > 0 ? (totalRevenue / totalTarget) * 100 : 0;
  const completedCount = orderRows.filter((row) => row.status === "Completed").length;
  const completionRate = orderRows.length > 0 ? (completedCount / orderRows.length) * 100 : 0;

  return {
    totalRevenue,
    totalTarget,
    totalOrders,
    avgOrderValue,
    attainment,
    completionRate
  };
}

export function aggregateByCategory(orderRows) {
  const map = new Map();
  for (const row of orderRows) {
    map.set(row.category, (map.get(row.category) || 0) + row.amount);
  }
  const total = Array.from(map.values()).reduce((a, b) => a + b, 0);
  return Array.from(map.entries())
    .map(([category, amount]) => ({
      category,
      amount,
      share: total > 0 ? (amount / total) * 100 : 0
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function aggregateByRegion(monthlyRows) {
  const map = new Map();
  for (const row of monthlyRows) {
    const prev = map.get(row.region) || { revenue: 0, target: 0 };
    map.set(row.region, {
      revenue: prev.revenue + row.revenue,
      target: prev.target + row.target
    });
  }
  return Array.from(map.entries())
    .map(([region, values]) => ({
      region,
      revenue: values.revenue,
      target: values.target,
      ratio: values.target > 0 ? (values.revenue / values.target) * 100 : 0
    }))
    .sort((a, b) => b.revenue - a.revenue);
}

function escapeCsvCell(value) {
  const text = String(value ?? "");
  if (text.includes(",") || text.includes('"') || text.includes("\n")) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

export function ordersToCsv(orderRows) {
  const headers = ["id", "date", "customer", "region", "category", "amount", "status", "quarter"];
  const lines = [headers.join(",")];
  for (const row of orderRows) {
    lines.push(headers.map((key) => escapeCsvCell(row[key])).join(","));
  }
  return lines.join("\n");
}

export function formatCurrency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}
