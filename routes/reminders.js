const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    try {
        // 1. Lead Follow-ups
        const leads = db.prepare(`
            SELECT f.*, l.lead_no, c.first_name, c.last_name
            FROM lead_followups f
            JOIN leads l ON f.lead_id = l.id
            JOIN customers c ON l.customer_id = c.id
            WHERE f.done = 0 ORDER BY f.followup_date ASC
        `).all();

        // 2. Passport Expiry (alert 90 days before)
        const passports = db.prepare(`
            SELECT id, first_name, last_name, customer_code, passport_no, passport_expiry
            FROM customers
            WHERE passport_expiry IS NOT NULL 
            AND passport_expiry <= DATE('now', '+90 days')
            ORDER BY passport_expiry ASC
        `).all();

        // 3. Birthdays (next 7 days)
        const birthdays = db.prepare(`
            SELECT id, first_name, last_name, dob
            FROM customers
            WHERE dob IS NOT NULL
            AND strftime('%m-%d', dob) BETWEEN strftime('%m-%d', 'now') AND strftime('%m-%d', 'now', '+7 days')
        `).all();

        res.render('reminders/index', {
            title: 'Reminders & Alerts',
            leads,
            passports,
            birthdays
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;