const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const dbPath = process.env.DB_PATH || './data/travel_crm.db';

// Ensure data directory exists
const dbDir = path.dirname(dbPath);
if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath, { verbose: console.log });
db.pragma('journal_mode = WAL');

/**
 * Initialize all database tables
 */
function initDatabase() {
    const schema = `
        -- 1. Users & Settings
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            full_name TEXT,
            role TEXT DEFAULT 'staff', -- admin, manager, staff
            email TEXT,
            is_active INTEGER DEFAULT 1,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS user_rights (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            module TEXT, -- dashboard, customers, leads, ticketing, etc.
            can_view INTEGER DEFAULT 1,
            can_add INTEGER DEFAULT 0,
            can_edit INTEGER DEFAULT 0,
            can_delete INTEGER DEFAULT 0,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
        );

        -- 2. Customers & Contacts
        CREATE TABLE IF NOT EXISTS customers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_code TEXT UNIQUE NOT NULL,
            customer_type TEXT DEFAULT 'Individual', -- Individual, Corporate, Agent
            salutation TEXT,
            first_name TEXT NOT NULL,
            last_name TEXT,
            company_name TEXT,
            mobile TEXT,
            whatsapp TEXT,
            phone TEXT,
            email TEXT,
            address TEXT,
            city TEXT,
            state TEXT,
            pincode TEXT,
            country TEXT DEFAULT 'India',
            dob DATE,
            anniversary_date DATE,
            passport_no TEXT,
            passport_expiry DATE,
            nationality TEXT,
            pan_no TEXT,
            gst_no TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS customer_contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id INTEGER,
            name TEXT NOT NULL,
            relation TEXT,
            mobile TEXT,
            email TEXT,
            passport_no TEXT,
            passport_expiry DATE,
            dob DATE,
            FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
        );

        -- 3. Leads
        CREATE TABLE IF NOT EXISTS leads (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            lead_no TEXT UNIQUE NOT NULL,
            customer_id INTEGER,
            lead_type TEXT, -- Air, Tour, Hotel, Visa, Cab, Railway, Package, General
            source TEXT, -- Walk-in, Phone, WhatsApp, Reference, Online, Email
            status TEXT DEFAULT 'New', -- New, Follow-Up, Quoted, Booked, Cancelled, Lost
            destination TEXT,
            travel_date_from DATE,
            travel_date_to DATE,
            no_of_adults INTEGER DEFAULT 1,
            no_of_children INTEGER DEFAULT 0,
            no_of_infants INTEGER DEFAULT 0,
            budget REAL,
            assigned_to INTEGER,
            remarks TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (customer_id) REFERENCES customers(id),
            FOREIGN KEY (assigned_to) REFERENCES users(id)
        );

        CREATE TABLE IF NOT EXISTS lead_followups (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            lead_id INTEGER,
            followup_date DATE,
            followup_time TIME,
            notes TEXT,
            done INTEGER DEFAULT 0,
            done_at DATETIME,
            FOREIGN KEY (lead_id) REFERENCES leads(id) ON DELETE CASCADE
        );

        -- 4. Suppliers
        CREATE TABLE IF NOT EXISTS suppliers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            supplier_code TEXT UNIQUE,
            name TEXT NOT NULL,
            type TEXT, -- Airline, Hotel, Tour Operator, Transport, Visa Agent, Misc
            contact_person TEXT,
            mobile TEXT,
            email TEXT,
            address TEXT,
            gst_no TEXT,
            pan_no TEXT,
            bank_name TEXT,
            account_no TEXT,
            ifsc TEXT,
            credit_limit REAL,
            credit_days INTEGER,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- 5. Quotations
        CREATE TABLE IF NOT EXISTS quotations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quot_no TEXT UNIQUE NOT NULL,
            lead_id INTEGER,
            customer_id INTEGER,
            quot_date DATE DEFAULT (DATE('now')),
            valid_till DATE,
            status TEXT DEFAULT 'Draft', -- Draft, Sent, Approved, Rejected, Converted
            terms_conditions TEXT,
            notes TEXT,
            total_cost REAL DEFAULT 0,
            total_sell REAL DEFAULT 0,
            total_profit REAL DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (lead_id) REFERENCES leads(id),
            FOREIGN KEY (customer_id) REFERENCES customers(id)
        );

        CREATE TABLE IF NOT EXISTS quotation_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            quot_id INTEGER,
            item_type TEXT, -- Air, Hotel, Tour, Visa, Transport, Bus, Misc
            description TEXT,
            supplier_id INTEGER,
            cost_price REAL DEFAULT 0,
            sell_price REAL DEFAULT 0,
            qty INTEGER DEFAULT 1,
            tax_pct REAL DEFAULT 0,
            tax_amt REAL DEFAULT 0,
            total REAL DEFAULT 0,
            FOREIGN KEY (quot_id) REFERENCES quotations(id) ON DELETE CASCADE,
            FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
        );

        -- 6. Booking Modules (Simplified Headers)
        -- Each booking type has its own specific table
        
        CREATE TABLE IF NOT EXISTS air_bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_no TEXT UNIQUE,
            customer_id INTEGER,
            booking_date DATE,
            ticket_type TEXT, -- Domestic, International
            airline TEXT,
            pnr_no TEXT,
            sector TEXT,
            travel_date DATE,
            return_date DATE,
            class TEXT,
            no_pax INTEGER,
            basic_fare REAL,
            tax REAL,
            service_fee REAL,
            markup REAL,
            total_sell REAL,
            iata_commission_pct REAL,
            plb_pct REAL,
            processing_fee REAL,
            status TEXT, -- Booked, Ticketed, Cancelled, Refund
            bsp_filing_date DATE,
            bsp_amount REAL,
            unbilled INTEGER DEFAULT 1,
            remarks TEXT,
            FOREIGN KEY (customer_id) REFERENCES customers(id)
        );

        CREATE TABLE IF NOT EXISTS air_passengers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_id INTEGER,
            title TEXT,
            first_name TEXT,
            last_name TEXT,
            ticket_no TEXT,
            seat_no TEXT,
            meal_pref TEXT,
            baggage TEXT,
            passport_no TEXT,
            passport_expiry DATE,
            dob DATE,
            nationality TEXT,
            FOREIGN KEY (booking_id) REFERENCES air_bookings(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS tour_masters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tour_code TEXT UNIQUE,
            tour_name TEXT,
            tour_type TEXT, -- Customized, Fixed Departure
            destination TEXT,
            duration_days INTEGER,
            duration_nights INTEGER,
            inclusions TEXT,
            exclusions TEXT,
            itinerary_notes TEXT,
            is_active INTEGER DEFAULT 1
        );

        CREATE TABLE IF NOT EXISTS tour_schedules (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tour_id INTEGER,
            departure_date DATE,
            return_date DATE,
            seats_total INTEGER,
            seats_booked INTEGER DEFAULT 0,
            cost_per_adult REAL,
            cost_per_child REAL,
            cost_per_infant REAL,
            FOREIGN KEY (tour_id) REFERENCES tour_masters(id)
        );

        CREATE TABLE IF NOT EXISTS tour_day_plan (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tour_id INTEGER,
            day_no INTEGER,
            title TEXT,
            description TEXT,
            hotel TEXT,
            meals TEXT,
            transport TEXT,
            FOREIGN KEY (tour_id) REFERENCES tour_masters(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS tour_bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_no TEXT UNIQUE,
            customer_id INTEGER,
            tour_id INTEGER,
            schedule_id INTEGER,
            booking_date DATE,
            no_adult INTEGER,
            no_child INTEGER,
            no_infant INTEGER,
            total_cost REAL,
            paid_amount REAL DEFAULT 0,
            balance REAL,
            status TEXT, -- Enquiry, Quoted, Confirmed, Cancelled
            special_requests TEXT,
            remarks TEXT,
            FOREIGN KEY (customer_id) REFERENCES customers(id),
            FOREIGN KEY (tour_id) REFERENCES tour_masters(id),
            FOREIGN KEY (schedule_id) REFERENCES tour_schedules(id)
        );

        CREATE TABLE IF NOT EXISTS hotel_bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            booking_no TEXT UNIQUE,
            customer_id INTEGER,
            hotel_name TEXT,
            city TEXT,
            check_in DATE,
            check_out DATE,
            no_nights INTEGER,
            no_rooms INTEGER,
            room_type TEXT,
            meal_plan TEXT, -- EP, CP, MAP, AP
            cost_price REAL,
            sell_price REAL,
            tax REAL,
            confirmation_no TEXT,
            supplier_id INTEGER,
            status TEXT,
            FOREIGN KEY (customer_id) REFERENCES customers(id),
            FOREIGN KEY (supplier_id) REFERENCES suppliers(id)
        );

        -- 7. Invoicing
        CREATE TABLE IF NOT EXISTS invoices (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_no TEXT UNIQUE NOT NULL,
            invoice_type TEXT,
            customer_id INTEGER,
            invoice_date DATE DEFAULT (DATE('now')),
            due_date DATE,
            subtotal REAL DEFAULT 0,
            discount REAL DEFAULT 0,
            taxable_amount REAL DEFAULT 0,
            gst_pct REAL DEFAULT 0,
            cgst REAL DEFAULT 0,
            sgst REAL DEFAULT 0,
            igst REAL DEFAULT 0,
            total REAL DEFAULT 0,
            paid_amount REAL DEFAULT 0,
            balance_due REAL DEFAULT 0,
            status TEXT DEFAULT 'Unpaid', -- Unpaid, Partial, Paid, Cancelled
            reference_no TEXT,
            terms_conditions TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (customer_id) REFERENCES customers(id)
        );

        CREATE TABLE IF NOT EXISTS invoice_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            invoice_id INTEGER,
            description TEXT,
            hsn_sac TEXT,
            qty INTEGER DEFAULT 1,
            unit_price REAL DEFAULT 0,
            discount REAL DEFAULT 0,
            tax_pct REAL DEFAULT 0,
            amount REAL DEFAULT 0,
            FOREIGN KEY (invoice_id) REFERENCES invoices(id) ON DELETE CASCADE
        );

        -- 8. Accounting
        CREATE TABLE IF NOT EXISTS account_groups (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT UNIQUE NOT NULL,
            parent_id INTEGER,
            FOREIGN KEY (parent_id) REFERENCES account_groups(id)
        );

        CREATE TABLE IF NOT EXISTS accounts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            group_id INTEGER,
            opening_balance REAL DEFAULT 0,
            balance_type TEXT DEFAULT 'Debit', -- Debit, Credit
            FOREIGN KEY (group_id) REFERENCES account_groups(id)
        );

        CREATE TABLE IF NOT EXISTS vouchers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            voucher_no TEXT UNIQUE NOT NULL,
            voucher_type TEXT, -- Journal, Receipt, Payment, Contra, Sales, Purchase
            voucher_date DATE DEFAULT (DATE('now')),
            narration TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS voucher_items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            voucher_id INTEGER,
            account_id INTEGER,
            debit REAL DEFAULT 0,
            credit REAL DEFAULT 0,
            FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
            FOREIGN KEY (account_id) REFERENCES accounts(id)
        );

        -- Indexes for performance
        CREATE INDEX IF NOT EXISTS idx_customers_code ON customers(customer_code);
        CREATE INDEX IF NOT EXISTS idx_leads_no ON leads(lead_no);
        CREATE INDEX IF NOT EXISTS idx_invoices_no ON invoices(invoice_no);
        CREATE INDEX IF NOT EXISTS idx_air_bookings_no ON air_bookings(booking_no);
    `;

    db.exec(schema);
    console.log('Database initialized successfully.');
}

// Initialize on load
initDatabase();

module.exports = db;
