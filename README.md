# HealthFlow Academy Perú

Public demo of a health-management teaching app: queueing, service-line finance, and fictional Peruvian case sketches. It is a Next.js and React application with a Three.js flow model.

The lessons are classroom arithmetic. They are not medical advice, not patient records, and not official statistics. The sample hospital, clinic, and polyclinic are invented.

Diego Romani (Prad Health Intelligence) is the author named for the project.

Before this demo, the repository contained only a one-line title. The audit of that tree and of git history is in [docs/SECURITY-AUDIT.md](docs/SECURITY-AUDIT.md).

## Demo mode

Demo mode is the default. It is controlled by `NEXT_PUBLIC_DEMO_MODE`.

| Value | Behavior |
| --- | --- |
| unset, `true`, or any value other than `false` | Fictional sample data. Sign-in, payments, and the tutor stay inside this app. |
| `false` | Those routes answer HTTP 503. No provider is configured, and the build does not call one. |

What stays off in the public demo:

- **Account.** `GET /api/session` returns the fictional learner Alex Quispe. There is no password and no account database.
- **Payments.** `POST /api/checkout` charges nothing and does not read a card.
- **Tutor.** `POST /api/tutor` matches the question against local lesson notes. It does not call a model provider and it does not store the question.

The variable is inlined at build time because it is public. Set it in the host’s build environment.

## Screenshots

Home, with the demo banner and the flow model:

![Home page of the demo, with the demo-mode banner and a Three.js emergency-flow model](docs/screenshots/home.png)

Operations lab, showing the default fictional queue:

![Operations lab with utilization, waiting time, and queue length for the sample rates](docs/screenshots/operations.png)

Flow lab:

![Flow lab page with the orbitable Three.js schematic](docs/screenshots/lab.png)

Account page, with authentication disabled:

![Account page stating that authentication is disabled and naming the fictional sample learner](docs/screenshots/account.png)

Demo tutor, answered from local notes:

![Demo tutor page with a local answer about utilization](docs/screenshots/tutor.png)

Enrollment, with checkout refusing to charge:

![Enroll page showing the lessons included and a checkout result of charged no](docs/screenshots/enroll.png)

Finance and the case sketches are in [docs/screenshots/finance.png](docs/screenshots/finance.png) and [docs/screenshots/cases.png](docs/screenshots/cases.png).

## Tech stack

- [Next.js](https://nextjs.org/) App Router and React
- TypeScript
- [Three.js](https://threejs.org/) via [@react-three/fiber](https://r3f.docs.pmnd.rs/) and [@react-three/drei](https://github.com/pmndrs/drei) for the flow lab
- No database, no auth provider, and no payment or model SDK

The queue page implements steady-state M/M/c (Erlang C). The finance page implements unit contribution, margin, and break-even volume in soles (PEN).

## Run the demo locally

Requirements: Node.js 20 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm test          # queue, finance, and tutor checks
npm run scan      # secret-pattern scan of the working tree
npm run build     # production build
npm start         # serve the production build
```

Production build used for this demo:

```bash
NEXT_PUBLIC_DEMO_MODE=true npm run build
NEXT_PUBLIC_DEMO_MODE=true npm start
```

## Deploy the demo on Vercel

1. Import this repository. Framework preset: **Next.js**. Root directory: the repository root.
2. Build command: `npm run build` (or `next build`). Install command: `npm install`. Output: the Next.js default. Do not set a custom output directory.
3. Environment variable, available to **Production** and **Preview** builds:

   `NEXT_PUBLIC_DEMO_MODE` = `true`

4. Do not add API keys, database URLs, or payment secrets. The demo does not read them.

If the flag is omitted, demo mode stays on. Set it anyway so the public build is explicit. Set it before the build, not only at runtime: `NEXT_PUBLIC_` variables are compiled into the client bundle.

## Routes

| Path | What it shows |
| --- | --- |
| `/` | Introduction and links |
| `/learn/operations` | Queue calculator |
| `/learn/finance` | Contribution calculator |
| `/learn/cases` | Three fictional sketches with teaching notes |
| `/lab` | Orbitable Three.js flow |
| `/tutor` | Local tutor |
| `/account` | Demo session |
| `/enroll` | Catalog with checkout disabled |
