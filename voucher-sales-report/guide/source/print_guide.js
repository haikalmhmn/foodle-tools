// node print_guide.js <version>   (needs Playwright)
const { chromium } = require('playwright'), path = require('path');
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'guide.html'));
  await p.pdf({ path: path.join(__dirname, '..', `Voucher-Sales-Report-Staff-Guide-v${process.argv[2]}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await b.close();
})();
