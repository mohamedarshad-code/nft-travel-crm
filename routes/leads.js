const express = require('express');
const router = express.Router();
const db = require('../database');

// Helper to generate Lead No (e.g., LEAD-001)
function generateLeadNo() {
    const lastRow = db.prepare('SELECT lead_no FROM leads ORDER BY id DESC LIMIT 1').get();
    if (!lastRow) return 'LEAD-001';
    const lastNum = parseInt(lastRow.lead_no.split('-')[1]);
    return `LEAD-${(lastNum + 1).toString().padStart(3, '0')}`;
}

// List Leads
router.get('/', (req, res) => {
    try {
        const search = req.query.search || '';
        const status = req.query.status || '';
        
        let query = `
            SELECT l.*, c.first_name, c.last_name, c.customer_code 
            FROM leads l 
            JOIN customers c ON l.customer_id = c.id
            WHERE (l.lead_no LIKE ? OR c.first_name LIKE ? OR l.destination LIKE ?)
        `;
        const params = [`%${search}%`, `%${search}%`, `%${search}%`];
        
        if (status) {
            query += ' AND l.status = ?';
            params.push(status);
        }
        
        query += ' ORDER BY l.created_at DESC';
        
        const leads = db.prepare(query).all(...params);
        
        res.render('leads/index', {
            title: 'Lead Management',
            leads,
            search,
            status
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Lead Form
router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name, customer_code FROM customers').all();
    res.render('leads/add', {
        title: 'New Lead',
        lead: null,
        lead_no: generateLeadNo(),
        customers,
        selected_customer_id: req.query.customer_id || null
    });
});

// Save New Lead
router.post('/add', (req, res) => {
    try {
        const data = req.body;
        const info = db.prepare(`
            INSERT INTO leads (
                lead_no, customer_id, lead_type, source, status,
                destination, travel_date_from, travel_date_to,
                no_of_adults, no_of_children, no_of_infants, budget, remarks
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            data.lead_no, data.customer_id, data.lead_type, data.source, data.status || 'New',
            data.destination, data.travel_date_from || null, data.travel_date_to || null,
            data.no_of_adults || 1, data.no_of_children || 0, data.no_of_infants || 0,
            data.budget || 0, data.remarks
        );

        // Auto-create initial follow-up if date provided
        if (data.next_followup_date) {
            db.prepare(`
                INSERT INTO lead_followups (lead_id, followup_date, followup_time, notes)
                VALUES (?, ?, ?, ?)
            `).run(info.lastInsertRowid, data.next_followup_date, data.next_followup_time || '10:00', 'Initial follow-up');
        }
        
        res.redirect('/leads?status=added');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error creating lead');
    }
});

// View Lead Detail
router.get('/view/:id', (req, res) => {
    try {
        const lead = db.prepare(`
            SELECT l.*, c.first_name, c.last_name, c.customer_code, c.mobile, c.email
            FROM leads l
            JOIN customers c ON l.customer_id = c.id
            WHERE l.id = ?
        `).get(req.params.id);
        
        if (!lead) return res.status(404).send('Lead not found');
        
        const followups = db.prepare('SELECT * FROM lead_followups WHERE lead_id = ? ORDER BY followup_date DESC, followup_time DESC').all(req.params.id);
        
        res.render('leads/view', {
            title: `Lead: ${lead.lead_no}`,
            lead,
            followups
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Add Follow-up
router.post('/followup/:id', (req, res) => {
    try {
        const { followup_date, followup_time, notes, status } = req.body;
        
        db.transaction(() => {
            // Add follow-up record
            db.prepare(`
                INSERT INTO lead_followups (lead_id, followup_date, followup_time, notes)
                VALUES (?, ?, ?, ?)
            `).run(req.params.id, followup_date, followup_time, notes);
            
            // Update lead status
            db.prepare('UPDATE leads SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
              .run(status, req.params.id);
        })();
        
        res.redirect(`/leads/view/${req.params.id}?status=followup_added`);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error adding follow-up');
    }
});

module.exports = router;