const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    res.render('railway/index', { title: 'Railway Module' });
});

module.exports = router;