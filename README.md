# React Sales Dashboard

![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)
![CI](https://github.com/sihem-gherissi/react-sales-dashboard/actions/workflows/ci.yml/badge.svg)

Interactive sales analytics dashboard built with React and Vite, using native SVG visualizations and zero charting dependencies.

## Features
- KPI summary cards for revenue, target attainment, orders, and average order value.
- Quarter and region filtering applied across charts, breakdown bars, and orders table.
- Interactive Revenue vs Target bar chart with hover details.
- Sales by Category donut chart and regional target attainment progress bars.
- Searchable, sortable orders table with client-side CSV export.
- Light and dark theme toggle.

## Project Structure
- `src/data/salesData.js`: sample dataset, filtering, aggregation, and CSV helpers.
- `src/components/`: `KpiCard`, `RevenueChart`, `CategoryDonut`, `RegionBreakdown`, and `OrdersTable`.
- `src/App.jsx`: dashboard state management and responsive layout.
- `tests/salesData.test.mjs`: Node built-in unit tests for data helpers.

## Getting Started
```bash
npm install
npm run dev
```

## Verification
```bash
npm test
npm run build
```

## License
MIT License. See [LICENSE](LICENSE).
