const express = require('express');
const router = express.Router();
const db = require('../database');

// Helper to generate Customer Code (e.g., CUST-001)
function generateCustomerCode() {
    const lastRow = db.prepare('SELECT customer_code FROM customers ORDER BY id DESC LIMIT 1').get();
    if (!lastRow) return 'CUST-001';
    const lastNum = parseInt(lastRow.customer_code.split('-')[1]);
    return `CUST-${(lastNum + 1).toString().padStart(3, '0')}`;
}

// List All Customers
router.get('/', (req, res) => {
    try {
        const search = req.query.search || '';
        const type = req.query.type || '';
        
        let query = 'SELECT * FROM customers WHERE (first_name LIKE ? OR last_name LIKE ? OR customer_code LIKE ?)';
        const params = [`%${search}%`, `%${search}%`, `%${search}%`];
        
        if (type) {
            query += ' AND customer_type = ?';
            params.push(type);
        }
        
        query += ' ORDER BY created_at DESC';
        
        const customers = db.prepare(query).all(...params);
        
        res.render('customers/index', {
            title: 'Customer Master',
            customers,
            search,
            type
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Customer Form
router.get('/add', (req, res) => {
    res.render('customers/add', {
        title: 'Add New Customer',
        customer: null,
        customer_code: generateCustomerCode()
    });
});

// Save New Customer
router.post('/add', (req, res) => {
    try {
        const data = req.body;
        const stmt = db.prepare(`
            INSERT INTO customers (
                customer_code, customer_type, salutation, first_name, last_name, 
                company_name, mobile, whatsapp, phone, email, 
                address, city, state, pincode, country, 
                dob, anniversary_date, passport_no, passport_expiry, nationality, 
                pan_no, gst_no, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `);
        
        stmt.run(
            data.customer_code, data.customer_type, data.salutation, data.first_name, data.last_name,
            data.company_name, data.mobile, data.whatsapp, data.phone, data.email,
            data.address, data.city, data.state, data.pincode, data.country,
            data.dob || null, data.anniversary_date || null, data.passport_no, data.passport_expiry || null, data.nationality,
            data.pan_no, data.gst_no, data.notes
        );
        
        res.redirect('/customers?status=added');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding customer');
    }
});

// View Customer Profile
router.get('/view/:id', (req, res) => {
    try {
        const customer = db.prepare('SELECT * FROM customers WHERE id = ?').get(req.params.id);
        if (!customer) return res.status(404).send('Customer not found');
        
        const contacts = db.prepare('SELECT * FROM customer_contacts WHERE customer_id = ?').all(req.params.id);
        
        res.render('customers/view', {
            title: `Profile: ${customer.first_name} ${customer.last_name}`,
            customer,
            contacts
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Edit Customer Form
router.get('/edit/:id', (req, res) => {
    const customer = db.prepare('SELECT * FROM customers WHERE id = ?').get(req.params.id);
    res.render('customers/add', {
        title: 'Edit Customer',
        customer,
        customer_code: customer.customer_code
    });
});

// Update Customer
router.post('/edit/:id', (req, res) => {
    try {
        const data = req.body;
        const stmt = db.prepare(`
            UPDATE customers SET 
                customer_type = ?, salutation = ?, first_name = ?, last_name = ?, 
                company_name = ?, mobile = ?, whatsapp = ?, phone = ?, email = ?, 
                address = ?, city = ?, state = ?, pincode = ?, country = ?, 
                dob = ?, anniversary_date = ?, passport_no = ?, passport_expiry = ?, nationality = ?, 
                pan_no = ?, gst_no = ?, notes = ?, updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
        `);
        
        stmt.run(
            data.customer_type, data.salutation, data.first_name, data.last_name,
            data.company_name, data.mobile, data.whatsapp, data.phone, data.email,
            data.address, data.city, data.state, data.pincode, data.country,
            data.dob || null, data.anniversary_date || null, data.passport_no, data.passport_expiry || null, data.nationality,
            data.pan_no, data.gst_no, data.notes, req.params.id
        );
        
        res.redirect(`/customers/view/${req.params.id}?status=updated`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error updating customer');
    }
});

// Delete Customer
router.get('/delete/:id', (req, res) => {
    try {
        db.prepare('DELETE FROM customers WHERE id = ?').run(req.params.id);
        res.redirect('/customers?status=deleted');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error deleting customer');
    }
});

module.exports = router;