# Physics4Fun secure administrator activation

1. Register your intended admin email through the website.
2. Firebase Console > Authentication > Users: copy that account's UID.
3. On a private computer with Node.js, run `npm install firebase-admin`.
4. Download a service-account key from Firebase Console > Project settings > Service accounts, storing it only on your private computer. NEVER commit the key to GitHub or upload it to the public website.
5. In the same private directory create `grant-admin.cjs`:

```js
const admin=require('firebase-admin');
const serviceAccount=require('./serviceAccountKey.json');
admin.initializeApp({credential:admin.credential.cert(serviceAccount)});
const uid=process.argv[2];
if(!uid) throw Error('Provide the Firebase user UID');
admin.auth().setCustomUserClaims(uid,{admin:true}).then(()=>console.log('Admin enabled; sign out and back in.')).catch(console.error);
```

6. Run `node grant-admin.cjs YOUR_UID` privately. Sign out and sign back in to refresh the Firebase token.
7. Copy the repository `firestore.rules` into Firebase Console > Firestore Database > Rules and click Publish. Committing rules to GitHub does not deploy them.
8. Visit `https://physics4fun.in/admin.html`.

The dashboard supports teacher approval, user enable/disable, board/grade assignment and admin-only content metadata management for CBSE, ICSE and State Board. Content links are NOT automatically inserted into static `topics.html`. The topics page remains public. No teacher authoring or file uploads are implemented yet.
## Teacher and admin AI Studio

Open Assessments → AI Studio on physics4fun.in. The static site supports manual drafting, prompt export, JSON import and printing independently of Firebase Functions. Saved copies use account-specific local storage, accessible to anyone with browser storage access. Avoid shared browsers for confidential papers.

Direct generation uses https://physics4fun-paper-api.vercel.app/api/generate for papers, worksheets and admin-only content enhancement. Firebase Auth and Firestore remain unchanged; no Firebase Functions or Blaze upgrade is needed. The standalone Vercel project deploys the contents of `firebase-functions/vercel` as its root, not the static website. The old Firebase Functions are unused.

### Activate the free-tier API

1. In Google AI Studio, create or use a separate Gemini API project that is on Free Tier with billing disabled. Revoke any key exposed in screenshots. Restrict the new key to the Gemini API where supported.
2. In Vercel → physics4fun-paper-api → Settings → Environment Variables, set `GEMINI_API_KEY` as a Production secret and `GEMINI_FREE_TIER_CONFIRMED=true` only after verifying billing is disabled. Do not commit the key. Keep the existing private Vercel Blob integration (`BLOB_READ_WRITE_TOKEN`).
3. Redeploy the standalone API with Fluid Compute enabled. If deploying from GitHub, set Root Directory to `firebase-functions/vercel`; otherwise deploy that directory. Use Hobby only for eligible personal/non-commercial applications. Do not enable paid upgrades for this setup.
4. GET /api/generate returns 200 when required configuration is present (503 when missing); it does not make a billable AI request or verify the actual key or billing tier.
5. Sign in as an active teacher or administrator and generate a single MCQ. Confirm that a student receives 403, and that an admin can generate content enhancement.

The API uses only Gemini 3.5 Flash-Lite and refuses to use any fallback. A Gemini API key does not reveal its billing tier to the app: the administrator must maintain a separate billing-disabled Free Tier project. Gemini provider quotas are shared, and rate-limit responses stop generation. No automatic retries. The 20-request limit is shared between paper/worksheet and academic enhancement per account per UTC day; attempts reserve a private hashed-user slot, even if later generation fails. Concurrent collisions fail closed. Remove old dates in the private Blob storage periodically. Blob and Vercel limits also apply. No Firebase database records are moved or modified. Gemini free-tier prompts may be used by Google to improve services; never send personal or confidential student data. All returned material requires human review.


### Personal Gemini projects (Admin / Teacher)

After deploying the API update, staff may open Profile → Google Gemini, create an API key in Google AI Studio for their own project, disable billing, confirm free tier and connect. The key is verified with model metadata (no generation), held in page memory only, and sent only to the authenticated paper API over HTTPS for the current request. It is not stored in Firestore, browser storage or server logs. Refreshing the page or signing out requires re-entry. Personal generation uses the caller’s API key and Google project quota, with a separate 20-call/day Physics4Fun safety limit; no fallback to the shared API occurs on rejection. A key lookup cannot verify billing status—users must verify their project is free-tier. Google consumer Gemini subscriptions are not Gemini API quota. Redeploy the Vercel project from firebase-functions/vercel after updating main.


