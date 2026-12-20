import test from "node:test";
import assert from "node:assert/strict";
import {
  MONTHLY_SALES,
  ORDERS,
  aggregateByCategory,
  aggregateByRegion,
  computeKpis,
  filterMonthlySales,
  filterOrders,
  ordersToCsv
} from "../src/data/salesData.js";

test("filterMonthlySales filters by quarter and region", () => {
  const rows = filterMonthlySales(MONTHLY_SALES, "Q1", "MENA");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].month, "Jan");
});

test("filterOrders filters by search term", () => {
  const rows = filterOrders(ORDERS, "ALL", "ALL", "atlas");
  assert.equal(rows.length, 1);
  assert.equal(rows[0].id, "ORD-1041");
});

test("computeKpis calculates totals and attainment", () => {
  const kpis = computeKpis(MONTHLY_SALES, ORDERS);
  assert.ok(kpis.totalRevenue > 0);
  assert.ok(kpis.attainment > 100);
  assert.ok(kpis.avgOrderValue > 0);
});

test("aggregateByCategory sums to total order amount", () => {
  const cats = aggregateByCategory(ORDERS);
  const sum = cats.reduce((acc, c) => acc + c.amount, 0);
  const expected = ORDERS.reduce((acc, o) => acc + o.amount, 0);
  assert.equal(sum, expected);
});

test("aggregateByRegion returns sorted regions", () => {
  const regions = aggregateByRegion(MONTHLY_SALES);
  assert.ok(regions.length >= 4);
  assert.ok(regions[0].revenue >= regions[1].revenue);
});

test("ordersToCsv returns header and rows", () => {
  const csv = ordersToCsv(ORDERS.slice(0, 2));
  const lines = csv.split("\n");
  assert.equal(lines.length, 3);
  assert.ok(lines[0].startsWith("id,date,customer"));
});
