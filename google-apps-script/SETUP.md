# Connect RSVP and wishes to Google Sheets

1. Open the Google Sheet, then Extensions > Apps Script.
2. Replace everything in the editor with the contents of `code.ts` (project root) and save.
3. Choose `setup` in the function list and click Run. Approve the permissions.
   The `RSVP` and `Wishes` sheets appear with their headers.
4. Click Deploy > New deployment > Web app.
   - Execute as: Me
   - Who has access: Anyone
5. Copy the Web app URL (it ends in `/exec`) into `scriptUrl` in `src/config.ts`.
6. Commit and push, then send one test RSVP and one test wish.

If you change the script later, use Deploy > Manage deployments > Edit > New version,
so the URL stays the same.
