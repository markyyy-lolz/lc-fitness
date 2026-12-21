# LC Fitness

Extract the entire ZIP. Open LCFitness.exe on Windows 10/11 or open public/index.html directly in a modern browser. The unsigned Windows launcher uses Edge, Chrome or Brave in app mode and falls back to the default browser. Rebuild using build.cmd on 64-bit Windows with .NET Framework 4.x.

## Demo
Local files and localhost use fictional records saved in browser storage. Use test information only. Demo changes never upload. Prices and durations are examples. Dates use Philippine time, with the last day included. An early renewal starts the day after current validity ends. An expired pass restarts today. Every sale records the full price as already received. No money is processed. Search by ID or name to check in once a day.

## Live setup for a new, dedicated Firebase project
1. At https://console.firebase.google.com create a dedicated project, register a Web app, enable Authentication > Email/Password and create a staff user. Copy the user UID.
2. Create Cloud Firestore (default database) in production mode. Choose your preferred region. Create a document under staff with the UID as document ID and a field enabled (boolean true). Delete the document to revoke access. Only use trusted staff accounts. All approved staff can read the entire gym and edit member records and plan prices.
3. With Node.js and the Firebase CLI installed, run firebase login and then firebase deploy --only firestore:rules,hosting --project YOUR_PROJECT_ID from this folder. This replaces that project's Hosting and Firestore rules. Use a fresh project. No service account keys are needed.
4. Visit https://YOUR_PROJECT_ID.web.app and sign in. Hosting provides the client configuration at /__/firebase/init.json. Use Firebase Hosting, even when storing source on GitHub. Replace DEMO in project.txt with just the Firebase project ID to launch the live site on Windows. Keep DEMO for local testing.
5. Add the real plans before registering anyone. Test with a dummy member on two devices and verify that a non-staff account cannot load the dashboard. Verify rules and backups before entering personal information. No demo data is seeded in Firestore.

## Limitations
Internet required for live use. Designed for one small gym. Live lists load full collections. The client checks dates using device time. Rules restrict access to staff and prevent editing payment and visit history through the app. Trusted staff clients determine check-in eligibility and membership dates. This is not an audited accounting system. No card details should be entered.

## Development
Run node test.cjs with Node 22+ to exercise the demo using a mock document. For source control use a private repository. To create it from a freshly extracted ZIP with Git and GitHub CLI installed, run Publish-GitHub.cmd after gh auth login. The launcher is built locally and excluded from Git.
