# 🧳 Travel Agency CRM — Master Prompt for Claude Code

> Paste this prompt into Claude Code to build your personal Travel Agency CRM.
> Replace all `[PLACEHOLDERS]` with your actual details before starting.

---

## AGENCY DETAILS (Replace before pasting)

```
Agency Name    : NEW FUTURE TRAVELS ]
Address        : [Office No.6, First Floor, 1776, Trichy Rd, Olymbus, Olympus, Ramanathapuram, Coimbatore, Tamil Nadu 641045]
City           : [COIMBATORE ]
Phone          : [9843698394]
WhatsApp       : [9843698394]
Email          : [mohamedarshad1507@gmail.com]
GST Number     : [YOUR GST NUMBER]
IATA Code      : [YOUR IATA CODE or NONE]
Logo Path      : ./assets/logo.png
```

---

## MASTER BUILD PROMPT

```
You are building a complete Travel Agency Back-Office & Billing CRM for personal use.
It must run fully offline on a Windows PC using a local browser.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TECH STACK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Backend  : Node.js + Express.js
- Database : SQLite via better-sqlite3
- Frontend : HTML5 + CSS3 + Vanilla JavaScript (no React/Vue)
- PDF      : pdfkit
- Excel    : exceljs
- Email    : nodemailer
- Auth     : bcrypt + express-session
- UI Style : Blue & White professional theme, sidebar layout

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECT STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
travel-crm/
├── server.js
├── database.js
├── package.json
├── .env
├── assets/
│   └── logo.png (placeholder)
├── routes/
│   ├── dashboard.js
│   ├── customers.js
│   ├── leads.js
│   ├── ticketing.js
│   ├── tour.js
│   ├── hotel.js
│   ├── visa.js
│   ├── cab.js
│   ├── railway.js
│   ├── invoice.js
│   ├── accounting.js
│   ├── reports.js
│   ├── reminders.js
│   └── settings.js
├── views/
│   ├── layout.html
│   └── [one HTML file per module]
├── public/
│   ├── css/style.css
│   └── js/app.js
└── data/
    └── travel_crm.db

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 1: DASHBOARD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Build an attractive dashboard with:
- Summary cards: Total Leads, Bookings Today, Revenue This Month, Pending Receipts
- Bar chart: Monthly revenue (last 6 months)
- Pie chart: Bookings by type (Air/Tour/Hotel/Visa/Cab)
- Today's reminders panel (follow-ups, passport expiry, birthdays, anniversaries)
- Recent 5 invoices with status
- Quick action buttons: New Lead, New Invoice, New Receipt

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 2: CRM — CUSTOMER MASTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: customers
Fields:
- id, customer_code (auto: CUST-001), customer_type (Individual/Corporate/Agent)
- salutation, first_name, last_name, company_name
- mobile, whatsapp, phone, email
- address, city, state, pincode, country
- dob (Date of Birth), anniversary_date
- passport_no, passport_expiry, nationality
- pan_no, gst_no (for corporate)
- notes, created_at, updated_at

Sub-table: customer_contacts (for family/employee contacts)
- id, customer_id, name, relation, mobile, email, passport_no, passport_expiry, dob

Features:
- Add / Edit / Delete / Search customers
- View complete profile with all bookings & invoices
- Export customer list to Excel/PDF
- Birthday & anniversary auto-reminder flag

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 3: LEAD MANAGEMENT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: leads
Fields:
- id, lead_no (auto: LEAD-001), customer_id
- lead_type (Air/Tour/Hotel/Visa/Cab/Railway/Package/General)
- source (Walk-in/Phone/WhatsApp/Reference/Online/Email)
- status (New/Follow-Up/Quoted/Booked/Cancelled/Lost)
- destination, travel_date_from, travel_date_to
- no_of_adults, no_of_children, no_of_infants
- budget, assigned_to, remarks
- created_at, updated_at

Table: lead_followups
- id, lead_id, followup_date, followup_time, notes, done (0/1), done_at

Features:
- Multi-task lead view (single query, multiple follow-ups)
- Kanban-style board (columns by status)
- Follow-up calendar view
- Convert lead to quotation (one click)
- Reminder popup for today's follow-ups
- Filter by status, type, date range, assigned to

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 4: QUOTATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: quotations
- id, quot_no (auto: QT-2024-001), lead_id, customer_id
- quot_date, valid_till, status (Draft/Sent/Approved/Rejected/Converted)
- terms_conditions, notes, total_cost, total_sell, total_profit
- created_at

Table: quotation_items
- id, quot_id, item_type (Air/Hotel/Tour/Visa/Transport/Bus/Misc)
- description, supplier_id, cost_price, sell_price, qty, tax_pct, tax_amt, total

Features:
- Add multiple services in one quotation
- Auto-calculate profit per item and total
- Print quotation as professional PDF with letterhead
- Email quotation to customer
- Convert to booking / invoice
- Quick quotation for Customized & Fixed Departure Tours

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 5: TICKETING (AIR TICKET)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: air_bookings
- id, booking_no, customer_id, booking_date
- ticket_type (Domestic/International)
- airline, pnr_no, sector (from→to), travel_date, return_date
- class (Economy/Business/First), no_pax
- basic_fare, tax, service_fee, markup, total_sell
- iata_commission_pct, plb_pct, processing_fee
- status (Booked/Ticketed/Cancelled/Refund)
- bsp_filing_date, bsp_amount, unbilled (0/1)
- remarks

Table: air_passengers
- id, booking_id, title, first_name, last_name
- ticket_no, seat_no, meal_pref, baggage
- passport_no, passport_expiry, dob, nationality

Features:
- Domestic & International ticket invoice
- Credit Note for cancellation/refund
- Markup on Basic, Tax and Cancellation separately
- Auto-split: Airline Memo Invoice + Service Fee Invoice
- Master-based IATA, PLB, Processing Fee, Markup calculation
- ACM/ADM posting
- Auto BSP Reconciliation (import from text file)
- LCC stock tracking
- Unbilled PNR status report
- Date-wise travel list & reminder
- IATA reports

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 6: TOUR PACKAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: tour_masters
- id, tour_code, tour_name, tour_type (Customized/Fixed Departure)
- destination, duration_days, duration_nights
- inclusions, exclusions, itinerary_notes
- is_active

Table: tour_schedules
- id, tour_id, departure_date, return_date, seats_total, seats_booked
- cost_per_adult, cost_per_child, cost_per_infant

Table: tour_day_plan (Itinerary)
- id, tour_id, day_no, title, description, hotel, meals, transport

Table: tour_bookings
- id, booking_no, customer_id, tour_id, schedule_id
- booking_date, no_adult, no_child, no_infant
- total_cost, paid_amount, balance
- status (Enquiry/Quoted/Confirmed/Cancelled)
- special_requests, remarks

Table: tour_checklist
- id, booking_id, item, is_done, done_date, remarks

Features:
- Tour schedule with templates
- Quick quotation for customized & fixed tours
- Booking form with passenger details
- Checklist & reminder for each tour booking
- Booking confirmation letter to supplier/hotel (auto PDF)
- Hotel / Transport / Excursion vouchers
- Tour invoice & credit note
- Hotel & Excursion rate masters
- Day plan / Itinerary builder

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 7: HOTEL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: hotel_bookings
- id, booking_no, customer_id, hotel_name, city
- check_in, check_out, no_nights, no_rooms, room_type
- meal_plan (EP/CP/MAP/AP), cost_price, sell_price, tax
- confirmation_no, supplier_id, status

Features:
- Hotel voucher (confirmation to hotel)
- Hotel invoice & credit note
- Hotel rate master per supplier

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 8: TRANSPORT / EXCURSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: transport_bookings
- id, booking_no, customer_id, transport_type (Car/Bus/Van/Tempo)
- from_city, to_city, travel_date, return_date
- vehicle_no, driver_name, driver_contact
- cost_price, sell_price, tax, supplier_id, status

Table: excursion_bookings
- id, booking_no, customer_id, excursion_name, excursion_date
- no_pax, cost_price, sell_price, tax, supplier_id, status

Features:
- Transport voucher & invoice & credit note
- Excursion voucher & credit note

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 9: RAILWAY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: railway_bookings
- id, booking_no, customer_id, train_no, train_name
- from_station, to_station, travel_date, return_date
- class, quota (General/Tatkal/Ladies/Senior Citizen)
- no_pax, fare, service_charge, total
- pnr_no, status (Requested/Confirmed/Waiting/Cancelled)
- tatkal_flag (0/1), tatkal_date

Features:
- Railway order/booking form
- Current & Tatkal booking reminder
- Railway invoice & credit note

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 10: BUS TICKET
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: bus_bookings
- id, booking_no, customer_id, operator, from_city, to_city
- travel_date, departure_time, seat_nos, no_pax
- fare, service_charge, total, status

Features:
- Bus ticket invoice & credit note

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 11: VISA
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: visa_bookings
- id, booking_no, customer_id, country, visa_type (Tourist/Business/Transit)
- visa_category, application_date, travel_date
- cost_price, sell_price, tax, status
- (Checklist flags for collection/submission/dispatch/in-out)

Table: visa_quota
- id, country, category, total_quota, used_quota, month_year

Features:
- Visa booking form
- Country & category wise quota management
- Collection checklist (documents to collect from customer)
- Submission checklist (submit to embassy)
- Dispatch checklist (passport dispatch tracking)
- Country In & Out checklist
- Visa invoice & credit note

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 12: RENT A CAB
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: vehicles
- id, vehicle_no, vehicle_type, model, owner_name
- driver_name, driver_mobile, driver_license, license_expiry
- puc_expiry, fitness_expiry, insurance_expiry, permit_expiry
- fuel_type, km_reading

Table: cab_tariffs
- id, vehicle_id, trip_type (Local/Outstation/Airport), rate_per_km, min_km
- extra_km_rate, driver_allowance, night_charge

Table: cab_reservations
- id, reservation_no, customer_id, vehicle_id
- pickup_date, pickup_time, pickup_location, drop_location
- trip_type, estimated_km, advance_paid, status

Table: cab_duty_slips
- id, reservation_id, vehicle_id, driver_id
- start_km, end_km, total_km, start_time, end_time
- fuel_filled_lt, fuel_rate, fuel_cost
- toll_charges, parking, extra_charges
- status (Open/Closed)

Table: vehicle_maintenance
- id, vehicle_id, maintenance_date, type, description, cost, next_due_date

Features:
- Vehicle-wise tariff master
- Manual & online reservation
- Duty slip creation & closing
- Invoice & credit note
- Fuel rate difference calculation
- Vehicle maintenance tracking
- Fuel average calculation
- Reminder for: Driver License / PUC / Fitness / Insurance / Permit renewal
- Send reservation/duty details via SMS/Email/WhatsApp

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 13: INVOICING (MASTER)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: invoices
- id, invoice_no (auto: INV-2024-0001), invoice_type
  (Air-Domestic/Air-International/Hotel/Tour/Visa/Railway/Bus/Transport/Cab/Package/Misc)
- customer_id, invoice_date, due_date
- subtotal, discount, taxable_amount, gst_pct, cgst, sgst, igst, total
- paid_amount, balance_due, status (Unpaid/Partial/Paid/Cancelled)
- reference_no, terms_conditions, notes

Table: invoice_items
- id, invoice_id, description, hsn_sac, qty, unit_price, discount, tax_pct, amount

Table: credit_notes
- id, cn_no (auto: CN-2024-0001), invoice_id, customer_id
- cn_date, reason, amount, cgst, sgst, igst, total
- adjusted_against_invoice, status

Features:
- All invoice types with single unified system
- Auto invoice numbering
- GST calculation (CGST+SGST for intrastate, IGST for interstate)
- Invoice-wise profitability (cost vs sell)
- Print: Half page / Full page / Plain paper / Letterhead
- Logo & signature on all documents
- Watermark support
- Export to PDF / Excel / Word / HTML / CSV
- Envelope printing
- Cheque printing

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 14: ACCOUNTING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Tables:
- account_groups (multi-level: Assets/Liabilities/Income/Expense)
- accounts (chart of accounts with group mapping)
- vouchers (Journal/Receipt/Payment/Contra/Sales/Purchase)
- voucher_items (debit/credit legs of each voucher)
- bank_accounts
- bank_reconciliation

Features:
- Cash Receipt (from customer)
- Bank Receipt (cheque/NEFT/UPI/RTGS)
- Cash Payment (to supplier/expense)
- Bank Payment (to supplier)
- Bank Reconciliation
- General Credit Note & Debit Note
- Journal Voucher
- Multi-purchase in single invoice
- Multi-customer payment adjustment in single voucher
- Voucher duplication
- Voucher tracking with notes
- Voucher accounting effect check
- Customized A/c ledger posting
- Agent loyalty points
- Employee loyalty on sales
- Account/Project analysis utility
- Online Trial Balance (drill down to transaction level)
- Tax & TDS reports
- Multi-tax options
- Complete GST solution:
  - GST Register
  - GSTR-3B
  - GSTR-1
  - GSTR-2A with JSON reconciliation
- Balance Sheet
- Trading Account
- Profit & Loss Account
- Branch-wise consolidated reports

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 15: SUPPLIER MASTER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Table: suppliers
- id, supplier_code, name, type (Airline/Hotel/Tour Operator/Transport/Visa Agent/Misc)
- contact_person, mobile, email, address
- gst_no, pan_no, bank_name, account_no, ifsc
- credit_limit, credit_days, notes

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 16: REMINDERS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Show reminders on dashboard and a dedicated Reminders page:

1. Lead Follow-up Due Today / Overdue
2. Passport Expiry (alert 30, 60, 90 days before)
3. Customer Birthday (today + next 7 days)
4. Customer Anniversary (today + next 7 days)
5. Hotel/Transport/Excursion booking reminders
6. Tour Checklist pending items
7. Tatkal booking reminder
8. Vehicle renewals (Cab module):
   - Driver License expiry
   - PUC expiry
   - Fitness certificate expiry
   - Insurance expiry
   - Permit expiry
9. General reminder (custom, user-created)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 17: REPORTS (200+)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
All reports must support:
- Date range filter
- Export to PDF / Excel / CSV
- Print

CRM Reports:
- Customer List
- Lead Report by Status
- Lead Report by Source
- Lead Conversion Report
- Follow-up Report

Sales Reports:
- Invoice Register (All / by Type)
- Daily Sales Report
- Monthly Sales Summary
- Invoice-wise Profitability
- Service-wise Revenue

Ticketing Reports:
- Air Ticket Register (Domestic/International)
- PNR Status Report
- Unbilled PNR Report
- BSP Reconciliation Report
- IATA Commission Report
- LCC Stock Report

Tour Reports:
- Tour Booking Register
- Tour Wise Profit Report
- Traveller List (per tour/schedule)

Hotel/Transport/Visa Reports:
- Hotel Booking Register
- Visa Booking Register
- Transport Booking Register
- Railway Booking Register

Cab Reports:
- Duty Slip Register
- Vehicle-wise Revenue
- Driver-wise Report
- Fuel Average Report
- Maintenance Report

Accounting Reports:
- Cash Book
- Bank Book (per bank)
- Account Ledger
- Trial Balance
- Profit & Loss
- Balance Sheet
- Receipt & Payment Summary
- GST Register
- GSTR-1 / GSTR-3B / GSTR-2A
- TDS Report
- Outstanding Receivables (customer-wise)
- Outstanding Payables (supplier-wise)
- Bank Reconciliation Statement

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
MODULE 18: SETTINGS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Agency profile (name, logo, address, GST, IATA)
- Invoice number series (prefix, starting number)
- GST configuration (state, GSTIN, tax slabs)
- Email SMTP settings
- WhatsApp API settings
- User management (add/edit users, set module-wise rights)
- Database backup & restore
- Tally export settings

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
UI / UX REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
- Blue and white professional theme
- Left sidebar with collapsible menu groups
- Top bar with: agency name, today's date, logged-in user, reminders bell icon
- All forms: show success/error toast messages
- All lists: search box, column sort, pagination (50 per page)
- Keyboard shortcuts: Ctrl+S to save, Esc to cancel, F5 to refresh list
- Date format: DD-MM-YYYY throughout
- Currency: INR with ₹ symbol, 2 decimal places
- Responsive for 1280px+ laptop screens

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
PDF / PRINT REQUIREMENTS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
All printouts must include:
- Agency logo (top left)
- Agency name, address, phone, GST No (top right)
- Document title (Invoice / Voucher / Quotation etc.)
- Document number & date
- Customer details
- Itemized service table
- Tax breakdown (CGST/SGST/IGST)
- Total in figures and words
- Terms & conditions
- Signature line (authorized signatory)
- Watermark option (ORIGINAL / DUPLICATE / CANCELLED)
- Print on: Half page / Full page / Plain paper / Letterhead

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BUILD ORDER (Follow exactly)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Step 1  : Project setup, package.json, folder structure
Step 2  : database.js — create all tables with indexes
Step 3  : server.js — Express setup, session, all route imports
Step 4  : CSS — professional blue/white theme, sidebar layout
Step 5  : Dashboard (Module 1)
Step 6  : Settings — agency profile, users (Module 18)
Step 7  : Customer Master (Module 2)
Step 8  : Lead Management (Module 3)
Step 9  : Supplier Master (Module 15)
Step 10 : Quotation (Module 4)
Step 11 : Air Ticketing (Module 5)
Step 12 : Tour Package (Module 6)
Step 13 : Hotel (Module 7)
Step 14 : Transport & Excursion (Module 8)
Step 15 : Railway (Module 9)
Step 16 : Bus Ticket (Module 10)
Step 17 : Visa (Module 11)
Step 18 : Rent a Cab (Module 12)
Step 19 : Invoice Master + PDF (Module 13)
Step 20 : Accounting (Module 14)
Step 21 : Reminders (Module 16)
Step 22 : Reports (Module 17)
Step 23 : Final: WhatsApp/Email integration, Tally export, Backup

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
START COMMAND
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Begin with Step 1. 
Create all files. 
After completing each step, confirm it works before moving to the next.
App must run with: node server.js
Open in browser at: http://localhost:3000

Agency details for invoices:
Name    : [YOUR AGENCY NAME]
Address : [YOUR FULL ADDRESS]
Phone   : [YOUR PHONE]
GST No  : [YOUR GST NUMBER]
Email   : [YOUR EMAIL]
```