### Persistent Google Drive connections (Admin / Teacher)

The basic Google token flow retains a short-lived token only for the current browser tab and remembers the chosen account and folder per Physics4Fun UID. The offline authorization flow instead uses a Google OAuth authorization code, exchanges it on the authenticated Vercel backend and encrypts the refresh token in the existing private Blob store. Only short-lived access tokens reach the browser; a site sign-out clears browser credentials but does not unlink Drive. Use Profile → Google Drive → Disconnect to delete the stored grant and request Google revocation.

To activate automatic restoration after a refresh or browser restart:
1. Open Google Cloud Console → Google Auth Platform → Clients in the same project as the existing Drive/Picker configuration. Use the existing **Web application** OAuth client and ensure its authorized JavaScript origins include `https://physics4fun.in` and `https://www.physics4fun.in`. Enable Google Drive API and Google Picker API. Check OAuth publishing status and eligible users: external testing refresh tokens may expire after seven days.
2. Add the associated client secret directly to the Vercel project `physics4fun-paper-api` as the Production sensitive environment variable `P4F_DRIVE_CLIENT_SECRET`. Never paste it in chat, commit it, or expose it in frontend code.
3. The project also needs `P4F_DRIVE_TOKEN_ENCRYPTION_KEY` (64 random hexadecimal characters, server-only, Production sensitive), the existing private `BLOB_READ_WRITE_TOKEN`, and existing `P4F_DRIVE_CLIENT_ID`, `P4F_DRIVE_PICKER_API_KEY`, `P4F_DRIVE_PROJECT_NUMBER`. Do not rotate the encryption key without migrating or removing saved Drive links. Encrypted records are stored under `drive-links/v1/`, separated from quota markers.
4. Redeploy `firebase-functions/vercel`. GET `/api/generate` reports `drivePersistentConfigured: true` when server prerequisites exist. Staff must authorize once through Profile; if Google previously granted only tab access and does not return an offline refresh credential, remove the old Physics4Fun connection in Google Account → Security → third-party connections and authorize again. Test by selecting a folder, refreshing, reopening, and saving a sample PDF. Explicit disconnect removes the encrypted grant; Google's access can also be revoked independently in the Google account.
5. If the server secret is not configured, the previous limited browser-session path remains available with an honest remembered-account state and one-click reconnect. Firebase rules do not govern Google Drive OAuth.


## Activity history and teacher student rosters

Open **Overview → Student & teacher activity** as admin. The Student activity and
Teacher activity tabs let you search users and open individual timelines.
Open **Manage → Student–Teacher Assignments** to choose an active teacher, filter the
student directory and bulk assign or remove selected students. Active teacher
profiles in User Management also provide a Manage students shortcut. Removing an
assignment revokes future history access without deleting student records. A student can
be assigned to more than one teacher. Board/class similarity does not grant
history access. The roster is independent of existing lesson/doubt assignments.

Teachers open **Progress → My activity & student history**: My students only
queries the teacher's own roster; My activity shows that teacher's own events.
Students open **Progress → My activity history** for their own events.

Deploy the updated `firestore.rules` before assigning students. Teacher student
history reads require an active teacher, an active student, and an explicit
roster entry. Roster changes can only be made by an admin. No roster permissions
are granted to bookmarks, favourites, diaries or generated papers. Histories
show recorded/synced data, not a reconstruction of activity before logging.
Roster name/grade/board labels are snapshots at assignment time; remove and
re-add to refresh them after profile changes.

### Student visit and mock-performance detail

For any student in Activity History, **Day-wise visits** lists timestamped
learning-resource and published-paper visits, grouped by calendar day in IST.
Reopening a resource after leaving it creates a fresh visit; answering every
question within the same worksheet does not. Mock-test set names are recorded
when the test is opened. Dates can be filtered and older records loaded.

The **Mock performance** tab uses the student's recorded completed attempts:
score (correct answers / total questions), percentage, correct/incorrect/
unanswered counts, accuracy, time, per-test averages and repeated-set
improvement, score progression and available chapter/topic/difficulty breakdowns.
Expand Question-by-question review for recorded student and correct answers,
explanations and correct/incorrect/unanswered filters.
Metrics apply to the loaded records and active filters. Older attempts lacking
curriculum metadata or detailed answers display only their available fields.
Client-side results and learning visits are educational activity records, not
verified attendance/proctored exam results. Offline activity may not appear
until it has synced; activity not recorded cannot be recovered.

No additional Firestore access is granted. The existing explicit roster rule
still restricts teacher reads to actively assigned students.
