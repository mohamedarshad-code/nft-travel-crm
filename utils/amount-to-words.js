/**
 * Convert number to Indian Currency Words
 */
function amountToWords(amount) {
    const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
    const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    const num = Math.floor(amount);
    if (num === 0) return 'Zero';

    function g(n) {
        if (n < 20) return a[n];
        const d = n % 10;
        return b[Math.floor(n / 10)] + (d !== 0 ? ' ' + a[d] : '');
    }

    function h(n) {
        if (n < 100) return g(n);
        return a[Math.floor(n / 100)] + 'Hundred ' + (n % 100 !== 0 ? 'and ' + g(n % 100) : '');
    }

    let res = '';
    const crores = Math.floor(num / 10000000);
    const lakhs = Math.floor((num % 10000000) / 100000);
    const thousands = Math.floor((num % 100000) / 1000);
    const hundreds = num % 1000;

    if (crores > 0) res += h(crores) + 'Crore ';
    if (lakhs > 0) res += h(lakhs) + 'Lakh ';
    if (thousands > 0) res += h(thousands) + 'Thousand ';
    if (hundreds > 0) res += h(hundreds);

    return 'Rupees ' + res.trim() + ' Only';
}

module.exports = { amountToWords };
