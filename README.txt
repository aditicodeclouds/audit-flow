AuditFlow - Website Audit Tool
================================

A lightweight PHP-based website audit tool that scans websites for:

- SEO issues
- Tracking scripts
- Broken links
- Forms
- WooCommerce setup
- Performance snapshot
- Console check placeholder
- PDF report export

--------------------------------
FEATURES
--------------------------------

✅ SEO Audit
- Page title
- Meta description
- Canonical tag
- robots.txt detection
- sitemap.xml detection
- H1 count
- Missing ALT tags

✅ Tracking Detection
- Google Tag Manager (GTM)
- Google Analytics 4 (GA4)
- Facebook Pixel
- Hotjar
- Microsoft Clarity

✅ Tracking ID Extraction
Automatically detects:
- GTM IDs
- GA4 Measurement IDs
- Facebook Pixel IDs
- Hotjar IDs
- Clarity IDs

✅ Smart Tracking Validation
The tool ignores:
- HTML commented tracking codes
- JavaScript commented tracking codes
- Multi-line commented scripts

This prevents false positives.

✅ Broken Link Checker
Scans internal links and checks HTTP status codes.

✅ Form Tester
Detects website forms and displays:
- Form action
- Form method

Empty/invalid forms are ignored automatically.

✅ WooCommerce Detection
Checks:
- WooCommerce presence
- Cart page
- Checkout page

✅ Performance Snapshot
Shows:
- Page size
- Image count
- Script count
- CSS count

✅ PDF Export
Download the complete audit report as a PDF.

--------------------------------
INSTALLATION
--------------------------------

1. Upload project files to your server

2. Make sure PHP is enabled

3. Open:
   index.php

--------------------------------
REQUIREMENTS
--------------------------------

- PHP 7+
- cURL enabled
- allow_url_fopen enabled

--------------------------------
PDF EXPORT
--------------------------------

This tool uses:

- html2canvas
- jsPDF

CDN files already included in:
index.php

--------------------------------
FILES
--------------------------------

index.php
Main UI

scan.php
Processes website scan

assets/app.js
Frontend AJAX + PDF export

assets/style.css
UI styling

includes/
Audit helper functions

--------------------------------
NOTES
--------------------------------

- Some websites block external crawling
- Console error detection is currently placeholder only
- JavaScript-rendered content may not fully appear without headless browser support

--------------------------------
AUTHOR
--------------------------------

AuditFlow