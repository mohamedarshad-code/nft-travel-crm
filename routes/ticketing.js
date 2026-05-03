const express = require('express');
const router = express.Router();
const db = require('../database');

// List Air Bookings
router.get('/', (req, res) => {
    const bookings = db.prepare(`
        SELECT b.*, c.first_name, c.last_name 
        FROM air_bookings b
        JOIN customers c ON b.customer_id = c.id
        ORDER BY b.booking_date DESC
    `).all();
    res.render('ticketing/index', { title: 'Air Ticketing', bookings });
});

// Add Ticket Form
router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name, customer_code FROM customers').all();
    res.render('ticketing/add', { title: 'New Air Ticket', customers });
});

// Save Ticket
router.post('/add', (req, res) => {
    try {
        const data = req.body;
        const info = db.prepare(`
            INSERT INTO air_bookings (
                booking_no, customer_id, booking_date, ticket_type, airline, 
                pnr_no, sector, travel_date, return_date, class, no_pax, 
                basic_fare, tax, service_fee, markup, total_sell, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            data.booking_no, data.customer_id, data.booking_date, data.ticket_type, data.airline,
            data.pnr_no, data.sector, data.travel_date, data.return_date || null, data.class, data.no_pax,
            data.basic_fare, data.tax, data.service_fee, data.markup, data.total_sell, 'Booked'
        );
        res.redirect('/ticketing?status=success');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving ticket');
    }
});

module.exports = router;