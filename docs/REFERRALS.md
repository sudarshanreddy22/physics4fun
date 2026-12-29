# Referrals
Students and approved teachers have the same permanent registration ID as their referral code. Profile & settings contains Referrals; the student My Space also contains Referrals. School and administrator accounts do not participate. New student or teacher registrations can supply an optional code from an invite link or type it manually, including Google registration. Counts are registered accounts, including pending teachers; no rewards or paid subscription changes are implied. The referral field is write-once at profile creation and validated against a server-reserved ID and an active, different owner. The summary exposes only a count and the caller's code.
## Deployment
Deploy the Firebase changes before the Cloudflare Pages frontend release:
```sh
firebase deploy --project physics4fun-eea28 --only firestore:rules,functions:validateReferral,functions:referralSummary
```
The existing registration-ID functions and index remain in use. Test student and teacher signup with and without a valid code, Google signup, invalid and self-referral, school signup, and a referral count refresh. Verify that later profile edits cannot change referralCodeUsed. No client can read other users' referral records.
