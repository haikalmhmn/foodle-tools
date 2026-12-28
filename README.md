# Foodle Tools Hub

All Foodle team tools in one place, grouped by department. No login needed.

**Open it:** https://haikalmhmn.github.io/foodle-tools/

| Tool | Department | Link |
| --- | --- | --- |
| Queue Announcer | Operations | https://haikalmhmn.github.io/queue-announcer/ |
| Sales Data Converter | Finance | https://haikalmhmn.github.io/sales-data-converter/ |
| Price Update Log | Procurement | https://haikalmhmn.github.io/foodle-tools/price-update-log/ |
| Voucher Text Editor | Marketing | https://haikalmhmn.github.io/foodle-tools/voucher-text-editor/ |
| Voucher Image Editor | Marketing | https://haikalmhmn.github.io/foodle-tools/voucher-image-editor/ |
| Voucher Sales Report | Marketing | https://haikalmhmn.github.io/foodle-tools/voucher-sales-report/ |

To add a tool, add one entry to `TOOLS` in `assets/shell.js`. The hub and every tool sidebar update together.

Shared look: `assets/shell.css` and `assets/shell.js` are loaded by the hub, the Sales Data Converter and the Voucher Text Editor, and by every other tool page here, so all pages stay the same.

The Voucher Image Editor here saves designs in each person's own browser. "Back up saved vouchers" in its ⋯ menu makes a file that can be restored on another computer. That file can hold uploaded fonts and photos, so never commit one to this public repo. AI drawing only works in the Claude version.

When you change `assets/shell.css` or `assets/shell.js`, change the `?v=` number where they're loaded (hub `index.html`, every tool folder's `index.html`, and the Sales Data Converter's `index.html`) so browsers fetch the new copy straight away.

The Voucher Image Editor's `voucher-image-editor/local-shim.js` (browser saving, built-in mascots) is loaded with `?v=`; bump it when that file changes.

The Price Update Log keeps its log, upload template and column mapping in each person's own browser (`localStorage`). This repo is public: never commit real supplier prices or a backup file.

The Voucher Sales Report reads the Xilnex sales export in the browser and saves nothing. This repo is public: never commit a real sales file.

Its staff guide is `voucher-sales-report/guide/`. After a change to the tool, retake the pictures (`source/crops.py`), raise the version in `source/build_guide.py`, print it with `source/print_guide.js`, and point the "How to use" button at the new PDF.
