# Make sign-ups land in the Google Sheet (about 5 minutes)

The page reads the list from the sheet. This one-time step lets the page's form add rows to it.

1. Open the sign-up sheet (the one whose ID is in `index.html`).
   Sharing must stay **Anyone with the link: Viewer**. Guests never edit the sheet directly.
2. **Extensions > Apps Script**. Delete the sample code and paste all of `apps-script/Code.gs`. Save.
3. **Deploy > New deployment** > gear icon > **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - Deploy, then approve the permission prompts (Advanced > Go to project > Allow).
4. Copy the **Web app URL** (ends in `/exec`).
5. In `index.html`, set `const SCRIPT_URL='<that URL>';`, commit and push.

The script writes the header row itself the first time someone signs up.
To remove a bad entry, delete its row in the sheet.
If you change `Code.gs` later: Deploy > Manage deployments > edit > New version.
