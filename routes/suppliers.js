const express = require('express');
const router = express.Router();
const db = require('../database');

// List Suppliers
router.get('/', (req, res) => {
    try {
        const search = req.query.search || '';
        const type = req.query.type || '';
        
        let query = 'SELECT * FROM suppliers WHERE (name LIKE ? OR supplier_code LIKE ?)';
        const params = [`%${search}%`, `%${search}%`];
        
        if (type) {
            query += ' AND type = ?';
            params.push(type);
        }
        
        const suppliers = db.prepare(query).all(...params);
        
        res.render('suppliers/index', {
            title: 'Supplier Master',
            suppliers,
            search,
            type
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Supplier Form
router.get('/add', (req, res) => {
    res.render('suppliers/add', {
        title: 'Add Supplier',
        supplier: null
    });
});

// Save Supplier
router.post('/add', (req, res) => {
    try {
        const data = req.body;
        db.prepare(`
            INSERT INTO suppliers (
                supplier_code, name, type, contact_person, mobile, email, 
                address, gst_no, pan_no, bank_name, account_no, ifsc, 
                credit_limit, credit_days, notes
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            data.supplier_code, data.name, data.type, data.contact_person, data.mobile, data.email,
            data.address, data.gst_no, data.pan_no, data.bank_name, data.account_no, data.ifsc,
            data.credit_limit || 0, data.credit_days || 0, data.notes
        );
        res.redirect('/suppliers?status=success');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving supplier');
    }
});

// Edit Supplier
router.get('/edit/:id', (req, res) => {
    const supplier = db.prepare('SELECT * FROM suppliers WHERE id = ?').get(req.params.id);
    res.render('suppliers/add', {
        title: 'Edit Supplier',
        supplier
    });
});

module.exports = router;
