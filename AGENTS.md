# Maintaining clue

- Preserve the original interface, data and access rules. Database namespace: `/clue` in `mismith`; Firebase project `firebase-mismith`.
- Archive Hosting site: `mismith-clue`. Deploy only Hosting with `npx -y firebase-tools@15.38.1 deploy --project firebase-mismith --config firebase.archive.json --only hosting`.
- The original compiled site is tracked under `dist/`; source is in `src/`. Preserve both. The archive deployment uses this compiled site; no dependency installation is needed.
- Keep `robots.txt` and `X-Robots-Tag: noindex, nofollow` in the archive deployment.
- Never commit private database exports or credentials. Do not change shared database rules or other applications.

## Security maintenance (December 2026)

- Canonical shared rules and tests: [mismith/archive](https://github.com/mismith/archive/blob/main/DATABASE_SECURITY.md). Public previews remain available; account secrets and emails are private.
- Owner Google sign-in (`murray@mismith.info`) permits editing preserved data. Visitors can create records owned by their anonymous Firebase identity; retain ownership metadata when saving.
- Keep the repository archived after authorized maintenance.
