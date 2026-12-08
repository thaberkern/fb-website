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
imageAlt: StockHarbor dashboard with portfolio value, allocation and top movers
gallery:
  - src: ../../../assets/projects/sh-dividends.jpg
    alt: Dividend overview with received and expected payments
    caption: Received and expected dividends over time
  - src: ../../../assets/projects/sh-holdings.jpg
    alt: List of holdings with price chart and change
    caption: Holdings with price history across time ranges
features:
  - title: Everything from transactions
    text: Holdings, cost basis and gains are always derived from the transactions – nothing can drift apart.
  - title: Honest returns
    text: Time-weighted return (TTWROR) and internal rate of return (IRR), split into price, dividends, fees and taxes.
  - title: Dividends
    text: Dividends received per month and year, plus a forecast based on history and current holdings.
  - title: Multiple currencies
    text: Values in EUR, USD and GBP, converted with daily exchange rates.
  - title: Allocation
    text: Breakdown by position, asset class, sector, country and currency – including what's inside your ETFs.
  - title: Automatic prices
    text: Prices, dividends and exchange rates are fetched regularly in the background.
---

StockHarbor is an alternative to cloud portfolio services: your data stays on your own server. Its calculations are covered by unit tests and can be checked by hand at any time.
