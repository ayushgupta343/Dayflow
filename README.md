# Dayflow

Dayflow is an early-stage calendar, task, and notepad web app (installable as a PWA) with cloud authentication and sync. It's currently a basic working model with a lot still to build.

- **Live app:** https://ayushgupta343.github.io/Dayflow/
- **Status:** Early prototype / active work in progress

## Features (Basic Model)

- **Accounts & Cloud Sync:** Sign up, sign in, and reset passwords with per-user data isolation.
- **Installable Web App:** Install to your desktop or home screen from a supported browser.
- **Reminders & Exports:** Basic in-app reminders while open, plus `.ics` calendar export for device alerts.
- **Attachments:** Media attachments for planner items.

## Project Structure

- `index.html` — Main app UI, client configuration, and PWA wiring
- `manifest.json` — PWA metadata and icons
- `sw.js` — Service worker for caching and offline fallback
- `icon.svg` — App icon source
- `setup.sql` — Database schema and row-level access policies (for self-hosting)

## Roadmap / Work Remaining

- Polish UI, mobile ergonomics, and edge-case handling
- Improve offline sync and conflict resolution (currently last-write-wins on concurrent edits)
- Harden reminder reliability and notification permissions
- Expand attachment handling, quotas, and cleanup flows
- Add self-service account & data deletion in the app

## Notes & Limitations

- **Early stage:** Expect rough edges, missing features, and occasional bugs.
- **Email deliverability:** Sign-up or reset emails may be rate-limited on free/testing setups.
- **Free-tier limits:** Backend services on free tiers can pause after inactivity, and storage quotas are tight.
- **Sync behavior:** Editing the same day across multiple devices at once can overwrite changes (last-write-wins).

## Privacy Policy & Data Deletion

Dayflow stores account credentials, tasks, notes, and optional attachments in the app's cloud database and storage provider so your data stays synced across devices.

### What Is Stored

- **Account info:** Email address and authentication session data used to sign in and reset passwords.
- **Planner content:** Tasks, subjects, notepad entries, and attached files.
- **Technical logs:** Basic request or error diagnostics needed to keep the service running.

### How Your Data Is Protected

- Table and storage access is scoped per user via authentication and row-level access rules.
- Only public client configuration is used in the browser; secret/service keys are never exposed client-side.

### Deleting Your Account & Data

1. Sign in to Dayflow and remove your saved tasks, notes, and uploaded files.
2. If there is no self-service delete button yet, open an issue or contact the maintainer of [Dayflow](https://github.com/ayushgupta343/Dayflow) to request account removal.
3. If you self-host, delete the auth user along with matching database rows and storage files.
