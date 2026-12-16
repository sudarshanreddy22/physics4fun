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

Direct generation uses https://physics4fun-paper-api.vercel.app/api/generate. Deploy the contents of firebase-functions/vercel as the root of the standalone physics4fun-paper-api Vercel project when the API changes. This deployment is separate from static site updates. The older Firebase generatePaper function is unused.

Enable Vercel OIDC and AI Gateway access for the team and connect private Blob storage as BLOB_READ_WRITE_TOKEN. GET /api/generate checks credential availability only. Test one MCQ on the live dashboard to verify Firebase access and Gateway credit. The API validates Firebase accounts, checks approved teacher profiles or admin claims and sends only assessment inputs to the model. Each generation attempt reserves a slot in private storage under a UTC date and hashed user ID, up to 20 per account daily. Stored markers contain no questions or answers. Remove old date prefixes periodically.
