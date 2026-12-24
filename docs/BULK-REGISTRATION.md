# Bulk registration and permanent member IDs

## Workflow
- Admin → Manage → Bulk Registration (students and teachers).
- Teacher → Classroom → Bulk Registration (students only; newly created accounts are assigned to the importing teacher's roster).
- School → Bulk Registration, or Teachers/Students → Bulk Registration (students and teachers). Only active approved school accounts can import. School-imported profiles are tagged with the registering school UID; this does not grant school access to student activity or unrelated accounts.
- Download the sample CSV, edit in Excel/Google Sheets, replace the example row, save as CSV UTF-8, upload, review errors, confirm authorization, and register only valid rows. An upload can contain up to 200 rows. The browser sends at most 20 rows per call. Results are exportable as CSV. Copy invalid rows into a new template before retrying.
- Student required columns: name, email, board, grade (1–12); teacher: name, email. Optional gender and mobile. Each individual needs a separate email or a managed mailbox that the authorized recipient can securely access. Do not enter passwords or unnecessary child data. The uploader must be authorized, and appropriate consent must be in place.
- Duplicate emails never overwrite/link/reassign older accounts. School-imported teachers remain pending until Admin approval; admin-imported teachers and imported students are active. New Auth records use an undisclosed random password. The recipient enters their registered email in Forgot password to set a private password. No activation email is automatically sent by this import; give the recipient the platform URL through your approved communication channel.
- Daily row-attempt limits: teacher 200, school 500, admin 1000. The quota includes retry attempts. A stopped import may have unconfirmed results; verify before retrying.

## Permanent IDs
Examples: P4F-S-39A2-4F8B-1C7D (student), P4F-T-69B8-2A3F-800E (teacher), P4F-SC-28F1-C024-ABD7 (school). Twelve random hexadecimal digits with transactional reservation in a server-only collection. The ID contains no name, school, grade, phone or date of birth and never changes when the user transfers school, changes class or changes role. The prefix represents the role at initial issuance. Firebase Auth UID remains the internal key and email remains the login identifier. The public ID is not a credential and does not authorize access.
- New member/school documents get an ID via Firestore create triggers. Bulk registration reserves it in the same transaction as profile creation.
- Existing active members can obtain their ID upon opening Profile after cloud deployment. For pre-existing accounts that do not open Profile, use the explicit operator migration after reviewing the database and credentials.
- Admin can view issued IDs in school/user records; the user directory supports searching by registration ID.

## Deployment checklist
1. Run `node --test tests/bulk-registration*.test.cjs` and run the Firebase Auth/Firestore emulator with representative role checks.
2. In an authenticated Firebase CLI workspace for project `physics4fun-eea28`, deploy the new cloud endpoints and triggers and updated rules:
   ```sh
   firebase deploy --project physics4fun-eea28 --only functions:bulkRegister,functions:registrationId,functions:userRegistrationId,functions:schoolRegistrationId,firestore:rules
   ```
   Verify that the existing Auth email/password provider is enabled and password-reset messages arrive. Confirm deployment prerequisites and permissions in the Firebase console before deploying.
3. Deploy the frontend through the existing Git-connected hosting workflow. Registration controls report errors until the callable endpoints are deployed. Do not use client-side account creation as a substitute.
4. Optional one-time migration for all existing users/schools, using authorized application-default credentials and reviewing the project identifier: 
   ```sh
   cd firebase-functions
   npm install
   GOOGLE_CLOUD_PROJECT=physics4fun-eea28 node migrate-existing-ids.js --apply
   ```
   The migration is idempotent. Existing registration IDs are unchanged. It stores no downloaded account data.
5. Smoke test each signed-in dashboard: teacher attempts staff import (rejected); student attempts import (rejected); pending/disabled school denied; teacher imports students and only its own roster updates; school staff pending approval; school cannot read other schools' records; duplicate email, mixed invalid rows, recovery and password reset; admin registration ID directory search. Check that no account switches during an import.

## Design notes
CSV is deliberately used instead of adding a browser XLSX dependency. An Excel workbook can be saved as CSV UTF-8. Uploaded files are parsed locally and only validated row data is submitted on confirmation. No real accounts were created during development tests; the server tests use in-memory Auth and Firestore mocks.
