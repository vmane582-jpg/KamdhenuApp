# Kamdhenu Mining Manager

Mining, quarry, and transport daily accounts web application built with React, TypeScript, Vite, and Tailwind CSS. Rewritten from the original Android WebView project.

## Features

- **Dashboard**: Total trips, total brass, total billing, diesel cost, payment received, balance summary, quick actions, and recent entries.
- **Trips**: Record daily trips with auto-calculated total brass and trip bill, plus record deletion.
- **Diesel**: Track Hyva, Excavator, and Drill Machine diesel expenses allocated to a company or Common.
- **Payments**: Log received payments with date, company, amount, and reference notes.
- **Company / Vehicle Setup**: Manage companies/crushers and vehicles with capacity (brass).
- **Reports**: Date-range and company-filtered summaries, unallocated common diesel totals, and CSV export (`kamdhenu-report.csv`).
- **Backup & Restore**: Download and restore full JSON backups (`kamdhenu-backup.json`) or clear all locally stored data.

## Data Storage

All data is persisted locally in the browser using `localStorage` under the key `kamdhenu_manager_v2` (compatible with backups exported from the original app). Export regular JSON backups to safeguard your records.

## Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
