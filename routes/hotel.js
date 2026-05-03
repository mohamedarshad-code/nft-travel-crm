const express = require('express');
const router = express.Router();
const db = require('../database');

// List Hotel Bookings
router.get('/', (req, res) => {
    const bookings = db.prepare(`
        SELECT b.*, c.first_name, c.last_name 
        FROM hotel_bookings b
        JOIN customers c ON b.customer_id = c.id
        ORDER BY b.check_in DESC
    `).all();
    res.render('hotels/index', { title: 'Hotel Bookings', bookings });
});

// Add Hotel Booking
router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name, customer_code FROM customers').all();
    const suppliers = db.prepare("SELECT id, name FROM suppliers WHERE type = 'Hotel'").all();
    res.render('hotels/add', { title: 'New Hotel Booking', customers, suppliers });
});

router.post('/add', (req, res) => {
    try {
        const data = req.body;
        db.prepare(`
            INSERT INTO hotel_bookings (
                booking_no, customer_id, hotel_name, city, check_in, check_out, 
                no_nights, no_rooms, room_type, meal_plan, cost_price, sell_price, status
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            data.booking_no, data.customer_id, data.hotel_name, data.city, data.check_in, data.check_out,
            data.no_nights, data.no_rooms, data.room_type, data.meal_plan, data.cost_price, data.sell_price, 'Confirmed'
        );
        res.redirect('/hotels?status=success');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving booking');
    }
});

module.exports = router;