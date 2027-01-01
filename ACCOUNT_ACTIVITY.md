# Admin user profile and account activity

Admin → Users → Students / Teachers / Schools → choose an account:
- **Profile details** tab shows the live registered profile, registration date/time in IST, and editable account controls without duplicated fields.
- **Activity & devices** tab displays the rolling last 24 hours of sessions, grouped by recent active check-ins and other sessions. It also subscribes to the latest 50 private events; filter by category and load older records. Sign-ins use Firebase Auth's original authentication time (seconds), rather than the later Firestore observation time. Browser, browser major version, OS, and mobile/tablet/desktop category are approximate; they are not physical-device identifiers.
- Student and teacher learning history, mock results, staff tool events, Recycle Bin and Audit Log remain available below the session and account event sections on the Activity & devices tab. The latest activity and mock queries are subscribed while an administrator views them.

The shared tracker records sign-in, sign-out requests, known page/section visits, successful profile/picture/academic-request and account-security operations, simulation opens, curated download-folder opens, submitted doubts and published papers. It never captures passwords, form inputs, search text, precise location, IP addresses, raw user agents, external browsing, document contents, or continuous pointer/keyboard activity. The login form and account information disclose account activity collection.

Firestore stores new events at `accountActivity/{uid}/events/{event}`. Rules enforce the authenticated account UID, matching authentication time, server-observed timestamp, enumerated event types, and an administrator-only read path. A random identifier per authentication session deduplicates repeated reloads on the same browser (when browser storage is available). This is client-reported operational telemetry, not an independently verified security audit. Unobserved historical sessions, unauthenticated users, browser closures, offline activity, and blocked scripts cannot be reconstructed. A sign-out request indicates a deliberate sign-out attempt, not proof that the browser session ended.

Presence documents are stored at `accountActivity/{uid}/sessions/{session}`. Each visible top-level signed-in browser checks in at most every five minutes; Firestore supplies the last-seen timestamp. A session is shown as active when the last successful check-in is within 12 minutes and no sign-out request was recorded. Unobserved sessions have unavailable status, and offline/backgrounded browsers naturally become inactive. This is not a Firebase token inventory or a guarantee that a person is currently online.

New User IDs and Referral IDs use independent role-prefixed, 10-character random alphanumeric suffixes without the P4F prefix. Legacy IDs are displayed without the old brand prefix and hyphens; registration/referral reservation keys and claims remain unchanged, and both legacy and compact codes resolve on registration. Schools and administrators do not have personal referral codes.

## Deployment

Deploy the reviewed Firestore rules before publishing the static site through the existing Cloudflare deployment. For an authorized Firebase project operator:
```
firebase deploy --only firestore:rules --project physics4fun-eea28
```
No new composite indexes are required. The feature is inactive until these rules are published. Review the site's privacy notice and choose a retention/deletion policy for student and staff account telemetry before operational rollout. No automatic TTL is configured in this change.

## Checks
```
node --test tests/account-activity.test.cjs tests/profile-details.test.cjs tests/admin-users-directory.test.cjs tests/short-account-ids.test.cjs
```
After deployment verify as a test student and a separate administrator; confirm another student or assigned teacher cannot access the private account collection. New sign-ins on a test phone and desktop should appear with different device categories and accurate IST dates.
