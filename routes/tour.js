const express = require('express');
const router = express.Router();
const db = require('../database');

// List Tours
router.get('/', (req, res) => {
    const tours = db.prepare('SELECT * FROM tour_masters').all();
    res.render('tours/index', { title: 'Tour Packages', tours });
});

// Add Tour Master
router.get('/add-master', (req, res) => {
    res.render('tours/add-master', { title: 'New Tour Package' });
});

router.post('/add-master', (req, res) => {
    try {
        const data = req.body;
        db.prepare(`
            INSERT INTO tour_masters (tour_code, tour_name, tour_type, destination, duration_days, duration_nights, inclusions, exclusions)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(data.tour_code, data.tour_name, data.tour_type, data.destination, data.duration_days, data.duration_nights, data.inclusions, data.exclusions);
        res.redirect('/tours?status=success');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error saving tour');
    }
});

module.exports = router;