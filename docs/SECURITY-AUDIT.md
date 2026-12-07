# Security audit

Audit date: 7 December 2026. Scope: the git tree and the full git history of `healthflow-academy-peru` as they existed before this public demo was added, plus a check that the demo itself does not introduce credentials, personal data, or third-party copyrighted material.

No secret values are recorded in this file. The scan looked for presence, not for copying matches into the report.

## Tree before this demo

| Path | What it contained |
| --- | --- |
| `README.md` | One line: `# healthflow-academy-peru` |

There was no application source, no `.env` file, no lockfile, and no data file.

## History before this demo

| Item | Result |
| --- | --- |
| Commit | `1fdec6a0bdcd73bf242fbf3341ba48c7f45f5451` |
| Message | Initial commit |
| Author | Cursor Agent `<cursoragent@cursor.com>` |
| Date | 7 December 2026, 04:12:42 -0500 |
| Co-author trailer | `diealoromani-ux` |
| Files | `README.md` only (blob `96c67d9d6f2d7792cc2216ce2065f2b133473bd9`) |
| Other branches | none |
| Unreachable objects (`git fsck --unreachable`) | none |

`git log -p --all` was searched for private-key blocks, cloud and API key prefixes (AWS access-key ids, GitHub tokens, Slack tokens, Google API keys, `sk-` style keys), database URLs with credentials, and the words api key, secret, password, token, credential, patient, and DNI. There were no matches.

## Findings

No secrets, API keys, tokens, `.env` files, credentials, patient data, personal data, or third-party copyrighted content were present in the tree or the history.

## Is the history safe to publish?

Yes, from the point of view of secrets, personal data, and copyrighted content. A replacement repository is not required to scrub history. The only pre-demo commit is the title line above. This demo commit is original teaching material and does not add credentials.

Repository visibility was not changed by this work.

## Demo tree

After the demo was added, `npm run scan` (`scripts/scan-secrets.mjs`) was run on the working tree. It reported no findings. The demo does not ship an `.env` file, a provider SDK, or a sample that includes a real person, patient, or facility ledger.

## What the demo is allowed to contain

- Fictional sample rates, prices, and case sketches, labeled as such in the UI.
- A public flag, `NEXT_PUBLIC_DEMO_MODE`. The value `false` closes the sample paths. Any other value, including an unset variable, leaves demo mode on.
- No authentication SDK, payment SDK, or model SDK.
- `scripts/scan-secrets.mjs` scans the working tree for the same classes of secret and for stray `.env` files. It prints file paths and rule names, not matched text.
