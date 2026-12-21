# LC Fitness • v1.4
GitHub Pages serves docs on main. [Staff dashboard](https://markyyy-lolz.github.io/lc-fitness/) · [Check-in kiosk](https://markyyy-lolz.github.io/lc-fitness/kiosk.html)

## Windows
Extract the ZIP first. Run LCFitness.exe for the staff window or LCFitness-Kiosk.exe for full-screen check-in. Both default to GitHub Pages. Press Alt+F4 to close the kiosk. Run Kiosk-Demo.cmd for local testing with LC-1001. The demo is separate from the dashboard. Open docs/index.html locally (append #staff for staff mode) for fictional dashboard data. Use only test information in local files.

The unsigned launcher uses Edge, Chrome or Brave with a separate kiosk browser profile. It does not lock the Windows desktop or restrict other Windows shortcuts. Use a dedicated Windows account and supervised station. A USB scanner should enter the membership ID and send Enter. Manual ID entry also works. The display clears after each check-in. The next tap after 10 seconds records departure. Unlimited same-day sessions. Wait at least 10 seconds after each arrival or departure. A return archives the closed session and starts a new one in one transaction. Philippine midnight starts a new day. Open Alerts or Attendance for manual checkout.

## Device pairing
Open LCFitness-Kiosk.exe and choose Pair this device once. This registers a random Firebase device identity. No human login is needed. On the owner dashboard choose Kiosk access, copy the displayed device code, select Enable and apply. Keep the code to disable access later. Only pair a supervised gym computer. Reopening the same Windows profile restores the session. Clearing site storage or using a different browser requires another approval. Revoke the previous code first. The public scanner cannot record visits without approval. If the device is retired disable it before clearing its browser profile.

## First setup
1. In Firebase Authentication for lc-fitness-44384 create two distinct email/password users. Never commit credentials. Copy each UID from the Users list.
2. Create separate Firestore documents staff/OWNER_UID (string role = owner), staff/STAFF_UID (string role = staff). Replace each placeholder with the actual UID. Give each document a boolean field enabled set to true. Never give the kiosk UID a staff document. To revoke access set enabled to false.
3. Check that the published database rules match firestore.rules. If needed use firebase deploy --only firestore:rules --project lc-fitness-44384. Firebase web settings in docs/client.js identify the project. Rules control data access.
4. Sign into the dashboard and add real plans. Create a test member before launch. Confirm a valid check-in, duplicate rejection, expiration rejection and that a kiosk login cannot read the dashboard. Keep the PC clock synced. For an existing reader, use USB HID keyboard mode with Enter or Tab. In Members > Edit, focus USB HID card and scan the card. Codes may include 4-32 letters, numbers, hyphens or underscores. Keep leading zeros. The LC- prefix is reserved for system member IDs. Upload a photo with permission and save. It is center-cropped to 256 pixels. Scanning shows the name, ID, photo (or initials) and Philippine check-in time for 5 seconds. Renew or edit older records once to populate the until field.
5. The kiosk looks up one card at a time and reads a limited profile after check-in. Its generic error can mean an invalid ID, expiration, duplicate, clock mismatch or denied access. Check attendance before retrying a delayed submission. Keep the station online.

## Maintenance
Run build.cmd on x64 Windows with .NET Framework 4.x to rebuild both launchers. Run node test.cjs and node kiosk-test.cjs with Node 22+. These use simulated browser elements. The staff app loads full collections and assumes trusted operators. Payment entries record money already received. No money is transferred.

## Member portal and smart kiosk
Visit https://markyyy-lolz.github.io/lc-fitness/member.html and create a personal login. Show the account code at reception. Staff must verify identity, then open Members > Profile > Link account and enter that code. Use Unlink account to revoke access. Members can view the digital card, monthly visits and payment history. A renewal request appears under Alerts. It does not collect money or extend access until staff record a renewal. Open docs/member.html locally for fictional demo data.

For members created before v1.4 use Edit and Save once to populate validity before scanning. While a signed-in kiosk stays open, offline taps are stored locally with the scanned identifier and time. Pending scans do not verify access. Keep the kiosk open until synchronized. Private browser sessions can discard the queue when closed. The kiosk retries on reconnect and every 20 seconds. Scans older than 24 hours or rejected by the server need staff review in Alerts. Verify device time and check attendance before resolving alerts. Automatic voice greetings depend on available browser voices. The Voice button mutes greetings.

Run node club-test.cjs for the simulated member and kiosk workflows. For local kiosk tests use LC-1001 for a membership expiring soon and LC-1003 for an expired pass.

## Kiosk audio
AI voice uses four prerecorded Kokoro af_heart announcements. Check-in uses a renewal reminder when six or fewer days remain. Member names stay on the display in AI mode. Click the voice button to cycle through AI voice, personalized System voice and Voice off. Preview tests the welcome clip without recording attendance. If autoplay is blocked, click Preview once on this device. The kiosk falls back to system speech on playback failure.

## LC Fitness 2.0
In Plans, choose Student, Senior, Couple, Guest pass or Free trial. Enter the final per-person rate and duration. Free trials always cost zero and are available at registration. Use separate records for each partner. Verify eligibility at reception. Renew lets staff change the plan immediately and adds the purchased days after remaining validity. No automatic proration or refunds. Record GCash only after payment at reception.

Use Members > Profile > Freeze after checkout. Resume restores unused calendar days including the date of freezing. Edit or register a member to assign a trainer and use a webcam with permission. Owners can change the public welcome message and theme in Branding. Select any attendance bar to view that day's visits.

Tap the QR on the digital membership card to enlarge it. The code contains the ID and works with 2D readers in keyboard mode. Verify the displayed photo. The code is static and can be copied. RFID-only readers cannot read a QR. Members can log daily weight and training minutes in Progress. Logs are scoped to both the linked membership and login. Attendance drives streaks and achievements. The Payments tab downloads a text payment record. No online payment collection.
