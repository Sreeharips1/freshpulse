# FreshPulse — Frontend (Mock Data)

AI-powered cold chain monitoring dashboard. **Frontend only** — no backend,
no database, no AWS IoT/MQTT wiring yet. All data comes from
`src/data/mockData.ts`.

## Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router
- lucide-react (icons)

## Folder structure

```
freshpulse/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── TopNav.tsx
│   │   └── common/
│   │       ├── Card.tsx
│   │       ├── StatusBadge.tsx
│   │       ├── StatusRing.tsx          # RSL gauge (signature element)
│   │       ├── ProductSelector.tsx
│   │       ├── BatchTable.tsx
│   │       ├── SensorPanel.tsx
│   │       ├── AlertsPanel.tsx
│   │       └── BatchJourneyPanel.tsx
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── ManufacturerDashboard.tsx
│   │   ├── TransportationDashboard.tsx
│   │   ├── WarehouseDashboard.tsx
│   │   └── RetailDashboard.tsx
│   ├── data/
│   │   └── mockData.ts                 # ← swap this out for live data later
│   ├── hooks/
│   │   └── useLiveData.ts              # placeholder for MQTT/API hook
│   ├── types/
│   │   └── index.ts                    # shared domain types (Batch, Alert, etc.)
│   ├── utils/
│   │   └── status.ts                   # risk color/label helpers
│   ├── App.tsx                         # routes + role guard
│   ├── main.tsx
│   └── index.css
├── amplify.yml                         # AWS Amplify Hosting build spec
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

## Run it locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
# → open http://localhost:5173

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

## Demo login

The login page has no role picker (as required). Role is inferred from the
email prefix purely for this mock — replace `resolveRole()` in
`src/pages/Login.tsx` with real Cognito/auth logic later.

| Email prefix contains | Dashboard loaded      |
|---|---|
| `transport`           | Transportation        |
| `warehouse`           | Warehouse              |
| `retail`               | Retailer               |
| anything else          | Manufacturer (default) |

Password is not validated in this mock.

## Deploying to AWS Amplify Hosting

1. Push this project to a Git repo (GitHub/GitLab/CodeCommit).
2. In the Amplify Console → **New app** → **Host web app** → connect the repo.
3. Amplify auto-detects `amplify.yml` in the project root (already included)
   — build command `npm run build`, output directory `dist`.
4. Deploy. No environment variables are required yet since there's no backend.

## Where to plug in real data later

Everything is intentionally centralized so wiring the backend touches only
two files:

- **`src/data/mockData.ts`** — replace each function (`generateBatches`,
  `getAlerts`, `getRouteInfo`, etc.) with real API/GraphQL calls, or
- **`src/hooks/useLiveData.ts`** — implement the AWS Amplify `PubSub` MQTT
  subscription to AWS IoT Core (commented example already inside the file).

No component in `pages/` or `components/` needs to change — they only
consume the `Batch`, `Alert`, `SensorReading`, etc. types from
`src/types/index.ts`, which double as the contract for your Lambda/ML
response shape.

## Notes

- Status colors are fixed: **Safe = blue, Warning = yellow, Critical = red**.
  Change them in `tailwind.config.js` under `theme.extend.colors.status`.
- The dashboard background is intentionally never touched by status —
  only badges, rings and accents change color.
- The "gauge ring" used for Remaining Shelf Life (`StatusRing.tsx`) is the
  one reusable signature component — used in the batch table, the journey
  panel, and can be reused anywhere RSL needs a visual.
