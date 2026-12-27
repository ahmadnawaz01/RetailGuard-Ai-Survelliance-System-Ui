# RetailGuard — Smart Behaviour Monitoring for Stores

**Group F26CS189 · University of Central Punjab · BSCS Final Year Project**
Team: Ahmad Nawaz (Scrum Master; AI & CV) · Abubakar (Backend) · Syed Gohar Alam (Frontend, Mobile & QA)
Advisor / Product Owner: Ms. Rabia Arshad

This repository contains `retailguard-ui`, a static design-deliverable app (React + Vite + TypeScript + Tailwind CSS v4). It has three routes and no backend. All sample data is local (`src/data/mockData.ts`).

## Routes

| Route | Purpose |
| --- | --- |
| `/#/wireframes` | Pure grayscale low-fidelity wireframes, 14 artboards (W-00A … W-12) in four labelled rows for Figma import. |
| `/#/flow` | Complete Use & Navigation Flow, one 2400×1520 swimlane artboard with decision diamonds and cross-lane arrows. |
| `/#/high-fi` | Cyber Serif high-fidelity showcase. Toggle between **Artboard Gallery (Figma Export)** (HF-00 … HF-12) and **Interactive Mode**. |

`/` redirects to `/#/high-fi`. The top route switcher can be hidden with its "Hide bar" button.

## Scripts

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc --noEmit && vite build
npm run typecheck  # tsc --noEmit
```

## Notes

- No `<canvas>` elements are used. CCTV scenes, bounding boxes, skeletal overlays, face-snapshot silhouettes, heatmaps and flow connectors are inline SVG or HTML/CSS.
- Performance figures are shown as **TARGET** or **DESIGNED** values. No completed test results are claimed.
- Face snapshots are labelled `EVENT-TRIGGERED FACE SNAPSHOT · HUMAN REVIEW ONLY`. The app performs no identity matching.
