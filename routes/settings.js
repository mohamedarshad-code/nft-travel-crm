const express = require('express');
const router = express.Router();
const db = require('../database');

// View Settings
router.get('/', (req, res) => {
    const settingsRows = db.prepare('SELECT * FROM settings').all();
    const settings = {};
    settingsRows.forEach(row => { settings[row.key] = row.value; });

    const users = db.prepare('SELECT id, username, full_name, role, is_active FROM users').all();

    res.render('settings', {
        title: 'Settings',
        settings,
        users
    });
});

// Update Agency Profile
router.post('/agency', (req, res) => {
    const { agency_name, address, phone, email, gst_no } = req.body;
    
    const upsert = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    
    db.transaction(() => {
        upsert.run('agency_name', agency_name);
        upsert.run('address', address);
        upsert.run('phone', phone);
        upsert.run('email', email);
        upsert.run('gst_no', gst_no);
    })();

    res.redirect('/settings?status=success');
});

module.exports = router;
