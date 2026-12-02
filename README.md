# Sales Validation System

## Overview

The Sales Validation System is designed to validate sales attribution by matching customer tickets, agent calls, and customer orders. It helps determine whether an order can be attributed to a specific sales agent based on the system's validation rules.

The system brings together data from multiple sources, applies validation and attribution rules, and provides validated results for analysis.

## Data Sources

The system works with data from the following sources:

- **Freshdesk:** Customer tickets
- **Maqsam:** Agent call records
- **Magento:** Customer orders
- **Carrier Hub:** Orders retrieved using customer phone numbers
- **Admin and Coupon Orders:** Orders created through the Admin Panel or associated with coupon codes

## Main Workflow

The system's workflow includes:

1. **Upload Data** — Import and prepare data from the supported sources.
2. **Agent Mapping** — Match agent names across systems.
3. **Calls to Tickets** — Match calls to tickets using customer phone numbers and agent mapping.
4. **Repeat Calls** — Group repeated calls and determine the applicable order windows.
5. **Orders Validation** — Find and validate orders against the configured rules.
6. **Admin and Coupon Orders** — Process orders using their specific attribution rules.
7. **Manual Validation** — Allow users to manually assign eligible orders to tickets.
8. **Check** — Review cases where multiple tickets may be eligible for the same order.
9. **Settings** — Configure validation rules and system settings.
10. **Analysis Dashboard** — Review validated orders and related performance metrics.

## Validation and Attribution

Orders are evaluated using the available ticket, call, and order data, together with the system's configured rules.

The system supports different attribution paths, including call-based validation, Admin Orders, Coupon Orders, and manual validation. When multiple tickets are eligible for an order, the system provides a way to review and resolve the attribution.

## Analysis Dashboard

The dashboard provides views of validated sales and related metrics, including:

- Orders and GMV
- Daily order and GMV trends
- Region analysis
- Ticket-to-sale funnel
- Agent performance
- Coupon code performance
- Products and SKUs

The displayed results depend on the uploaded data, selected period, and current validation settings.

## Project Status

The system is under active development. Its workflow, validation rules, and dashboard functionality may change as the project evolves.
