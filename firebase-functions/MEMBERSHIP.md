# Activating individual subscriptions

Trials start once, on the first active dashboard visit. Existing trial start dates are retained. The current role determines the duration. Access stays open until the admin enables the role. Once enabled, an expired trial requires a payment, including for trials that ended before activation. Each successful payment adds 30 days. There is no recurring debit.

1. Use the Firebase project physics4fun-eea28. Live SMS and Functions require Blaze billing. Confirm Phone is enabled, India is allowed in the SMS region policy and physics4fun.in is authorized. Test with Firebase fictional numbers first. The profile editor links the verified number to the signed-in account.
2. Configure automatic capture in Razorpay. Store the live key ID, live key secret and a separate webhook secret through the Firebase CLI prompts below. Never put secret values in source files.
3. From the repo root, deploy only the two billing functions. The production Firestore rules were patched separately. Do not replace unrelated live policies with a full repository rules deployment without comparing them.

```sh
firebase functions:secrets:set RAZORPAY_KEY_ID --project physics4fun-eea28
firebase functions:secrets:set RAZORPAY_KEY_SECRET --project physics4fun-eea28
firebase functions:secrets:set RAZORPAY_WEBHOOK_SECRET --project physics4fun-eea28
(cd firebase-functions && npm install)
firebase deploy --only functions:membership,functions:razorpayWebhook --project physics4fun-eea28
```

4. Configure a webhook in Razorpay for payment.captured and order.paid at the deployed razorpayWebhook URL with the same webhook secret. Verify delivery. The callback and webhook both check the order and captured amount. The transaction credits a paid order only once.
5. In Admin → Manage → Subscription Management, enter each 30-day price in whole rupees. Leave the checkbox clear to save without enforcement. Check the box and save to require payment for that role. Clear it and save to reopen access. Review existing expired trials before switching on.
6. Test the trial, expiry, checkout, payment confirmation after a browser interruption, and renewal with designated accounts. Live checkout uses real funds. Refunds and disputes require manual review. These controls cover dashboard navigation and Firestore reads of content, lessons and published papers. Public URLs and separately hosted APIs have separate access controls.

Run the offline payment tests with `node --test firebase-functions/billing.test.cjs`.
