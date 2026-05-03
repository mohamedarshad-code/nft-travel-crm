const express = require('express');
const router = express.Router();
const db = require('../database');
const { generateInvoicePDF } = require('../utils/pdf-generator'); // We can reuse or make a new one

router.get('/', (req, res) => {
    res.render('reports/index', { title: 'MIS Reports' });
});

// Sales Report PDF
router.get('/sales-pdf', (req, res) => {
    try {
        const invoices = db.prepare(`
            SELECT i.*, c.first_name, c.last_name 
            FROM invoices i
            JOIN customers c ON i.customer_id = c.id
            ORDER BY i.invoice_date DESC
        `).all();

        // For now, I'll send a simple response or generate a summary PDF
        // Since generateInvoicePDF is for single invoices, I'll create a simple report logic
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename=sales-report.pdf');
        
        const PDFDocument = require('pdfkit');
        const doc = new PDFDocument({ size: 'A4', margin: 30 });
        doc.pipe(res);
        
        doc.fontSize(18).text('Sales Register Report', { align: 'center' });
        doc.moveDown();
        
        // Table Header
        doc.fontSize(10).font('Helvetica-Bold');
        doc.text('Date', 50, 100);
        doc.text('Inv #', 120, 100);
        doc.text('Customer', 200, 100);
        doc.text('Total', 450, 100, { width: 100, align: 'right' });
        
        doc.moveTo(50, 115).lineTo(550, 115).stroke();
        
        let y = 125;
        let totalSales = 0;
        doc.font('Helvetica');
        
        invoices.forEach(inv => {
            doc.text(new Date(inv.invoice_date).toLocaleDateString('en-GB'), 50, y);
            doc.text(inv.invoice_no, 120, y);
            doc.text(`${inv.first_name} ${inv.last_name}`, 200, y);
            doc.text(inv.total.toLocaleString('en-IN'), 450, y, { width: 100, align: 'right' });
            totalSales += inv.total;
            y += 20;
            
            if (y > 750) { doc.addPage(); y = 50; }
        });
        
        doc.moveDown();
        doc.font('Helvetica-Bold').text(`Grand Total: Rs. ${totalSales.toLocaleString('en-IN')}`, 400, y + 10, { width: 150, align: 'right' });
        
        doc.end();
    } catch (err) {
        console.error(err);
        res.status(500).send('Error generating report');
    }
});

module.exports = router;