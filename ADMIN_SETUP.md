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
