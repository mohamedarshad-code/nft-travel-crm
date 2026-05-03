const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const { amountToWords } = require('./amount-to-words');

/**
 * Generate a professional invoice PDF
 * @param {Object} data - Invoice and customer data
 * @param {Object} agency - Agency profile settings
 */
function generateInvoicePDF(data, agency, stream) {
    const doc = new PDFDocument({ size: 'A4', margin: 50 });

    // Stream the PDF to the response
    doc.pipe(stream);

    // Header
    // if (fs.existsSync('./public/img/logo.png')) {
    //     doc.image('./public/img/logo.png', 50, 45, { width: 100 });
    // }
    
    doc.fillColor('#004a99')
       .fontSize(20)
       .text(agency.name || 'NEW FUTURE TRAVELS', 200, 50, { align: 'right' });
    
    doc.fillColor('#444')
       .fontSize(10)
       .text(agency.address || '', 200, 75, { align: 'right' })
       .text(`Phone: ${agency.phone || ''} | GST: ${agency.gst_no || ''}`, 200, 90, { align: 'right' })
       .text(`Email: ${agency.email || ''}`, 200, 105, { align: 'right' });

    doc.moveDown();
    doc.strokeColor('#004a99').lineWidth(2).moveTo(50, 130).lineTo(550, 130).stroke();

    // Invoice Title
    doc.fillColor('#000')
       .fontSize(16)
       .text('TAX INVOICE', 50, 150);

    // Info Section (Customer vs Invoice Details)
    doc.fontSize(10);
    doc.text(`Invoice No: ${data.invoice_no}`, 350, 150);
    doc.text(`Date: ${new Date(data.invoice_date).toLocaleDateString('en-GB')}`, 350, 165);
    doc.text(`Due Date: ${new Date(data.due_date || data.invoice_date).toLocaleDateString('en-GB')}`, 350, 180);

    doc.fillColor('#004a99').text('BILL TO:', 50, 180);
    doc.fillColor('#000')
       .fontSize(12)
       .text(`${data.first_name} ${data.last_name}`, 50, 195)
       .fontSize(10)
       .text(data.address || '', 50, 210, { width: 250 })
       .text(`Mobile: ${data.mobile || ''}`, 50, 240);

    // Table Header
    const tableTop = 280;
    doc.rect(50, tableTop, 500, 20).fill('#004a99');
    doc.fillColor('#fff').fontSize(10);
    doc.text('Description', 60, tableTop + 5);
    doc.text('HSN/SAC', 250, tableTop + 5);
    doc.text('Qty', 350, tableTop + 5, { width: 30, align: 'center' });
    doc.text('Rate', 400, tableTop + 5, { width: 60, align: 'right' });
    doc.text('Amount', 480, tableTop + 5, { width: 60, align: 'right' });

    // Items
    let y = tableTop + 25;
    doc.fillColor('#000');
    
    if (data.items && data.items.length > 0) {
        data.items.forEach(item => {
            doc.text(item.description, 60, y, { width: 180 });
            doc.text(item.hsn_sac || '-', 250, y);
            doc.text(item.qty.toString(), 350, y, { width: 30, align: 'center' });
            doc.text(item.unit_price.toLocaleString('en-IN'), 400, y, { width: 60, align: 'right' });
            doc.text(item.amount.toLocaleString('en-IN'), 480, y, { width: 60, align: 'right' });
            y += 20;
        });
    }

    // Totals
    y += 20;
    doc.strokeColor('#eee').lineWidth(1).moveTo(350, y).lineTo(550, y).stroke();
    y += 10;
    
    doc.text('Subtotal:', 350, y, { width: 100, align: 'right' });
    doc.text(data.subtotal.toLocaleString('en-IN'), 450, y, { width: 90, align: 'right' });
    y += 15;
    
    if (data.igst > 0) {
        doc.text(`IGST (${data.gst_pct}%):`, 350, y, { width: 100, align: 'right' });
        doc.text(data.igst.toLocaleString('en-IN'), 450, y, { width: 90, align: 'right' });
        y += 15;
    } else {
        doc.text(`CGST (${data.gst_pct/2}%):`, 350, y, { width: 100, align: 'right' });
        doc.text(data.cgst.toLocaleString('en-IN'), 450, y, { width: 90, align: 'right' });
        y += 15;
        doc.text(`SGST (${data.gst_pct/2}%):`, 350, y, { width: 100, align: 'right' });
        doc.text(data.sgst.toLocaleString('en-IN'), 450, y, { width: 90, align: 'right' });
        y += 15;
    }

    doc.rect(350, y, 200, 25).fill('#e3f2fd');
    doc.fillColor('#004a99').fontSize(12).font('Helvetica-Bold');
    doc.text('TOTAL:', 360, y + 7);
    doc.text(`Rs. ${data.total.toLocaleString('en-IN')}`, 450, y + 7, { width: 90, align: 'right' });

    // Amount in words
    y += 40;
    doc.fillColor('#000').fontSize(10).font('Helvetica');
    doc.text('Amount in words:', 50, y);
    doc.font('Helvetica-Bold').text(amountToWords(data.total), 50, y + 15);

    // Footer
    y += 60;
    doc.font('Helvetica').fontSize(10).text('Terms & Conditions:', 50, y);
    doc.fontSize(8).text(data.terms_conditions || '1. Goods once sold will not be taken back.\n2. Subject to Coimbatore Jurisdiction.', 50, y + 15);

    doc.fontSize(10).text('For ' + (agency.name || 'NEW FUTURE TRAVELS'), 400, y + 40, { align: 'center' });
    doc.moveDown(2);
    doc.text('Authorized Signatory', 400, y + 80, { align: 'center' });

    doc.end();
}

module.exports = { generateInvoicePDF };