---

## ⚡ HOW TO USE THIS PROMPT

### Step 1 — Install Claude Code
```bash
npm install -g @anthropic-ai/claude-code
```

### Step 2 — Create Project Folder
```bash
mkdir travel-crm
cd travel-crm
claude
```

### Step 3 — Paste the Master Prompt
Copy everything inside the ``` code block above and paste it into Claude Code.

### Step 4 — Build Module by Module
After each module is built, test it, then say:
```
Module X looks good. Now proceed to Step [N+1].
```

---

## 🔁 FOLLOW-UP PROMPTS (Use after each module)

### After Dashboard:
```
The dashboard is complete. Now add Chart.js graphs for monthly revenue and booking-type pie chart.
```

### After Ticketing:
```
Add BSP reconciliation — import a text file and auto-match with booked tickets.
```

### After Tour:
```
Add a printable tour itinerary (day plan) PDF with hotel and activity details per day.
```

### After Invoice:
```
Add PDF invoice with agency letterhead, logo, GST breakdown, and amount in words.
```

### After Accounting:
```
Add GSTR-1 and GSTR-3B JSON export compatible with GST portal upload.
```

### After Cab Module:
```
Add vehicle renewal reminder emails — send automatic alert 30 days before PUC/insurance expiry.
```

### Final Polish:
```
Add WhatsApp share button on every invoice and voucher page using wa.me link.
Add Tally XML export for all accounting vouchers.
Add database backup button in Settings that saves travel_crm.db to Desktop.
```
