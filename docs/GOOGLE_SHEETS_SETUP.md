
# Google Sheets Setup (detailed)

1. Create a new Google Sheet. Note the sheet ID from the URL:
   https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit

2. Open Extensions → Apps Script.

3. Replace the default code with the provided `google_script.gs` and update YOUR_SHEET_ID.

4. Save project. In Apps Script: Deploy → New deployment → Select `Web app`.
   - Execute as: Me
   - Who has access: Anyone
   - Click Deploy and copy the Web App URL.

5. Add the URL to your project's `.env` as:
REACT_APP_SHEETS_ENDPOINT=https://script.google.com/macros/s/your_deployed_id/exec

6. In the sheet, ensure Sheet1 exists or change the code to use your sheet name.

7. Test by submitting the form in your running React app.
