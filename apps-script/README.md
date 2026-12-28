# RSVPs into a Google Sheet

The invitation's RSVP card sends each reply (name, phone, how many are coming,
yes/no and an optional message) to a Google Sheet through a small Google Apps
Script web app. The page itself stays static on GitHub Pages.

## One-time setup (about 5 minutes, done by the sheet's owner)

1. Open the sheet **Fuad & Semiah Wedding RSVPs** in Google Sheets.
2. Open **Extensions → Apps Script**. Delete what is in the editor and paste in
   everything from `rsvp.gs` in this folder. Save.
3. Click **Deploy → New deployment**. Choose the type **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy** and allow the permissions Google asks for (it needs to add
   rows to this one sheet).
5. Copy the **Web app URL** (it ends in `/exec`).
6. In `index.html`, find `var RSVP_ENDPOINT = '';` and paste the URL between the
   quotes. Commit and push.

Test: open the invitation, go to RSVP, fill it in and tap "Joyfully accept".
A new row should appear in the sheet within a few seconds.

While `RSVP_ENDPOINT` is empty, the RSVP card falls back to "Email my RSVP" and
"Copy RSVP", as before.

If you later edit `rsvp.gs`, use **Deploy → Manage deployments → Edit → New
version** so the same URL keeps working.

## Who can see the replies

Only people the sheet is shared with. The web app can only add rows; guests
cannot read the sheet.
