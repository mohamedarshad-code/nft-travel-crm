const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    res.render('cab/index', { title: 'Cab / Transport' });
});

router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name FROM customers').all();
    res.render('cab/add', { title: 'New Cab Reservation', customers });
});

module.exports = router;