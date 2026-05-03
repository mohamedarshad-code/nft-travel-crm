const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    res.render('accounting/index', { title: 'Accounting Module' });
});

module.exports = router;