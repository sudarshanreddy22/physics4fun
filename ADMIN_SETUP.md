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

For direct generation, use an authenticated Firebase CLI with access to physics4fun-eea28. Ensure billing is enabled and AI_GATEWAY_API_KEY is configured in Firebase Secret Manager. Reuse the academic editor secret if present. Only if missing, run `firebase functions:secrets:set AI_GATEWAY_API_KEY --project physics4fun-eea28` and enter it at the secure prompt. Never commit a key.

From the repository root run `npm install --prefix firebase-functions` then `firebase deploy --only functions:generatePaper --project physics4fun-eea28`. This does not redeploy the academic editor or Firestore rules. Test a single MCQ with an active teacher and an admin. Each request, including a regeneration or failed provider attempt, consumes one of 20 requests per user per UTC day. Review content and provider spending before wider use.
