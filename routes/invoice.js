const express = require('express');
const router = express.Router();
const db = require('../database');
const { generateInvoicePDF } = require('../utils/pdf-generator');

// List Invoices
router.get('/', (req, res) => {
    const invoices = db.prepare(`
        SELECT i.*, c.first_name, c.last_name 
        FROM invoices i
        JOIN customers c ON i.customer_id = c.id
        ORDER BY i.invoice_date DESC
    `).all();
    res.render('invoices/index', { title: 'Invoice Register', invoices });
});

// Print Invoice PDF
router.get('/print/:id', (req, res) => {
    try {
        const invoice = db.prepare(`
            SELECT i.*, c.first_name, c.last_name, c.address, c.mobile
            FROM invoices i
            JOIN customers c ON i.customer_id = c.id
            WHERE i.id = ?
        `).get(req.params.id);

        if (!invoice) return res.status(404).send('Invoice not found');

        const items = db.prepare('SELECT * FROM invoice_items WHERE invoice_id = ?').all(req.params.id);
        invoice.items = items;

        const settingsRows = db.prepare('SELECT * FROM settings').all();
        const agency = {};
        settingsRows.forEach(row => { agency[row.key] = row.value; });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename=invoice-${invoice.invoice_no}.pdf`);

        generateInvoicePDF(invoice, agency, res);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error generating PDF');
    }
});

// New Invoice from Booking logic (Placeholder for now)
router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name, customer_code FROM customers').all();
    res.render('invoices/add', { title: 'New Invoice', customers, invoice_no: 'INV-' + Date.now() });
});

module.exports = router;