# 📚 Travel Agency CRM — Project Documentation

**Version:** 1.0  
**Based on:** ePrompt feature set by Infozeal eSolutions  
**Purpose:** Personal Travel Agency Back-Office & Billing Software  
**Built with:** Node.js + SQLite + HTML/CSS/JS  

---

## TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [System Requirements](#2-system-requirements)
3. [Installation Guide](#3-installation-guide)
4. [Module Overview](#4-module-overview)
5. [Database Schema](#5-database-schema)
6. [Module Details](#6-module-details)
7. [Reports List](#7-reports-list)
8. [Reminders Reference](#8-reminders-reference)
9. [PDF & Print Guide](#9-pdf--print-guide)
10. [Integrations](#10-integrations)
11. [Build Week Plan](#11-build-week-plan)
12. [Troubleshooting](#12-troubleshooting)

---

## 1. PROJECT OVERVIEW

This is a fully offline, personal travel agency CRM and billing software.
It runs on your Windows PC using Node.js as the backend and SQLite as the database.
You access it through your web browser at http://localhost:3000.

### What it replaces:
- ePrompt Travel Agency Software (Infozeal)

### What it covers:
- CRM (Leads, Customers, Follow-ups)
- Ticketing (Air, Railway, Bus)
- Tour, Hotel, Transport, Excursion, Visa, Rent-a-Cab
- Complete invoicing with GST
- Full accounting up to Balance Sheet
- 200+ reports
- Reminders & alerts

---

## 2. SYSTEM REQUIREMENTS

| Component       | Requirement                     |
|-----------------|---------------------------------|
| OS              | Windows 10 / 11                 |
| Node.js         | v18 or higher                   |
| Browser         | Chrome / Edge (latest)          |
| RAM             | 4 GB minimum (8 GB recommended) |
| Disk            | 500 MB free space               |
| Internet        | NOT required (fully offline)    |

### Install Node.js
Download from: https://nodejs.org (LTS version)

### Install Claude Code
```bash
npm install -g @anthropic-ai/claude-code
```

---

## 3. INSTALLATION GUIDE

### Step 1: Create Project
```bash
mkdir travel-crm
cd travel-crm
```

### Step 2: Start Claude Code
```bash
claude
```

### Step 3: Paste the masterprompt.md content into Claude Code

### Step 4: After build completes, install dependencies
```bash
npm install
```

### Step 5: Start the application
```bash
node server.js
```

### Step 6: Open browser
```
http://localhost:3000
```

### Default Login
```
Username : admin
Password : admin123
```
(Change in Settings after first login)

---

## 4. MODULE OVERVIEW

| # | Module              | Sub-Modules                                                      |
|---|---------------------|------------------------------------------------------------------|
| 1 | Dashboard           | Summary cards, charts, reminders, quick actions                  |
| 2 | Customer Master     | Individual, Corporate, Agent; Family/Employee contacts           |
| 3 | Lead Management     | Follow-ups, Kanban board, Convert to quotation                   |
| 4 | Quotation           | Multi-service, Profit calculation, PDF, Convert to Invoice       |
| 5 | Air Ticketing       | Domestic, International, BSP, IATA, LCC                          |
| 6 | Tour Package        | Fixed/Customized, Itinerary, Vouchers, Checklist                 |
| 7 | Hotel               | Voucher, Invoice, Rate master                                    |
| 8 | Transport/Excursion | Voucher, Invoice, Credit note                                    |
| 9 | Railway             | Booking form, Tatkal reminder, Invoice                           |
|10 | Bus Ticket          | Booking, Invoice                                                 |
|11 | Visa                | Quotas, Checklists, Invoice                                      |
|12 | Rent a Cab          | Tariff, Reservation, Duty slip, Maintenance, Renewal reminders   |
|13 | Invoicing           | All types, GST, Credit notes, PDF/Excel export                   |
|14 | Accounting          | Full double-entry, GST, TDS, Balance Sheet                       |
|15 | Suppliers           | Airlines, Hotels, Operators, Transport                           |
|16 | Reminders           | Passport, Birthday, Follow-up, Vehicle renewals                  |
|17 | Reports             | 200+ reports across all modules                                  |
|18 | Settings            | Agency profile, Users, Backup, Email, WhatsApp                   |

---

## 5. DATABASE SCHEMA

### Core Tables

```
customers               — Customer profiles
customer_contacts       — Family / employee contacts per customer
leads                   — Enquiries and leads
lead_followups          — Follow-up log per lead
quotations              — Quotation header
quotation_items         — Line items per quotation
suppliers               — Airlines, hotels, operators
```

### Booking Tables

```
air_bookings            — Air ticket bookings
air_passengers          — Passenger details per booking
tour_masters            — Tour master data
tour_schedules          — Departure schedules
tour_day_plan           — Day-wise itinerary
tour_bookings           — Customer tour bookings
tour_checklist          — Pre/post tour checklist
hotel_bookings          — Hotel reservations
transport_bookings      — Transport bookings
excursion_bookings      — Excursion bookings
railway_bookings        — Train bookings
bus_bookings            — Bus ticket bookings
visa_bookings           — Visa applications
visa_quota              — Country/category quota
vehicles                — Cab fleet master
cab_tariffs             — Vehicle-wise tariff
cab_reservations        — Cab bookings
cab_duty_slips          — Duty open/close records
vehicle_maintenance     — Service/maintenance log
```

### Finance Tables

```
invoices                — Invoice header (all types)
invoice_items           — Invoice line items
credit_notes            — Credit notes against invoices
account_groups          — Chart of accounts groups
accounts                — Chart of accounts
vouchers                — All accounting vouchers
voucher_items           — Debit/credit legs per voucher
bank_accounts           — Bank account master
bank_reconciliation     — BRS entries
```

### System Tables

```
users                   — Login users
user_rights             — Module-wise access per user
reminders               — Custom reminders
settings                — Application configuration
audit_log               — Entry / action log
```

---

## 6. MODULE DETAILS

### Module 2: Customer Master

#### Customer Types
- **Individual** — Personal travellers
- **Corporate** — Company accounts (with GST)
- **Agent** — Sub-agents (with commission)

#### Key Fields
- Customer Code (auto: CUST-001)
- Personal: Name, DOB, Anniversary, Passport details
- Contact: Mobile, WhatsApp, Email
- Corporate: Company name, GST No, PAN No
- Family contacts with individual passport details

#### Triggers
- Birthday reminder: 7 days before DOB
- Anniversary reminder: 7 days before date
- Passport expiry: 30, 60, 90 days before expiry

---

### Module 3: Lead Management

#### Lead Status Flow
```
New → Follow-Up → Quoted → Booked → Completed
                         ↘ Cancelled / Lost
```

#### Lead Sources
Walk-in, Phone, WhatsApp, Reference, Online, Email

#### Follow-up Types
- Phone call scheduled
- WhatsApp message
- In-person meeting
- Email to be sent

---

### Module 5: Air Ticketing — GST & IATA Guide

#### GST on Air Tickets (India)
| Ticket Type   | GST Rate |
|---------------|----------|
| Economy Class | 5%       |
| Business/First| 12%      |

#### Invoice Split (IATA agents)
1. **Airline Memo** — Base fare + Tax (paid to airline via BSP)
2. **Service Fee Invoice** — Agent's service charges (GST applicable)

#### Markup Structure
- Markup on Basic Fare
- Markup on Tax
- Markup on Cancellation charge

#### BSP Reconciliation
Import weekly BSP text file → auto-match with booked tickets → flag discrepancies

---

### Module 11: Visa — Checklist Guide

#### Collection Checklist (from Customer)
Passport, Photos, Bank Statement, ITR, Employment Letter, Hotel Booking, Flight Ticket

#### Submission Checklist (to Embassy/Agent)
Application form, Fees, All collected documents

#### Dispatch Checklist (after visa received)
Passport returned to customer, Visa copy saved, Invoice generated

#### In/Out Tracking
Country-wise entry dates and exit dates for customers

---

### Module 12: Rent a Cab — Duty Slip Process

```
Reservation Created
      ↓
Duty Slip Opened (start km recorded)
      ↓
Trip Completed
      ↓
Duty Slip Closed (end km, fuel, toll recorded)
      ↓
Invoice Generated from Duty Slip
```

#### Fuel Average Calculation
```
Fuel Average = Total KM Driven / Total Fuel Filled (litres)
```

---

### Module 14: Accounting — GST Guide

#### GST Type Rules
| Transaction          | Tax Type        |
|----------------------|-----------------|
| Customer in same state | CGST + SGST   |
| Customer in different state | IGST      |
| Export               | Zero-rated / LUT |

#### GST Returns
- **GSTR-1** — Outward supplies (monthly/quarterly)
- **GSTR-3B** — Summary return (monthly)
- **GSTR-2A** — Auto-populated inward supplies (reconcile with purchases)

#### TDS Applicability
- TDS under Section 194C on transport payments above ₹30,000
- TDS under Section 194H on commission payments

---

## 7. REPORTS LIST

### CRM Reports
- Customer Master List
- Customer-wise Booking Summary
- Lead Report by Status
- Lead Report by Source
- Lead Conversion Rate
- Follow-up Due Report
- Follow-up Overdue Report

### Sales / Invoice Reports
- Invoice Register (All)
- Invoice Register by Type
- Daily Sales Register
- Monthly Sales Summary
- Invoice-wise Profitability
- Service-wise Revenue Summary
- Customer-wise Revenue
- Outstanding Receivables
- Outstanding Payables

### Air Ticketing Reports
- Ticket Register (Domestic)
- Ticket Register (International)
- Sector-wise Ticket Report
- PNR Status Report
- Unbilled PNR Report
- BSP Reconciliation Report
- IATA Commission Report
- LCC Stock Report
- Agent-wise Ticket Report
- Date-wise Travel List

### Tour Reports
- Tour Booking Register
- Tour-wise Profitability
- Schedule-wise Occupancy
- Traveller List (per tour/booking)
- Pending Checklist Report

### Hotel / Transport / Visa Reports
- Hotel Booking Register
- Transport Booking Register
- Excursion Booking Register
- Visa Booking Register
- Visa Quota Status Report

### Railway / Bus Reports
- Railway Booking Register
- Tatkal Booking Report
- Bus Ticket Register

### Cab Reports
- Reservation Register
- Duty Slip Register
- Vehicle-wise Revenue
- Driver-wise Performance
- Fuel Average Report
- Vehicle Maintenance History
- Renewal Due Report

### Accounting Reports
- Cash Book
- Bank Book (per bank account)
- Account Ledger
- Group Ledger
- Trial Balance
- Profit & Loss Account
- Balance Sheet
- Trading Account
- Receipt & Payment Statement
- Cash Flow Statement

### GST Reports
- GST Register (Sales)
- GST Register (Purchase)
- GSTR-1 (JSON export)
- GSTR-3B Summary
- GSTR-2A Reconciliation
- HSN/SAC Summary

### Tax Reports
- TDS Deducted Report
- TDS Payable Report
- Tax Collected Report

---

## 8. REMINDERS REFERENCE

| Reminder Type          | Trigger                    | Days Before |
|------------------------|----------------------------|-------------|
| Lead Follow-up         | Follow-up date set         | 0 (same day)|
| Passport Expiry        | Customer passport expiry   | 90, 60, 30  |
| Customer Birthday      | Date of birth              | 7, 1, 0     |
| Customer Anniversary   | Anniversary date           | 7, 1, 0     |
| Tour Checklist         | Tour departure date        | 7           |
| Tatkal Booking         | Travel date                | 1           |
| Hotel Check-in         | Check-in date              | 1           |
| Driver License Expiry  | License expiry date        | 30          |
| PUC Expiry             | PUC expiry date            | 15          |
| Vehicle Insurance      | Insurance expiry date      | 30          |
| Fitness Certificate    | Fitness expiry date        | 30          |
| Vehicle Permit         | Permit expiry date         | 30          |
| General Reminder       | User-set date/time         | Custom      |

---

## 9. PDF & PRINT GUIDE

### Invoice PDF Layout

```
┌─────────────────────────────────────────────┐
│  [LOGO]          AGENCY NAME                │
│                  Address, City, PIN         │
│                  Phone | GST: XXXXXXXXXX    │
├─────────────────────────────────────────────┤
│  TAX INVOICE                 INV-2024-0001  │
│  Date: DD-MM-YYYY            Due: DD-MM-YYYY│
├─────────────────────────────────────────────┤
│  Bill To:                                   │
│  Customer Name                              │
│  Address, Phone                             │
├──────┬───────────────┬──────┬───────┬───────┤
│  #   │  Description  │  Qty │ Rate  │ Amt   │
├──────┼───────────────┼──────┼───────┼───────┤
│  1   │  Air Ticket   │   2  │ 5000  │ 10000 │
├──────┴───────────────┴──────┴───────┼───────┤
│                           Subtotal  │ 10000 │
│                           CGST 2.5% │   250 │
│                           SGST 2.5% │   250 │
│                           Total     │ 10500 │
├─────────────────────────────────────┴───────┤
│  Amount in Words: Ten Thousand Five Hundred │
├─────────────────────────────────────────────┤
│  Terms & Conditions:                        │
│  [Terms text]                               │
├─────────────────────────────────────────────┤
│  For [AGENCY NAME]           [Signature]    │
│  Authorized Signatory                       │
└─────────────────────────────────────────────┘
```

### Print Options
- **Half Page** — Compact format for simple receipts
- **Full Page A4** — Standard invoices
- **Letterhead** — Pre-printed letterhead (no header printed)
- **Plain Paper** — Full header printed

### Export Formats
PDF, Excel (.xlsx), Word (.docx), HTML, CSV, Image (.png)

---

## 10. INTEGRATIONS

### WhatsApp Integration
Using wa.me deep links — no API required:
```
https://wa.me/91XXXXXXXXXX?text=Invoice+INV-2024-001+of+₹10,500+is+due.
```
Add "Share on WhatsApp" button on every invoice/voucher page.

### Email Integration
Using Nodemailer with Gmail SMTP:
- Send invoice PDF as attachment
- Send quotation to customer
- Send booking confirmation

Setup in Settings:
```
SMTP Host   : smtp.gmail.com
SMTP Port   : 587
Email       : your@gmail.com
App Password: [Gmail App Password]
```

### Tally Export
Export accounting vouchers as Tally XML (TallyPrime compatible):
- Sales vouchers from invoices
- Receipt vouchers from payments
- Journal entries

### Google Drive Backup
- Manual upload of travel_crm.db to Google Drive
- Button in Settings → Backup

### BSP Reconciliation (IATA)
- Download BSP file from IATA portal (weekly)
- Import text file in Ticketing → BSP Reconciliation
- System auto-matches and flags discrepancies

---

## 11. BUILD WEEK PLAN

### Day 1 — Foundation
- Project setup, package.json, all dependencies
- Database with all tables
- Express server, routing, session auth
- CSS theme, sidebar layout, login page
- Dashboard (cards + charts)
- Settings (agency profile)

### Day 2 — CRM Core
- Customer Master (CRUD + search)
- Customer contacts (family/employee)
- Lead Management (CRUD + Kanban)
- Lead Follow-ups
- Supplier Master

### Day 3 — Quotation & Ticketing
- Quotation (multi-service, PDF)
- Air Ticketing — Domestic
- Air Ticketing — International
- Passenger details
- Railway & Bus ticket

### Day 4 — Tours & Other Services
- Tour Master, Schedule, Day Plan
- Tour Booking, Checklist, Vouchers
- Hotel Booking + Voucher
- Transport & Excursion
- Visa Module + Checklists
- Rent a Cab (Vehicle, Tariff, Reservation, Duty Slip)

### Day 5 — Invoicing & Accounting
- Invoice Master (all types)
- Credit Notes
- PDF invoice with letterhead
- Cash/Bank Receipts & Payments
- Bank Reconciliation
- GST Calculations (CGST/SGST/IGST)

### Day 6 — Reports & Reminders
- Reminders engine (all types)
- All CRM reports
- Sales & invoice reports
- Accounting reports
- GST reports (GSTR-1, GSTR-3B)

### Day 7 — Polish & Integrations
- WhatsApp share buttons
- Email integration
- Tally export
- Database backup
- Testing all modules
- Bug fixes

---

## 12. TROUBLESHOOTING

### App won't start
```bash
# Check Node version
node --version   # Must be v18+

# Reinstall dependencies
npm install

# Run again
node server.js
```

### Database errors
```bash
# If database is corrupted, restore from backup
# Go to Settings → Restore Backup
# Select your .db backup file
```

### PDF not generating
```bash
npm install pdfkit --save
```

### Port already in use
```bash
# Change port in server.js
const PORT = 3001;  # Change from 3000 to 3001
```

### How to backup data
- Go to Settings → Backup
- Click "Download Backup"
- Saves travel_crm.db to your Downloads folder
- Keep weekly backups!

### How to move to new PC
1. Copy entire `travel-crm` folder to new PC
2. Install Node.js on new PC
3. Run `npm install`
4. Run `node server.js`
5. All your data is in `data/travel_crm.db`

---

## SUPPORT

This software is built for personal use using Claude Code.
If a module is not working as expected, describe the issue to Claude Code and ask it to fix that specific module.

Example:
```
The hotel booking form is not saving. When I click Save, nothing happens.
Please check the route in routes/hotel.js and the form in views/hotel-booking.html.
```

---

*Documentation generated for personal Travel Agency CRM — Built with Claude Code*
