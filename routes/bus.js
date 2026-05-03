const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
    res.render('bus/index', { title: 'Bus Module' });
});

module.exports = router;