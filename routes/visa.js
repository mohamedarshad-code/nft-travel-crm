const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    res.render('visa/index', { title: 'Visa Processing' });
});

router.get('/add', (req, res) => {
    const customers = db.prepare('SELECT id, first_name, last_name FROM customers').all();
    res.render('visa/add', { title: 'New Visa Application', customers });
});

module.exports = router;