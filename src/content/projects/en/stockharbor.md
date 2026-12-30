---
title: StockHarbor
order: 2
color: "#0E7C7B"
ink: light
category: Finance · Self-hosted
summary: A personal portfolio tracker on your own server. Prices, dividends and exchange rates update automatically.
lead: A portfolio tracker for your own server that calculates returns transparently – across several accounts and currencies.
stack: [TypeScript, Next.js, Prisma, PostgreSQL, Docker]
availability: Closed beta · available soon
status: Closed Beta · Available soon
image: ../../../assets/projects/sh-dashboard.jpg
imageAlt: StockHarbor dashboard with portfolio value, allocation, performance and top movers
gallery:
  - src: ../../../assets/projects/sh-security.jpg
    alt: Apple security page with return chart and own positions
    caption: Every security with returns, positions and dividends
  - src: ../../../assets/projects/sh-transactions.jpg
    alt: Transactions grouped by month with taxes, fees and amounts
    caption: Transactions by month, with taxes and fees
  - src: ../../../assets/projects/sh-taxes.jpg
    alt: Tax page with gains, losses, allowance and exemption orders
    caption: Tax page with allowance and loss carryforward
  - src: ../../../assets/projects/sh-recap.jpg
    alt: Year in review card showing the return compared with the MSCI World
    caption: The year on the market as a story, shareable with or without amounts
features:
  - title: Built from transactions
    text: Import statements as PDF (e.g. Trade Republic) or CSV exports (e.g. Parqet). Holdings, cost basis and gains are derived from them using FIFO – per portfolio.
  - title: Honest returns
    text: Time-weighted return (TTWROR) and internal rate of return (IRR), split into price, dividends, fees and taxes.
  - title: Dividends
    text: Dividends received per month and year, a five-year forecast and the dividend yield compared with its history.
  - title: Taxes in view
    text: A dedicated tax page with exemption orders and income from other accounts such as savings. Open lots show when selling crypto becomes tax-free.
  - title: Alerts and dates
    text: Price alerts arrive as push notifications as soon as a position crosses its threshold. Reminders, ex-dividend dates, pay dates and earnings in the calendar.
  - title: Your own layout
    text: "Arrange the dashboard, portfolio and security pages yourself: show or hide sections and drag them into order."
---

StockHarbor is an alternative to cloud portfolio services: your data stays on your own server. Several portfolios and currencies (EUR, USD, GBP) can be analyzed together or one by one, with allocation down to the holdings inside ETFs.

Prices, dividends and exchange rates load in the background. The calculations are covered by unit tests and can be checked at any time. At the end of the year, a review sums up your year on the market as a story – with your return against the MSCI World, your best month and your favorite holdings.
