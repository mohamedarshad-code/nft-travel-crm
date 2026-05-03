const db = require('./database');

try {
    db.transaction(() => {
        console.log('Clearing existing data (optional)...');
        
        // 1. Customers
        console.log('Inserting Customers...');
        const custStmt = db.prepare("INSERT INTO customers (customer_code, first_name, last_name, mobile, email, city, state) VALUES (?, ?, ?, ?, ?, ?, ?)");
        custStmt.run('CUST-001', 'John', 'Doe', '9876543210', 'john@example.com', 'Kochi', 'Kerala');
        custStmt.run('CUST-002', 'Jane', 'Smith', '9876543211', 'jane@example.com', 'Mumbai', 'Maharashtra');
        custStmt.run('CUST-003', 'Rahul', 'Kumar', '9876543212', 'rahul@example.com', 'Delhi', 'Delhi');
        custStmt.run('CUST-004', 'Anita', 'Sharma', '9876543213', 'anita@example.com', 'Bangalore', 'Karnataka');

        // 2. Suppliers
        console.log('Inserting Suppliers...');
        const supStmt = db.prepare("INSERT INTO suppliers (supplier_code, name, type) VALUES (?, ?, ?)");
        supStmt.run('SUP-001', 'Emirates', 'Airline');
        supStmt.run('SUP-002', 'IndiGo', 'Airline');
        supStmt.run('SUP-003', 'Hilton Dubai', 'Hotel');
        supStmt.run('SUP-004', 'Marriott Kochi', 'Hotel');

        // 3. Leads
        console.log('Inserting Leads...');
        const leadStmt = db.prepare("INSERT INTO leads (lead_no, customer_id, lead_type, destination, status, budget, source) VALUES (?, ?, ?, ?, ?, ?, ?)");
        leadStmt.run('LEAD-001', 1, 'Tour', 'Dubai', 'New', 75000, 'WhatsApp');
        leadStmt.run('LEAD-002', 2, 'Air', 'London', 'Follow-Up', 150000, 'Walk-in');
        leadStmt.run('LEAD-003', 3, 'Hotel', 'Goa', 'Quoted', 45000, 'Phone');

        // 4. Air Bookings
        console.log('Inserting Air Bookings...');
        const airStmt = db.prepare("INSERT INTO air_bookings (booking_no, customer_id, airline, pnr_no, sector, travel_date, total_sell, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        airStmt.run('AIR-2024-001', 1, 'Emirates', 'EKW92P', 'COK-DXB', '2024-06-15', 48500, 'Booked');

        // 5. Invoices
        console.log('Inserting Invoices...');
        const invStmt = db.prepare("INSERT INTO invoices (invoice_no, customer_id, invoice_date, total, paid_amount, balance_due, status) VALUES (?, ?, ?, ?, ?, ?, ?)");
        invStmt.run('INV-2024-001', 1, '2024-05-01', 48500, 10000, 38500, 'Partial');
        invStmt.run('INV-2024-002', 2, '2024-05-02', 125000, 125000, 0, 'Paid');
        
        // 6. Settings
        console.log('Updating Agency Profile...');
        db.prepare("REPLACE INTO settings (key, value) VALUES ('name', 'NEW FUTURE TRAVELS')").run();
        db.prepare("REPLACE INTO settings (key, value) VALUES ('address', '123 Travel Street, Kochi, Kerala')").run();
        db.prepare("REPLACE INTO settings (key, value) VALUES ('phone', '+91 98765 43210')").run();
        db.prepare("REPLACE INTO settings (key, value) VALUES ('gst_no', '32AAAAA0000A1Z5')").run();
    })();
    console.log('✅ Database seeded with sample data successfully!');
    process.exit(0);
} catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
}
