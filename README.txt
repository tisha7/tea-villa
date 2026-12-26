TEA VILLA LANDING PAGE — SETUP GUIDE

FILES
- index.html: product and order landing page
- thank-you.html: thank-you page
- tea-villa-banner.png and tea-villa-logo-banner.png: your supplied artwork
- Code.gs: Google Apps Script that writes order rows into Google Sheets

IMPORTANT
The Google Sheets connection is NOT live until you deploy the Apps Script and paste its Web App URL into index.html. Do not publish the page with the placeholder URL.

GOOGLE SHEETS SETUP
1. Create a new Google Sheet in your Google account.
2. Open Extensions > Apps Script.
3. Replace the editor contents with Code.gs.
4. Save.
5. Choose Deploy > New deployment > Web app.
6. Execute as: Me.
7. Who has access: Anyone. (This is required for public customer submissions; protect the sheet and do not share the sheet itself publicly.)
8. Deploy and authorize when Google asks.
9. Copy the Web app URL ending in /exec.
10. Open index.html in a text editor and replace:
   PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE
   with the copied URL, keeping the quotes.
11. Upload all files to the same hosting folder. The two HTML pages and image files must remain together.
12. Submit a test order and verify a new row appears in the Sheet AND the browser opens thank-you.html.

PAYMENT / DELIVERY NOTES
- Page states product amount is COD and delivery fee is paid in advance.
- The page does NOT hardcode a delivery fee; confirm the actual Steadfast fee for each destination before collecting it.
- The displayed bKash/Nagad number is 01860270024 as supplied by the business owner. Confirm whether it is a Personal or Merchant account and label it accurately before launch.
- Customers should not send delivery payment until your team confirms the exact charge.

IMPORTANT TECHNICAL LIMITATION
The page sends a form POST to Apps Script using no-cors, then navigates to thank-you.html. Browser no-cors mode cannot read Google's response, so the thank-you redirect confirms the submission was sent by the browser, not independently verifies that a row was written. Test the live integration carefully before taking paid orders. For stronger confirmation, use a backend/proxy you control or a form service that returns a verifiable response.

BUSINESS / COMPLIANCE
Before selling, confirm the tea source, packer details, batch/date/weight labelling and applicable Bangladesh food-business requirements. Do not use unverified claims such as “100% Pure” or health claims. Confirm product prices, stock and delivery fees before publishing.
