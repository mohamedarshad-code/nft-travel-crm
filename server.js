const express = require('express');
const session = require('express-session');
const path = require('path');
const morgan = require('morgan');
require('dotenv').config();

const expressLayouts = require('express-ejs-layouts');

const db = require('./database');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(expressLayouts);

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'travel_crm_secret',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS
}));

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layout'); // Set default layout

// Global variables for templates
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.agencyName = process.env.AGENCY_NAME || 'Travel CRM';
    next();
});

// Import Routes
const dashboardRoutes = require('./routes/dashboard');
const settingsRoutes = require('./routes/settings');
const customersRoutes = require('./routes/customers');
const leadsRoutes = require('./routes/leads');
const ticketingRoutes = require('./routes/ticketing');
const tourRoutes = require('./routes/tour');
const hotelRoutes = require('./routes/hotel');
const visaRoutes = require('./routes/visa');
const cabRoutes = require('./routes/cab');
const railwayRoutes = require('./routes/railway');
const busRoutes = require('./routes/bus');
const invoiceRoutes = require('./routes/invoice');
const accountingRoutes = require('./routes/accounting');
const reportsRoutes = require('./routes/reports');
const remindersRoutes = require('./routes/reminders');
const suppliersRoutes = require('./routes/suppliers');
const quotationsRoutes = require('./routes/quotations');

// Use Routes
app.use('/', dashboardRoutes);
app.use('/settings', settingsRoutes);
app.use('/customers', customersRoutes);
app.use('/leads', leadsRoutes);
app.use('/ticketing', ticketingRoutes);
app.use('/tours', tourRoutes);
app.use('/hotels', hotelRoutes);
app.use('/visa', visaRoutes);
app.use('/cab', cabRoutes);
app.use('/railway', railwayRoutes);
app.use('/bus', busRoutes);
app.use('/invoices', invoiceRoutes);
app.use('/accounting', accountingRoutes);
app.use('/reports', reportsRoutes);
app.use('/reminders', remindersRoutes);
app.use('/suppliers', suppliersRoutes);
app.use('/quotations', quotationsRoutes);

// Error handling
app.use((req, res) => {
    res.status(404).render('404', { title: 'Page Not Found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
