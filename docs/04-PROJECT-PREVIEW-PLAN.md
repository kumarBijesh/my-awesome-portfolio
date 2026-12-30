# Project Preview Plan

## Why
The portfolio should demonstrate that Bijesh builds real software. A screenshot alone is weak evidence.

## Preview decision tree

### Step 1 — Is the project publicly accessible?
Yes → Try Live Preview.

No → Go to Step 2.

### Step 2 — Can a sanitized demo be created?
Yes → Build Interactive Simulation.

No → Go to Step 3.

### Step 3 — Can a walkthrough be recorded?
Yes → Use Video Preview.

No → Use Architecture + Screenshots.

## Preview Types

### A. Live Preview
UI:
- Browser frame
- URL/title bar
- responsive viewport
- loading state
- fullscreen
- Open Live Site

Safety:
- only public data
- no authenticated production environment
- no admin credentials
- no sensitive data

### B. Interactive Simulation
Recommended for:
- internal healthcare systems
- admin dashboards
- authenticated portals
- private client work

Example:
Visitor opens “MusB Diagnostics”.
They can:
1. Open dashboard.
2. Navigate to participant.
3. Open visit.
4. View mock clinical measurement.
5. Open history.
6. See permission state.

All data is fake/demo data.

### C. Video Walkthrough
Use when the real product cannot be embedded.

Recommended length:
20–60 seconds.

Show:
- login or landing
- main workflow
- important feature
- final result

### D. Architecture
Use for backend/security-heavy work.

Example:
```text
Browser
   ↓
Next.js / React
   ↓
Auth / Permissions
   ↓
Django API
   ↓
Database
   ↓
External Integrations
   ↓
Stripe / Wearables / Email
```

Add security boundaries around sensitive data.

## Preview UI

Project page:
```text
┌─────────────────────────────────────────────┐
│ LIVE PREVIEW                 Fullscreen ↗   │
├─────────────────────────────────────────────┤
│                                             │
│             Actual product/demo             │
│                                             │
├─────────────────────────────────────────────┤
│ Open live site     Case study     GitHub     │
└─────────────────────────────────────────────┘
```

## Recommended Portfolio Showcase

For each major project:
- 1 strong hero screenshot
- 1 interactive preview
- 3–6 supporting screenshots
- architecture diagram
- short technical case study
- live/source links

## Performance
- Lazy-load previews.
- Do not load all iframes on initial page.
- Use poster images.
- Load preview only when opened or near viewport.
- Dynamic-import heavy preview components.

## Security
Never expose:
- real participant/patient information
- private API keys
- admin credentials
- private database details
- internal hostnames
- secret environment variables

Use synthetic data and sanitized diagrams.
