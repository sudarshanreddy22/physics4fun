# Registration and referral IDs

Registration IDs are permanent. Existing IDs remain unchanged. New accounts use
`P4F-S-…` (student), `P4F-T-…` (teacher), `P4F-SC-…` (school) or
`P4F-AD-…` (admin). Students and teachers also receive a separate
`P4F-R-…` referral ID. Schools and admins do not participate in referrals.

The frontend uses Firestore transactions and security rules, so this works with
Firebase Spark without enabling Cloud Functions billing. Registry entries are
private and create-only. Rules bind each reservation to the matching immutable
profile field. Public referral lookups expose only a timestamp marker, not the
account UID, name, email, or other profile data. Registration and attribution
receipts are written atomically.

- Profile → Account information: Registration ID and copy/retry.
- Student Profile / My Space and Teacher Profile → Referrals: Referral ID,
  sharing tools and count of recorded registration receipts.
- Admin Profile → Registration IDs → Assign missing IDs: backfill existing
  student, teacher and school profile records. Existing IDs are preserved.
- A claim-only administrator's ID is allocated on opening Account information.
- Existing legacy IDs may continue to be accepted if their private index and
  public marker exist. Markers are allocated when the owner opens Referrals.
- Counts reflect Firestore registration receipts; any older registrations
  without a receipt are not included. They are not verified payments or rewards.

## Release

Publish the updated Firestore rules to `physics4fun-eea28` and the frontend
through the existing Cloudflare/GitHub integration. No billing upgrade is needed
for these IDs. The optional existing Firebase Functions implementation and
server-side bulk account creation remain available for a Blaze deployment, but
are not required for normal registrations or referral IDs on Spark.

For administrators with an authorized Firebase CLI:
```sh
firebase deploy --project physics4fun-eea28 --only firestore:rules
```

Live Firebase rules may have unrelated changes not present in GitHub; preserve
those changes when publishing the identifier-specific additions.
