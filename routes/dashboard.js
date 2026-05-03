const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    try {
        // Fetch summary statistics
        const totalLeads = db.prepare('SELECT COUNT(*) as count FROM leads').get().count;
        const totalCustomers = db.prepare('SELECT COUNT(*) as count FROM customers').get().count;
        const bookingsToday = db.prepare('SELECT COUNT(*) as count FROM air_bookings WHERE booking_date = DATE("now")').get().count;
        const pendingInvoices = db.prepare('SELECT SUM(balance_due) as total FROM invoices WHERE status != "Paid"').get().count || 0;

        // Fetch recent invoices
        const recentInvoices = db.prepare(`
            SELECT i.*, c.first_name, c.last_name 
            FROM invoices i 
            JOIN customers c ON i.customer_id = c.id 
            ORDER BY i.created_at DESC LIMIT 5
        `).all();

        // Fetch today's reminders (leads follow-ups)
        const todayFollowups = db.prepare(`
            SELECT f.*, l.lead_no, c.first_name, c.last_name
            FROM lead_followups f
            JOIN leads l ON f.lead_id = l.id
            JOIN customers c ON l.customer_id = c.id
            WHERE f.followup_date = DATE("now") AND f.done = 0
        `).all();

        res.render('dashboard', {
            title: 'Dashboard',
            stats: {
                leads: totalLeads,
                customers: totalCustomers,
                bookings: bookingsToday,
                pendingRevenue: pendingInvoices
            },
            recentInvoices,
            todayFollowups
        });
    } catch (err) {
        console.error(err);
        res.render('dashboard', {
            title: 'Dashboard',
            stats: { leads: 0, customers: 0, bookings: 0, pendingRevenue: 0 },
            recentInvoices: [],
            todayFollowups: []
        });
    }
});

module.exports = router;
