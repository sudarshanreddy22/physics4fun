# Admin user profile and account activity

Admin → Users → Students / Teachers / Schools → choose an account:
- **Profile details** reads the registered profile live and displays registration date/time in IST. Missing legacy fields are shown as not recorded.
- **Account activity & devices** subscribes to the latest 50 private events; filter by category and load older records. Sign-ins use Firebase Auth's original authentication time (seconds), rather than the later Firestore observation time. Browser, browser major version, OS, and mobile/tablet/desktop category are approximate; they are not physical-device identifiers.
- Student and teacher learning history, mock results, staff tool events, Recycle Bin and Audit Log remain separate. The latest activity and mock queries are subscribed while an administrator views them.

The shared tracker records sign-in, sign-out requests, known page/section visits, successful profile/picture/academic-request and account-security operations, simulation opens, curated download-folder opens, submitted doubts and published papers. It never captures passwords, form inputs, search text, precise location, IP addresses, raw user agents, external browsing, document contents, or continuous pointer/keyboard activity. The login form and account information disclose account activity collection.

Firestore stores new events at `accountActivity/{uid}/events/{event}`. Rules enforce the authenticated account UID, matching authentication time, server-observed timestamp, enumerated event types, and an administrator-only read path. A random identifier per authentication session deduplicates repeated reloads on the same browser (when browser storage is available). This is client-reported operational telemetry, not an independently verified security audit. Unobserved historical sessions, unauthenticated users, browser closures, offline activity, and blocked scripts cannot be reconstructed. A sign-out request indicates a deliberate sign-out attempt, not proof that the browser session ended.

## Deployment

Deploy the reviewed Firestore rules before publishing the static site through the existing Cloudflare deployment. For an authorized Firebase project operator:
```
firebase deploy --only firestore:rules --project physics4fun-eea28
```
No new composite indexes are required. The feature is inactive until these rules are published. Review the site's privacy notice and choose a retention/deletion policy for student and staff account telemetry before operational rollout. No automatic TTL is configured in this change.

## Checks
```
node --test tests/account-activity.test.cjs tests/profile-details.test.cjs
```
After deployment verify as a test student and a separate administrator; confirm another student or assigned teacher cannot access the private account collection. New sign-ins on a test phone and desktop should appear with different device categories and accurate IST dates.
