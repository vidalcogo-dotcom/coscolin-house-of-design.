# Checkout review — not production-ready

This branch is a code review checkpoint. Do not merge or publish until the release checks below pass. Existing confirmed prices, catalogue IDs and payment accounts are unchanged.

## Local test
Run `node --test tests/checkout.test.mjs` with Node 24. The tests run the real bag, order and admin request handlers against isolated database, identity and storage doubles. They do not make live orders, send email or access a real bank. PostgreSQL transaction behavior, hosted Identity, Blobs, form notifications and browser integration still require testing against the actual hosted environment.

## Owner invitation — required before admin login
The existing administrator page uses Netlify Identity and checks for the `admin` role on the server. No default password or public account creation is permitted. After the owner authorizes access to the hosting dashboard, invite the owner's email address through Identity, assign the administrator role, have the owner accept the invitation privately and choose a new password. Confirm sign-in, log-out, password recovery and denial of access to a non-admin account. Do not store passwords in this repository.

## Approval and launch checks
- Verify existing payment QR images scan to the owner's intended accounts, bank details and Wise details.
- Confirm catalogue photos and proposed new prices; keep new SKUs non-orderable until approved.
- Verify real database schema and private proof storage; confirm both website and web app use the shared API.
- Run a complete test order including payment verification, delivery quote, stock and expiry; confirm owner email notifications. Customer communication is currently manual by email/WhatsApp.
- Confirm admin access, reset workflow and customer privacy.
- No production deploy until the owner approves the verified release.
