# Sales Validation System

## Overview

The Sales Validation System is designed to validate sales attribution by matching customer tickets, agent calls, and customer orders.

It determines whether an order can be attributed to a specific sales agent based on the available data and the system's configured validation rules.

The system brings together data from multiple sources, applies validation and attribution rules, and provides validated results for performance analysis and reporting.

## Data Sources

The system works with data from the following sources:

- **Freshdesk:** Customer support tickets.
- **Maqsam:** Agent call records.
- **Magento:** Customer orders.
- **Carrier Hub:** Orders retrieved using customer phone numbers.
- **Admin and Coupon Orders:** Orders created through the Admin Panel or associated with coupon codes.

## Main Workflow

The system's workflow consists of the following stages:

1. **Upload Data** — Import and prepare data from the supported sources.
2. **Agent Mapping** — Match agent names across different systems.
3. **Calls to Tickets** — Match calls to tickets using customer phone numbers and agent mapping.
4. **Repeat Calls** — Group repeated calls and determine the applicable order windows.
5. **Orders Validation** — Find and validate orders against the configured rules.
6. **Admin and Coupon Orders** — Process orders using their specific attribution rules.
7. **Manual Validation** — Allow authorized users to manually assign eligible orders to tickets.
8. **Check** — Review cases where multiple tickets may be eligible for the same order.
9. **Settings** — Configure validation rules and system settings.
10. **Analysis Dashboard** — Review validated orders and related performance metrics.

## User Access and Permissions

The system uses email-based authentication and role-based authorization to control access.

Users must have an active account registered in the system's Users sheet to access the application.

The system supports two roles:

- **Admin_Analyst:** Has full access to the system, including data uploads, editing, validation, settings management, publishing results, analysis, and exports.
- **Manager_Viewer:** Has read-only access to published analysis results and available downloads. Managers cannot upload, edit, validate, or publish data.

User access is managed through the Users sheet, where each account has a role and an active/inactive status.

## Validation and Attribution

Orders are evaluated using the available ticket, call, and order data, together with the system's configured validation rules.

The system supports different attribution paths, including:

- **Call-Based Validation:** Attributes orders based on matching customer calls and tickets.
- **Admin Orders:** Processes orders created through the Admin Panel according to the applicable attribution rules.
- **Coupon Orders:** Processes orders associated with coupon codes according to the configured rules.
- **Manual Validation:** Allows authorized users to manually assign eligible orders to tickets.

When multiple tickets are eligible for the same order, the system provides a review process to help resolve attribution conflicts.

## Manual Validation

Manual Validation allows authorized users to manually assign eligible orders to customer tickets.

The manual validation queues display orders based on the currently selected month.

Users can:

- Review Admin Orders that have not been credited to an agent.
- Review Coupon Orders that have no associated ticket.
- Assign eligible orders to tickets where applicable.
- Download the filtered orders in Excel format for external review.
- Upload reviewed files when applicable.

Manual assignments are preserved as part of the validation data.

The monthly filtering applies to the manual review queues and the corresponding Excel review download.

## Results Publishing

The system separates working data from published results.

- Admin_Analyst users can process data, run validations, and review the results.
- Once the results are ready, an Admin_Analyst user can publish them.
- Published results are made available to Manager_Viewer users.
- Managers can only access the latest published results and cannot modify the underlying working data.

This ensures that managers have access to approved and published analysis results.

## Analysis Dashboard

The dashboard provides views of validated sales and related performance metrics, including:

- Orders and GMV.
- Daily order and GMV trends.
- Region analysis.
- Ticket-to-sale funnel.
- Agent performance.
- Coupon code performance.
- Products and SKUs.

The displayed results depend on the uploaded data, selected period, and current validation settings.

## Scheduled Reports

**Planned Feature**

The system is intended to support automated report generation and delivery to Google Drive.

The planned reporting frequency is hourly.

Reports will provide access to the latest available validated results and analysis.

## Project Status

The Sales Validation System is under active development.

The current implementation includes:

- Data processing and sales validation workflows.
- Agent mapping and order attribution.
- Manual validation and review workflows.
- Role-based access control.
- Published results for Manager_Viewer users.
- Analysis dashboard and reporting views.

Further enhancements, including automated scheduled reports, may be introduced in subsequent development phases.

System functionality, workflow, and validation rules may evolve as the project develops.
