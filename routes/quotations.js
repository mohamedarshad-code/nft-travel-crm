const express = require('express');
const router = express.Router();
const db = require('../database');

// Helper to generate Quotation No (e.g., QT-2024-001)
function generateQuotNo() {
    const year = new Date().getFullYear();
    const lastRow = db.prepare('SELECT quot_no FROM quotations WHERE quot_no LIKE ? ORDER BY id DESC LIMIT 1').get(`QT-${year}-%`);
    if (!lastRow) return `QT-${year}-001`;
    const lastNum = parseInt(lastRow.quot_no.split('-')[2]);
    return `QT-${year}-${(lastNum + 1).toString().padStart(3, '0')}`;
}

// List Quotations
router.get('/', (req, res) => {
    try {
        const quotations = db.prepare(`
            SELECT q.*, c.first_name, c.last_name, l.lead_no
            FROM quotations q
            JOIN customers c ON q.customer_id = c.id
            LEFT JOIN leads l ON q.lead_id = l.id
            ORDER BY q.created_at DESC
        `).all();
        
        res.render('quotations/index', {
            title: 'Quotations',
            quotations
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Quotation Form
router.get('/add', (req, res) => {
    const lead_id = req.query.lead_id || null;
    let lead = null;
    let customer_id = null;

    if (lead_id) {
        lead = db.prepare('SELECT * FROM leads WHERE id = ?').get(lead_id);
        customer_id = lead.customer_id;
    }

    const customers = db.prepare('SELECT id, first_name, last_name, customer_code FROM customers').all();
    const suppliers = db.prepare('SELECT id, name, type FROM suppliers').all();

    res.render('quotations/add', {
        title: 'New Quotation',
        quot_no: generateQuotNo(),
        lead,
        customers,
        suppliers,
        selected_customer_id: customer_id
    });
});

// Save Quotation
router.post('/add', (req, res) => {
    try {
        const { 
            quot_no, customer_id, lead_id, quot_date, valid_till, 
            item_type, item_desc, supplier_id, cost_price, sell_price, qty, tax_pct,
            terms_conditions, notes
        } = req.body;

        db.transaction(() => {
            // Calculate totals
            let total_cost = 0;
            let total_sell = 0;
            
            // Note: Body-parser might send single values as strings and multiple as arrays
            const types = Array.isArray(item_type) ? item_type : [item_type];
            const descs = Array.isArray(item_desc) ? item_desc : [item_desc];
            const sups = Array.isArray(supplier_id) ? supplier_id : [supplier_id];
            const costs = Array.isArray(cost_price) ? cost_price : [cost_price];
            const sells = Array.isArray(sell_price) ? sell_price : [sell_price];
            const qtys = Array.isArray(qty) ? qty : [qty];
            const taxes = Array.isArray(tax_pct) ? tax_pct : [tax_pct];

            // 1. Insert header
            const headerStmt = db.prepare(`
                INSERT INTO quotations (quot_no, lead_id, customer_id, quot_date, valid_till, terms_conditions, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `);
            const info = headerStmt.run(quot_no, lead_id || null, customer_id, quot_date, valid_till || null, terms_conditions, notes);
            const quot_id = info.lastInsertRowid;

            // 2. Insert items
            const itemStmt = db.prepare(`
                INSERT INTO quotation_items (quot_id, item_type, description, supplier_id, cost_price, sell_price, qty, tax_pct, tax_amt, total)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);

            for (let i = 0; i < types.length; i++) {
                if (!types[i]) continue;
                
                const cost = parseFloat(costs[i]) || 0;
                const sell = parseFloat(sells[i]) || 0;
                const q = parseInt(qtys[i]) || 1;
                const taxP = parseFloat(taxes[i]) || 0;
                
                const subtotal = sell * q;
                const taxAmt = (subtotal * taxP) / 100;
                const total = subtotal + taxAmt;
                
                total_cost += (cost * q);
                total_sell += total;

                itemStmt.run(quot_id, types[i], descs[i], sups[i] || null, cost, sell, q, taxP, taxAmt, total);
            }

            // 3. Update header with totals
            db.prepare('UPDATE quotations SET total_cost = ?, total_sell = ?, total_profit = ? WHERE id = ?')
              .run(total_cost, total_sell, (total_sell - total_cost), quot_id);

            // 4. Update lead status if exists
            if (lead_id) {
                db.prepare('UPDATE leads SET status = "Quoted" WHERE id = ?').run(lead_id);
            }
        })();

        res.redirect('/quotations?status=success');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving quotation');
    }
});

module.exports = router;
