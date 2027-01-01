# Admin user profile and account activity

Admin → Users → Students / Teachers / Schools → choose an account:
- **Profile details** and **Activity & devices** are the first controls below the title bar. The shared account identity is directly below the tabs; the profile panel shows live registration data and editable account controls without copying their fields.
- **Activity & devices** has one device-session ledger with All sessions, Active and Last 24 hours filters. It merges presence documents and sign-in/sign-out events by their browser-session identifier. Older legacy sign-in records are included when they have no corresponding modern session, using the original Auth timestamp embedded in their legacy document IDs. Distinct browser sessions remain separate, even when they began in the same second. Older sessions are revealed 20 at a time, with all recent active sessions shown. The selected account's single-field indexed session and auth-event queries are subscribed live; no new Firestore rules or composite indexes are needed.
- Session rows show device type, browser/version, OS, signed-in time, last recorded check-in or sign-out request, and the elapsed session span in days/hours/minutes. The span is **not continuous foreground or usage time**; when no last observation exists, it is explicitly unrecorded. The browser and device class are approximate, not physical device identifiers.
- The private account activity panel excludes sign-ins/out, which appear only in the session ledger. Student and teacher learning history, mock results, staff tool events, Recycle Bin and Audit Log are under Activity & devices, using the existing review and moderation controls. The normal admin learning timeline no longer duplicates sign-ins; existing legacy recycle-bin entries and audit records are retained. Teacher and student self/roster history views are unchanged.

The shared tracker records sign-in, sign-out requests, known page/section visits, successful profile/picture/academic-request and account-security operations, simulation opens, curated download-folder opens, submitted doubts and published papers. It never captures passwords, form inputs, search text, precise location, IP addresses, raw user agents, external browsing, document contents, or continuous pointer/keyboard activity. The login form and account information disclose account activity collection.

Firestore stores new events at `accountActivity/{uid}/events/{event}`. Rules enforce the authenticated account UID, matching authentication time, server-observed timestamp, enumerated event types, and an administrator-only read path. A random identifier per authentication session deduplicates repeated reloads on the same browser (when browser storage is available). This is client-reported operational telemetry, not an independently verified security audit. Unobserved historical sessions, unauthenticated users, browser closures, offline activity, and blocked scripts cannot be reconstructed. A sign-out request indicates a deliberate sign-out attempt, not proof that the browser session ended.

Presence documents are stored at `accountActivity/{uid}/sessions/{session}`. Each visible top-level signed-in browser checks in at most every five minutes; Firestore supplies the last-seen timestamp. A session is shown as active when the last successful check-in is within 12 minutes and no sign-out request was recorded. Unobserved sessions have unavailable status, and offline/backgrounded browsers naturally become inactive. This is not a Firebase token inventory or a guarantee that a person is currently online.

## Sequential account IDs and referrals

Public IDs start at S10001 (student), T10001 (teacher), SC1001 (school), A001 (admin). Students and teachers use their identical User ID as the referral code; school and admin accounts do not participate in personal referrals. Firebase Auth UIDs do not change.

After the updated rules and site are published, the first authorized administrator opening Users starts or resumes a one-time reset. Existing profile documents are sorted by their recorded registration date, independently per role; missing dates follow dated records, with UID as a deterministic tie-breaker. A transactional counter and immutable reservation allocate each ID. Previous codes are kept as aliases to preserve links and historical claims. Accounts registered subsequently receive their number in transactional allocation order. Authentication-only accounts with no profile are not part of the inventory. The admin can also start/resume from Settings.

The referral activity panel lets an administrator open the referrer's or registered invitee's profile, including cross-role relationships. Students and teachers can create unique, privately labelled invitation links and see Pending or Registered status. A successful new account registration atomically claims its one-time invitation. Registrations using the ordinary shared ID are tracked as registrations, but unregistered recipients cannot be identified without a tracked invite. User-facing invitation history does not expose another user's private account details.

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

## Country and individual subscription management
The Cloudflare Worker responds only to GET /api/session-country with the edge-derived country code, never raw IP or precise location. The browser adds this optional field to a newly observed sign-in and periodic presence records. Older sessions only acquire a last-observed country when they check in again. The field is client-reported, approximate, and not independently verified; VPNs and proxies can change it. No automatic geographic blocking is performed. Admins may manually disable an entire account through its existing profile status. The Recycle Bin is a shared title-bar action for learning history; security session records remain separate.

Profile details contains referrals and individual subscription management. Admin-only complimentary extensions use /subscriptionAccess/{uid}, separate from actual payments and trial timestamps, and participate in the member access rule and client checks. Clearing a grant does not cancel paid or trial access. School payments are not enabled, so school subscription information is informational.
