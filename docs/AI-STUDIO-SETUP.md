# Physics4Fun AI Studio deployment

Firebase authentication and Firestore remain in use. The Vercel backend uses only the existing allowlisted Gemini free-tier models. The 20-request quota is per staff account per UTC day (05:30 IST reset); each actual provider call, including a free-tier alternate attempt, uses a slot. Usage checks do not use a slot. Shared Google quotas can still run out.

## Google Drive (each staff member's own account)
1. In a Google Cloud project you administer, enable Google Drive API and Google Picker API.
2. Set up the OAuth consent screen and a Web application OAuth client. Add authorized JavaScript origins https://physics4fun.in and https://www.physics4fun.in. Configure the intended users and publishing status.
3. Create a browser API key restricted to the website origins and to Google Picker API. Use the numeric project number (not project ID).
4. Add the following browser-public configuration to the existing Vercel **physics4fun-paper-api** project environment and redeploy: P4F_DRIVE_CLIENT_ID, P4F_DRIVE_PICKER_API_KEY, P4F_DRIVE_PROJECT_NUMBER. Never use the Gemini key as the Picker key or put OAuth client secrets in the browser.
5. Sign in to Physics4Fun as a teacher/admin. Open the left menu → Profile → Google Drive. Tap Connect, choose your own Google account and consent. Confirm the account displayed in the connection panel and choose a destination folder. Then generate a paper, choose PDF or DOCX, and tap Drive to save to that folder. You can change the destination or disconnect from the panel at any time.
6. The integration requests only drive.file access for selected/created files, uses Drive's account-information endpoint to show which Google account is selected, and stores account, folder and short-lived token only in memory. Physics4Fun sign-out or token expiration clears the connection. Disconnect ends the local session; to revoke Google consent completely, use your Google Account's third-party app connections settings. No shared administrator token or Drive account is used.

Without configuration, the Google Drive section under Profile indicates Setup pending and the Drive export points there. The Share file button can still use the device's native file-share menu (if supported) or download the file for manual upload. Device share menus cannot preselect WhatsApp or Google Drive. The WhatsApp button opens a universal link and downloads the selected file for manual attachment. Share file uses native document sharing.

## Firestore history rules
Deploy the checked-in firestore.rules to the existing Firebase project:
    firebase login
    firebase deploy --only firestore:rules --project physics4fun-eea28

New records begin once permissions are deployed. Existing synchronized recent learning days and assessment attempts are readable to admins. Older sign-ins and AI activity cannot be reconstructed if they were never logged. Staff generation/export activity is recorded as metadata only; no prompts, uploaded references, papers, tokens, or private diary content are exposed. Client-recorded activity is not a tamper-proof security audit.

## References
Up to six attachments, 2.5 MB combined, 48,000 characters of extracted notes/text. PDF, PNG, JPEG and WebP are sent inline to Gemini. DOCX/PPTX/XLSX have text extracted locally (images, formatting and complex embedded objects are not extracted); use PDF for scanned documents or layouts. TXT/MD/CSV/TSV/JSON/HTML/XML are supported as text. Legacy Office, encrypted and unsupported files must be converted. Avoid personal/confidential material; Google's free-tier data policies apply.




## Paper format
Select 1–30 questions (default 20), class 1–12, curriculum, mixed or individual difficulty, and a board-specific exam name or custom name. The CBSE question paper requires objective and descriptive questions; IIT Foundation is MCQ-only. Section labels may be letters or Roman numerals. Descriptive sections support 2–5 optional subparts per question, with alphabetic or Roman labels and marks per complete question. Subparts do not count as separate top-level questions. A 30-question draft may require multiple Gemini requests; the existing daily allowance remains 20 requests.
