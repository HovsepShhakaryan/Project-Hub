# Project Hub — mobile PWA

A private, browser-local productivity dashboard for seven projects, four YouTube channels and three TikTok accounts. Weekly schedule: 10:00–12:00 and 23:00–01:00 Asia/Yerevan, 28 hours including optional review/rest. Evening entries use their starting date. Logs, to-do items, timer, weekly analytics, backup/restore and export to ChatGPT are included. No backend is required for the dashboard.

## Publish to GitHub Pages
1. Create a GitHub repository named `project-hub`. Extract the ZIP and copy **all contents** into its root, including `.github`, `.nojekyll` and `.gitignore` (hidden files). Commit and push to the default branch, normally `main`.
2. Repository Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)` → Save. Enable HTTPS if needed.
3. Open the URL shown by Pages, normally `https://YOUR-USERNAME.github.io/project-hub/`. It is not created until you publish.
4. iPhone: open the HTTPS URL in Safari, Share → Add to Home Screen. Launch from the new icon. Android: Chrome → Install app / Add to Home screen. Offline support is available after the first successful online load.

## Reminders — choose one or both
### Calendar (recommended for on-time alerts)
Open Reminders → Download reminder calendar (.ics). Import the file into a calendar that supports ICS (on iOS, if Files cannot import it, email the attachment to yourself or import on a Mac into an iCloud calendar). Confirm event alerts are enabled and synced to the phone. The 15 recurring events cover two daily sessions and Monday 08:30, with project names. Import once; repeated imports may create duplicates. They repeat in fixed UTC times corresponding to Armenia's GMT+4 schedule.

### Optional remote app push through GitHub Actions
This sends notifications even with the app closed, on supported devices. iPhone requires iOS 16.4+ and launching the installed home-screen app. GitHub scheduled workflows are not guaranteed to run exactly on time; inactive public repositories can have scheduled workflows disabled. Calendar alerts are preferred if timing matters. GitHub Actions usage limits may apply.

1. On your Mac, in a terminal with Node.js, run `npx --yes web-push@3.6.7 generate-vapid-keys`. Save both keys privately. Never commit the private key.
2. Open your installed app → Reminders. Paste the generated PUBLIC key and tap Enable push notifications. Grant permission. Copy the resulting device subscription JSON. It contains private subscription details; do not commit it or share it publicly.
3. GitHub repository → Settings → Secrets and variables → Actions → New repository secret. Create four secrets: `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (e.g. `mailto:YOUR_EMAIL`), `PUSH_SUBSCRIPTIONS` (paste the JSON object from the app, or a JSON array of objects if multiple devices).
4. GitHub → Actions → Project Hub reminders → Run workflow (default branch). This sends a remote test push. Verify it arrives on the phone even with the app closed. The local notification test in the app tests permission only, not GitHub delivery.
5. The included workflow schedules daily 06:00 UTC and 19:00 UTC (10:00 and 23:00 Yerevan), and Monday 04:30 UTC (08:30 Yerevan). If a subscription expires, enable it again and update the secret. To stop, disable the workflow or unsubscribe and remove the subscription from the secret. If changing VAPID keys, resubscribe each device.

## Data and ChatGPT
All work logs and tasks stay on the device in localStorage, not in GitHub Pages or the push service. The app is not password protected, but visitors do not see your local data. The public website contains the project names and schedule, so rename those in index.html before publishing if needed. Data is separate per browser/origin and can be lost when browser data is cleared. Export Backup regularly; Restore replaces the existing local dataset. Back up any data in the previous version before moving to a new URL. Use the Copy weekly report button and paste the result into the existing ChatGPT conversation before Monday 08:30. Push reminders cannot transfer your local logs to ChatGPT or sync across devices. No previous logs were preloaded, so enter the confirmed Nov 30 Shop Manager 120-minute entry if you want it included locally (avoid double counting when exporting).

## Maintenance
When updating the offline files, increment CACHE in sw.js. Test Pages, the installed PWA, local persistence, calendar import and remote push on your actual device. The bundled code is syntax-checked, but remote delivery requires your own configured repository and subscription.
