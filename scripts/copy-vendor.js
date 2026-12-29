const fs = require('fs');
const path = require('path');

const vendorDir = path.join(__dirname, '..', 'www', 'vendor');
fs.mkdirSync(vendorDir, { recursive: true });

const xlsxSrc = path.join(__dirname, '..', 'node_modules', 'xlsx', 'dist', 'xlsx.full.min.js');
const xlsxDest = path.join(vendorDir, 'xlsx.full.min.js');

if (fs.existsSync(xlsxSrc)) {
  fs.copyFileSync(xlsxSrc, xlsxDest);
  console.log('Copied SheetJS xlsx.full.min.js to www/vendor/');
} else {
  console.warn('Warning: xlsx.full.min.js not found in node_modules');
}
